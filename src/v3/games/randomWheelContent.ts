import type { Difficulty, LocalizedText } from "../model";

export interface RandomWheelOutcome {
  id: string;
  difficulty: Difficulty;
  label: LocalizedText;
  prompt: LocalizedText;
  /** Internal authoring tags only. G1 does not expose a category picker. */
  tags: string[];
}

export const RANDOM_WHEEL_CONTENT: RandomWheelOutcome[] = [
  // Basic — light, easy-to-follow commands.
  {
    id: "g1-basic-01", difficulty: "basic", label: { th: "คำชม", en: "Compliment" },
    prompt: { th: "อาสาหนึ่งคนพูดคำชมที่จริงใจให้ใครสักคนในวง 1 อย่าง", en: "One volunteer gives someone in the group one genuine compliment." },
    tags: ["social", "kind"]
  },
  {
    id: "g1-basic-02", difficulty: "basic", label: { th: "เสียงสัตว์", en: "Animal sound" },
    prompt: { th: "อาสาหนึ่งคนทำเสียงสัตว์ที่เลือกเอง 5 วินาที ให้คนในวงทาย", en: "One volunteer makes an animal sound of their choice for five seconds while the group guesses." },
    tags: ["improv", "sound"]
  },
  {
    id: "g1-basic-03", difficulty: "basic", label: { th: "ท่ารูปปั้น", en: "Freeze pose" },
    prompt: { th: "อาสาหนึ่งคนทำท่ารูปปั้นสุดแปลกค้างไว้ 5 วินาที", en: "One volunteer holds their funniest statue pose for five seconds." },
    tags: ["movement", "silly"]
  },
  {
    id: "g1-basic-04", difficulty: "basic", label: { th: "สามคำ", en: "Three words" },
    prompt: { th: "อาสาหนึ่งคนเล่าว่าวันนี้เป็นอย่างไร โดยใช้เพียง 3 คำ", en: "One volunteer describes their day using exactly three words." },
    tags: ["quick", "talk"]
  },
  {
    id: "g1-basic-05", difficulty: "basic", label: { th: "หน้าตลก", en: "Funny face" },
    prompt: { th: "อาสาหนึ่งคนทำสีหน้าตลก 3 แบบต่อเนื่องกัน", en: "One volunteer makes three different funny faces in a row." },
    tags: ["silly", "expression"]
  },
  {
    id: "g1-basic-06", difficulty: "basic", label: { th: "ผู้ประกาศ", en: "Announcer" },
    prompt: { th: "อาสาหนึ่งคนประกาศชื่อของกินที่ชอบเหมือนกำลังเปิดตัวสินค้า", en: "One volunteer announces their favourite food as if launching a new product." },
    tags: ["improv", "talk"]
  },
  {
    id: "g1-basic-07", difficulty: "basic", label: { th: "อีโมจิ", en: "Emoji mood" },
    prompt: { th: "อาสาหนึ่งคนเลือกอีโมจิแทนอารมณ์ตอนนี้ แล้วอธิบายสั้น ๆ", en: "One volunteer picks an emoji for their current mood and briefly explains why." },
    tags: ["quick", "talk"]
  },
  {
    id: "g1-basic-08", difficulty: "basic", label: { th: "ท่าทาง", en: "Silent acting" },
    prompt: { th: "อาสาหนึ่งคนใบ้คำว่า “กำลังง่วง” โดยห้ามพูด", en: "One volunteer silently acts out “feeling sleepy” without speaking." },
    tags: ["mime", "silly"]
  },
  {
    id: "g1-basic-09", difficulty: "basic", label: { th: "คำติดปาก", en: "Catchphrase" },
    prompt: { th: "อาสาหนึ่งคนคิดคำพูดติดปากประจำตัวขึ้นมา 1 ประโยค", en: "One volunteer invents a personal catchphrase in one sentence." },
    tags: ["creative", "talk"]
  },
  {
    id: "g1-basic-10", difficulty: "basic", label: { th: "เลียนแบบหุ่นยนต์", en: "Robot voice" },
    prompt: { th: "อาสาหนึ่งคนพูดประโยคธรรมดาด้วยเสียงหุ่นยนต์ 10 วินาที", en: "One volunteer speaks in a robot voice for ten seconds." },
    tags: ["voice", "improv"]
  },
  {
    id: "g1-basic-11", difficulty: "basic", label: { th: "ทายของ", en: "Guess the item" },
    prompt: { th: "อาสาหนึ่งคนบรรยายของที่อยู่ใกล้ตัวโดยไม่เอ่ยชื่อ ให้คนในวงทาย", en: "One volunteer describes an object nearby without naming it so the group can guess." },
    tags: ["guessing", "talk"]
  },
  {
    id: "g1-basic-12", difficulty: "basic", label: { th: "ยิ้มค้าง", en: "Big smile" },
    prompt: { th: "อาสาหนึ่งคนยิ้มกว้างที่สุดค้างไว้ 5 วินาที", en: "One volunteer holds their biggest smile for five seconds." },
    tags: ["silly", "expression"]
  },

  // Medium — more participation and creativity.
  {
    id: "g1-medium-01", difficulty: "medium", label: { th: "ขายของ", en: "Sales pitch" },
    prompt: { th: "อาสาหนึ่งคนขายของธรรมดาที่อยู่ใกล้ตัวให้ดูน่าสนใจภายใน 15 วินาที", en: "One volunteer makes an ordinary nearby object sound amazing in a 15-second sales pitch." },
    tags: ["improv", "talk"]
  },
  {
    id: "g1-medium-02", difficulty: "medium", label: { th: "นักพากย์", en: "Sports caster" },
    prompt: { th: "อาสาหนึ่งคนพากย์เหตุการณ์ธรรมดาในวงเหมือนผู้บรรยายกีฬา 15 วินาที", en: "One volunteer narrates an ordinary moment in the room like a sports commentator for 15 seconds." },
    tags: ["improv", "voice"]
  },
  {
    id: "g1-medium-03", difficulty: "medium", label: { th: "คล้องจอง", en: "Make it rhyme" },
    prompt: { th: "อาสาหนึ่งคนแต่งคำคล้องจอง 2 บรรทัด โดยใช้คำที่คนในวงช่วยเสนอ", en: "One volunteer makes a two-line rhyme using a word suggested by the group." },
    tags: ["creative", "wordplay"]
  },
  {
    id: "g1-medium-04", difficulty: "medium", label: { th: "ใบ้สิ่งของ", en: "Mime an object" },
    prompt: { th: "อาสาหนึ่งคนใบ้การใช้งานของสิ่งของ 1 ชนิดโดยไม่ส่งเสียง ให้คนในวงทาย", en: "One volunteer silently mimes using an object while the group guesses what it is." },
    tags: ["mime", "guessing"]
  },
  {
    id: "g1-medium-05", difficulty: "medium", label: { th: "เพลงแต่งสด", en: "Original jingle" },
    prompt: { th: "อาสาหนึ่งคนแต่งเพลงสั้น ๆ ด้วยคำของตัวเองเกี่ยวกับของบนโต๊ะ 10 วินาที", en: "One volunteer creates a ten-second original jingle about something on the table." },
    tags: ["creative", "music"]
  },
  {
    id: "g1-medium-06", difficulty: "medium", label: { th: "ห้ามพูดว่าใช่", en: "Avoid “yes”" },
    prompt: { th: "อาสาหนึ่งคนตอบคำถามจากคนในวง 20 วินาที โดยห้ามใช้คำว่า “ใช่”", en: "One volunteer answers the group's questions for 20 seconds without saying “yes.”" },
    tags: ["wordplay", "challenge"]
  },
  {
    id: "g1-medium-07", difficulty: "medium", label: { th: "วาดมือไม่ถนัด", en: "Other hand" },
    prompt: { th: "อาสาหนึ่งคนวาดรูปดาวด้วยมือข้างที่ไม่ถนัดภายใน 10 วินาที", en: "One volunteer draws a star with their non-dominant hand in ten seconds." },
    tags: ["drawing", "challenge"]
  },
  {
    id: "g1-medium-08", difficulty: "medium", label: { th: "เรื่องสามคำ", en: "Three-word story" },
    prompt: { th: "อาสาหนึ่งคนเล่าเรื่องสั้นโดยต้องใส่คำ 3 คำที่คนในวงเลือก", en: "One volunteer tells a short story that includes three words chosen by the group." },
    tags: ["creative", "talk"]
  },
  {
    id: "g1-medium-09", difficulty: "medium", label: { th: "สโลแกนวง", en: "Group slogan" },
    prompt: { th: "อาสาหนึ่งคนคิดสโลแกนประจำวง 1 ประโยค แล้วพูดด้วยน้ำเสียงโฆษณา", en: "One volunteer invents a one-line slogan for the group and delivers it like an advert." },
    tags: ["creative", "talk"]
  },
  {
    id: "g1-medium-10", difficulty: "medium", label: { th: "พูดกลับคำ", en: "Backwards talk" },
    prompt: { th: "อาสาหนึ่งคนพูดประโยคสั้น ๆ โดยเรียงคำจากท้ายมาหน้า", en: "One volunteer says a short sentence with its words in reverse order." },
    tags: ["wordplay", "challenge"]
  },
  {
    id: "g1-medium-11", difficulty: "medium", label: { th: "โฆษณาตัวเอง", en: "Personal advert" },
    prompt: { th: "อาสาหนึ่งคนแนะนำจุดเด่นของตัวเอง 3 ข้อเหมือนโฆษณา 15 วินาที", en: "One volunteer presents three things they like about themselves in a 15-second advert." },
    tags: ["confidence", "talk"]
  },
  {
    id: "g1-medium-12", difficulty: "medium", label: { th: "อารมณ์เปลี่ยน", en: "Mood switch" },
    prompt: { th: "อาสาหนึ่งคนพูดประโยคเดียวกัน 3 รอบ โดยเปลี่ยนอารมณ์เป็นดีใจ ง่วง และตื่นเต้น", en: "One volunteer says the same sentence three times: excited, sleepy, then surprised." },
    tags: ["voice", "expression"]
  },

  // High — expressive, quick-thinking, and still voluntary.
  {
    id: "g1-high-01", difficulty: "high", label: { th: "เรื่องสด 20 วิ", en: "20-second story" },
    prompt: { th: "อาสาหนึ่งคนแต่งเรื่องสด 20 วินาที โดยต้องมีคำ 3 คำที่คนในวงเลือก", en: "One volunteer improvises a 20-second story using three words chosen by the group." },
    tags: ["improv", "creative"]
  },
  {
    id: "g1-high-02", difficulty: "high", label: { th: "พยากรณ์อากาศ", en: "Weather report" },
    prompt: { th: "อาสาหนึ่งคนรายงานอากาศของเกาะสมมติด้วยท่าทางจริงจัง 20 วินาที", en: "One volunteer gives a serious 20-second weather report for an imaginary island." },
    tags: ["improv", "voice"]
  },
  {
    id: "g1-high-03", difficulty: "high", label: { th: "ลิ้นพัน", en: "Tongue twister" },
    prompt: { th: "อาสาหนึ่งคนพูดประโยค “ยายกินลำไย น้ำลายยายไหลย้อย” ให้ชัด 2 รอบ", en: "One volunteer clearly says “She sells seashells by the seashore” twice." },
    tags: ["speech", "challenge"]
  },
  {
    id: "g1-high-04", difficulty: "high", label: { th: "กลอนสด", en: "Quick poem" },
    prompt: { th: "อาสาหนึ่งคนแต่งกลอนสั้น 4 บรรทัดเกี่ยวกับคืนนี้ โดยแต่งคำขึ้นเอง", en: "One volunteer creates an original four-line poem about tonight." },
    tags: ["creative", "wordplay"]
  },
  {
    id: "g1-high-05", difficulty: "high", label: { th: "ฉากสโลว์โมชัน", en: "Slow motion" },
    prompt: { th: "อาสาหนึ่งคนแสดงฉากหยิบของธรรมดาแบบสโลว์โมชัน 10 วินาที", en: "One volunteer acts out picking up an ordinary object in dramatic slow motion for ten seconds." },
    tags: ["acting", "movement"]
  },
  {
    id: "g1-high-06", difficulty: "high", label: { th: "หนังปริศนา", en: "Mystery movie" },
    prompt: { th: "อาสาหนึ่งคนเล่าโครงเรื่องหนังสมมติ 20 วินาที โดยห้ามบอกชื่อเรื่อง", en: "One volunteer describes the plot of an imaginary movie for 20 seconds without naming it." },
    tags: ["improv", "talk"]
  },
  {
    id: "g1-high-07", difficulty: "high", label: { th: "พิธีกรงานใหญ่", en: "Big event host" },
    prompt: { th: "อาสาหนึ่งคนกล่าวเปิดงานปาร์ตี้คืนนี้เหมือนพิธีกรเวทีใหญ่ 20 วินาที", en: "One volunteer opens tonight's party like the host of a major live event for 20 seconds." },
    tags: ["improv", "voice"]
  },
  {
    id: "g1-high-08", difficulty: "high", label: { th: "เล่าแบบห้ามหยุด", en: "No-pause story" },
    prompt: { th: "อาสาหนึ่งคนเล่าเรื่องต่อเนื่อง 15 วินาที โดยห้ามเว้นช่วงเงียบนานเกิน 1 วินาที", en: "One volunteer tells a story continuously for 15 seconds without pausing for more than one second." },
    tags: ["talk", "challenge"]
  },
  {
    id: "g1-high-09", difficulty: "high", label: { th: "ทายคำใบ้", en: "Rapid clues" },
    prompt: { th: "อาสาหนึ่งคนให้คำใบ้ 5 คำเพื่อให้คนในวงทายสิ่งของหนึ่งอย่าง ห้ามพูดชื่อสิ่งนั้น", en: "One volunteer gives exactly five clues for an object while the group guesses; the object's name is off-limits." },
    tags: ["guessing", "wordplay"]
  },
  {
    id: "g1-high-10", difficulty: "high", label: { th: "เสียงสามตัวละคร", en: "Three characters" },
    prompt: { th: "อาสาหนึ่งคนพูดบทสนทนาสั้น ๆ โดยสลับเสียง 3 ตัวละครภายใน 20 วินาที", en: "One volunteer performs a short dialogue by switching between three character voices within 20 seconds." },
    tags: ["acting", "voice"]
  },
  {
    id: "g1-high-11", difficulty: "high", label: { th: "ขอบคุณจริงใจ", en: "Heartfelt thanks" },
    prompt: { th: "อาสาหนึ่งคนกล่าวขอบคุณคนในวงอย่างจริงใจ 20 วินาที โดยเลือกเล่าเรื่องดี ๆ ที่ประทับใจ", en: "One volunteer gives the group a sincere 20-second thank-you, sharing a positive moment they appreciate." },
    tags: ["social", "kind"]
  },
  {
    id: "g1-high-12", difficulty: "high", label: { th: "เล่าไม่ใช้ชื่อ", en: "No-name story" },
    prompt: { th: "อาสาหนึ่งคนเล่าเรื่องสิ่งของชิ้นโปรด 20 วินาที โดยห้ามบอกชื่อสิ่งของจนจบ", en: "One volunteer describes a favourite object for 20 seconds without naming it until the end." },
    tags: ["creative", "guessing"]
  }
];

export function getRandomWheelPool(difficulty: Difficulty): RandomWheelOutcome[] {
  return RANDOM_WHEEL_CONTENT.filter((item) => item.difficulty === difficulty);
}
