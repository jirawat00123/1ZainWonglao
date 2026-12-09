const MAX_ID3_SCAN_BYTES = 32 * 1024 * 1024;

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
 * Extracts an embedded MP3 cover without uploading the audio.
 * Supports ID3v2.2 PIC and ID3v2.3/v2.4 APIC frames, including UTF-16
 * descriptions and unsynchronised picture payloads. Front-cover art (type 3)
 * is preferred when a tag contains more than one picture.
 */
export async function extractEmbeddedAudioArtwork(file: File): Promise<Blob | null> {
  if (!file.name.toLowerCase().endsWith(".mp3") || file.size < 20) return null;

  const bytes = new Uint8Array(
    await file.slice(0, Math.min(file.size, MAX_ID3_SCAN_BYTES)).arrayBuffer()
  );
  if (
    bytes.length < 10 ||
    bytes[0] !== 0x49 ||
    bytes[1] !== 0x44 ||
    bytes[2] !== 0x33
  ) return null;

  const version = bytes[3];
  if (version !== 2 && version !== 3 && version !== 4) return null;

  const tagFlags = bytes[5];
  if (version === 2 && (tagFlags & 0x40) !== 0) return null;

  const tagLength = readSynchsafeSize(bytes, 6);
  const tagEnd = Math.min(10 + tagLength, bytes.length);
  let cursor = 10;

  if ((tagFlags & 0x40) !== 0 && version >= 3) {
    if (cursor + 4 > tagEnd) return null;
    const extendedHeaderSize = version === 4
      ? readSynchsafeSize(bytes, cursor)
      : readBigEndianSize(bytes, cursor);
    cursor = version === 3 ? cursor + 4 + extendedHeaderSize : cursor + extendedHeaderSize;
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

      // Compressed or encrypted picture frames cannot be decoded here.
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
      frameId === "APIC" && version >= 3 ||
      frameId === "PIC" && version === 2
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
