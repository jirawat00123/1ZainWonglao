import type { Difficulty, LocalizedText } from "../model";

export type R7Mode = "general" | "adult";
export type R7Context = "couples" | "dating" | "friends" | "friend-group" | "open-to-all";
export type R7Depth = "getting-to-know-you" | "reflective" | "deep" | "intimate";

export interface DeepTalkInteraction {
  kind: "deep-talk-couples";
  mode: R7Mode;
  context: R7Context;
  depth: R7Depth;
  revealState: "hidden" | "revealed" | "pool-exhausted";
  adult18PlusAcknowledged: boolean;
}

export interface R7CategoryDefinition {
  id: string;
  label: LocalizedText;
  icon: string;
}

const generalLabels = [
  ["Getting to Know You", "ทำความรู้จัก", "✨", "getting-to-know-you"],
  ["Memories & Experiences", "ความทรงจำและประสบการณ์", "📷", "memories-experiences"],
  ["Identity & Values", "ตัวตนและคุณค่า", "🧭", "identity-values"],
  ["Inner Feelings", "ความรู้สึกภายใน", "💭", "inner-feelings"],
  ["Love & Relationships", "ความรักและความสัมพันธ์", "💞", "love-relationships"],
  ["Trust & Communication", "ความไว้ใจและการสื่อสาร", "🫶", "trust-communication"],
  ["Past & Learning", "อดีตและบทเรียน", "🌱", "past-learning"],
  ["Future & Dreams", "อนาคตและความฝัน", "🌅", "future-dreams"],
  ["Conflict & Forgiveness", "ความขัดแย้งและการให้อภัย", "🕊️", "conflict-forgiveness"],
  ["Hypotheticals", "สถานการณ์สมมติ", "💡", "hypotheticals"],
  ["Romance & Intimacy", "ความโรแมนติกและความใกล้ชิด", "🌷", "romance-intimacy"]
] as const;

const adultLabels = [
  ...generalLabels,
  ["18+", "18+", "🔞", "18-plus"] as const
] as const;

function categoryRecords(mode: R7Mode, values: readonly (readonly [string,string,string,string])[]): R7CategoryDefinition[] {
  return values.map(([en, th, icon, slug]) => ({
    id: `g9-${mode}-${slug}`,
    label: { th, en },
    icon
  }));
}

export const R7_CATEGORY_CATALOG: Record<R7Mode, R7CategoryDefinition[]> = {
  general: categoryRecords("general", generalLabels),
  adult: categoryRecords("adult", adultLabels)
};

export const R7_CONTEXTS: { id: R7Context; label: LocalizedText; description: LocalizedText }[] = [
  { id: "couples", label: { th: "คู่รัก", en: "Couples" }, description: { th: "สำหรับคนที่กำลังคบหากัน", en: "For people in an established romantic relationship." } },
  { id: "dating", label: { th: "คนคุย / คนกำลังจีบ", en: "Dating / Crush" }, description: { th: "สำหรับคนที่กำลังทำความรู้จักกันในเชิงโรแมนติก", en: "For people dating or exploring mutual romantic interest." } },
  { id: "friends", label: { th: "เพื่อน", en: "Friends" }, description: { th: "บทสนทนาระหว่างเพื่อนสองคน", en: "A one-to-one conversation between friends." } },
  { id: "friend-group", label: { th: "กลุ่มเพื่อน", en: "Friend Group" }, description: { th: "สำหรับวงเพื่อนหลายคน", en: "For a group of friends." } },
  { id: "open-to-all", label: { th: "เปิดให้ทุกคน", en: "Open to All" }, description: { th: "บริบทกลาง ๆ สำหรับคนที่อยู่ร่วมวง", en: "For mixed or unspecified interpersonal groups." } }
];

export const R7_DEPTHS: { id: R7Depth; label: LocalizedText; description: LocalizedText }[] = [
  { id: "getting-to-know-you", label: { th: "ทำความรู้จัก", en: "Getting to Know You" }, description: { th: "คำถามเปิดบทสนทนา เรื่องความชอบและเรื่องใกล้ตัว", en: "Openers about preferences and everyday stories." } },
  { id: "reflective", label: { th: "ชวนสะท้อนความคิด", en: "Reflective" }, description: { th: "ชวนคิดถึงคุณค่า ทางเลือก และบทเรียน", en: "Reflect on values, choices and lessons." } },
  { id: "deep", label: { th: "ลึกซึ้ง", en: "Deep" }, description: { th: "สำรวจความรู้สึก ความไว้ใจ และความสัมพันธ์", en: "Explore feelings, trust and meaningful relationships." } },
  { id: "intimate", label: { th: "ใกล้ชิด", en: "Intimate" }, description: { th: "เรื่องละเอียดอ่อนและความใกล้ชิด โดย General ยังคงไม่เป็นเนื้อหาทางเพศ", en: "Sensitive closeness; General stays non-adult and non-sexual." } }
];

export const R7_DIFFICULTY_DESCRIPTIONS: Record<R7Mode, Record<Difficulty, LocalizedText>> = {
  general: {
    basic: { th: "คำถามเริ่มต้นง่าย ๆ สบาย ๆ ใครก็ร่วมคุยได้", en: "Easy, welcoming questions that anyone can join." },
    medium: { th: "ชวนเล่ามุมมองส่วนตัว คุณค่า และรูปแบบความสัมพันธ์", en: "More personal reflections on values and relationship patterns." },
    high: { th: "ถามตรงและท้าทายความคิดมากขึ้น แต่ไม่กดดันให้เปิดเผย", en: "Direct, thought-provoking questions without pressuring disclosure." }
  },
  adult: {
    basic: { th: "เนื้อหาผู้ใหญ่ชัดเจนตั้งแต่ข้อแรก เรื่องแรงดึงดูด การเดต และความชอบด้านความใกล้ชิด", en: "Clearly adult from the first prompt: attraction, dating and intimacy preferences." },
    medium: { th: "พูดตรงขึ้นเรื่องความต้องการ ความสัมพันธ์ เซ็กซ์ ขอบเขต และการสื่อสาร", en: "More direct about desire, relationships, sex, boundaries and communication." },
    high: { th: "คำถามผู้ใหญ่ที่ตรงและเฉพาะเจาะจงที่สุด รวมถึงรสนิยมและแฟนตาซี โดยไม่บรรยายโจ่งแจ้ง", en: "The most direct and specific adult questions, including preferences and fantasies, without graphic detail." }
  }
};

export const R7_CONTENT_PACK_VERSION = 1;
export const R7_CATEGORY_IDS = {
  general: R7_CATEGORY_CATALOG.general.map((item) => item.id),
  adult: R7_CATEGORY_CATALOG.adult.map((item) => item.id)
};
