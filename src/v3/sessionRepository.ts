import { createDefaultGameState, createNewPartySession, type GameInteractionState, type GameSessionState, type PartySessionV3 } from "./model";
import { migrateLegacyPartySession } from "./migration";

interface StoredPartySession extends PartySessionV3 {
  key: "active";
}

interface LegacyBackup {
  id: string;
  source: "1zw-v2-party-data";
  backedUpAt: string;
  record: unknown;
}

const DATABASE_NAME = "1zw-v3-party-data";
const DATABASE_VERSION = 1;
const SESSION_STORE = "partySessions";
const LEGACY_BACKUP_STORE = "legacyBackups";
const LEGACY_DATABASE_NAME = "1zw-v2-party-data";
const LEGACY_SESSION_STORE = "partySessions";

let databasePromise: Promise<IDBDatabase> | null = null;
let initializationPromise: Promise<PartySessionV3> | null = null;
let writeQueue: Promise<void> = Promise.resolve();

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
      if (!database.objectStoreNames.contains(LEGACY_BACKUP_STORE)) {
        database.createObjectStore(LEGACY_BACKUP_STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => database.close();
      resolve(database);
    };
    request.onerror = () => {
      databasePromise = null;
      reject(request.error ?? new Error("Could not open the V3 party-session database."));
    };
    request.onblocked = () => {
      databasePromise = null;
      reject(new Error("The V3 party-session database is blocked by another tab."));
    };
  });
  return databasePromise;
}

function normalizeR3GameState(game: GameSessionState): GameSessionState {
  if (game.gameId === "never-have-i-ever") {
    const legacy = game.interaction as GameInteractionState & { cardState?: "front" | "revealed"; mode?: "general" | "adult"; phase?: string; transitionStartedAt?: string | null };
    const selectedCategories = game.selectedCategories?.length
      ? game.selectedCategories
      : ["life-experiences", "love-relationships", "friends-social", "party-lifestyle", "funny-embarrassing", "secrets-personal-stories"];
    const mode = legacy.mode === "adult" ? "adult" : "general";
    const needsContentReset = game.contentPackVersion !== 2;
    const normalized: GameSessionState = {
      ...game,
      contentPackVersion: 2,
      selectedCategories,
      adultModeAcknowledged: game.adultModeAcknowledged ?? false,
      interaction: {
        kind: "never-have-i-ever",
        mode,
        phase: needsContentReset ? "ready" : legacy.phase === "displayed" || legacy.cardState === "revealed" ? "displayed" : "ready",
        transitionStartedAt: needsContentReset ? null : legacy.transitionStartedAt ?? null
      }
    };
    if (!needsContentReset) return normalized;
    return {
      ...normalized,
      status: "setup",
      currentContentId: null,
      currentContentSnapshot: null,
      usedContentIds: [],
      cycleNumber: 1,
      firstEntryAcknowledged: false,
      acknowledgedDifficulty: null,
      updatedAt: new Date().toISOString()
    };
  }
  if (game.gameId === "most-likely-to") {
    const legacy = game.interaction as GameInteractionState & {
      mode?: "general" | "adult";
      phase?: string;
      countdownValue?: number | null;
      promptStartedAt?: string | null;
      phaseStartedAt?: string | null;
    };
    const selectedCategories = game.selectedCategories?.length
      ? game.selectedCategories
      : ["personality", "everyday-behavior", "friends-social", "love-crushes", "funny-situations", "hypotheticals", "party"];
    const legacyPhase = legacy.phase ?? "idle";
    const phase = legacyPhase === "complete" || legacyPhase === "point"
      ? "point"
      : legacyPhase === "countdown"
        ? "countdown"
        : legacyPhase === "prompt" || legacyPhase === "reading"
          ? "reading"
          : legacyPhase === "entering"
            ? "entering"
            : "idle";
    const mode = legacy.mode === "adult" ? "adult" : "general";
    const needsContentReset = game.contentPackVersion !== 2;
    const normalized: GameSessionState = {
      ...game,
      contentPackVersion: 2,
      selectedCategories,
      adultModeAcknowledged: game.adultModeAcknowledged ?? false,
      interaction: {
        kind: "most-likely-to",
        mode,
        phase: needsContentReset ? "idle" : phase,
        countdownValue: needsContentReset ? null : phase === "countdown"
          ? (legacy.countdownValue === 1 || legacy.countdownValue === 2 ? legacy.countdownValue : 3)
          : null,
        promptStartedAt: needsContentReset ? null : legacy.promptStartedAt ?? null,
        phaseStartedAt: needsContentReset ? null : legacy.phaseStartedAt ?? (phase === "reading" || phase === "countdown" ? legacy.promptStartedAt ?? null : null)
      }
    };
    if (!needsContentReset) return normalized;
    return {
      ...normalized,
      status: "setup",
      currentContentId: null,
      currentContentSnapshot: null,
      usedContentIds: [],
      cycleNumber: 1,
      firstEntryAcknowledged: false,
      acknowledgedDifficulty: null,
      updatedAt: new Date().toISOString()
    };
  }
  return game;
}

function normalizeR3Session(session: PartySessionV3): PartySessionV3 {
  const games = { ...session.games };
  for (const gameId of Object.keys(games) as (keyof typeof games)[]) {
    const game = games[gameId];
    if (game && game.adultModeAcknowledged === undefined) {
      games[gameId] = { ...game, adultModeAcknowledged: false };
    }
  }
  for (const gameId of ["never-have-i-ever", "most-likely-to"] as const) {
    const game = games[gameId];
    if (game) games[gameId] = normalizeR3GameState(game);
  }
  return { ...session, games };
}

async function readStoredSession(): Promise<PartySessionV3 | null> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(SESSION_STORE, "readonly");
    const request = transaction.objectStore(SESSION_STORE).get("active");
    request.onsuccess = () => {
      const record = request.result as StoredPartySession | undefined;
      if (!record || record.schemaVersion !== 3 || !record.id || !record.games) {
        resolve(null);
        return;
      }
      const { key: _key, ...session } = record;
      resolve(normalizeR3Session(session));
    };
    request.onerror = () => reject(request.error ?? new Error("Could not read the saved V3 session."));
    transaction.onabort = () => reject(transaction.error ?? new Error("The V3 session read was aborted."));
  });
}

async function readLegacySession(): Promise<unknown | null> {
  if (typeof indexedDB === "undefined" || typeof indexedDB.databases !== "function") return null;

  let databaseNames: IDBDatabaseInfo[];
  try {
    databaseNames = await indexedDB.databases();
  } catch {
    return null;
  }
  if (!databaseNames.some((item) => item.name === LEGACY_DATABASE_NAME)) return null;

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(LEGACY_DATABASE_NAME, 1);
    request.onsuccess = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(LEGACY_SESSION_STORE)) {
        database.close();
        resolve(null);
        return;
      }
      const transaction = database.transaction(LEGACY_SESSION_STORE, "readonly");
      const readRequest = transaction.objectStore(LEGACY_SESSION_STORE).get("active");
      readRequest.onsuccess = () => {
        database.close();
        resolve(readRequest.result ?? null);
      };
      readRequest.onerror = () => {
        database.close();
        reject(readRequest.error ?? new Error("Could not inspect the legacy V2 session."));
      };
      transaction.onabort = () => {
        database.close();
        reject(transaction.error ?? new Error("The legacy V2 session read was aborted."));
      };
    };
    request.onerror = () => reject(request.error ?? new Error("Could not open the legacy V2 database."));
    request.onblocked = () => reject(new Error("The legacy V2 database is currently blocked."));
  });
}

async function writeInitialSession(session: PartySessionV3, legacyRecord: unknown | null): Promise<void> {
  const database = await openDatabase();
  const stores = legacyRecord === null ? [SESSION_STORE] : [SESSION_STORE, LEGACY_BACKUP_STORE];
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(stores, "readwrite");
    const stored: StoredPartySession = { ...session, key: "active" };
    transaction.objectStore(SESSION_STORE).put(stored);
    if (legacyRecord !== null) {
      const legacyId = typeof legacyRecord === "object" && legacyRecord !== null
        && "id" in legacyRecord && typeof legacyRecord.id === "string"
        ? legacyRecord.id
        : "unknown";
      const backup: LegacyBackup = {
        id: `v2-active-${legacyId}`,
        source: LEGACY_DATABASE_NAME,
        backedUpAt: new Date().toISOString(),
        record: legacyRecord
      };
      transaction.objectStore(LEGACY_BACKUP_STORE).put(backup);
    }
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error("Could not initialize the V3 session."));
    transaction.onabort = () => reject(transaction.error ?? new Error("V3 session initialization was aborted."));
  });
}

export async function savePartySession(session: PartySessionV3): Promise<void> {
  const database = await openDatabase();
  const nextWrite = writeQueue.catch(() => undefined).then(() => new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(SESSION_STORE, "readwrite");
    const stored: StoredPartySession = {
      ...session,
      updatedAt: new Date().toISOString(),
      key: "active"
    };
    transaction.objectStore(SESSION_STORE).put(stored);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error("Could not save the V3 session."));
    transaction.onabort = () => reject(transaction.error ?? new Error("V3 session save was aborted."));
  }));
  writeQueue = nextWrite;
  return nextWrite;
}

export async function createNewPartySessionAndSave(): Promise<PartySessionV3> {
  const session = createNewPartySession();
  await savePartySession(session);
  return session;
}

function resetLegacyRandomWheelState(session: PartySessionV3): PartySessionV3 {
  const savedGame = session.games["random-wheel"];
  if (!savedGame) return session;

  const interaction = savedGame.interaction;
  if (
    interaction.kind === "random-wheel"
    && "contentModelVersion" in interaction
    && interaction.contentModelVersion === 2
  ) {
    return session;
  }

  const resetGame = createDefaultGameState("random-wheel", savedGame.difficulty);
  return {
    ...session,
    updatedAt: new Date().toISOString(),
    games: {
      ...session.games,
      "random-wheel": resetGame
    }
  };
}

export function loadOrCreatePartySession(): Promise<PartySessionV3> {
  if (initializationPromise) return initializationPromise;
  initializationPromise = (async () => {
    const existing = await readStoredSession();
    if (existing) {
      const migrated = resetLegacyRandomWheelState(existing);
      if (migrated !== existing) {
        // Only the incompatible G1 state is reset. All other games and the
        // surrounding Party Session are preserved byte-for-byte.
        await savePartySession(migrated);
      }
      return migrated;
    }

    const legacyRecord = await readLegacySession();
    const migrated = migrateLegacyPartySession(legacyRecord);
    const initial = migrated ?? createNewPartySession();
    await writeInitialSession(initial, legacyRecord);
    return initial;
  })().catch((error: unknown) => {
    initializationPromise = null;
    throw error;
  });
  return initializationPromise;
}
