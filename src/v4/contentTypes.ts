export const V4_GAME_IDS = ["G1", "G2", "G3", "G4", "G8", "G9"] as const;

export type V4GameId = (typeof V4_GAME_IDS)[number];
export type PlayMode = "duo" | "group";
export type ContentMode = PlayMode | "both";
export type ContentIntensity = "chill" | "deep" | "18plus";
export type Language = "th" | "en";

export interface BaseContentRecord {
  id: string;
  mode: ContentMode;
  isNSFW: boolean;
  th: string;
  en: string;
}

export interface G1ContentRecord extends BaseContentRecord {
  kind: "wheel-task";
  category: string;
}

export interface G2ContentRecord extends BaseContentRecord {
  kind: "never-have-i-ever";
  category: string;
}

export interface G3ContentRecord extends BaseContentRecord {
  kind: "most-likely-to";
  category: string;
}

export interface G4ContentRecord extends BaseContentRecord {
  kind: "truth-or-dare";
  pool: "truth" | "dare";
  category: string;
  /** Optional per-card countdown. Final timing rules are owner-defined in Phase 3. */
  timerSeconds?: number;
}

export interface G8ContentRecord extends BaseContentRecord {
  kind: "kings-cup-card";
  rank: "A" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K";
  suit: "hearts" | "diamonds" | "clubs" | "spades";
}

export interface G9ContentRecord extends BaseContentRecord {
  kind: "deep-talk";
  category: string;
  intensity: ContentIntensity;
}

export type V4ContentRecord =
  | G1ContentRecord
  | G2ContentRecord
  | G3ContentRecord
  | G4ContentRecord
  | G8ContentRecord
  | G9ContentRecord;

export interface V4ContentPack {
  schemaVersion: 1;
  gameId: V4GameId;
  contentVersion: number;
  cards: V4ContentRecord[];
}

export interface PackValidationResult {
  valid: boolean;
  errors: string[];
  pack?: V4ContentPack;
}
