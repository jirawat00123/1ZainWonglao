import type { Difficulty, LocalizedText } from "../model";

export type R6Mode = "general" | "adult";
export type R6Suit = "spades" | "hearts" | "diamonds" | "clubs";
export type R6Rank = "A" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K";
export type R6Archetype =
  | "waterfall" | "secret-question" | "quick-dare" | "floor" | "categories"
  | "this-or-that" | "heaven" | "mate" | "word-chain" | "group-challenge"
  | "rule" | "question-master" | "kings-cup";
export type R6Phase = "deck-ready" | "shuffling" | "revealing" | "card-revealed" | "final-king" | "deck-complete";
export type R6FinalRoute = "kings-cup" | "final-challenge" | null;

export interface R6CardSnapshot {
  cardId: string;
  packId: string;
  mode: R6Mode;
  difficulty: Difficulty;
  rank: R6Rank;
  suit: R6Suit;
  contentKey: string;
  archetype: R6Archetype;
  title: LocalizedText;
  instruction: LocalizedText;
  consentNote: LocalizedText | null;
  finalChallenge: LocalizedText | null;
}

export interface KingsCupInteraction {
  kind: "kings-cup";
  contentPackVersion: number;
  mode: R6Mode;
  phase: R6Phase;
  deckOrder: string[];
  drawnCardIds: string[];
  currentCardId: string | null;
  currentCardSnapshot: R6CardSnapshot | null;
  kingCount: number;
  questionMasterActive: boolean;
  finalKingPending: boolean;
  finalRoute: R6FinalRoute;
  deckCycle: number;
  transitionStartedAt: string | null;
}

export const R6_SUITS: readonly R6Suit[] = ["spades", "hearts", "diamonds", "clubs"];
export const R6_RANKS: readonly R6Rank[] = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
