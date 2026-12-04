export type Mp3CoverArt = {
  blob: Blob;
  pictureType: number;
};

const MAX_ID3_TAG_BYTES = 32 * 1024 * 1024;

function readUint32BigEndian(bytes: Uint8Array, offset: number): number {
  return (
    bytes[offset] * 0x1000000 +
    bytes[offset + 1] * 0x10000 +
    bytes[offset + 2] * 0x100 +
    bytes[offset + 3]
  );
}

function readSynchsafeInteger(bytes: Uint8Array, offset: number): number | null {
  const a = bytes[offset];
  const b = bytes[offset + 1];
  const c = bytes[offset + 2];
  const d = bytes[offset + 3];

  if ([a, b, c, d].some((value) => value === undefined || (value & 0x80) !== 0)) {
    return null;
  }

  return (a << 21) | (b << 14) | (c << 7) | d;
}

function decodeAscii(bytes: Uint8Array, start: number, end: number): string {
  let result = "";
  for (let index = start; index < end; index += 1) {
    result += String.fromCharCode(bytes[index]);
  }
  return result;
}

function removeUnsynchronization(bytes: Uint8Array): Uint8Array {
  const result = new Uint8Array(bytes.length);
  let writeIndex = 0;

  for (let index = 0; index < bytes.length; index += 1) {
    const value = bytes[index];
    result[writeIndex] = value;
    writeIndex += 1;

    if (value === 0xff && bytes[index + 1] === 0x00) {
      index += 1;
    }
  }

  return result.subarray(0, writeIndex);
}

function findTextTerminator(bytes: Uint8Array, start: number, encoding: number): number {
  if (encoding === 1 || encoding === 2) {
    for (let index = start; index + 1 < bytes.length; index += 2) {
      if (bytes[index] === 0 && bytes[index + 1] === 0) return index;
    }
    return -1;
  }

  for (let index = start; index < bytes.length; index += 1) {
    if (bytes[index] === 0) return index;
  }
  return -1;
}

function sniffImageMime(bytes: Uint8Array): string | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
    bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a
  ) {
    return "image/png";
  }
  if (bytes.length >= 6 && decodeAscii(bytes, 0, 3) === "GIF") return "image/gif";
  if (bytes.length >= 12 && decodeAscii(bytes, 0, 4) === "RIFF" && decodeAscii(bytes, 8, 12) === "WEBP") {
    return "image/webp";
  }
  return null;
}

function parseApicFrame(payload: Uint8Array): Mp3CoverArt | null {
  if (payload.length < 5) return null;

  const encoding = payload[0];
  let cursor = 1;
  const mimeEnd = findTextTerminator(payload, cursor, 0);
  if (mimeEnd < 0 || mimeEnd + 2 >= payload.length) return null;

  let mime = decodeAscii(payload, cursor, mimeEnd).toLowerCase();
  cursor = mimeEnd + 1;
  const pictureType = payload[cursor];
  cursor += 1;

  const descriptionEnd = findTextTerminator(payload, cursor, encoding);
  if (descriptionEnd < 0) return null;
  cursor = descriptionEnd + (encoding === 1 || encoding === 2 ? 2 : 1);
  if (cursor >= payload.length) return null;

  const imageBytes = payload.slice(cursor);
  const detectedMime = sniffImageMime(imageBytes);
  if (!mime.startsWith("image/") || mime === "image/jpg") {
    mime = detectedMime ?? (mime === "image/jpg" ? "image/jpeg" : "");
  }
  if (!mime || !["image/jpeg", "image/png", "image/gif", "image/webp"].includes(mime)) {
    mime = detectedMime ?? "";
  }
  if (!mime) return null;

  return {
    blob: new Blob([imageBytes.buffer], { type: mime }),
    pictureType,
  };
}

function parsePicFrame(payload: Uint8Array): Mp3CoverArt | null {
  if (payload.length < 6) return null;

  const encoding = payload[0];
  const imageFormat = decodeAscii(payload, 1, 4).toUpperCase();
  const pictureType = payload[4];
  const descriptionEnd = findTextTerminator(payload, 5, encoding);
  if (descriptionEnd < 0) return null;

  const imageStart = descriptionEnd + (encoding === 1 || encoding === 2 ? 2 : 1);
  if (imageStart >= payload.length) return null;

  const imageBytes = payload.slice(imageStart);
  const mimeFromFormat = imageFormat === "JPG" || imageFormat === "JPEG"
    ? "image/jpeg"
    : imageFormat === "PNG" ? "image/png" : null;
  const mime = mimeFromFormat ?? sniffImageMime(imageBytes);
  if (!mime || !["image/jpeg", "image/png", "image/gif", "image/webp"].includes(mime)) return null;

  return {
    blob: new Blob([imageBytes.buffer], { type: mime }),
    pictureType,
  };
}

/**
 * Reads embedded ID3v2 album art from an MP3 file.
 * Supports APIC (ID3v2.3/v2.4) and PIC (ID3v2.2), including common
 * tag-level/frame-level unsynchronization and extended headers.
 * Returns null for files without embedded image data or unsupported tags.
 */
export async function readMp3CoverArt(file: File): Promise<Mp3CoverArt | null> {
  try {
    if (file.size < 10) return null;

    const header = new Uint8Array(await file.slice(0, 10).arrayBuffer());
    if (decodeAscii(header, 0, 3) !== "ID3") return null;

    const majorVersion = header[3];
    if (majorVersion !== 2 && majorVersion !== 3 && majorVersion !== 4) return null;

    const tagSize = readSynchsafeInteger(header, 6);
    if (tagSize === null || tagSize <= 0 || tagSize > MAX_ID3_TAG_BYTES) return null;

    const tagBytes = new Uint8Array(await file.slice(10, 10 + tagSize).arrayBuffer());
    const tagFlags = header[5];
    const tagIsUnsynchronized = (tagFlags & 0x80) !== 0;
    const frames = tagIsUnsynchronized ? removeUnsynchronization(tagBytes) : tagBytes;

    let cursor = 0;
    if ((tagFlags & 0x40) !== 0) {
      if (majorVersion === 3) {
        if (frames.length < 4) return null;
        const extendedHeaderSize = readUint32BigEndian(frames, 0);
        cursor = 4 + extendedHeaderSize;
      } else if (majorVersion === 4) {
        const extendedHeaderSize = readSynchsafeInteger(frames, 0);
        if (extendedHeaderSize === null) return null;
        cursor = extendedHeaderSize;
      } else {
        // ID3v2.2 compression is not supported.
        return null;
      }
    }

    const pictures: Mp3CoverArt[] = [];
    const frameHeaderSize = majorVersion === 2 ? 6 : 10;
    const frameIdLength = majorVersion === 2 ? 3 : 4;
    const tagEnd = Math.min(frames.length, tagSize);

    while (cursor + frameHeaderSize <= tagEnd) {
      const frameId = decodeAscii(frames, cursor, cursor + frameIdLength);
      if (!frameId || /^\0+$/.test(frameId)) break;
      if (!/^[A-Z0-9]+$/.test(frameId)) break;

      let frameSize: number;
      let formatFlags = 0;
      if (majorVersion === 2) {
        frameSize =
          (frames[cursor + 3] << 16) |
          (frames[cursor + 4] << 8) |
          frames[cursor + 5];
      } else if (majorVersion === 4) {
        const parsedSize = readSynchsafeInteger(frames, cursor + 4);
        if (parsedSize === null) break;
        frameSize = parsedSize;
        formatFlags = frames[cursor + 9];
      } else {
        frameSize = readUint32BigEndian(frames, cursor + 4);
        formatFlags = frames[cursor + 9];
      }

      if (frameSize <= 0 || cursor + frameHeaderSize + frameSize > tagEnd) break;

      const payloadStart = cursor + frameHeaderSize;
      let payload = frames.subarray(payloadStart, payloadStart + frameSize);
      cursor = payloadStart + frameSize;

      const isPictureFrame = majorVersion === 2 ? frameId === "PIC" : frameId === "APIC";
      if (!isPictureFrame) continue;

      // Skip compressed or encrypted frames; their image data is not directly readable.
      if (majorVersion === 3 && (formatFlags & 0xc0) !== 0) continue;
      if (majorVersion === 4 && (formatFlags & 0x0c) !== 0) continue;

      if (majorVersion === 3 && (formatFlags & 0x20) !== 0) {
        payload = payload.subarray(1);
      } else if (majorVersion === 4) {
        if ((formatFlags & 0x40) !== 0) payload = payload.subarray(1);
        if ((formatFlags & 0x01) !== 0) payload = payload.subarray(4);
        if ((formatFlags & 0x02) !== 0 && !tagIsUnsynchronized) {
          payload = removeUnsynchronization(payload);
        }
      }

      const picture = majorVersion === 2 ? parsePicFrame(payload) : parseApicFrame(payload);
      if (picture) pictures.push(picture);
    }

    return pictures.find((picture) => picture.pictureType === 3) ?? pictures[0] ?? null;
  } catch {
    // Broken or unsupported metadata must never prevent the audio track from playing.
    return null;
  }
}
