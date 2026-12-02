import type { GameParticipant } from "./gameEngine";
import type { DifficultyLevel } from "./gameSettings";
import { getContentPack, type ContentCategoryId, type GameContentItem } from "./gameplayContent";
import type { PartySession } from "./partySessionRepository";

const difficultyRank: Record<DifficultyLevel, number> = {
  basic: 1,
  medium: 2,
  high: 3
};

function randomIndex(max: number): number {
  if (max <= 0) return 0;
  return Math.floor(Math.random() * max);
}

export interface PromptSelection {
  item: GameContentItem;
  usedContentIds: Record<string, string[]>;
  packCycle: number;
}

export function pickNextPrompt(
  gameId: string,
  categories: ContentCategoryId[],
  difficulty: DifficultyLevel,
  session: PartySession
): PromptSelection | null {
  const selectedCategories = [...new Set(categories)].sort();
  if (selectedCategories.length === 0) return null;

  // A multi-category selection is treated as one combined pack. A single
  // category keeps its previous history key for saved-session compatibility.
  const pack = selectedCategories
    .flatMap((category) => getContentPack(gameId, category))
    .filter((item) => difficultyRank[item.difficulty] <= difficultyRank[difficulty]);
  if (pack.length === 0) return null;

  const historyKey = `${gameId}:${selectedCategories.join()}`;
  const previous = session.usedContentIds[historyKey] ?? [];
  const available = pack.filter((item) => !previous.includes(item.id));
  const cycle = available.length === 0;
  const pool = cycle ? pack : available;
  const item = pool[randomIndex(pool.length)];
  const nextUsed = cycle ? [item.id] : [...previous, item.id];

  return {
    item,
    usedContentIds: { ...session.usedContentIds, [historyKey]: nextUsed },
    packCycle: cycle ? 2 : 1
  };
}

export interface WheelSelection {
  player: GameParticipant;
  usedContentIds: Record<string, string[]>;
  cycleReset: boolean;
}

export function pickNextWheelPlayer(
  participants: GameParticipant[],
  session: PartySession,
  historyKey = "random-wheel:players"
): WheelSelection | null {
  if (participants.length === 0) return null;
  const previous = session.usedContentIds[historyKey] ?? [];
  const available = participants.filter((player) => !previous.includes(player.id));
  const cycleReset = available.length === 0;
  const pool = cycleReset ? participants : available;
  const player = pool[randomIndex(pool.length)];
  const nextUsed = cycleReset ? [player.id] : [...previous, player.id];

  return {
    player,
    usedContentIds: { ...session.usedContentIds, [historyKey]: nextUsed },
    cycleReset
  };
}
