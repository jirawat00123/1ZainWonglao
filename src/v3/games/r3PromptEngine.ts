import type { Difficulty, PromptContentMode } from "../model";
import {
  getR3PromptPool,
  type R3PromptRecord
} from "./r3PromptContent";

export type R3PromptGameId = "never-have-i-ever" | "most-likely-to";

export function getRandomIndex(length: number): number {
  if (!Number.isInteger(length) || length <= 0) {
    throw new RangeError("Prompt selection requires a positive pool size.");
  }
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const range = 0x1_0000_0000;
    const limit = Math.floor(range / length) * length;
    const sample = new Uint32Array(1);
    let value = 0;
    do {
      crypto.getRandomValues(sample);
      value = sample[0] ?? 0;
    } while (value >= limit);
    return value % length;
  }
  return Math.floor(Math.random() * length);
}

export function drawNextR3Prompt(
  gameId: R3PromptGameId,
  mode: PromptContentMode,
  difficulty: Difficulty,
  selectedCategories: string[],
  usedContentIds: string[],
  randomIndex: (length: number) => number = getRandomIndex
): R3PromptRecord | null {
  const used = new Set(usedContentIds);
  const eligible = getR3PromptPool(gameId, mode, difficulty, selectedCategories)
    .filter((record) => !used.has(record.id));
  if (eligible.length === 0) return null;
  const index = randomIndex(eligible.length);
  if (!Number.isInteger(index) || index < 0 || index >= eligible.length) {
    throw new RangeError("Random source returned an invalid prompt index.");
  }
  return eligible[index] ?? null;
}

export interface G3TimedPhaseSnapshot {
  phase: "reading" | "countdown" | "point";
  countdownValue: 3 | 2 | 1 | null;
  phaseStartedAt: string | null;
  remainingMs: number;
}

/**
 * Resolves persisted G3 timing from wall-clock timestamps. Reading is 5s,
 * countdown is 3s (3/2/1), and POINT remains until the user presses Next.
 */
export function resolveG3TimedPhase(
  phase: "reading" | "countdown" | "point",
  phaseStartedAt: string | null,
  nowMs = Date.now()
): G3TimedPhaseSnapshot {
  if (phase === "point") {
    return { phase: "point", countdownValue: null, phaseStartedAt: null, remainingMs: 0 };
  }
  const parsed = phaseStartedAt ? Date.parse(phaseStartedAt) : Number.NaN;
  const startedAt = Number.isFinite(parsed) ? parsed : nowMs;
  const elapsed = Math.max(0, nowMs - startedAt);

  if (phase === "reading") {
    if (elapsed < 5_000) {
      return {
        phase: "reading",
        countdownValue: null,
        phaseStartedAt: new Date(startedAt).toISOString(),
        remainingMs: 5_000 - elapsed
      };
    }
    const countdownStart = startedAt + 5_000;
    const countdownElapsed = nowMs - countdownStart;
    if (countdownElapsed >= 3_000) {
      return { phase: "point", countdownValue: null, phaseStartedAt: null, remainingMs: 0 };
    }
    const digit = (3 - Math.floor(Math.max(0, countdownElapsed) / 1_000)) as 3 | 2 | 1;
    return {
      phase: "countdown",
      countdownValue: digit,
      phaseStartedAt: new Date(countdownStart).toISOString(),
      remainingMs: 3_000 - Math.max(0, countdownElapsed)
    };
  }

  if (elapsed >= 3_000) {
    return { phase: "point", countdownValue: null, phaseStartedAt: null, remainingMs: 0 };
  }
  const digit = (3 - Math.floor(elapsed / 1_000)) as 3 | 2 | 1;
  return {
    phase: "countdown",
    countdownValue: digit,
    phaseStartedAt: new Date(startedAt).toISOString(),
    remainingMs: 3_000 - elapsed
  };
}
