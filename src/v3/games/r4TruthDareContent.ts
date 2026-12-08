import type { R4ContentRecord } from "./r4TruthDareTypes";
import { GENERAL_TRUTH_CONTENT } from "./content/r4/generalTruthContent";
import { ADULT_TRUTH_CONTENT } from "./content/r4/adultTruthContent";
import { GENERAL_DARE_CONTENT } from "./content/r4/generalDareContent";
import { ADULT_DARE_CONTENT } from "./content/r4/adultDareContent";

export const R4_CONTENT_PACK_VERSION = 2;

export const R4_TRUTH_OR_DARE_CONTENT: R4ContentRecord[] = [
  ...GENERAL_TRUTH_CONTENT,
  ...ADULT_TRUTH_CONTENT,
  ...GENERAL_DARE_CONTENT,
  ...ADULT_DARE_CONTENT
];

const GENERAL_TRUTH_CATEGORIES = [
  "self-thoughts",
  "life-experiences",
  "secrets",
  "love",
  "feelings",
  "friends-social"
] as const;

const GENERAL_DARE_CATEGORIES = [
  "performance-gestures",
  "funny-challenges",
  "group-interaction",
  "creativity",
  "party-challenges",
  "social-mobile"
] as const;

const ADULT_TRUTH_CATEGORIES = [
  "bedroom-intimacy",
  "spicy-confessions",
  "exes-flings",
  "secret-experiences",
  "sexual-fantasies"
] as const;

const ADULT_DARE_CATEGORIES = [
  "touch-tease",
  "seduction-bold-moves",
  "wild-party-dares",
  "exposure-boldness",
  "group-partner-dares"
] as const;

const DIFFICULTIES = ["basic", "medium", "high"] as const;

function normalizeText(value: string): string {
  return value.toLowerCase().normalize("NFKC").replace(/[\s\p{P}\p{S}]+/gu, "");
}

/**
 * Structural/content QA for the authored G4 pack.
 * Semantic near-duplicates and consent-context judgement still require editorial review.
 */
export function validateR4TruthDareContent(records: R4ContentRecord[] = R4_TRUTH_OR_DARE_CONTENT): string[] {
  const errors: string[] = [];
  const idSet = new Set<string>();
  const exactTextSet = new Set<string>();
  const bucketCounts = new Map<string, number>();
  const categoryCounts = new Map<string, number>();

  if (records.length !== 600) errors.push(`Expected 600 records; received ${records.length}.`);

  for (const record of records) {
    if (record.gameId !== "truth-or-dare") errors.push(`Invalid gameId: ${record.id}`);
    if (idSet.has(record.id)) errors.push(`Duplicate ID: ${record.id}`);
    idSet.add(record.id);

    const bucketKey = `${record.mode}:${record.pool}:${record.difficulty}`;
    bucketCounts.set(bucketKey, (bucketCounts.get(bucketKey) || 0) + 1);

    const allowedCategories = record.mode === "general"
      ? record.pool === "truth" ? GENERAL_TRUTH_CATEGORIES : GENERAL_DARE_CATEGORIES
      : record.pool === "truth" ? ADULT_TRUTH_CATEGORIES : ADULT_DARE_CATEGORIES;
    if (!(allowedCategories as readonly string[]).includes(record.category)) {
      errors.push(`Invalid category ${record.category} for ${record.mode}/${record.pool}: ${record.id}`);
    }

    const categoryKey = `${record.mode}:${record.pool}:${record.difficulty}:${record.category}`;
    categoryCounts.set(categoryKey, (categoryCounts.get(categoryKey) || 0) + 1);

    let textKey: string;
    const thaiFields = record.pool === "truth"
      ? [record.prompt.th]
      : [record.title.th, record.instruction.th, ...(record.consentNote ? [record.consentNote.th] : [])];
    for (const localizedThai of thaiFields) {
      if (localizedThai.includes("คุณ")) errors.push(`Thai content must not use the second-person pronoun "คุณ": ${record.id}`);
      if (/(ครับ|ค่ะ|คะ|จ้า|จ๊ะ)/u.test(localizedThai)) errors.push(`Remove Thai polite ending particles from content: ${record.id}`);
    }

    if (record.pool === "truth") {
      if (!record.prompt.th.trim() || !record.prompt.en.trim()) errors.push(`Empty Truth localization: ${record.id}`);
      textKey = `${record.mode}:truth:${normalizeText(record.prompt.th)}|${normalizeText(record.prompt.en)}`;
    } else {
      if (!record.title.th.trim() || !record.title.en.trim()) errors.push(`Empty Dare title: ${record.id}`);
      if (!record.instruction.th.trim() || !record.instruction.en.trim()) errors.push(`Empty Dare instruction: ${record.id}`);
      textKey = `${record.mode}:dare:${normalizeText(record.title.th + record.instruction.th)}|${normalizeText(record.title.en + record.instruction.en)}`;
      if (record.durationSeconds !== undefined && record.durationSeconds <= 0) errors.push(`Invalid duration: ${record.id}`);
    }

    if (exactTextSet.has(textKey)) errors.push(`Duplicate localized text in the same mode/pool: ${record.id}`);
    exactTextSet.add(textKey);

    if (record.consentNote && !(record.mode === "adult" && record.pool === "dare")) {
      errors.push(`consentNote is only allowed on Adult Dare: ${record.id}`);
    }
  }

  for (const mode of ["general", "adult"] as const) {
    for (const pool of ["truth", "dare"] as const) {
      for (const difficulty of DIFFICULTIES) {
        const key = `${mode}:${pool}:${difficulty}`;
        if (bucketCounts.get(key) !== 50) errors.push(`Expected 50 records in ${key}; received ${bucketCounts.get(key) || 0}.`);

        const categories = mode === "general"
          ? pool === "truth" ? GENERAL_TRUTH_CATEGORIES : GENERAL_DARE_CATEGORIES
          : pool === "truth" ? ADULT_TRUTH_CATEGORIES : ADULT_DARE_CATEGORIES;
        const expectedPerCategory = mode === "adult" ? 10 : null;
        for (const category of categories) {
          const categoryKey = `${mode}:${pool}:${difficulty}:${category}`;
          const count = categoryCounts.get(categoryKey) || 0;
          if (expectedPerCategory !== null && count !== expectedPerCategory) {
            errors.push(`Expected 10 records in ${categoryKey}; received ${count}.`);
          }
          if (mode === "general" && (count < 8 || count > 9)) {
            errors.push(`Expected 8 or 9 records in ${categoryKey}; received ${count}.`);
          }
        }
      }
      if (mode === "general") {
        const categories = pool === "truth" ? GENERAL_TRUTH_CATEGORIES : GENERAL_DARE_CATEGORIES;
        for (const category of categories) {
          const total = DIFFICULTIES.reduce((sum, difficulty) =>
            sum + (categoryCounts.get(`general:${pool}:${difficulty}:${category}`) || 0), 0);
          if (total !== 25) errors.push(`Expected 25 records across difficulties in general:${pool}:${category}; received ${total}.`);
        }
      }
    }
  }
  return errors;
}

export const R4_CONTENT_PACK_QA = {
  total: R4_TRUTH_OR_DARE_CONTENT.length,
  generalTruth: GENERAL_TRUTH_CONTENT.length,
  generalDare: GENERAL_DARE_CONTENT.length,
  adultTruth: ADULT_TRUTH_CONTENT.length,
  adultDare: ADULT_DARE_CONTENT.length,
  consentNoteRecords: ADULT_DARE_CONTENT.filter((record) => Boolean(record.consentNote)).length,
  errors: validateR4TruthDareContent()
};
