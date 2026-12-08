import type { Difficulty, LocalizedText } from "../model";
import type { R7Context, R7Depth, R7Mode } from "./r7DeepTalkTypes";
import { R7_CATEGORY_CATALOG } from "./r7DeepTalkTypes";

export interface R7DeepTalkRecord {
  id: string;
  gameId: "deep-talk-couples";
  mode: R7Mode;
  difficulty: Difficulty;
  categoryId: string;
  depth: R7Depth;
  contexts: R7Context[];
  text: LocalizedText;
  requiresAdultConfirmation: boolean;
}

const ALL_CONTEXTS: R7Context[] = ["couples", "dating", "friends", "friend-group", "open-to-all"];
const DEPTHS: R7Depth[] = ["getting-to-know-you", "reflective", "deep", "intimate"];

const TOPICS: Record<R7Mode, string[]> = {
  general: [
    "ช่วงเวลาว่าง / free time", "ความทรงจำ / memories", "ตัวตน / identity", "ความรู้สึก / feelings",
    "ความสัมพันธ์ / relationships", "การสื่อสาร / communication", "บทเรียนชีวิต / life lessons",
    "ความฝัน / future dreams", "การให้อภัย / forgiveness", "สถานการณ์สมมติ / hypothetical choices",
    "ความใกล้ชิดทางใจ / emotional closeness"
  ],
  adult: [
    "แรงดึงดูด / attraction", "ประสบการณ์เดต / dating experiences", "ตัวตนและความต้องการ / identity and desire",
    "ความรู้สึกทางเพศ / sexual feelings", "ความสัมพันธ์ผู้ใหญ่ / adult relationships",
    "ขอบเขตและการสื่อสารเรื่องเซ็กซ์ / sexual boundaries and communication",
    "บทเรียนจากความสัมพันธ์ / relationship lessons", "ความฝันด้านความใกล้ชิด / intimacy hopes",
    "ความขัดแย้งเรื่องความต้องการ / desire conflicts", "แฟนตาซี / fantasies",
    "ความโรแมนติกและความใกล้ชิด / romance and intimacy", "18+ และความชอบส่วนตัว / 18+ personal preferences"
  ]
};

const FORMS: Record<R7Mode, Record<Difficulty, [string,string][]>> = {
  general: {
    basic: [
      ["เรื่องไหนเกี่ยวกับ{th}ที่ชอบที่สุด?","What do you enjoy most about {en}?"],
      ["มีช่วงเวลาไหนเกี่ยวกับ{th}ที่จำได้ดี?","What moment related to {en} do you remember fondly?"],
      ["ถ้าเล่าเรื่อง{th}ให้คนอื่นฟังหนึ่งเรื่องจะเลือกเรื่องไหน?","What one story about {en} would you share with someone?"],
      ["อะไรทำให้{th}เป็นเรื่องที่มีความหมายสำหรับเรา?","What makes {en} meaningful to you?"]
    ],
    medium: [
      ["ประสบการณ์เกี่ยวกับ{th}แบบไหนเปลี่ยนมุมมองเรา?","What experience with {en} changed your perspective?"],
      ["มีความเชื่อข้อไหนเกี่ยวกับ{th}ที่เปลี่ยนไปตามเวลา?","What belief about {en} has changed over time?"],
      ["เรื่องไหนเกี่ยวกับ{th}ที่อยากเข้าใจตัวเองให้มากขึ้น?","What about {en} would you like to understand better about yourself?"],
      ["มีสิ่งใดเกี่ยวกับ{th}ที่อยากสื่อสารให้คนใกล้ตัวเข้าใจ?","What about {en} would you like people close to you to understand?"]
    ],
    high: [
      ["มีความจริงข้อไหนเกี่ยวกับ{th}ที่ยังพูดออกมาได้ยาก?","What truth about {en} is still difficult for you to say aloud?"],
      ["เรื่องไหนเกี่ยวกับ{th}ที่ส่งผลต่อการเลือกของเรามากกว่าที่คิด?","What about {en} affects your choices more than you realize?"],
      ["มีอะไรเกี่ยวกับ{th}ที่อยากเปลี่ยนแต่ยังลังเล?","What about {en} would you like to change but still hesitate to?"],
      ["ถ้าซื่อสัตย์กับตัวเองที่สุด เรื่องไหนเกี่ยวกับ{th}ที่ต้องยอมรับ?","If completely honest with yourself, what about {en} would you need to admit?"]
    ]
  },
  adult: {
    basic: [
      ["อะไรเกี่ยวกับ{th}ที่ทำให้รู้สึกมีเสน่ห์และเป็นตัวเอง?","What about {en} helps you feel attractive and authentic?"],
      ["ประสบการณ์เกี่ยวกับ{th}ครั้งไหนทำให้ค้นพบความชอบของตัวเอง?","What experience with {en} helped you discover your preferences?"],
      ["มีเรื่องไหนเกี่ยวกับ{th}ที่อยากให้คนคุยถามอย่างตรงไปตรงมา?","What about {en} would you like someone you date to ask directly?"],
      ["อะไรทำให้{th}รู้สึกน่าตื่นเต้นแต่ยังสบายใจ?","What makes {en} exciting while still feeling comfortable?"]
    ],
    medium: [
      ["มีประเด็นไหนเกี่ยวกับ{th}ที่ควรคุยกันให้ชัดก่อนความสัมพันธ์ลึกซึ้งขึ้น?","What about {en} should be discussed clearly before intimacy deepens?"],
      ["ประสบการณ์เกี่ยวกับ{th}แบบไหนสอนให้รู้จักขอบเขตของตัวเอง?","What experience with {en} taught you about your boundaries?"],
      ["มีความต้องการเรื่องไหนเกี่ยวกับ{th}ที่อยากสื่อสารโดยไม่กลัวถูกตัดสิน?","What desire around {en} would you like to express without judgment?"],
      ["อะไรทำให้คุยเรื่อง{th}ได้อย่างตรงไปตรงมาและเคารพกัน?","What helps people discuss {en} frankly and respectfully?"]
    ],
    high: [
      ["เรื่องไหนเกี่ยวกับ{th}ที่อยากให้อีกฝ่ายถามตรง ๆ แทนการเดาใจ?","What about {en} would you rather a partner ask directly instead of guessing?"],
      ["มีความชอบหรือแฟนตาซีเรื่องไหนเกี่ยวกับ{th}ที่อยากพูดถึงพร้อมกำหนดขอบเขตชัดเจน?","What preference or fantasy about {en} would you discuss while setting clear boundaries?"],
      ["อะไรเกี่ยวกับ{th}ที่ไม่อยากลดทอนเพื่อเอาใจคนอื่นอีกแล้ว?","What about {en} are you no longer willing to minimize just to please someone?"],
      ["ถ้าต้องบอกความจริงเรื่อง{th}อย่างไม่อ้อมค้อม จะพูดว่าอะไร?","What would you say frankly if you had to tell the truth about {en}?"]
    ]
  }
};

function buildPack(mode: R7Mode, difficulty: Difficulty): R7DeepTalkRecord[] {
  const categories = R7_CATEGORY_CATALOG[mode];
  const topics = TOPICS[mode];
  const forms = FORMS[mode][difficulty];
  const output: R7DeepTalkRecord[] = [];
  topics.forEach((topic, topicIndex) => {
    forms.forEach(([thForm,enForm], formIndex) => {
      const [thTopic,enTopic] = topic.split(" / ");
      const th = thForm.replaceAll("{th}", thTopic);
      const en = enForm.replaceAll("{en}", enTopic);
      const category = categories[topicIndex];
      output.push({
        id: `g9-${mode}-${difficulty}-${String(output.length+1).padStart(3,"0")}`,
        gameId: "deep-talk-couples",
        mode,
        difficulty,
        categoryId: category.id,
        depth: DEPTHS[formIndex],
        contexts: mode === "adult" && topicIndex === 11 ? ["couples","dating"] : [...ALL_CONTEXTS],
        text: { th, en },
        requiresAdultConfirmation: mode === "adult"
      });
    });
  });
  const extras = mode === "general"
    ? [
      ["ถ้าได้กลับไปคุยกับตัวเองเมื่อห้าปีก่อน เรื่องไหนเกี่ยวกับชีวิตที่อยากบอก?","If you could talk to your five-years-younger self, what would you say about life?"],
      ["มีเรื่องไหนที่อยากให้คนรอบตัวเข้าใจโดยไม่ต้องอธิบายซ้ำ?","What would you like people around you to understand without repeated explanations?"],
      ["ความสัมพันธ์แบบไหนช่วยให้เราเติบโตโดยไม่เสียตัวตน?","What kind of relationship helps you grow without losing yourself?"],
      ["มีความกลัวอะไรที่อยากเลิกให้มันตัดสินใจแทนเรา?","What fear would you like to stop making decisions for you?"],
      ["มีเรื่องไหนที่ยังอยากถามตัวเองอย่างจริงจัง?","What is something you still want to ask yourself seriously?"],
      ["อะไรคือสิ่งที่อยากรักษาไว้แม้ชีวิตกำลังเปลี่ยน?","What would you like to preserve even as life changes?"]
    ]
    : [
      ["มีขอบเขตเรื่องส่วนตัวข้อไหนที่อยากให้อีกฝ่ายเคารพโดยไม่ต้องเตือน?","What personal boundary would you want a partner to respect without reminders?"],
      ["ความพึงพอใจทางเพศแบบไหนที่อยากสื่อสารให้ชัดขึ้น?","What aspect of sexual satisfaction would you like to communicate more clearly?"]
    ];
  extras.forEach(([th,en], index) => {
    const category = categories[index % categories.length];
    output.push({
      id: `g9-${mode}-${difficulty}-${String(output.length+1).padStart(3,"0")}`,
      gameId: "deep-talk-couples",
      mode,
      difficulty,
      categoryId: category.id,
      depth: DEPTHS[index % 4],
      contexts: [...ALL_CONTEXTS],
      text: { th, en },
      requiresAdultConfirmation: mode === "adult"
    });
  });
  return output;
}

export const R7_DEEP_TALK_CONTENT: R7DeepTalkRecord[] = [
  ...(["basic","medium","high"] as const).flatMap((difficulty) => buildPack("general", difficulty)),
  ...(["basic","medium","high"] as const).flatMap((difficulty) => buildPack("adult", difficulty))
];

export function getR7DeepTalkRecord(id: string): R7DeepTalkRecord | undefined {
  return R7_DEEP_TALK_CONTENT.find((record) => record.id === id);
}
