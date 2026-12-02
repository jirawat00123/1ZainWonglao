export type GameCategoryId = "party" | "conversation" | "knowledge" | "action" | "couples";

export interface GameDefinition {
  id: string;
  name: { th: string; en: string };
  description: { th: string; en: string };
  category: GameCategoryId;
  emoji: string;
  accent: "blue" | "coral" | "gold" | "green" | "violet" | "pink";
}

export const GAME_CATEGORIES: { id: GameCategoryId; icon: string }[] = [
  { id: "party", icon: "🎉" },
  { id: "conversation", icon: "💬" },
  { id: "knowledge", icon: "🧠" },
  { id: "action", icon: "⚡" },
  { id: "couples", icon: "💗" }
];

export const GAMES: GameDefinition[] = [
  {
    id: "random-wheel",
    name: { th: "วงล้อสุ่มผู้เล่น", en: "Random Wheel" },
    description: { th: "หมุนวงล้อเพื่อสุ่มเลือกผู้เล่นหรือทีมในแต่ละรอบ", en: "Spin to randomly pick a player or team for the next turn." },
    category: "party", emoji: "🎡", accent: "blue"
  },
  {
    id: "never-have-i-ever",
    name: { th: "ฉันไม่เคย...", en: "Never Have I Ever" },
    description: { th: "เปิดประโยคชวนเล่าเรื่อง แล้วค้นพบประสบการณ์ที่ไม่เคยรู้ของกันและกัน", en: "Reveal prompts and discover surprising things your friends have or have not done." },
    category: "party", emoji: "🙋", accent: "coral"
  },
  {
    id: "most-likely-to",
    name: { th: "ใครมีโอกาสมากที่สุด", en: "Most Likely To" },
    description: { th: "โหวตแบบส่วนตัวว่าใครตรงกับคำถามมากที่สุด แล้วเปิดผลพร้อมกัน", en: "Vote privately for the person who best fits each prompt, then reveal together." },
    category: "conversation", emoji: "🗳️", accent: "violet"
  },
  {
    id: "truth-or-dare",
    name: { th: "จริงหรือกล้า", en: "Truth or Dare" },
    description: { th: "ผู้เล่นเลือกจริงหรือกล้าในแต่ละตา พร้อมสิทธิ์ขอผ่านได้เสมอ", en: "Choose Truth or Dare on each turn, with the option to skip at any time." },
    category: "party", emoji: "🎤", accent: "pink"
  },
  {
    id: "quiz",
    name: { th: "เกมตอบคำถาม", en: "Quiz" },
    description: { th: "ตอบคำถามแบบ 4 ตัวเลือก แข่งขันได้ทั้งแบบเดี่ยวและแบบทีม", en: "Answer four-option questions in individual or team play." },
    category: "knowledge", emoji: "🧠", accent: "gold"
  },
  {
    id: "charades",
    name: { th: "เกมใบ้คำ", en: "Charades" },
    description: { th: "ใช้ท่าทางใบ้คำให้เพื่อนทาย พร้อมจับเวลาในแต่ละรอบ", en: "Act out a secret word and let the group guess before time runs out." },
    category: "action", emoji: "🎭", accent: "green"
  },
  {
    id: "reaction-test",
    name: { th: "ทดสอบปฏิกิริยา", en: "Reaction Test" },
    description: { th: "วัดความไวในการตอบสนอง ใครแตะได้เร็วที่สุดเป็นผู้ชนะ", en: "Test your reflexes and see who reacts fastest." },
    category: "action", emoji: "⚡", accent: "blue"
  },
  {
    id: "kings-cup",
    name: { th: "King's Cup", en: "King's Cup" },
    description: { th: "จั่วไพ่ดิจิทัลและทำตามกติกาหรือกิจกรรมทดแทนที่เลือกไว้", en: "Draw digital cards and follow the selected rules or alternative activities." },
    category: "party", emoji: "🃏", accent: "gold"
  },
  {
    id: "deep-talk-couples",
    name: { th: "Deep Talk คู่รัก", en: "Deep Talk Couples" },
    description: { th: "คำถามชวนเปิดใจสำหรับคู่รัก ตั้งแต่ความทรงจำไปจนถึงอนาคต", en: "Meaningful couple prompts, from shared memories to the future." },
    category: "couples", emoji: "💞", accent: "pink"
  }
];
