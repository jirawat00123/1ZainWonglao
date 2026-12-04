import type { MusicGenre, MusicPlaylist } from "./preferences";

export interface StoredLocalAudioTrack {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  lastModified: number;
  addedAt: number;
  genre: MusicGenre;
  playlist: MusicPlaylist;
  blob: Blob;
}

const DATABASE_NAME = "1zw-v3-local-audio";
const DATABASE_VERSION = 1;
const TRACK_STORE = "tracks";
export const MAX_LOCAL_AUDIO_FILE_BYTES = 100 * 1024 * 1024;
const SUPPORTED_EXTENSIONS = [".mp3", ".m4a", ".aac", ".wav", ".ogg", ".opus"];

let databasePromise: Promise<IDBDatabase> | null = null;

function makeTrackId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "audio-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
}

function openDatabase(): Promise<IDBDatabase> {
  if (databasePromise) return databasePromise;
  databasePromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("Local audio storage is unavailable in this browser."));
      return;
    }
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(TRACK_STORE)) {
        database.createObjectStore(TRACK_STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => database.close();
      resolve(database);
    };
    request.onerror = () => {
      databasePromise = null;
      reject(request.error ?? new Error("Could not open local audio storage."));
    };
    request.onblocked = () => {
      databasePromise = null;
      reject(new Error("Local audio storage is blocked by another tab."));
    };
  });
  return databasePromise;
}

function validateAudioFile(file: File): void {
  const extension = file.name.toLowerCase().slice(file.name.lastIndexOf("."));
  const hasSupportedType = file.type.startsWith("audio/");
  if (!hasSupportedType && !SUPPORTED_EXTENSIONS.includes(extension)) {
    throw new Error(`"${file.name}" is not a supported audio file. Choose MP3, M4A, AAC, WAV, OGG, or OPUS.`);
  }
  if (file.size <= 0) {
    throw new Error(`"${file.name}" is empty.`);
  }
  if (file.size > MAX_LOCAL_AUDIO_FILE_BYTES) {
    throw new Error(`"${file.name}" is larger than 100 MB. Please choose a smaller file.`);
  }
}

export async function saveLocalAudioFiles(
  files: File[],
  genre: MusicGenre,
  playlist: MusicPlaylist
): Promise<number> {
  if (files.length === 0) return 0;
  files.forEach(validateAudioFile);

  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(TRACK_STORE, "readwrite");
    const store = transaction.objectStore(TRACK_STORE);
    const addedAt = Date.now();

    files.forEach((file, index) => {
      const record: StoredLocalAudioTrack = {
        id: makeTrackId(),
        name: file.name,
        mimeType: file.type || "application/octet-stream",
        size: file.size,
        lastModified: file.lastModified,
        addedAt: addedAt + index,
        genre,
        playlist,
        blob: file
      };
      store.put(record);
    });

    transaction.oncomplete = () => resolve(files.length);
    transaction.onerror = () => reject(transaction.error ?? new Error("Could not save the selected audio files."));
    transaction.onabort = () => reject(transaction.error ?? new Error("Saving local audio was aborted. Check the browser's available storage."));
  });
}

export async function listLocalAudioTracks(): Promise<StoredLocalAudioTrack[]> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(TRACK_STORE, "readonly");
    const request = transaction.objectStore(TRACK_STORE).getAll();
    request.onsuccess = () => {
      const tracks = (request.result as StoredLocalAudioTrack[])
        .sort((a, b) => a.addedAt - b.addedAt);
      resolve(tracks);
    };
    request.onerror = () => reject(request.error ?? new Error("Could not list local audio files."));
    transaction.onabort = () => reject(transaction.error ?? new Error("Reading local audio was aborted."));
  });
}

export async function deleteLocalAudioTrack(trackId: string): Promise<void> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(TRACK_STORE, "readwrite");
    transaction.objectStore(TRACK_STORE).delete(trackId);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error("Could not remove the local audio file."));
    transaction.onabort = () => reject(transaction.error ?? new Error("Removing the local audio file was aborted."));
  });
}
