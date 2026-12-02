export interface Player {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

const DATABASE_NAME = "1zw-v2-local-data";
const DATABASE_VERSION = 1;
const PLAYER_STORE = "players";

interface StoredPlayer extends Player {
  sortOrder: number;
}

let databasePromise: Promise<IDBDatabase> | null = null;

function openDatabase(): Promise<IDBDatabase> {
  if (databasePromise) return databasePromise;
  databasePromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is not available in this browser."));
      return;
    }
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(PLAYER_STORE)) {
        database.createObjectStore(PLAYER_STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      databasePromise = null;
      reject(request.error ?? new Error("Could not open local database."));
    };
    request.onblocked = () => {
      databasePromise = null;
      reject(new Error("The local database upgrade is blocked by another tab."));
    };
  });
  return databasePromise;
}

export function createPlayer(name: string): Player {
  const now = new Date().toISOString();
  const uniqueId = typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "player-" + Date.now() + "-" + Math.random().toString(36).slice(2);
  return { id: uniqueId, name, createdAt: now, updatedAt: now };
}

export async function loadPlayers(): Promise<Player[]> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(PLAYER_STORE, "readonly");
    const request = transaction.objectStore(PLAYER_STORE).getAll();
    request.onsuccess = () => {
      const records = request.result as StoredPlayer[];
      records.sort((a, b) => a.sortOrder - b.sortOrder);
      resolve(records.map(({ sortOrder: _sortOrder, ...player }) => player));
    };
    request.onerror = () => reject(request.error ?? new Error("Could not load players."));
    transaction.onabort = () => reject(transaction.error ?? new Error("Player read was aborted."));
  });
}

export async function savePlayers(players: Player[]): Promise<void> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(PLAYER_STORE, "readwrite");
    const store = transaction.objectStore(PLAYER_STORE);
    store.clear();
    players.forEach((player, index) => {
      store.put({
        ...player,
        updatedAt: new Date().toISOString(),
        sortOrder: index
      } satisfies StoredPlayer);
    });
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error("Could not save players."));
    transaction.onabort = () => reject(transaction.error ?? new Error("Player save was aborted."));
  });
}
