import type { Difficulty, LocalizedText } from "../model";

/**
 * Shared content dimensions for all category-based, bilingual V3 games.
 * A game may extend this record with game-specific metadata, but these
 * dimensions must remain present whenever General / Adult modes are offered.
 */
export type SharedContentMode = "general" | "adult";

export interface SharedContentRecord {
  id: string;
  gameId: string;
  mode: SharedContentMode;
  difficulty: Difficulty;
  category: string;
  text: LocalizedText;
}

export interface StrictContentPoolRequest {
  gameId: string;
  mode: SharedContentMode;
  difficulty: Difficulty;
  selectedCategories: readonly string[];
}

/**
 * Returns only exact game + mode + difficulty matches.
 *
 * General uses only the explicitly selected General categories.
 * Adult is one combined pool over all Adult categories for the requested game
 * and difficulty. No record from another game, mode or difficulty can be used
 * as a fallback.
 */
export function filterStrictContentPool<T extends SharedContentRecord>(
  records: readonly T[],
  request: StrictContentPoolRequest
): T[] {
  if (request.mode === "general" && request.selectedCategories.length === 0) {
    return [];
  }

  const selectedCategories = new Set(request.selectedCategories);
  return records.filter((record) =>
    record.gameId === request.gameId
    && record.mode === request.mode
    && record.difficulty === request.difficulty
    && (request.mode === "adult" || selectedCategories.has(record.category))
  );
}
