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
    description: { th: "แตะการ์ดเปิดประโยคชวนแฉ ใครเคยทำอาจจิบตามกติกาวง", en: "Tap to reveal a confession-worthy statement. Anyone who has done it may sip by group agreement." },
    rules: { th: "เปิดข้อความทีละใบ ใครที่เคยทำอาจจิบหรือรับ 1 ช็อตตามข้อตกลงของวง ทุกคนปฏิเสธได้ แอปไม่บันทึกคำตอบหรือระบุตัวบุคคล", en: "Reveal one statement at a time. Anyone who has done it may take a sip or one agreed shot. Anyone can pass; the app records no answers or identities." },
    difficultyDescriptions: {
      basic: { th: "เรื่องปั่น ๆ ฮา ๆ ในชีวิตประจำวันและพฤติกรรมตอนปาร์ตี้", en: "Funny everyday chaos and the way people act at a party." },
      medium: { th: "เรื่องส่วนตัว ความลับ ความสัมพันธ์ และวีรกรรมแสบ ๆ ที่เพื่อนชอบแซว", en: "Personal stories, secrets, relationships and the wild moments friends love to roast." },
      high: { th: "ความลับและความจริงที่กล้าเปิดเผย พร้อมเรื่องวัดใจที่ทำให้ทั้งวงร้องว้าว", en: "Private truths and bold revelations that make the whole group go wow." }
    }
  },
  {
    id: "most-likely-to",
    emoji: "👉",
    accent: "violet",
    name: { th: "ใครมีโอกาสมากที่สุด", en: "Most Likely To" },
    description: { th: "เปิดสถานการณ์ให้ทุกคนอ่าน นับถอยหลัง แล้วชี้เลือกกันในวง", en: "Read a scenario, count down, then point at someone in the group." },
    rules: { th: "แสดงสถานการณ์ให้อ่าน 5 วินาที แล้วนับ 3–2–1 ก่อนขึ้นคำว่า ชี้เลย! คนที่ถูกชี้มากที่สุดอาจรับ 1 ช็อตตามข้อตกลงของวง หากเสมอให้กลุ่มตัดสินกันเอง แอปไม่เก็บผลโหวต", en: "Show each scenario for five seconds, then count down 3–2–1 before POINT. The person pointed to most may take one agreed shot under the group's rules. The group settles ties; no votes are stored." },
    difficultyDescriptions: {
      basic: { th: "สถานการณ์ปั่น ๆ ฮา ๆ ในชีวิตประจำวันและพฤติกรรมตอนปาร์ตี้", en: "Funny everyday chaos and party behavior." },
      medium: { th: "สถานการณ์ส่วนตัว ความลับ ความสัมพันธ์ และวีรกรรมแสบ ๆ", en: "Personal scenarios, secrets, relationships and cheeky stories." },
      high: { th: "สถานการณ์วัดใจที่เปิดเผยความจริงและชวนให้เพื่อนแซว", en: "Daring scenarios that reveal bold truths and give the group plenty to tease about." }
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
