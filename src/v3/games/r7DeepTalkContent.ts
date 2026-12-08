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

function getSupportedContexts(mode: R7Mode, topicIndex: number): R7Context[] {
  if (mode === "general" && topicIndex === 10) return ["couples", "dating"];
  if (mode === "adult" && [3, 4, 5, 7, 8, 9, 10, 11].includes(topicIndex)) return ["couples", "dating"];
  return [...ALL_CONTEXTS];
}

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
        contexts: getSupportedContexts(mode, topicIndex),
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


interface ApprovedSampleAnchor {
  id: string;
  contexts: R7Context[];
  depth: R7Depth;
  categorySlug: string;
  text: LocalizedText;
}

const APPROVED_SAMPLE_ANCHORS: ApprovedSampleAnchor[] = [
  { id: "g9-general-basic-001", contexts: ["open-to-all"], depth: "getting-to-know-you", categorySlug: "getting-to-know-you", text: { th: "ช่วงเวลาไหนของวันที่ชอบที่สุด เพราะอะไร?", en: "What time of day do you enjoy most, and why?" } },
  { id: "g9-general-basic-002", contexts: ["friends"], depth: "getting-to-know-you", categorySlug: "memories-experiences", text: { th: "กิจกรรมอะไรที่ทำแล้วลืมเวลาได้ง่ายที่สุด?", en: "What activity makes you lose track of time?" } },
  { id: "g9-general-basic-003", contexts: ["couples", "dating"], depth: "getting-to-know-you", categorySlug: "love-relationships", text: { th: "อะไรทำให้รู้สึกว่าอีกฝ่ายตั้งใจฟังจริง ๆ?", en: "What makes you feel that the other person is genuinely listening?" } },
  { id: "g9-general-basic-004", contexts: ["friend-group", "open-to-all"], depth: "reflective", categorySlug: "identity-values", text: { th: "คนรอบตัวมักชมเรื่องอะไรในตัวเรา?", en: "What do people around you tend to appreciate about you?" } },

  { id: "g9-general-medium-001", contexts: ["friends", "friend-group"], depth: "reflective", categorySlug: "identity-values", text: { th: "มีความเชื่อข้อไหนที่เปลี่ยนไปมากเมื่อโตขึ้น?", en: "What belief has changed the most as you've grown older?" } },
  { id: "g9-general-medium-002", contexts: ["couples", "dating"], depth: "reflective", categorySlug: "trust-communication", text: { th: "เวลามีเรื่องไม่สบายใจ อยากให้อีกฝ่ายเข้าหาแบบไหน?", en: "When something is bothering you, how would you like the other person to approach you?" } },
  { id: "g9-general-medium-003", contexts: ["open-to-all", "friends"], depth: "deep", categorySlug: "inner-feelings", text: { th: "มีเรื่องอะไรที่คนมักเข้าใจผิดเกี่ยวกับเรา?", en: "What is something people often misunderstand about you?" } },
  { id: "g9-general-medium-004", contexts: ["friend-group", "open-to-all"], depth: "reflective", categorySlug: "future-dreams", text: { th: "มีความฝันข้อไหนที่ยังอยากลอง แม้จะยังไม่มั่นใจ?", en: "What is one dream you still want to pursue, even though you're unsure about it?" } },

  { id: "g9-general-high-001", contexts: ["couples", "dating"], depth: "deep", categorySlug: "love-relationships", text: { th: "มีเรื่องไหนในความสัมพันธ์ที่เรารู้ว่าต้องพูด แต่ยังผัดวันอยู่?", en: "What is something in a relationship that you know needs discussing but keep putting off?" } },
  { id: "g9-general-high-002", contexts: ["friends", "friend-group"], depth: "deep", categorySlug: "conflict-forgiveness", text: { th: "เคยมีคำขอโทษแบบไหนที่อยากได้รับ แต่ไม่เคยเอ่ยปากขอ?", en: "What kind of apology have you wished for but never asked to receive?" } },
  { id: "g9-general-high-003", contexts: ["open-to-all"], depth: "deep", categorySlug: "inner-feelings", text: { th: "ด้านไหนของตัวเองที่ปกป้องไว้มากที่สุด แม้คนสนิทก็อาจไม่เห็น?", en: "What part of yourself do you protect most, even from people close to you?" } },
  { id: "g9-general-high-004", contexts: ["couples", "dating"], depth: "intimate", categorySlug: "romance-intimacy", text: { th: "อะไรทำให้รู้สึกใกล้ชิดกับใครสักคน แม้ไม่ได้พูดอะไรเลย?", en: "What makes you feel close to someone even when neither of you says a word?" } },

  { id: "g9-adult-basic-001", contexts: ["dating", "couples"], depth: "getting-to-know-you", categorySlug: "getting-to-know-you", text: { th: "เสน่ห์แบบไหนของผู้ใหญ่คนหนึ่งที่ทำให้เราอยากสานต่อ?", en: "What kind of adult charm makes you want to take things further with someone?" } },
  { id: "g9-adult-basic-002", contexts: ["dating", "couples"], depth: "reflective", categorySlug: "love-relationships", text: { th: "สัญญาณแบบไหนทำให้รู้ว่าอีกฝ่ายกำลังจีบ ไม่ได้แค่เป็นมิตร?", en: "What tells you that someone is flirting rather than just being friendly?" } },
  { id: "g9-adult-basic-003", contexts: ["couples", "dating"], depth: "intimate", categorySlug: "romance-intimacy", text: { th: "การแสดงความรักแบบไหนทำให้รู้สึกเป็นที่ต้องการมากที่สุด?", en: "What kind of affection makes you feel most desired?" } },
  { id: "g9-adult-basic-004", contexts: ["friends", "open-to-all"], depth: "getting-to-know-you", categorySlug: "memories-experiences", text: { th: "เคยมีเดตครั้งไหนที่พังแต่กลายเป็นเรื่องขำที่จำไม่ลืม?", en: "Have you had a date that went badly but became an unforgettable funny story?" } },

  { id: "g9-adult-medium-001", contexts: ["couples", "dating"], depth: "intimate", categorySlug: "romance-intimacy", text: { th: "ความใกล้ชิดแบบไหนทำให้รู้สึกผ่อนคลายและปลอดภัยที่สุด?", en: "What kind of intimacy makes you feel most relaxed and safe?" } },
  { id: "g9-adult-medium-002", contexts: ["couples", "dating"], depth: "deep", categorySlug: "trust-communication", text: { th: "มีขอบเขตเรื่องเซ็กซ์ข้อไหนที่อยากให้อีกฝ่ายถามให้ชัดก่อนเสมอ?", en: "What sexual boundary would you always want a partner to ask about clearly first?" } },
  { id: "g9-adult-medium-003", contexts: ["couples", "dating"], depth: "intimate", categorySlug: "18-plus", text: { th: "มีจินตนาการแบบไหนที่อยากเล่าให้อีกฝ่ายฟัง โดยไม่จำเป็นต้องทำตามจริง?", en: "What fantasy would you like to tell a partner about without needing to act it out?" } },
  { id: "g9-adult-medium-004", contexts: ["friends", "friend-group"], depth: "reflective", categorySlug: "past-learning", text: { th: "ประสบการณ์ความสัมพันธ์แบบไหนสอนให้รู้จักขอบเขตของตัวเองมากขึ้น?", en: "What relationship experience taught you more about your own boundaries?" } },

  { id: "g9-adult-high-001", contexts: ["couples", "dating"], depth: "intimate", categorySlug: "18-plus", text: { th: "เรื่องบนเตียงข้อไหนที่อยากให้อีกฝ่ายถามตรง ๆ แทนการเดาใจ?", en: "What bedroom preference would you rather a partner ask about directly instead of guessing?" } },
  { id: "g9-adult-high-002", contexts: ["couples", "dating"], depth: "intimate", categorySlug: "18-plus", text: { th: "มีแฟนตาซีทางเพศแบบไหนที่อยากพูดถึงอย่างเปิดเผย แต่ยังต้องการกำหนดขอบเขตให้ชัด?", en: "What sexual fantasy would you like to discuss openly while still setting clear boundaries?" } },
  { id: "g9-adult-high-003", contexts: ["couples"], depth: "intimate", categorySlug: "romance-intimacy", text: { th: "การเป็นฝ่ายนำหรือเป็นฝ่ายตามแบบไหนตรงกับความต้องการของเรามากกว่า เพราะอะไร?", en: "Do you prefer taking the lead or following your partner's lead, and why?" } },
  { id: "g9-adult-high-004", contexts: ["dating", "couples"], depth: "deep", categorySlug: "18-plus", text: { th: "เรื่องความพึงพอใจทางเพศข้อไหนที่อยากสื่อสารให้ชัดขึ้น แต่ยังไม่เคยเริ่มคุย?", en: "What about your sexual satisfaction would you like to communicate more clearly but have not brought up yet?" } }
];

const GENERATED_R7_CONTENT: R7DeepTalkRecord[] = [
  ...(["basic","medium","high"] as const).flatMap((difficulty) => buildPack("general", difficulty)),
  ...(["basic","medium","high"] as const).flatMap((difficulty) => buildPack("adult", difficulty))
];

const APPROVED_ANCHORS_BY_ID = new Map<string, ApprovedSampleAnchor>(
  APPROVED_SAMPLE_ANCHORS.map((anchor) => [anchor.id, anchor] as const)
);

export const R7_DEEP_TALK_CONTENT: R7DeepTalkRecord[] = GENERATED_R7_CONTENT.map((record) => {
  const anchor = APPROVED_ANCHORS_BY_ID.get(record.id);
  if (!anchor) return record;
  return {
    ...record,
    categoryId: `g9-${record.mode}-${anchor.categorySlug}`,
    contexts: [...anchor.contexts],
    depth: anchor.depth,
    text: anchor.text
  };
});

export function getR7DeepTalkRecord(id: string): R7DeepTalkRecord | undefined {
  return R7_DEEP_TALK_CONTENT.find((record) => record.id === id);
}
