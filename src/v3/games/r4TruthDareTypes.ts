import type { Difficulty, LocalizedText } from "../model";

export type R4Mode = "general" | "adult";
export type R4Pool = "truth" | "dare";
export type R4PlayStyle = "truth-only" | "dare-only" | "random-mix";
export type R4GamePhase = "ready" | "revealing" | "displayed" | "pool-exhausted";
export type R4MixContinuation = "balanced" | "truth-only" | "dare-only" | null;

export interface R4TruthRecord {
  id: string;
  gameId: "truth-or-dare";
  mode: R4Mode;
  pool: "truth";
  difficulty: Difficulty;
  category: string;
  prompt: LocalizedText;
}

export interface R4DareRecord {
  id: string;
  gameId: "truth-or-dare";
  mode: R4Mode;
  pool: "dare";
  difficulty: Difficulty;
  category: string;
  title: LocalizedText;
  instruction: LocalizedText;
  details?: LocalizedText;
  durationSeconds?: number;
  consentNote?: LocalizedText;
}

export type R4ContentRecord = R4TruthRecord | R4DareRecord;

export interface R4CategoryDefinition {
  id: string;
  icon: string;
  label: LocalizedText;
}

export const R4_CATEGORY_CATALOG: Record<R4Mode, Record<R4Pool, R4CategoryDefinition[]>> = {
  general: {
    truth: [
      { id: "self-thoughts", icon: "🧠", label: { th: "ตัวเองและความคิด", en: "Self & Thoughts" } },
      { id: "life-experiences", icon: "🌱", label: { th: "ประสบการณ์ชีวิต", en: "Life Experiences" } },
      { id: "secrets", icon: "🤫", label: { th: "ความลับ", en: "Secrets" } },
      { id: "love", icon: "💗", label: { th: "ความรัก", en: "Love" } },
      { id: "feelings", icon: "💭", label: { th: "ความรู้สึก", en: "Feelings" } },
      { id: "friends-social", icon: "🫂", label: { th: "เพื่อนและสังคม", en: "Friends & Social" } }
    ],
    dare: [
      { id: "performance-gestures", icon: "🎭", label: { th: "การแสดงและท่าทาง", en: "Performance & Gestures" } },
      { id: "funny-challenges", icon: "😂", label: { th: "ชาเลนจ์สายฮา", en: "Funny Challenges" } },
      { id: "group-interaction", icon: "🫱🏻‍🫲🏼", label: { th: "เล่นกับคนในวง", en: "Group Interaction" } },
      { id: "creativity", icon: "🎨", label: { th: "ความคิดสร้างสรรค์", en: "Creativity" } },
      { id: "party-challenges", icon: "🥳", label: { th: "ภารกิจปาร์ตี้", en: "Party Challenges" } },
      { id: "social-mobile", icon: "📱", label: { th: "โซเชียลและมือถือ", en: "Social & Mobile" } }
    ]
  },
  adult: {
    truth: [
      { id: "bedroom-intimacy", icon: "🛏️", label: { th: "เรื่องบนเตียง", en: "Bedroom & Intimacy" } },
      { id: "spicy-confessions", icon: "🌶️", label: { th: "ความลับแซ่บ ๆ", en: "Spicy Confessions" } },
      { id: "exes-flings", icon: "💔", label: { th: "แฟนเก่าและคนคุย", en: "Exes & Flings" } },
      { id: "secret-experiences", icon: "🔐", label: { th: "ประสบการณ์ลับ", en: "Secret Experiences" } },
      { id: "sexual-fantasies", icon: "✨", label: { th: "จินตนาการทางเพศ", en: "Sexual Fantasies" } }
    ],
    dare: [
      { id: "touch-tease", icon: "🫦", label: { th: "ใกล้ชิดและสัมผัส", en: "Touch & Tease" } },
      { id: "seduction-bold-moves", icon: "💋", label: { th: "ยั่วยวนและเร้าอารมณ์", en: "Seduction & Bold Moves" } },
      { id: "wild-party-dares", icon: "🔥", label: { th: "ปาร์ตี้สุดเหวี่ยง", en: "Wild Party Dares" } },
      { id: "exposure-boldness", icon: "🖤", label: { th: "เปิดเผยและกล้าแสดงออก", en: "Exposure & Boldness" } },
      { id: "group-partner-dares", icon: "🥂", label: { th: "เล่นกับคนในวง", en: "Group & Partner Dares" } }
    ]
  }
};

export const R4_GENERAL_TRUTH_CATEGORY_IDS = R4_CATEGORY_CATALOG.general.truth.map((item) => item.id);
export const R4_GENERAL_DARE_CATEGORY_IDS = R4_CATEGORY_CATALOG.general.dare.map((item) => item.id);
export const R4_ADULT_TRUTH_CATEGORY_IDS = R4_CATEGORY_CATALOG.adult.truth.map((item) => item.id);
export const R4_ADULT_DARE_CATEGORY_IDS = R4_CATEGORY_CATALOG.adult.dare.map((item) => item.id);

export interface R4CardSnapshot {
  id: string;
  pool: R4Pool;
  mode: R4Mode;
  difficulty: Difficulty;
  category: string;
  title: LocalizedText | null;
  /** Truth prompt or Dare instruction, depending on pool. */
  prompt: LocalizedText;
  details: LocalizedText | null;
  durationSeconds: number | null;
  consentNote: LocalizedText | null;
}

export interface TruthOrDareInteraction {
  kind: "truth-or-dare";
  contentPackVersion: number;
  mode: R4Mode;
  playStyle: R4PlayStyle;
  phase: R4GamePhase;
  activePool: R4Pool | null;
  exhaustedPools: R4Pool[];
  remainingPool: R4Pool | null;
  selectedCategoriesByPool: { truth: string[]; dare: string[] };
  mixContinuation: R4MixContinuation;
  truthCycle: number;
  dareCycle: number;
  currentCardSnapshot: R4CardSnapshot | null;
  revealStartedAt: string | null;
}
