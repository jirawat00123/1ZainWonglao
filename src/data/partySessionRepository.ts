import type { GameRun } from "./gameEngine";

export interface ScoreLedgerEntry {
  id: string;
  gameId: string;
  participantId?: string;
  teamId?: string;
  rawScore: number;
  rankingPoints: number;
  createdAt: string;
}

export interface PartySession {
  id: string;
  createdAt: string;
  updatedAt: string;
  currentGame: GameRun | null;
  scoreLedger: ScoreLedgerEntry[];
  usedContentIds: Record<string, string[]>;
}

interface StoredPartySession extends PartySession {
  key: "active";
}

const DATABASE_NAME = "1zw-v2-party-data";
const DATABASE_VERSION = 1;
const SESSION_STORE = "partySessions";

let databasePromise: Promise<IDBDatabase> | null = null;

function createId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "party-" + Date.now() + "-" + Math.random().toString(36).slice(2);
}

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
      if (!database.objectStoreNames.contains(SESSION_STORE)) {
        database.createObjectStore(SESSION_STORE, { keyPath: "key" });
      }
    };
    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => database.close();
      resolve(database);
    };
    request.onerror = () => {
      databasePromise = null;
      reject(request.error ?? new Error("Could not open the party-session database."));
    };
    request.onblocked = () => {
      databasePromise = null;
      reject(new Error("The party-session database upgrade is blocked by another tab."));
    };
  });
  return databasePromise;
}

export async function loadPartySession(): Promise<PartySession | null> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(SESSION_STORE, "readonly");
    const request = transaction.objectStore(SESSION_STORE).get("active");
    request.onsuccess = () => {
      const record = request.result as StoredPartySession | undefined;
      if (!record) {
        resolve(null);
        return;
      }
      const { key: _key, ...session } = record;
      resolve(session);
    };
    request.onerror = () => reject(request.error ?? new Error("Could not load the party session."));
    transaction.onabort = () => reject(transaction.error ?? new Error("Party-session read was aborted."));
  });
}

export async function savePartySession(session: PartySession): Promise<void> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(SESSION_STORE, "readwrite");
    const record: StoredPartySession = {
      ...session,
      key: "active",
      updatedAt: new Date().toISOString()
    };
    transaction.objectStore(SESSION_STORE).put(record);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error("Could not save the party session."));
    transaction.onabort = () => reject(transaction.error ?? new Error("Party-session save was aborted."));
  });
}

export async function createNewPartySession(): Promise<PartySession> {
  const now = new Date().toISOString();
  const session: PartySession = {
    id: createId(),
    createdAt: now,
    updatedAt: now,
    currentGame: null,
    scoreLedger: [],
    usedContentIds: {}
  };
  await savePartySession(session);
  return session;
}

export async function loadOrCreatePartySession(): Promise<PartySession> {
  const saved = await loadPartySession();
  return saved ?? createNewPartySession();
}
