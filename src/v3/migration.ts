import {
  ACTIVE_GAME_IDS,
  createDefaultGameState,
  createNewPartySession,
  isDifficulty,
  isGameId,
  type GameId,
  type LocalizedText,
  type PartySessionV3
} from "./model";

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readLocalizedText(value: unknown): LocalizedText | null {
  if (!isRecord(value) || typeof value.th !== "string" || typeof value.en !== "string") return null;
  return { th: value.th, en: value.en };
}

function readStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function readTimestamp(value: unknown, fallback: string): string {
  return typeof value === "string" && !Number.isNaN(Date.parse(value)) ? value : fallback;
}

/**
 * Converts only data that still has a clear V3 meaning. The legacy object is
 * returned separately to the repository for backup; this function never writes
 * to, deletes, or mutates the V2 database.
 */
export function migrateLegacyPartySession(legacy: unknown): PartySessionV3 | null {
  if (!isRecord(legacy)) return null;

  const session = createNewPartySession();
  const now = new Date().toISOString();
  session.id = typeof legacy.id === "string" ? `migrated-${legacy.id}` : session.id;
  session.createdAt = readTimestamp(legacy.createdAt, now);
  session.updatedAt = now;

  const oldHistory = isRecord(legacy.usedContentIds) ? legacy.usedContentIds : {};
  for (const gameId of ACTIVE_GAME_IDS) {
    const history = gameId === "random-wheel" || gameId === "truth-or-dare"
      ? []
      : readStringArray(oldHistory[gameId]);
    if (history.length > 0) {
      const state = createDefaultGameState(gameId, "basic");
      state.usedContentIds = [...new Set(history)];
      session.games[gameId] = state;
    }
  }

  const oldRun = isRecord(legacy.currentGame) ? legacy.currentGame : null;
  if (oldRun && isGameId(oldRun.gameId)) {
    const gameId: GameId = oldRun.gameId;
    const difficulty = isDifficulty(oldRun.difficulty) ? oldRun.difficulty : "basic";
    const currentState = session.games[gameId] ?? createDefaultGameState(gameId, difficulty);
    currentState.difficulty = difficulty;
    currentState.firstEntryAcknowledged = false;
    currentState.acknowledgedDifficulty = null;

    const gameplay = isRecord(oldRun.gameplay) ? oldRun.gameplay : null;
    const snapshot = gameplay ? readLocalizedText(gameplay.currentContent) : null;
    const contentId = gameplay && typeof gameplay.currentContentId === "string"
      ? gameplay.currentContentId
      : null;

    // V2 wheel results targeted a person or a team, not a V3 command.
    // Keep G1 at its pre-spin state instead of inventing a command result.
    if (gameId === "random-wheel") {
      currentState.currentContentId = null;
      currentState.currentContentSnapshot = null;
      currentState.usedContentIds = [];
    } else if (snapshot && contentId) {
      currentState.currentContentId = contentId;
      currentState.currentContentSnapshot = snapshot;
    }

    currentState.interaction = createDefaultGameState(gameId, difficulty).interaction;
    currentState.status = "setup";
    currentState.updatedAt = now;
    session.games[gameId] = currentState;
    session.activeGameId = gameId;
  }

  // Disabled legacy games are deliberately excluded from the V3 active session.
  if (session.activeGameId && !ACTIVE_GAME_IDS.some((activeGameId) => activeGameId === session.activeGameId)) {
    session.activeGameId = null;
  }

  return session;
}
