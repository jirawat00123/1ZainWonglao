const MAX_ID3_SCAN_BYTES = 64 * 1024 * 1024;

function readBigEndianSize(bytes: Uint8Array, offset: number): number {
  return (
    (bytes[offset] * 0x1000000) +
    (bytes[offset + 1] << 16) +
    (bytes[offset + 2] << 8) +
    bytes[offset + 3]
  ) >>> 0;
}

function readSynchsafeSize(bytes: Uint8Array, offset: number): number {
  return (
    ((bytes[offset] & 0x7f) << 21) |
    ((bytes[offset + 1] & 0x7f) << 14) |
    ((bytes[offset + 2] & 0x7f) << 7) |
    (bytes[offset + 3] & 0x7f)
  ) >>> 0;
}

function read24BitSize(bytes: Uint8Array, offset: number): number {
  return (bytes[offset] << 16) | (bytes[offset + 1] << 8) | bytes[offset + 2];
}

function readLittleEndianSize(bytes: Uint8Array, offset: number): number {
  return (
    bytes[offset] |
    (bytes[offset + 1] << 8) |
    (bytes[offset + 2] << 16) |
    (bytes[offset + 3] * 0x1000000)
  ) >>> 0;
}

function readAscii(bytes: Uint8Array, start: number, end: number): string {
  return String.fromCharCode(...bytes.subarray(start, end));
}

function removeUnsynchronization(bytes: Uint8Array): Uint8Array<ArrayBuffer> {
  const result = new Uint8Array(bytes.length);
  let write = 0;
  for (let read = 0; read < bytes.length; read += 1) {
    result[write] = bytes[read];
    write += 1;
    if (bytes[read] === 0xff && bytes[read + 1] === 0x00) read += 1;
  }
  return result.subarray(0, write);
}

function findDescriptionEnd(bytes: Uint8Array, start: number, encoding: number): number {
  if (encoding === 1 || encoding === 2) {
    for (let index = start; index + 1 < bytes.length; index += 2) {
      if (bytes[index] === 0 && bytes[index + 1] === 0) return index + 2;
    }
    return -1;
  }

  for (let index = start; index < bytes.length; index += 1) {
    if (bytes[index] === 0) return index + 1;
  }
  return -1;
}

interface ParsedPicture {
  blob: Blob;
  pictureType: number;
}

function parsePicturePayload(payload: Uint8Array, frameId: "APIC" | "PIC"): ParsedPicture | null {
  if (payload.length < 8) return null;

  const encoding = payload[0];
  let mime = "";
  let pictureType = 0;
  let descriptionStart = 0;

  if (frameId === "APIC") {
    let mimeEnd = 1;
    while (mimeEnd < payload.length && payload[mimeEnd] !== 0) mimeEnd += 1;
    if (mimeEnd >= payload.length || mimeEnd + 1 >= payload.length) return null;

    mime = readAscii(payload, 1, mimeEnd).toLowerCase();
    pictureType = payload[mimeEnd + 1];
    descriptionStart = mimeEnd + 2;
  } else {
    if (payload.length < 9) return null;
    const imageFormat = readAscii(payload, 1, 4).toUpperCase();
    mime = imageFormat === "PNG"
      ? "image/png"
      : imageFormat === "JPG" || imageFormat === "JPEG"
        ? "image/jpeg"
        : "";
    pictureType = payload[4];
    descriptionStart = 5;
  }

  if (!/^image\/[a-z0-9.+-]+$/i.test(mime)) return null;
  const imageStart = findDescriptionEnd(payload, descriptionStart, encoding);
  if (imageStart < 0 || imageStart >= payload.length) return null;

  const imageBytes = payload.slice(imageStart);
  if (imageBytes.length < 4) return null;
  const normalizedMime = mime === "image/jpg" ? "image/jpeg" : mime;
  return {
    blob: new Blob([imageBytes], { type: normalizedMime }),
    pictureType
  };
}

/**
 * Reads the declared ID3 tag size first, then reads only that tag. This avoids
 * allocating a fixed large buffer for every selected file on mobile devices.
 */
async function extractId3Artwork(file: File): Promise<Blob | null> {
  if (file.size < 20) return null;

  const header = new Uint8Array(await file.slice(0, 10).arrayBuffer());
  if (
    header.length < 10 ||
    header[0] !== 0x49 ||
    header[1] !== 0x44 ||
    header[2] !== 0x33
  ) return null;

  const version = header[3];
  if (version !== 2 && version !== 3 && version !== 4) return null;

  const tagFlags = header[5];
  if (version === 2 && (tagFlags & 0x40) !== 0) return null;

  const tagLength = readSynchsafeSize(header, 6);
  const declaredTagEnd = 10 + tagLength;
  if (declaredTagEnd > file.size || declaredTagEnd > MAX_ID3_SCAN_BYTES) return null;

  const bytes = new Uint8Array(await file.slice(0, declaredTagEnd).arrayBuffer());
  const tagEnd = Math.min(declaredTagEnd, bytes.length);
  let cursor = 10;

  if ((tagFlags & 0x40) !== 0 && version >= 3) {
    if (cursor + 4 > tagEnd) return null;
    const extendedHeaderSize = version === 4
      ? readSynchsafeSize(bytes, cursor)
      : readBigEndianSize(bytes, cursor);
    cursor = version === 3 ? cursor + 4 + extendedHeaderSize : cursor + extendedHeaderSize;
    if (cursor > tagEnd) return null;
  }

  let firstValidPicture: Blob | null = null;
  let preferredFrontCover: Blob | null = null;

  while (cursor < tagEnd) {
    const headerLength = version === 2 ? 6 : 10;
    if (cursor + headerLength > tagEnd) break;

    const idLength = version === 2 ? 3 : 4;
    const frameId = readAscii(bytes, cursor, cursor + idLength);
    if (!/^[A-Z0-9]{3,4}$/.test(frameId)) break;

    const frameSize = version === 2
      ? read24BitSize(bytes, cursor + 3)
      : version === 4
        ? readSynchsafeSize(bytes, cursor + 4)
        : readBigEndianSize(bytes, cursor + 4);
    if (frameSize <= 0 || cursor + headerLength + frameSize > tagEnd) break;

    let payloadStart = cursor + headerLength;
    const payloadEnd = payloadStart + frameSize;
    let frameFlags = 0;

    if (version >= 3) {
      frameFlags = bytes[cursor + 9];

      // Compressed or encrypted picture frames cannot be decoded without
      // adding a decompressor or decryptor.
      const unsupportedTransform = version === 3
        ? (frameFlags & 0xc0) !== 0
        : (frameFlags & 0x0c) !== 0;

      if (!unsupportedTransform && version === 3 && (frameFlags & 0x20) !== 0) {
        payloadStart += 1; // Group identifier
      }
      if (!unsupportedTransform && version === 4 && (frameFlags & 0x40) !== 0) {
        payloadStart += 1; // Group identifier
      }
      if (!unsupportedTransform && version === 4 && (frameFlags & 0x01) !== 0) {
        payloadStart += 4; // Data length indicator
      }

      if (unsupportedTransform || payloadStart >= payloadEnd) {
        cursor = payloadEnd;
        continue;
      }
    }

    if (
      (frameId === "APIC" && version >= 3) ||
      (frameId === "PIC" && version === 2)
    ) {
      let payload = bytes.subarray(payloadStart, payloadEnd);
      const tagHasUnsynchronization = (tagFlags & 0x80) !== 0;
      const frameHasUnsynchronization = version === 4 && (frameFlags & 0x02) !== 0;
      if (tagHasUnsynchronization || frameHasUnsynchronization) {
        payload = removeUnsynchronization(payload);
      }

      const picture = parsePicturePayload(payload, frameId as "APIC" | "PIC");
      if (picture) {
        if (!firstValidPicture) firstValidPicture = picture.blob;
        if (picture.pictureType === 3) {
          preferredFrontCover = picture.blob;
          break;
        }
      }
    }

    cursor = payloadEnd;
  }

  return preferredFrontCover ?? firstValidPicture;
}

function getImageMime(filename: string, image: Uint8Array): string | null {
  const lowerName = filename.toLowerCase();
  if (
    image.length >= 3 &&
    image[0] === 0xff &&
    image[1] === 0xd8 &&
    image[2] === 0xff
  ) return "image/jpeg";
  if (
    image.length >= 8 &&
    image[0] === 0x89 &&
    image[1] === 0x50 &&
    image[2] === 0x4e &&
    image[3] === 0x47 &&
    image[4] === 0x0d &&
    image[5] === 0x0a &&
    image[6] === 0x1a &&
    image[7] === 0x0a
  ) return "image/png";
  if (
    image.length >= 12 &&
    readAscii(image, 0, 4) === "RIFF" &&
    readAscii(image, 8, 12) === "WEBP"
  ) return "image/webp";
  if (image.length >= 6 && /^(GIF87a|GIF89a)$/.test(readAscii(image, 0, 6))) {
    return "image/gif";
  }
  if (image.length >= 2 && image[0] === 0x42 && image[1] === 0x4d) return "image/bmp";

  if (/\.jpe?g$/i.test(lowerName)) return "image/jpeg";
  if (/\.png$/i.test(lowerName)) return "image/png";
  if (/\.webp$/i.test(lowerName)) return "image/webp";
  if (/\.gif$/i.test(lowerName)) return "image/gif";
  if (/\.bmp$/i.test(lowerName)) return "image/bmp";
  return null;
}

/**
 * APEv2 is used by a number of desktop MP3 tagging tools. Some store cover
 * art as a binary "Cover Art (Front)" item instead of an ID3 APIC frame.
 */
async function extractApeV2Artwork(file: File): Promise<Blob | null> {
  const id3v1Present = file.size >= 128 &&
    readAscii(
      new Uint8Array(await file.slice(file.size - 128, file.size - 125).arrayBuffer()),
      0,
      3
    ) === "TAG";
  const tagEnd = file.size - (id3v1Present ? 128 : 0);
  if (tagEnd < 32) return null;

  const footerStart = tagEnd - 32;
  const footer = new Uint8Array(await file.slice(footerStart, tagEnd).arrayBuffer());
  if (footer.length !== 32 || readAscii(footer, 0, 8) !== "APETAGEX") return null;

  const tagVersion = readLittleEndianSize(footer, 8);
  if (tagVersion !== 2000) return null;
  const tagSize = readLittleEndianSize(footer, 12);
  const itemCount = readLittleEndianSize(footer, 16);
  if (tagSize < 32 || tagSize > file.size || itemCount <= 0 || itemCount > 10000) return null;

  const itemsStart = footerStart - (tagSize - 32);
  if (itemsStart < 0 || itemsStart >= footerStart) return null;

  const items = new Uint8Array(
    await file.slice(itemsStart, footerStart).arrayBuffer()
  );
  let cursor = 0;
  let fallbackCover: Blob | null = null;

  for (let itemIndex = 0; itemIndex < itemCount && cursor + 9 < items.length; itemIndex += 1) {
    const valueSize = readLittleEndianSize(items, cursor);
    const itemFlags = readLittleEndianSize(items, cursor + 4);
    cursor += 8;

    const keyStart = cursor;
    while (cursor < items.length && items[cursor] !== 0) cursor += 1;
    if (cursor >= items.length) break;

    const key = readAscii(items, keyStart, cursor).toLowerCase();
    cursor += 1;
    if (valueSize <= 0 || cursor + valueSize > items.length) break;

    const value = items.subarray(cursor, cursor + valueSize);
    cursor += valueSize;

    const isCoverArt = key === "cover art (front)" ||
      key === "cover art" ||
      key === "cover art (media)" ||
      key === "cover art (back)";
    const itemType = (itemFlags >> 1) & 0x03;
    const isBinary = itemType === 1;
    if (!isCoverArt || !isBinary) continue;

    let imageStart = 0;
    while (imageStart < value.length && value[imageStart] !== 0) imageStart += 1;
    if (imageStart >= value.length - 1) continue;

    const filename = readAscii(value, 0, imageStart);
    const imageBytes = value.subarray(imageStart + 1);
    const mime = getImageMime(filename, imageBytes);
    if (!mime) continue;

    const imageBlob = new Blob([imageBytes], { type: mime });
    if (!fallbackCover) fallbackCover = imageBlob;
    if (key === "cover art (front)") return imageBlob;
  }

  return fallbackCover;
}

/**
 * Extract an embedded MP3 cover locally, without uploading the audio.
 * ID3v2.2/2.3/2.4 pictures are read first; APEv2 cover art is used as a
 * fallback for desktop-created MP3 tags that do not contain an APIC frame.
 */
export async function extractEmbeddedAudioArtwork(file: File): Promise<Blob | null> {
  if (!file.name.toLowerCase().endsWith(".mp3") || file.size < 20) return null;

  try {
    const id3Artwork = await extractId3Artwork(file);
    if (id3Artwork) return id3Artwork;
  } catch {
    // Continue to the APEv2 fallback if an ID3 block is truncated or malformed.
  }

  try {
    return await extractApeV2Artwork(file);
  } catch {
    return null;
  }
}
