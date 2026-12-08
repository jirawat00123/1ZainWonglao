import type { Difficulty, LocalizedText } from "../model";

export type R4ContentMode = "general" | "adult";
export type R4Pool = "truth" | "dare";
export type R4PlayStyle = "truth-only" | "dare-only" | "random-mix";

interface R4BaseContentRecord {
  id: string;
  gameId: "truth-or-dare";
  mode: R4ContentMode;
  difficulty: Difficulty;
  pool: R4Pool;
  category: string;
}

export interface R4TruthRecord extends R4BaseContentRecord {
  pool: "truth";
  prompt: LocalizedText;
}

export interface R4DareRecord extends R4BaseContentRecord {
  pool: "dare";
  title: LocalizedText;
  instruction: LocalizedText;
  details?: LocalizedText;
  durationSeconds?: number;
  consentNote?: LocalizedText;
}

export type R4ContentRecord = R4TruthRecord | R4DareRecord;
