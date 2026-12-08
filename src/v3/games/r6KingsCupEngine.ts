import type { Difficulty } from "../model";
import type { R6CardSnapshot, R6Mode } from "./r6KingsCupTypes";
import { getR6CardById, getR6EligibleCards } from "./r6KingsCupContent";

export interface R6DrawResult {
  card: R6CardSnapshot;
  drawnCardIds: string[];
  remainingCount: number;
  kingCount: number;
  finalKing: boolean;
  questionMasterActive: boolean;
}

export function shuffleR6Deck(
  mode: R6Mode,
  difficulty: Difficulty,
  random: () => number = Math.random
): string[] {
  const cards = getR6EligibleCards(mode, difficulty);
  if (cards.length !== 52) throw new Error("A King's Cup deck must contain exactly 52 cards.");
  const ids = cards.map((card) => card.cardId);
  for (let index = ids.length - 1; index > 0; index -= 1) {
    const sample = random();
    const safeSample = Number.isFinite(sample) ? Math.min(0.999999999999, Math.max(0, sample)) : 0;
    const swapIndex = Math.floor(safeSample * (index + 1));
    [ids[index], ids[swapIndex]] = [ids[swapIndex], ids[index]];
  }
  return ids;
}

export function drawR6NextCard(
  deckOrder: string[],
  drawnCardIds: string[]
): R6DrawResult | null {
  if (deckOrder.length !== 52 || drawnCardIds.length >= 52) return null;
  if (drawnCardIds.filter((id) => getR6CardById(id)?.rank === "K").length >= 4) return null;
  if (new Set(deckOrder).size !== 52 || new Set(drawnCardIds).size !== drawnCardIds.length) return null;
  if (drawnCardIds.some((id, index) => deckOrder[index] !== id)) return null;
  const nextId = deckOrder[drawnCardIds.length];
  const card = getR6CardById(nextId);
  if (!card || drawnCardIds.includes(nextId)) return null;
  const nextDrawn = [...drawnCardIds, nextId];
  const drawnCards = nextDrawn.map((id) => getR6CardById(id)).filter((item): item is R6CardSnapshot => item !== null);
  const kingCount = drawnCards.filter((item) => item.rank === "K").length;
  const questionMasterActive = drawnCards.some((item) => item.rank === "Q");
  return {
    card,
    drawnCardIds: nextDrawn,
    remainingCount: 52 - nextDrawn.length,
    kingCount,
    finalKing: card.rank === "K" && kingCount === 4,
    questionMasterActive
  };
}

export function getR6RemainingCount(deckOrder: string[], drawnCardIds: string[]): number {
  return Math.max(0, deckOrder.length - drawnCardIds.length);
}

export function getR6KingCount(drawnCardIds: string[]): number {
  return drawnCardIds.reduce((count, id) => count + (getR6CardById(id)?.rank === "K" ? 1 : 0), 0);
}

export function isValidR6Deck(
  deckOrder: unknown,
  mode: R6Mode,
  difficulty: Difficulty
): deckOrder is string[] {
  if (!Array.isArray(deckOrder) || deckOrder.length !== 52 || new Set(deckOrder).size !== 52) return false;
  const expected = new Set(getR6EligibleCards(mode, difficulty).map((card) => card.cardId));
  return deckOrder.every((id) => typeof id === "string" && expected.has(id));
}
