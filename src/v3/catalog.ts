import type { Difficulty, GameId, LocalizedText } from "./model";

export interface GameDefinition {
  id: GameId;
  emoji: string;
  accent: string;
  name: LocalizedText;
  description: LocalizedText;
  rules: LocalizedText;
  difficultyDescriptions: Record<Difficulty, LocalizedText>;
}

export const GAMES: GameDefinition[] = [
  {
    id: "random-wheel",
    emoji: "🎡",
    accent: "blue",
    name: { th: "วงล้อสุ่มคำสั่ง", en: "Random Wheel" },
    description: { th: "หมุนวงล้อ 6 หมวด แล้วสุ่มภารกิจจากหมวดที่เลือก", en: "Spin across six fixed categories, then draw a task from the selected category." },
    rules: { th: "ระบบสุ่มหมวดก่อนแล้วสุ่มภารกิจในหมวดนั้น หมวดและภารกิจเดิมสามารถออกซ้ำได้ เลือก General หรือ Adult (20+) ซึ่งเป็นชุดเนื้อหาแยกจากกัน ไม่มีทีมและไม่มีการสุ่มชื่อผู้เล่น", en: "The game draws a category first, then a task from that category. Categories and tasks may repeat. General and Adult (20+) use separate content packs. There are no teams or app-selected players." },
    difficultyDescriptions: {
      basic: { th: "ภารกิจสั้น ๆ เข้าใจง่าย โทษ 1 ช็อตเมื่อการ์ดกำหนด", en: "Quick, easy-to-follow tasks with a one-shot penalty when specified." },
      medium: { th: "ภารกิจที่ต้องตอบสนองไวขึ้น โทษ 1–2 ช็อตตามการ์ด", en: "More demanding tasks with one- or two-shot penalties as specified." },
      high: { th: "ภารกิจท้าทายที่สุด โทษไม่เกิน 2 ช็อตต่อคนต่อผลลัพธ์", en: "The most intense tasks, capped at two shots per person per result." }
    }
  },
  {
    id: "never-have-i-ever",
    emoji: "🙋",
    accent: "coral",
    name: { th: "ฉันไม่เคย...", en: "Never Have I Ever" },
    description: { th: "เปิดการ์ดข้อความ แล้วแลกเปลี่ยนประสบการณ์กันในวง", en: "Reveal a statement and share experiences around the group." },
    rules: { th: "แสดงข้อความทีละใบ ทุกคนตอบสนองกันด้วยตัวเอง ไม่มีการบันทึกคำตอบหรือระบุตัวบุคคล", en: "One statement appears at a time. People respond in person; the app records no answers or identities." },
    difficultyDescriptions: {
      basic: { th: "เรื่องทั่วไปและประสบการณ์ในชีวิตประจำวัน", en: "Everyday life and common experiences." },
      medium: { th: "เรื่องส่วนตัวและประสบการณ์ที่ลึกขึ้น", en: "More personal experiences and stories." },
      high: { th: "เรื่องที่เปิดเผยตัวตนและความทรงจำมากขึ้น", en: "More revealing personal stories and memories." }
    }
  },
  {
    id: "most-likely-to",
    emoji: "👉",
    accent: "violet",
    name: { th: "ใครมีโอกาสมากที่สุด", en: "Most Likely To" },
    description: { th: "อ่านสถานการณ์แล้วให้ทุกคนชี้เลือกกันในชีวิตจริง", en: "Read a scenario and let everyone point in person." },
    rules: { th: "หลังแสดงข้อความจะมีเวลาคิดและนับถอยหลัง 3–2–1 การชี้เลือกเกิดขึ้นในวง แอปไม่เก็บคะแนนหรือผลโหวต", en: "A short thinking period and 3–2–1 countdown follow each prompt. The group points in person; no votes or scores are collected." },
    difficultyDescriptions: {
      basic: { th: "สถานการณ์สบาย ๆ ในชีวิตประจำวัน", en: "Light, everyday scenarios." },
      medium: { th: "สถานการณ์ที่สะท้อนนิสัยและความสัมพันธ์", en: "Scenarios about personality and relationships." },
      high: { th: "สถานการณ์สมมติที่ชวนคิดและคาดเดามากขึ้น", en: "More thought-provoking hypothetical scenarios." }
    }
  },
  {
    id: "truth-or-dare",
    emoji: "🎤",
    accent: "pink",
    name: { th: "จริงหรือกล้า", en: "Truth or Dare" },
    description: { th: "เลือกความจริง คำท้า หรือสุ่มผสม แล้วเปิดทีละรายการ", en: "Choose Truth, Dare, or a random mix and reveal one item at a time." },
    rules: { th: "เลือกโหมดก่อนเริ่ม เนื้อหาจริงและคำท้ามีประวัติไม่ซ้ำแยกจากกัน กิจกรรมในชีวิตจริงเป็นความสมัครใจเสมอ", en: "Choose a mode before starting. Truth and Dare have separate no-repeat pools. Real-world participation is always voluntary." },
    difficultyDescriptions: {
      basic: { th: "คำถามและกิจกรรมเบา ๆ", en: "Light questions and activities." },
      medium: { th: "คำถามและกิจกรรมที่ต้องเปิดใจมากขึ้น", en: "More expressive questions and activities." },
      high: { th: "คำถามและกิจกรรมที่เข้มข้นขึ้น โดยยังเลือกปฏิเสธได้", en: "More intense prompts while keeping every real-world choice voluntary." }
    }
  },
  {
    id: "reaction-test",
    emoji: "⚡",
    accent: "green",
    name: { th: "ทดสอบปฏิกิริยา", en: "Reaction Test" },
    description: { th: "วางนิ้วบนหน้าจอแล้วตอบสนองเมื่อสัญญาณปรากฏ", en: "Place fingers on the screen and react when the signal appears." },
    rules: { th: "ใช้นิ้วหลายจุดบนอุปกรณ์จอสัมผัส สัญญาณจะสุ่มเวลา ผู้ที่ปล่อยนิ้วช้าที่สุดจะแสดงตำแหน่งบนหน้าจอโดยไม่ระบุชื่อ", en: "Multiple touch points are supported on touch devices. The signal timing is randomized; the slowest release location is highlighted without identifying anyone." },
    difficultyDescriptions: {
      basic: { th: "สัญญาณชัดเจนและจังหวะคาดเดาง่ายกว่า", en: "Clearer signals and gentler timing." },
      medium: { th: "สัญญาณและช่วงเวลาหลากหลายขึ้น", en: "More varied signals and timing." },
      high: { th: "สัญญาณซับซ้อนและจังหวะตอบสนองยากขึ้น", en: "More complex signals and tighter reaction timing." }
    }
  },
  {
    id: "kings-cup",
    emoji: "🃏",
    accent: "gold",
    name: { th: "King's Cup", en: "King's Cup" },
    description: { th: "จั่วไพ่จากสำรับดิจิทัล 52 ใบ พร้อมกติกา V3", en: "Draw from a 52-card virtual deck with the V3 house rules." },
    rules: { th: "ใช้ไพ่ 52 ใบโดยไม่มีโจ๊กเกอร์ ไพ่แต่ละใบออกได้ครั้งเดียวต่อสำรับ กติกาเป็นรูปแบบเฉพาะของแอป และการร่วมกิจกรรมเกี่ยวกับเครื่องดื่มเป็นทางเลือก", en: "A standard 52-card deck is used without Jokers. Each card appears once per deck. These are app-specific house rules; drink-related participation is optional." },
    difficultyDescriptions: {
      basic: { th: "กติกาและกิจกรรมแบบเบา ๆ", en: "Light rules and activities." },
      medium: { th: "กติกาที่ต้องมีปฏิสัมพันธ์มากขึ้น", en: "Rules that invite more interaction." },
      high: { th: "กติกาที่ซับซ้อนและสร้างสรรค์ขึ้น โดยไม่บังคับดื่ม", en: "More involved and creative rules without forced drinking." }
    }
  },
  {
    id: "deep-talk-couples",
    emoji: "💬",
    accent: "teal",
    name: { th: "Deep Talk", en: "Deep Talk" },
    description: { th: "คำถามชวนเปิดใจสำหรับคู่รัก คนคุย เพื่อน และกลุ่มเพื่อน", en: "Meaningful prompts for couples, dates, friends, and groups." },
    rules: { th: "เลือกบริบทและระดับความลึกของบทสนทนา แล้วแสดงคำถามทีละข้อ ทุกคนที่อยู่ในวงสามารถตอบได้โดยไม่ต้องระบุชื่อ", en: "Choose a conversation context and depth, then reveal one prompt at a time. Anyone present may answer; no names are needed." },
    difficultyDescriptions: {
      basic: { th: "ทำความรู้จักและแบ่งปันเรื่องทั่วไป", en: "Getting acquainted and sharing everyday stories." },
      medium: { th: "สะท้อนความคิด คุณค่า และความรู้สึก", en: "Reflecting on values, thoughts, and feelings." },
      high: { th: "สำรวจความรู้สึก ความสัมพันธ์ และมุมมองอย่างลึกซึ้ง", en: "Exploring feelings, relationships, and perspectives in depth." }
    }
  }
];

export const DIFFICULTIES: Difficulty[] = ["basic", "medium", "high"];

export function getGame(gameId: GameId): GameDefinition {
  const game = GAMES.find((item) => item.id === gameId);
  if (!game) throw new Error(`Unknown active game: ${gameId}`);
  return game;
}
