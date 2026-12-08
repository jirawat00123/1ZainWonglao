import type { Difficulty } from "../model";
import { getRandomIndex } from "./r3PromptEngine";
import { R4_TRUTH_OR_DARE_CONTENT } from "./r4TruthDareContent";
import type { R4CardSnapshot, R4Mode, R4PlayStyle, R4Pool, R4MixContinuation } from "./r4TruthDareTypes";

export interface R4DrawInput {
  mode: R4Mode;
  difficulty: Difficulty;
  playStyle: R4PlayStyle;
  selectedCategoriesByPool: { truth: string[]; dare: string[] };
  usedContentByPool: { truth: string[]; dare: string[] };
  mixContinuation: R4MixContinuation;
  randomIndex?: (length: number) => number;
}

export type R4DrawResult =
  | { kind: "drawn"; pool: R4Pool; card: R4CardSnapshot }
  | { kind: "exhausted"; exhaustedPools: R4Pool[]; remainingPool: R4Pool | null };

export function getR4EligibleRecords(mode: R4Mode, pool: R4Pool, difficulty: Difficulty, selectedCategories: string[]) {
  const selected = new Set(selectedCategories);
  return R4_TRUTH_OR_DARE_CONTENT.filter((record) =>
    record.mode === mode
    && record.pool === pool
    && record.difficulty === difficulty
    && (mode === "adult" || selected.has(record.category))
  );
}

function toSnapshot(record: (typeof R4_TRUTH_OR_DARE_CONTENT)[number]): R4CardSnapshot {
  if (record.pool === "truth") {
    return {
      id: record.id, pool: "truth", mode: record.mode, difficulty: record.difficulty, category: record.category,
      title: null, prompt: record.prompt, details: null, durationSeconds: null, consentNote: null
    };
  }
  return {
    id: record.id, pool: "dare", mode: record.mode, difficulty: record.difficulty, category: record.category,
    title: record.title, prompt: record.instruction, details: record.details ?? null,
    durationSeconds: record.durationSeconds ?? null, consentNote: record.consentNote ?? null
  };
}

function readUnused(input: R4DrawInput, pool: R4Pool) {
  const used = new Set(input.usedContentByPool[pool]);
  return getR4EligibleRecords(input.mode, pool, input.difficulty, input.selectedCategoriesByPool[pool])
    .filter((record) => !used.has(record.id));
}

function checkedIndex(randomIndex: (length: number) => number, length: number): number {
  const index = randomIndex(length);
  if (!Number.isInteger(index) || index < 0 || index >= length) {
    throw new RangeError("Random source returned an invalid R4 draw index.");
  }
  return index;
}

/** Select type with equal probability first, then uniformly select an unused item in that pool. */
export function drawNextR4Card(input: R4DrawInput): R4DrawResult {
  const randomIndex = input.randomIndex ?? getRandomIndex;
  const truth = readUnused(input, "truth");
  const dare = readUnused(input, "dare");

  if (input.playStyle === "truth-only") {
    if (truth.length === 0) return { kind: "exhausted", exhaustedPools: ["truth"], remainingPool: null };
    return { kind: "drawn", pool: "truth", card: toSnapshot(truth[checkedIndex(randomIndex, truth.length)]) };
  }
  if (input.playStyle === "dare-only") {
    if (dare.length === 0) return { kind: "exhausted", exhaustedPools: ["dare"], remainingPool: null };
    return { kind: "drawn", pool: "dare", card: toSnapshot(dare[checkedIndex(randomIndex, dare.length)]) };
  }
  if (input.mixContinuation === "truth-only") {
    if (truth.length === 0) return { kind: "exhausted", exhaustedPools: ["truth"], remainingPool: dare.length > 0 ? "dare" : null };
    return { kind: "drawn", pool: "truth", card: toSnapshot(truth[checkedIndex(randomIndex, truth.length)]) };
  }
  if (input.mixContinuation === "dare-only") {
    if (dare.length === 0) return { kind: "exhausted", exhaustedPools: ["dare"], remainingPool: truth.length > 0 ? "truth" : null };
    return { kind: "drawn", pool: "dare", card: toSnapshot(dare[checkedIndex(randomIndex, dare.length)]) };
  }
  if (truth.length === 0 && dare.length === 0) {
    return { kind: "exhausted", exhaustedPools: ["truth", "dare"], remainingPool: null };
  }
  if (truth.length === 0) return { kind: "exhausted", exhaustedPools: ["truth"], remainingPool: "dare" };
  if (dare.length === 0) return { kind: "exhausted", exhaustedPools: ["dare"], remainingPool: "truth" };

  const selectedPool: R4Pool = checkedIndex(randomIndex, 2) === 0 ? "truth" : "dare";
  const eligible = selectedPool === "truth" ? truth : dare;
  return { kind: "drawn", pool: selectedPool, card: toSnapshot(eligible[checkedIndex(randomIndex, eligible.length)]) };
}
