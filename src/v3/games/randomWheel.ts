import type { Difficulty } from "../model";
import {
  getRandomWheelPool,
  type RandomWheelOutcome
} from "./randomWheelContent";

export function getAvailableRandomWheelOutcomes(
  difficulty: Difficulty,
  usedContentIds: readonly string[],
  include18Plus = false
): RandomWheelOutcome[] {
  const used = new Set(usedContentIds);
  return getRandomWheelPool(difficulty, include18Plus).filter((outcome) => !used.has(outcome.id));
}

export interface RandomWheelSelection {
  outcome: RandomWheelOutcome;
  cycleReset: boolean;
}

/**
 * Selects without replacement for the current content cycle.
 * When the pool is exhausted, a fresh cycle starts automatically and avoids
 * immediately selecting the previous cycle's final result where possible.
 */
export function selectNextRandomWheelOutcome(
  difficulty: Difficulty,
  include18Plus: boolean,
  usedContentIds: readonly string[],
  previousOutcomeId: string | null
): RandomWheelSelection | null {
  const fullPool = getRandomWheelPool(difficulty, include18Plus);
  if (fullPool.length === 0) return null;

  const used = new Set(usedContentIds);
  let candidates = fullPool.filter((outcome) => !used.has(outcome.id));
  let cycleReset = false;

  if (candidates.length === 0) {
    cycleReset = true;
    candidates = fullPool.filter((outcome) => outcome.id !== previousOutcomeId);
    if (candidates.length === 0) candidates = fullPool;
  }

  const outcome = candidates[getRandomIndex(candidates.length)];
  return outcome ? { outcome, cycleReset } : null;
}

export function getRandomIndex(length: number): number {
  if (!Number.isInteger(length) || length <= 0) {
    throw new RangeError("Random wheel selection requires a positive pool size.");
  }

  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const range = 0x1_0000_0000;
    const limit = Math.floor(range / length) * length;
    const sample = new Uint32Array(1);
    let value = 0;
    do {
      crypto.getRandomValues(sample);
      value = sample[0];
    } while (value >= limit);
    return value % length;
  }

  return Math.floor(Math.random() * length);
}

/**
 * Calculates the final CSS rotation that places the selected segment under
 * the fixed pointer at twelve o'clock, while completing several full turns.
 */
export function calculateWheelRotation(
  currentRotation: number,
  selectedIndex: number,
  segmentCount: number,
  extraTurns = 7,
  random = Math.random
): number {
  if (!Number.isFinite(currentRotation)) throw new TypeError("Current rotation must be finite.");
  if (!Number.isInteger(segmentCount) || segmentCount <= 0) {
    throw new RangeError("Wheel rotation requires at least one segment.");
  }
  if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= segmentCount) {
    throw new RangeError("Selected segment index is outside the wheel.");
  }

  const segmentCenter = ((selectedIndex + 0.5) * 360) / segmentCount;
  const targetAngle = ((360 - segmentCenter) % 360 + 360) % 360;
  const currentAngle = ((currentRotation % 360) + 360) % 360;
  const alignmentDelta = (targetAngle - currentAngle + 360) % 360;
  const additionalTurns = Math.max(0, extraTurns) + Math.floor(Math.max(0, Math.min(0.999999, random())) * 3);

  return currentRotation + alignmentDelta + additionalTurns * 360;
}
