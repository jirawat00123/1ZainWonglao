import type { Difficulty } from "../model";
import { R7_CATEGORY_CATALOG, type DeepTalkInteraction, type R7Context, type R7Depth, type R7Mode } from "./r7DeepTalkTypes";
import { R7_DEEP_TALK_CONTENT, type R7DeepTalkRecord } from "./r7DeepTalkContent";

export interface R7Selection {
  mode: R7Mode;
  context: R7Context;
  difficulty: Difficulty;
  depth: R7Depth;
  selectedCategories: string[];
  adultModeAcknowledged: boolean;
  adult18PlusAcknowledged: boolean;
}

export type R7DrawResult = { kind: "drawn"; record: R7DeepTalkRecord } | { kind: "exhausted" };

export function getR7EligibleRecords(selection: R7Selection, records: readonly R7DeepTalkRecord[] = R7_DEEP_TALK_CONTENT): R7DeepTalkRecord[] {
  if (!selection.selectedCategories.length) return [];
  if (selection.mode === "adult" && !selection.adultModeAcknowledged) return [];
  if (selection.mode === "adult" && selection.selectedCategories.includes("g9-adult-18-plus") && !selection.adult18PlusAcknowledged) {
    return records.filter((r) => r.mode === "adult" && r.categoryId !== "g9-adult-18-plus"
      && r.difficulty === selection.difficulty && r.depth === selection.depth
      && r.contexts.includes(selection.context) && selection.selectedCategories.includes(r.categoryId));
  }
  const validCategories = new Set(R7_CATEGORY_CATALOG[selection.mode].map((category) => category.id));
  if (selection.selectedCategories.some((id) => !validCategories.has(id))) return [];
  return records.filter((record) =>
    record.gameId === "deep-talk-couples"
    && record.mode === selection.mode
    && record.difficulty === selection.difficulty
    && record.depth === selection.depth
    && record.contexts.includes(selection.context)
    && selection.selectedCategories.includes(record.categoryId)
    && (selection.mode === "general" ? !record.requiresAdultConfirmation : selection.adultModeAcknowledged)
    && (record.categoryId !== "g9-adult-18-plus" || selection.adult18PlusAcknowledged)
  );
}

export function drawR7NextRecord(
  selection: R7Selection,
  usedIds: readonly string[],
  random: () => number = Math.random,
  records: readonly R7DeepTalkRecord[] = R7_DEEP_TALK_CONTENT
): R7DrawResult {
  const used = new Set(usedIds);
  const available = getR7EligibleRecords(selection, records).filter((record) => !used.has(record.id));
  if (!available.length) return { kind: "exhausted" };
  const value = random();
  const index = Math.max(0, Math.min(available.length - 1, Math.floor(value * available.length)));
  return { kind: "drawn", record: available[index] };
}

export function validateR7Content(records: readonly R7DeepTalkRecord[] = R7_DEEP_TALK_CONTENT): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenThai = new Set<string>();
  const seenEnglish = new Set<string>();
  for (const record of records) {
    if (!record.id || seenIds.has(record.id)) errors.push(`Duplicate or missing id: ${record.id}`);
    seenIds.add(record.id);
    if (record.gameId !== "deep-talk-couples") errors.push(`Invalid game id: ${record.id}`);
    if (!record.text.th.trim() || !record.text.en.trim()) errors.push(`Missing bilingual text: ${record.id}`);
    if (!record.contexts.length || new Set(record.contexts).size !== record.contexts.length) errors.push(`Invalid contexts: ${record.id}`);
    if (!R7_CATEGORY_CATALOG[record.mode].some((category) => category.id === record.categoryId)) errors.push(`Invalid category: ${record.id}`);
    if ((record.mode === "adult") !== record.requiresAdultConfirmation) errors.push(`Adult gate metadata mismatch: ${record.id}`);
    const thai = record.text.th.trim().replace(/[?？!！.。\s]/g, "");
    const english = record.text.en.trim().toLowerCase().replace(/[?!.\s]/g, "");
    const thaiKey = record.mode + "|" + record.difficulty + "|" + thai;
    const englishKey = record.mode + "|" + record.difficulty + "|" + english;
    if (seenThai.has(thaiKey)) errors.push(`Duplicate Thai prompt: ${record.id}`);
    if (seenEnglish.has(englishKey)) errors.push(`Duplicate English prompt: ${record.id}`);
    seenThai.add(thaiKey);
    seenEnglish.add(englishKey);
  }
  for (const mode of ["general", "adult"] as const) {
    for (const difficulty of ["basic", "medium", "high"] as const) {
      const pack = records.filter((record) => record.mode === mode && record.difficulty === difficulty);
      if (pack.length < 50) errors.push(`Insufficient pack size: ${mode}/${difficulty} has ${pack.length}`);
      for (const context of ["couples", "dating", "friends", "friend-group", "open-to-all"] as const) {
        for (const depth of ["getting-to-know-you", "reflective", "deep", "intimate"] as const) {
          if (!pack.some((record) => record.contexts.includes(context) && record.depth === depth)) {
            errors.push(`Missing context/depth coverage: ${mode}/${difficulty}/${context}/${depth}`);
          }
        }
      }
    }
  }
  return errors;
}

export function isR7RecordValid(record: R7DeepTalkRecord): boolean {
  if (!record.id || record.gameId !== "deep-talk-couples") return false;
  if (!record.text.th.trim() || !record.text.en.trim()) return false;
  if (!record.contexts.length || new Set(record.contexts).size !== record.contexts.length) return false;
  if (!R7_CATEGORY_CATALOG[record.mode].some((category) => category.id === record.categoryId)) return false;
  return (record.mode === "adult") === record.requiresAdultConfirmation;
}

export function defaultR7Interaction(): DeepTalkInteraction {
  return {
    kind: "deep-talk-couples",
    mode: "general",
    context: "open-to-all",
    depth: "getting-to-know-you",
    revealState: "hidden",
    adult18PlusAcknowledged: false
  };
}
