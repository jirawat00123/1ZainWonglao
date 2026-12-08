import { createDefaultGameState, createNewPartySession, type GameInteractionState, type GameSessionState, type PartySessionV3 } from "./model";
import { migrateLegacyPartySession } from "./migration";
import { R4_CONTENT_PACK_VERSION, R4_TRUTH_OR_DARE_CONTENT } from "./games/r4TruthDareContent";
import { R4_CATEGORY_CATALOG, type R4GamePhase, type R4Mode, type R4PlayStyle, type R4Pool, type TruthOrDareInteraction } from "./games/r4TruthDareTypes";
import { R6_CONTENT_PACK_VERSION, getR6CardById } from "./games/r6KingsCupContent";
import { isValidR6Deck } from "./games/r6KingsCupEngine";
import type { KingsCupInteraction, R6Mode, R6Phase } from "./games/r6KingsCupTypes";
import { R7_CATEGORY_CATALOG, R7_CONTENT_PACK_VERSION } from "./games/r7DeepTalkTypes";
import type { DeepTalkInteraction, R7Context, R7Depth } from "./games/r7DeepTalkTypes";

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


export function normalizeR4GameState(game: GameSessionState): GameSessionState {
  if (game.gameId !== "truth-or-dare") return game;

  const legacy = game.interaction as unknown as Partial<TruthOrDareInteraction>;
  const legacyMode = (game.interaction as unknown as { mode?: unknown }).mode;
  const mode: R4Mode = legacyMode === "adult" ? "adult" : "general";
  const playStyle: R4PlayStyle =
    legacy.playStyle === "truth-only" || legacy.playStyle === "dare-only" || legacy.playStyle === "random-mix"
      ? legacy.playStyle
      : legacyMode === "truth-only" || legacyMode === "dare-only" || legacyMode === "random-mix"
        ? legacyMode
        : "random-mix";

  const defaults = createDefaultGameState("truth-or-dare", game.difficulty);
  const defaultInteraction = defaults.interaction as TruthOrDareInteraction;
  const allowedTruth = new Set(R4_CATEGORY_CATALOG.general.truth.map((item) => item.id));
  const allowedDare = new Set(R4_CATEGORY_CATALOG.general.dare.map((item) => item.id));
  const normalizeCategories = (value: unknown, allowed: Set<string>, fallback: string[]) => {
    if (!Array.isArray(value)) return [...fallback];
    const valid = [...new Set(value.filter((item): item is string => typeof item === "string" && allowed.has(item)))];
    return valid.length ? valid : [...fallback];
  };

  const legacySelections = legacy.selectedCategoriesByPool;
  const selectedCategoriesByPool = {
    truth: normalizeCategories(legacySelections?.truth, allowedTruth, defaultInteraction.selectedCategoriesByPool.truth),
    dare: normalizeCategories(legacySelections?.dare, allowedDare, defaultInteraction.selectedCategoriesByPool.dare)
  };

  const currentCardSnapshot = legacy.currentCardSnapshot && typeof legacy.currentCardSnapshot === "object"
    ? legacy.currentCardSnapshot as TruthOrDareInteraction["currentCardSnapshot"]
    : null;
  const validCurrentCard = currentCardSnapshot !== null
    && currentCardSnapshot.mode === mode
    && currentCardSnapshot.difficulty === game.difficulty
    && R4_TRUTH_OR_DARE_CONTENT.some((record) => record.id === currentCardSnapshot.id
      && record.mode === mode && record.pool === currentCardSnapshot.pool
      && record.difficulty === game.difficulty);

  const compatible = game.contentPackVersion === R4_CONTENT_PACK_VERSION
    && legacy.kind === "truth-or-dare";
  const validPhase = legacy.phase === "ready" || legacy.phase === "revealing"
    || legacy.phase === "displayed" || legacy.phase === "pool-exhausted";
  const validPool = (value: unknown): value is R4Pool => value === "truth" || value === "dare";
  const exhaustedPools = Array.isArray(legacy.exhaustedPools)
    ? legacy.exhaustedPools.filter(validPool)
    : [];
  const used = game.usedContentByPool && typeof game.usedContentByPool === "object"
    ? game.usedContentByPool
    : { truth: [], dare: [] };
  const usedContentByPool = {
    truth: Array.isArray(used.truth) ? [...new Set(used.truth.filter((id): id is string => typeof id === "string"))] : [],
    dare: Array.isArray(used.dare) ? [...new Set(used.dare.filter((id): id is string => typeof id === "string"))] : []
  };

  const normalizedInteraction: TruthOrDareInteraction = {
    ...defaultInteraction,
    ...(legacy as Partial<TruthOrDareInteraction>),
    kind: "truth-or-dare",
    contentPackVersion: R4_CONTENT_PACK_VERSION,
    mode,
    playStyle,
    phase: compatible && validPhase && (legacy.phase === "ready" || validCurrentCard || legacy.phase === "pool-exhausted")
      ? legacy.phase as R4GamePhase
      : "ready",
    activePool: validPool(legacy.activePool) ? legacy.activePool : null,
    exhaustedPools: compatible ? exhaustedPools : [],
    remainingPool: validPool(legacy.remainingPool) ? legacy.remainingPool : null,
    selectedCategoriesByPool,
    mixContinuation: legacy.mixContinuation === "balanced" || legacy.mixContinuation === "truth-only" || legacy.mixContinuation === "dare-only"
      ? legacy.mixContinuation
      : playStyle === "random-mix" ? "balanced" : null,
    truthCycle: Number.isInteger(legacy.truthCycle) && (legacy.truthCycle ?? 0) > 0 ? legacy.truthCycle as number : 1,
    dareCycle: Number.isInteger(legacy.dareCycle) && (legacy.dareCycle ?? 0) > 0 ? legacy.dareCycle as number : 1,
    currentCardSnapshot: compatible && validCurrentCard ? currentCardSnapshot : null,
    revealStartedAt: compatible && typeof legacy.revealStartedAt === "string" ? legacy.revealStartedAt : null
  };

  const adultModeAcknowledged = mode === "adult" && game.adultModeAcknowledged === true;
  if (compatible) {
    const needsSafetyReset = mode === "adult" && !adultModeAcknowledged;
    return {
      ...game,
      contentPackVersion: R4_CONTENT_PACK_VERSION,
      adultModeAcknowledged,
      currentContentId: needsSafetyReset ? null : validCurrentCard && currentCardSnapshot ? currentCardSnapshot.id : null,
      currentContentSnapshot: needsSafetyReset ? null : validCurrentCard && currentCardSnapshot?.pool === "truth" ? currentCardSnapshot.prompt : null,
      usedContentByPool,
      interaction: needsSafetyReset
        ? { ...normalizedInteraction, phase: "ready", activePool: null, exhaustedPools: [], remainingPool: null, currentCardSnapshot: null, revealStartedAt: null }
        : normalizedInteraction,
      status: needsSafetyReset ? "setup" : game.status,
      firstEntryAcknowledged: needsSafetyReset ? false : game.firstEntryAcknowledged,
      acknowledgedDifficulty: needsSafetyReset ? null : game.acknowledgedDifficulty
    };
  }

  // The R4 pack changed incompatibly. Reset only G4 content history and card state.
  return {
    ...game,
    contentPackVersion: R4_CONTENT_PACK_VERSION,
    status: "setup",
    adultModeAcknowledged,
    currentContentId: null,
    currentContentSnapshot: null,
    usedContentIds: [],
    usedContentByPool: { truth: [], dare: [] },
    cycleNumber: 1,
    firstEntryAcknowledged: false,
    acknowledgedDifficulty: null,
    interaction: {
      ...defaultInteraction,
      mode,
      playStyle,
      selectedCategoriesByPool,
      mixContinuation: playStyle === "random-mix" ? "balanced" : null
    },
    updatedAt: new Date().toISOString()
  };
}


export function normalizeR6GameState(game: GameSessionState): GameSessionState {
  if (game.gameId !== "kings-cup") return game;

  const legacy = game.interaction as unknown as Partial<KingsCupInteraction>;
  const mode: R6Mode = legacy.mode === "adult" ? "adult" : "general";
  const defaults = createDefaultGameState("kings-cup", game.difficulty);
  const defaultInteraction = defaults.interaction as KingsCupInteraction;
  const compatible = game.contentPackVersion === R6_CONTENT_PACK_VERSION && legacy.kind === "kings-cup";
  const adultModeAcknowledged = mode === "adult" && game.adultModeAcknowledged === true;

  const resetState = (): GameSessionState => ({
    ...game,
    contentPackVersion: R6_CONTENT_PACK_VERSION,
    status: "setup",
    adultModeAcknowledged,
    currentContentId: null,
    currentContentSnapshot: null,
    usedContentIds: [],
    usedContentByPool: { truth: [], dare: [] },
    cycleNumber: 1,
    firstEntryAcknowledged: false,
    acknowledgedDifficulty: null,
    interaction: { ...defaultInteraction, mode, deckCycle: Math.max(1, Number(legacy.deckCycle) || 1) },
    updatedAt: new Date().toISOString()
  });

  if (!compatible) return resetState();

  // Adult card text must not survive normalization without the 20+ acknowledgement.
  if (mode === "adult" && !adultModeAcknowledged) return resetState();

  const deckOrder = Array.isArray(legacy.deckOrder) ? legacy.deckOrder.filter((id): id is string => typeof id === "string") : [];
  if (deckOrder.length === 0) {
    return {
      ...game,
      contentPackVersion: R6_CONTENT_PACK_VERSION,
      status: "setup",
      adultModeAcknowledged,
      currentContentId: null,
      currentContentSnapshot: null,
      usedContentIds: [],
      firstEntryAcknowledged: false,
      acknowledgedDifficulty: null,
      interaction: { ...defaultInteraction, mode, deckCycle: Number.isInteger(legacy.deckCycle) && (legacy.deckCycle ?? 0) > 0 ? legacy.deckCycle as number : 1 }
    };
  }

  const deckValid = isValidR6Deck(deckOrder, mode, game.difficulty);
  const drawnCardIds = Array.isArray(legacy.drawnCardIds) ? legacy.drawnCardIds.filter((id): id is string => typeof id === "string") : [];
  const validDrawHistory = drawnCardIds.length <= 52
    && new Set(drawnCardIds).size === drawnCardIds.length
    && drawnCardIds.every((id, index) => deckOrder[index] === id);
  const currentCardId = typeof legacy.currentCardId === "string" ? legacy.currentCardId : null;
  const expectedCurrentId = drawnCardIds.length > 0 ? drawnCardIds[drawnCardIds.length - 1] : null;
  const currentCard = currentCardId ? getR6CardById(currentCardId) : null;
  const derivedKingCount = drawnCardIds.reduce((count, id) => count + (getR6CardById(id)?.rank === "K" ? 1 : 0), 0);
  const questionMasterActive = drawnCardIds.some((id) => getR6CardById(id)?.rank === "Q");
  const finalRoute = legacy.finalRoute === "kings-cup" || legacy.finalRoute === "final-challenge" ? legacy.finalRoute : null;
  const allowedPhases: R6Phase[] = ["deck-ready", "shuffling", "revealing", "card-revealed", "final-king", "deck-complete"];
  const phase = allowedPhases.includes(legacy.phase as R6Phase) ? legacy.phase as R6Phase : "deck-ready";
  const currentIsValid = currentCard !== null
    && currentCard.cardId === currentCardId
    && currentCard.packId === "r6-" + mode + "-" + game.difficulty
    && currentCard.mode === mode
    && currentCard.difficulty === game.difficulty;
  const historyIsValid = deckValid
    && validDrawHistory
    && (drawnCardIds.length === 0 ? currentCardId === null : currentCardId === expectedCurrentId && currentIsValid);
  const finalStateIsValid = phase !== "final-king" || (derivedKingCount === 4 && currentCard?.rank === "K" && finalRoute === null);
  const completeStateIsValid = phase !== "deck-complete" || (derivedKingCount === 4 && currentCard?.rank === "K");
  const emptyStateIsValid = phase !== "deck-ready" || drawnCardIds.length === 0;

  if (!historyIsValid || !finalStateIsValid || !completeStateIsValid || !emptyStateIsValid) return resetState();

  const finalKingPending = phase === "revealing" && derivedKingCount === 4 && currentCard?.rank === "K";
  const normalizedPhase: R6Phase = derivedKingCount === 4 && currentCard?.rank === "K" && phase === "card-revealed"
    ? "final-king"
    : phase;
  const currentSnapshot = currentCard ? {
    cardId: currentCard.cardId,
    packId: currentCard.packId,
    mode: currentCard.mode,
    difficulty: currentCard.difficulty,
    rank: currentCard.rank,
    suit: currentCard.suit,
    contentKey: currentCard.contentKey,
    archetype: currentCard.archetype,
    title: currentCard.title,
    instruction: currentCard.instruction,
    consentNote: currentCard.consentNote,
    finalChallenge: currentCard.finalChallenge
  } : null;

  return {
    ...game,
    contentPackVersion: R6_CONTENT_PACK_VERSION,
    adultModeAcknowledged,
    currentContentId: currentCardId,
    currentContentSnapshot: currentCard?.instruction ?? null,
    interaction: {
      ...defaultInteraction,
      ...legacy,
      kind: "kings-cup",
      contentPackVersion: R6_CONTENT_PACK_VERSION,
      mode,
      phase: normalizedPhase,
      deckOrder,
      drawnCardIds,
      currentCardId,
      currentCardSnapshot: currentSnapshot,
      kingCount: derivedKingCount,
      questionMasterActive,
      finalKingPending,
      finalRoute,
      deckCycle: Number.isInteger(legacy.deckCycle) && (legacy.deckCycle ?? 0) > 0 ? legacy.deckCycle as number : 1,
      transitionStartedAt: typeof legacy.transitionStartedAt === "string" ? legacy.transitionStartedAt : null
    },
    status: game.status,
    firstEntryAcknowledged: mode === "adult" && !adultModeAcknowledged ? false : game.firstEntryAcknowledged
  };
}


export function normalizeR7GameState(game: GameSessionState): GameSessionState {
  if (game.gameId !== "deep-talk-couples") return game;

  const legacy = game.interaction as Partial<DeepTalkInteraction>;
  const mode = legacy.mode === "adult" ? "adult" : "general";
  const defaults = createDefaultGameState("deep-talk-couples", game.difficulty);
  const defaultInteraction = defaults.interaction as DeepTalkInteraction;
  const validContexts: R7Context[] = ["couples", "dating", "friends", "friend-group", "open-to-all"];
  const validDepths: R7Depth[] = ["getting-to-know-you", "reflective", "deep", "intimate"];
  const context = validContexts.includes(legacy.context as R7Context) ? legacy.context as R7Context : defaultInteraction.context;
  const depth = validDepths.includes(legacy.depth as R7Depth) ? legacy.depth as R7Depth : defaultInteraction.depth;
  const allowed = new Set(R7_CATEGORY_CATALOG[mode].map((item) => item.id));
  const selectedCategories = Array.isArray(game.selectedCategories)
    ? game.selectedCategories.filter((id) => allowed.has(id))
    : [];
  const compatible = game.contentPackVersion === R7_CONTENT_PACK_VERSION && legacy.kind === "deep-talk-couples";
  const modeAcknowledged = mode === "adult" && game.adultModeAcknowledged === true;
  const fallbackCategories = mode === "adult"
    ? R7_CATEGORY_CATALOG.adult.filter((item) => item.id !== "g9-adult-18-plus").map((item) => item.id)
    : [...defaults.selectedCategories];
  const normalizedCategories = selectedCategories.length ? selectedCategories : fallbackCategories;
  const normalizedInteraction: DeepTalkInteraction = {
    kind: "deep-talk-couples",
    mode,
    context,
    depth,
    revealState: compatible && (legacy.revealState === "revealed" || legacy.revealState === "pool-exhausted")
      ? legacy.revealState
      : "hidden",
    adult18PlusAcknowledged: compatible
      && mode === "adult"
      && normalizedCategories.includes("g9-adult-18-plus")
      && legacy.adult18PlusAcknowledged === true
  };
  const normalized: GameSessionState = {
    ...game,
    contentPackVersion: R7_CONTENT_PACK_VERSION,
    selectedCategories: normalizedCategories,
    adultModeAcknowledged: modeAcknowledged,
    interaction: normalizedInteraction
  };
  if (compatible && (mode !== "adult" || modeAcknowledged)) {
    const categoriesAlreadyNormalized = Array.isArray(game.selectedCategories)
      && game.selectedCategories.length === normalizedCategories.length
      && game.selectedCategories.every((id, index) => id === normalizedCategories[index]);
    const interactionAlreadyNormalized = legacy.mode === mode
      && legacy.context === context
      && legacy.depth === depth
      && legacy.revealState === normalizedInteraction.revealState
      && legacy.adult18PlusAcknowledged === normalizedInteraction.adult18PlusAcknowledged;
    if (categoriesAlreadyNormalized && interactionAlreadyNormalized && game.adultModeAcknowledged === modeAcknowledged) {
      return game;
    }
    return normalized;
  }
  return {
    ...normalized,
    status: "setup",
    currentContentId: null,
    currentContentSnapshot: null,
    usedContentIds: [],
    cycleNumber: 1,
    firstEntryAcknowledged: false,
    acknowledgedDifficulty: null,
    adultModeAcknowledged: false,
    interaction: { ...normalizedInteraction, revealState: "hidden", adult18PlusAcknowledged: false },
    updatedAt: new Date().toISOString()
  };
}

export function normalizePartySession(session: PartySessionV3): PartySessionV3 {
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
  const truthOrDare = games["truth-or-dare"];
  if (truthOrDare) games["truth-or-dare"] = normalizeR4GameState(truthOrDare);
  const kingsCup = games["kings-cup"];
  if (kingsCup) games["kings-cup"] = normalizeR6GameState(kingsCup);
  const deepTalk = games["deep-talk-couples"];
  if (deepTalk) games["deep-talk-couples"] = normalizeR7GameState(deepTalk);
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
      resolve(normalizePartySession(session));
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
