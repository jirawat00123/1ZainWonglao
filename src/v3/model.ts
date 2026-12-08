import {
  R4_GENERAL_TRUTH_CATEGORY_IDS,
  R4_GENERAL_DARE_CATEGORY_IDS,
  type TruthOrDareInteraction
} from "./games/r4TruthDareTypes";
import type { KingsCupInteraction } from "./games/r6KingsCupTypes";
import type { DeepTalkInteraction } from "./games/r7DeepTalkTypes";

// Games available for new V3 play / legacy migration.
export const ACTIVE_GAME_IDS = [
  "random-wheel",
  "never-have-i-ever",
  "most-likely-to",
  "truth-or-dare",
  "kings-cup",
  "deep-talk-couples"
] as const;

// Session IDs also include temporarily inactive legacy games so older local records remain readable.
export const SESSION_GAME_IDS = [
  ...ACTIVE_GAME_IDS,
  "reaction-test"
] as const;

export type GameId = (typeof SESSION_GAME_IDS)[number];
export type Difficulty = "basic" | "medium" | "high";
export type Language = "th" | "en";
export type LocalizedText = { th: string; en: string };
export type GameStatus = "setup" | "playing";
export type RandomWheelTheme = "carnival" | "casino" | "party";
export type RandomWheelMode = "general" | "adult";
export type PromptContentMode = "general" | "adult";
export type RandomWheelCategory =
  | "duel"
  | "quick-reflex"
  | "chaos-rule"
  | "neighbor-challenge"
  | "shot-penalty"
  | "luck-wildcard";

export interface RandomWheelInteraction {
  kind: "random-wheel";
  contentModelVersion: 2;
  phase: "idle" | "spinning" | "revealing" | "result";
  mode: RandomWheelMode;
  currentOutcomeId: string | null;
  currentCategoryId: RandomWheelCategory | null;
  rotation: number;
  spinFromRotation: number | null;
  spinStartedAt: string | null;
  spinDurationMs: number | null;
  revealStartedAt: string | null;
  wheelTheme: RandomWheelTheme;
}

export type GameInteractionState =
  | RandomWheelInteraction
  | { kind: "never-have-i-ever"; mode: PromptContentMode; phase: "ready" | "transitioning" | "displayed"; transitionStartedAt: string | null }
  | { kind: "most-likely-to"; mode: PromptContentMode; phase: "idle" | "entering" | "reading" | "countdown" | "point"; countdownValue: 3 | 2 | 1 | null; promptStartedAt: string | null; phaseStartedAt: string | null }
  | TruthOrDareInteraction
  | { kind: "reaction-test"; phase: "ready" | "waiting" | "signal" | "result"; signalStartedAt: string | null; resultPosition: { x: number; y: number } | null }
  | KingsCupInteraction
  | DeepTalkInteraction;

export interface GameSessionState {
  gameId: GameId;
  /** Content registry version used by G2/G3 and the G4 Truth or Dare pack. */
  contentPackVersion?: number;
  difficulty: Difficulty;
  status: GameStatus;
  selectedCategories: string[];
  currentContentId: string | null;
  currentContentSnapshot: LocalizedText | null;
  usedContentIds: string[];
  usedContentByPool: { truth: string[]; dare: string[] };
  cycleNumber: number;
  firstEntryAcknowledged: boolean;
  acknowledgedDifficulty: Difficulty | null;
  /** Set only after the separate 20+ adult-mode warning is confirmed. */
  adultModeAcknowledged: boolean;
  interaction: GameInteractionState;
  createdAt: string;
  updatedAt: string;
}

export interface PartySessionV3 {
  id: string;
  schemaVersion: 3;
  createdAt: string;
  updatedAt: string;
  activeGameId: GameId | null;
  games: Partial<Record<GameId, GameSessionState>>;
}

function createId(prefix: string): string {
  const value = typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
  return prefix + "-" + value;
}

export function createNewPartySession(): PartySessionV3 {
  const now = new Date().toISOString();
  return {
    id: createId("party-v3"),
    schemaVersion: 3,
    createdAt: now,
    updatedAt: now,
    activeGameId: null,
    games: {}
  };
}

export function createDefaultInteraction(gameId: GameId): GameInteractionState {
  switch (gameId) {
    case "random-wheel":
      return {
        kind: "random-wheel",
        contentModelVersion: 2,
        phase: "idle",
        mode: "general",
        currentOutcomeId: null,
        currentCategoryId: null,
        rotation: 0,
        spinFromRotation: null,
        spinStartedAt: null,
        spinDurationMs: null,
        revealStartedAt: null,
        wheelTheme: "carnival"
      };
    case "never-have-i-ever":
      return { kind: "never-have-i-ever", mode: "general", phase: "ready", transitionStartedAt: null };
    case "most-likely-to":
      return { kind: "most-likely-to", mode: "general", phase: "idle", countdownValue: null, promptStartedAt: null, phaseStartedAt: null };
    case "truth-or-dare":
      return {
        kind: "truth-or-dare",
        contentPackVersion: 2,
        mode: "general",
        playStyle: "random-mix",
        phase: "ready",
        activePool: null,
        exhaustedPools: [],
        remainingPool: null,
        selectedCategoriesByPool: {
          truth: [...R4_GENERAL_TRUTH_CATEGORY_IDS],
          dare: [...R4_GENERAL_DARE_CATEGORY_IDS]
        },
        mixContinuation: "balanced",
        truthCycle: 1,
        dareCycle: 1,
        currentCardSnapshot: null,
        revealStartedAt: null
      };
    case "reaction-test":
      return { kind: "reaction-test", phase: "ready", signalStartedAt: null, resultPosition: null };
    case "kings-cup":
      return {
        kind: "kings-cup",
        contentPackVersion: 1,
        mode: "general",
        phase: "deck-ready",
        deckOrder: [],
        drawnCardIds: [],
        currentCardId: null,
        currentCardSnapshot: null,
        kingCount: 0,
        questionMasterActive: false,
        finalKingPending: false,
        finalRoute: null,
        deckCycle: 1,
        transitionStartedAt: null
      };
    case "deep-talk-couples":
      return { kind: "deep-talk-couples", mode: "general", context: "open-to-all", depth: "getting-to-know-you", revealState: "hidden", adult18PlusAcknowledged: false };
  }
}

export function createDefaultGameState(gameId: GameId, difficulty: Difficulty): GameSessionState {
  const now = new Date().toISOString();
  return {
    gameId,
    contentPackVersion: gameId === "never-have-i-ever" || gameId === "most-likely-to" || gameId === "truth-or-dare" ? 2 : gameId === "kings-cup" || gameId === "deep-talk-couples" ? 1 : undefined,
    difficulty,
    status: "setup",
    selectedCategories: gameId === "never-have-i-ever"
      ? ["life-experiences", "love-relationships", "friends-social", "party-lifestyle", "funny-embarrassing", "secrets-personal-stories"]
      : gameId === "most-likely-to"
        ? ["personality", "everyday-behavior", "friends-social", "love-crushes", "funny-situations", "hypotheticals", "party"]
        : gameId === "deep-talk-couples"
          ? ["g9-general-getting-to-know-you", "g9-general-memories-experiences", "g9-general-identity-values", "g9-general-inner-feelings", "g9-general-love-relationships", "g9-general-trust-communication", "g9-general-past-learning", "g9-general-future-dreams", "g9-general-conflict-forgiveness", "g9-general-hypotheticals", "g9-general-romance-intimacy"]
          : [],
    currentContentId: null,
    currentContentSnapshot: null,
    usedContentIds: [],
    usedContentByPool: { truth: [], dare: [] },
    cycleNumber: 1,
    firstEntryAcknowledged: false,
    acknowledgedDifficulty: null,
    adultModeAcknowledged: false,
    interaction: createDefaultInteraction(gameId),
    createdAt: now,
    updatedAt: now
  };
}

export function isGameId(value: unknown): value is GameId {
  return typeof value === "string" && (SESSION_GAME_IDS as readonly string[]).includes(value);
}

export function isDifficulty(value: unknown): value is Difficulty {
  return value === "basic" || value === "medium" || value === "high";
}

export function localize(value: LocalizedText | null | undefined, language: Language): string {
  if (!value) return "";
  return value[language] || value.th || value.en;
}
