const MAX_ID3_SCAN_BYTES = 12 * 1024 * 1024;

function readBigEndianSize(bytes: Uint8Array, offset: number): number {
  return (
    (bytes[offset] << 24) |
    (bytes[offset + 1] << 16) |
    (bytes[offset + 2] << 8) |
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

/** Read the first ID3v2.3/v2.4 APIC image from an MP3 without uploading the file. */
export async function extractEmbeddedAudioArtwork(file: File): Promise<Blob | null> {
  if (!file.name.toLowerCase().endsWith(".mp3") || file.size < 20) return null;

  const bytes = new Uint8Array(
    await file.slice(0, Math.min(file.size, MAX_ID3_SCAN_BYTES)).arrayBuffer()
  );
  if (
    bytes.length < 20 ||
    bytes[0] !== 0x49 ||
    bytes[1] !== 0x44 ||
    bytes[2] !== 0x33
  ) return null;

  const version = bytes[3];
  if (version !== 3 && version !== 4) return null;
  if ((bytes[5] & 0x80) !== 0) return null;

  const tagLength = version === 4
    ? readSynchsafeSize(bytes, 6)
    : readBigEndianSize(bytes, 6);
  const tagEnd = Math.min(10 + tagLength, bytes.length);
  let cursor = 10;

  if ((bytes[5] & 0x40) !== 0) {
    if (cursor + 4 > tagEnd) return null;
    const extendedHeaderSize = version === 4
      ? readSynchsafeSize(bytes, cursor)
      : readBigEndianSize(bytes, cursor);
    cursor = version === 3 ? cursor + 4 + extendedHeaderSize : cursor + extendedHeaderSize;
  }

  while (cursor + 10 <= tagEnd) {
    const frameId = String.fromCharCode(...bytes.subarray(cursor, cursor + 4));
    if (!/^[A-Z0-9]{4}$/.test(frameId)) break;

    const frameSize = version === 4
      ? readSynchsafeSize(bytes, cursor + 4)
      : readBigEndianSize(bytes, cursor + 4);
    if (frameSize <= 0 || cursor + 10 + frameSize > tagEnd) break;

    if (frameId === "APIC") {
      const payload = bytes.subarray(cursor + 10, cursor + 10 + frameSize);
      if (payload.length < 8) return null;

      const encoding = payload[0];
      let mimeEnd = 1;
      while (mimeEnd < payload.length && payload[mimeEnd] !== 0) mimeEnd += 1;
      if (mimeEnd >= payload.length) return null;

      const mime = new TextDecoder("ascii").decode(payload.subarray(1, mimeEnd));
      const descriptionStart = mimeEnd + 2;
      let imageStart = -1;

      if (encoding === 1 || encoding === 2) {
        for (let index = descriptionStart; index + 1 < payload.length; index += 2) {
          if (payload[index] === 0 && payload[index + 1] === 0) {
            imageStart = index + 2;
            break;
          }
        }
      } else {
        for (let index = descriptionStart; index < payload.length; index += 1) {
          if (payload[index] === 0) {
            imageStart = index + 1;
            break;
          }
        }
      }

      if (imageStart < 0 || imageStart >= payload.length) return null;
      const imageBytes = payload.slice(imageStart);
      const safeMime = /^image\/[a-z0-9.+-]+$/i.test(mime) ? mime : "image/jpeg";
      return new Blob([imageBytes], { type: safeMime });
    }

    cursor += 10 + frameSize;
  }

  return null;
}
