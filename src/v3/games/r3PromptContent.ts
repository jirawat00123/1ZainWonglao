import type { Difficulty, LocalizedText, PromptContentMode } from "../model";
import { G2_PROMPT_GROUPS } from "./r3PromptG2";
import { G3_PROMPT_GROUPS } from "./r3PromptG3";

export interface R3PromptRecord {
  id: string;
  gameId: "never-have-i-ever" | "most-likely-to";
  mode: PromptContentMode;
  difficulty: Difficulty;
  category: string;
  text: LocalizedText;
}

export interface R3CategoryDefinition {
  id: string;
  label: LocalizedText;
  icon: string;
}

const G2_GENERAL_CATEGORIES: R3CategoryDefinition[] = [
  { id:"life-experiences", label:{ th:"ประสบการณ์ชีวิต", en:"Life Experiences" }, icon:"🌍" },
  { id:"love-relationships", label:{ th:"ความรักและความสัมพันธ์", en:"Love & Relationships" }, icon:"💗" },
  { id:"friends-social", label:{ th:"เพื่อนและสังคม", en:"Friends & Social" }, icon:"🫂" },
  { id:"party-lifestyle", label:{ th:"ปาร์ตี้และไลฟ์สไตล์", en:"Party & Lifestyle" }, icon:"🎉" },
  { id:"funny-embarrassing", label:{ th:"เรื่องตลกและน่าอาย", en:"Funny & Embarrassing" }, icon:"🤣" },
  { id:"secrets-personal-stories", label:{ th:"ความลับและเรื่องส่วนตัว", en:"Secrets & Personal Stories" }, icon:"🤫" }
];

const G2_ADULT_CATEGORIES: R3CategoryDefinition[] = [
  { id:"bedroom-intimacy", label:{ th:"เรื่องบนเตียง", en:"Bedroom & Intimacy" }, icon:"🛏️" },
  { id:"spicy-confessions", label:{ th:"ความลับแซ่บ ๆ", en:"Spicy Confessions" }, icon:"🤫" },
  { id:"exes-flings", label:{ th:"แฟนเก่าและคนคุย", en:"Exes & Flings" }, icon:"💋" },
  { id:"wild-party", label:{ th:"ปาร์ตี้สุดเหวี่ยง", en:"Wild Party" }, icon:"🥂" },
  { id:"secret-fantasies", label:{ th:"จินตนาการลับ", en:"Secret Fantasies" }, icon:"🔥" }
];

const G3_GENERAL_CATEGORIES: R3CategoryDefinition[] = [
  { id:"personality", label:{ th:"นิสัยและบุคลิก", en:"Personality" }, icon:"🧠" },
  { id:"everyday-behavior", label:{ th:"พฤติกรรมประจำวัน", en:"Everyday Behavior" }, icon:"☀️" },
  { id:"friends-social", label:{ th:"เพื่อนและสังคม", en:"Friends & Social" }, icon:"🫂" },
  { id:"love-crushes", label:{ th:"ความรักและคนที่แอบชอบ", en:"Love & Crushes" }, icon:"💘" },
  { id:"funny-situations", label:{ th:"สถานการณ์ตลก", en:"Funny Situations" }, icon:"😂" },
  { id:"hypotheticals", label:{ th:"สถานการณ์สมมติ", en:"Hypotheticals" }, icon:"🔮" },
  { id:"party", label:{ th:"ปาร์ตี้", en:"Party" }, icon:"🥳" }
];

const G3_ADULT_CATEGORIES: R3CategoryDefinition[] = [
  { id:"bedroom-intimacy", label:{ th:"เรื่องบนเตียง", en:"Bedroom & Intimacy" }, icon:"🛏️" },
  { id:"spicy-confessions", label:{ th:"ความลับแซ่บ ๆ", en:"Spicy Confessions" }, icon:"🤫" },
  { id:"exes-flings", label:{ th:"แฟนเก่าและคนคุย", en:"Exes & Flings" }, icon:"💋" },
  { id:"wild-party", label:{ th:"ปาร์ตี้สุดเหวี่ยง", en:"Wild Party" }, icon:"🥂" },
  { id:"secret-fantasies", label:{ th:"จินตนาการลับ", en:"Secret Fantasies" }, icon:"🔥" }
];

const PROMPT_BANK = [...G2_PROMPT_GROUPS, ...G3_PROMPT_GROUPS];

export const R3_PROMPTS: R3PromptRecord[] = PROMPT_BANK.flatMap((group) => {
  const gameId = group.gameId === "g2" ? "never-have-i-ever" : "most-likely-to";
  const idPrefix = group.gameId;
  return group.prompts.map(([th, en], index) => ({
    id: idPrefix + "-" + group.mode + "-" + group.difficulty + "-" + group.category + "-" + String(index + 1).padStart(2, "0"),
    gameId,
    mode: group.mode,
    difficulty: group.difficulty,
    category: group.category,
    text: { th, en }
  }));
});

/** General categories and Adult categories are separate catalogs. */
export function getR3Categories(
  gameId: "never-have-i-ever" | "most-likely-to",
  mode: PromptContentMode = "general"
): R3CategoryDefinition[] {
  if (gameId === "never-have-i-ever") {
    return mode === "adult" ? G2_ADULT_CATEGORIES : G2_GENERAL_CATEGORIES;
  }
  return mode === "adult" ? G3_ADULT_CATEGORIES : G3_GENERAL_CATEGORIES;
}

export function getR3PromptPool(
  gameId: "never-have-i-ever" | "most-likely-to",
  mode: PromptContentMode,
  difficulty: Difficulty,
  selectedCategories: string[]
): R3PromptRecord[] {
  // General is restricted to selected General categories.
  // Adult is a separate combined pool across every Adult category for this game.
  if (mode === "general" && selectedCategories.length === 0) return [];
  const selected = new Set(selectedCategories);
  return R3_PROMPTS.filter((item) =>
    item.gameId === gameId
    && item.mode === mode
    && item.difficulty === difficulty
    && (mode === "adult" || selected.has(item.category))
  );
}

export function validateR3PromptRegistry(records: R3PromptRecord[] = R3_PROMPTS): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenThai = new Set<string>();
  const seenEnglish = new Set<string>();
  const expectedCounts = new Map<string, number>();

  const normalize = (value: string): string =>
    value.normalize("NFKC").replace(/\\s+/g, " ").trim().toLocaleLowerCase("en-US");

  for (const item of records) {
    if (seenIds.has(item.id)) errors.push("Duplicate ID: " + item.id);
    seenIds.add(item.id);

    if (!item.text.th.trim() || !item.text.en.trim()) {
      errors.push("Missing bilingual text: " + item.id);
    }

    const categories = getR3Categories(item.gameId, item.mode);
    if (!categories.some((category) => category.id === item.category)) {
      errors.push("Unknown " + item.mode + " category: " + item.id);
    }

    const key = item.gameId + "|" + item.mode + "|" + item.difficulty + "|" + item.category;
    expectedCounts.set(key, (expectedCounts.get(key) ?? 0) + 1);

    const thaiKey = item.gameId + "|th|" + normalize(item.text.th);
    const englishKey = item.gameId + "|en|" + normalize(item.text.en);
    if (seenThai.has(thaiKey)) errors.push("Duplicate Thai prompt: " + item.id);
    if (seenEnglish.has(englishKey)) errors.push("Duplicate English prompt: " + item.id);
    seenThai.add(thaiKey);
    seenEnglish.add(englishKey);

    if (item.gameId === "never-have-i-ever") {
      if (!item.text.th.startsWith("ฉันไม่เคย")) {
        errors.push("G2 Thai prompt must start with ฉันไม่เคย: " + item.id);
      }
      if (!(item.text.en.startsWith("I've never") || item.text.en.startsWith("I have never"))) {
        errors.push("G2 English prompt must start with I've never or I have never: " + item.id);
      }
    } else {
      if (!item.text.th.startsWith("ใครมีโอกาสมากที่สุดที่จะ")) {
        errors.push("G3 Thai prompt has an invalid prefix: " + item.id);
      }
      if (!item.text.en.startsWith("Who is most likely to")) {
        errors.push("G3 English prompt has an invalid prefix: " + item.id);
      }
      if (!item.text.en.trimEnd().endsWith("?")) {
        errors.push("G3 English prompt must end with ?: " + item.id);
      }
    }
  }

  for (const gameId of ["never-have-i-ever", "most-likely-to"] as const) {
    const gameKey = gameId === "never-have-i-ever" ? "g2" : "g3";
    const expectedGameTotal = gameId === "never-have-i-ever" ? 360 : 420;
    const actualGameTotal = records.filter((item) => item.gameId === gameId).length;
    if (actualGameTotal !== expectedGameTotal) {
      errors.push(gameId + " expected " + expectedGameTotal + " prompts, got " + actualGameTotal);
    }

    for (const mode of ["general", "adult"] as const) {
      const categories = getR3Categories(gameId, mode);
      const perCategory = mode === "general" ? 10 : gameKey === "g2" ? 12 : 14;
      const expectedModeTotal = categories.length * perCategory * 3;
      const actualModeTotal = records.filter((item) => item.gameId === gameId && item.mode === mode).length;
      if (actualModeTotal !== expectedModeTotal) {
        errors.push(gameKey + "/" + mode + " expected " + expectedModeTotal + " prompts, got " + actualModeTotal);
      }
      for (const difficulty of ["basic", "medium", "high"] as const) {
        for (const category of categories) {
          const key = gameId + "|" + mode + "|" + difficulty + "|" + category.id;
          const count = expectedCounts.get(key) ?? 0;
          if (count !== perCategory) {
            errors.push(key + " expected " + perCategory + " prompts, got " + count);
          }
        }
      }
    }
  }
  return errors;
}

export const R3_PROMPT_VALIDATION_ERRORS = validateR3PromptRegistry();
if (R3_PROMPT_VALIDATION_ERRORS.length > 0) {
  throw new Error("Invalid R3 prompt registry: " + R3_PROMPT_VALIDATION_ERRORS.join("; "));
}