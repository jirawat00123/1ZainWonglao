import type { Difficulty } from "../model";
import {
  getRandomWheelPool,
  RANDOM_WHEEL_CATEGORIES,
  type RandomWheelCategory,
  type RandomWheelMode,
  type RandomWheelOutcome
} from "./randomWheelContent";

export interface RandomWheelSelection {
  category: RandomWheelCategory;
  outcome: RandomWheelOutcome;
}

export type RandomIndex = (length: number) => number;

/**
 * Selects a category first, then independently selects a task from only that
 * category's mode + difficulty pool. No used-ID list, shuffle bag, or cycle
 * participates in either draw; immediate repeats are valid.
 */
export function selectNextRandomWheelOutcome(
  mode: RandomWheelMode,
  difficulty: Difficulty,
  randomIndex: RandomIndex = getRandomIndex
): RandomWheelSelection | null {
  const categoryIndex = randomIndex(RANDOM_WHEEL_CATEGORIES.length);
  const category = RANDOM_WHEEL_CATEGORIES[categoryIndex];
  if (!category) return null;

  const categoryPool = getRandomWheelPool(mode, difficulty, category.id);
  if (categoryPool.length === 0) return null;

  const taskIndex = randomIndex(categoryPool.length);
  const outcome = categoryPool[taskIndex];
  return outcome ? { category: category.id, outcome } : null;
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
      value = sample[0] ?? 0;
    } while (value >= limit);
    return value % length;
  }

  return Math.floor(Math.random() * length);
}

/**
 * Calculates the final CSS/SVG rotation that places the selected one of six
 * category slices under the fixed pointer at twelve o'clock.
 */
export function calculateWheelRotation(
  currentRotation: number,
  selectedIndex: number,
  segmentCount = RANDOM_WHEEL_CATEGORIES.length,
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
  const additionalTurns = Math.max(0, extraTurns)
    + Math.floor(Math.max(0, Math.min(0.999999, random())) * 3);

  return currentRotation + alignmentDelta + additionalTurns * 360;
}
