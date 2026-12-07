import type { Difficulty, LocalizedText } from "../model";

export type RandomWheelFamily = "A" | "B" | "C" | "D" | "E" | "F";
export type RandomWheelTheme = "carnival" | "casino" | "party";

export interface RandomWheelOutcome {
  id: string;
  difficulty: Difficulty;
  label: LocalizedText;
  prompt: LocalizedText;
  family: RandomWheelFamily;
  isAdult: boolean;
  /** Internal authoring tags only. G1 does not expose a category picker. */
  tags: string[];
}

/** Owner-approved content packs: 50 General + 20 18+ for each difficulty. */
export const RANDOM_WHEEL_CONTENT: RandomWheelOutcome[] = [
  {
    "id": "G1-B-G-001",
    "difficulty": "basic",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "เป่ายิ้งฉุบ!",
      "en": "Rock, Paper, Scissors!"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเป่ายิ้งฉุบกับคนที่นั่งทางขวา ใครแพ้ทำท่าดีใจเกินเบอร์ 5 วินาที",
      "en": "The spinner plays rock, paper, scissors with the person on their right. The loser celebrates dramatically for five seconds."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-B-G-002",
    "difficulty": "basic",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ปรบมือตามจังหวะ",
      "en": "Clap the Beat"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อตบมือเป็นจังหวะสั้น ๆ 3 ครั้ง ให้คนรอบวงทำตาม",
      "en": "The spinner claps a short three-beat rhythm and everyone around the circle copies it."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-B-G-003",
    "difficulty": "basic",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ห้ามหัวเราะ",
      "en": "Don't Laugh"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อต้องทำหน้านิ่ง 10 วินาที ระหว่างที่คนอื่นพยายามทำให้ขำโดยไม่แตะตัว",
      "en": "The spinner keeps a straight face for ten seconds while everyone else tries to make them laugh without touching them."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-B-G-004",
    "difficulty": "basic",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ตอบไวใน 3 วิ",
      "en": "Three-Second Answer"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อตอบชื่อผลไม้ 3 ชนิดภายใน 3 วินาที ห้ามซ้ำกัน",
      "en": "The spinner names three different fruits within three seconds. No repeats."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-B-G-005",
    "difficulty": "basic",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ห้ามใช้มือ",
      "en": "Hands-Free"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อบอกชื่อสิ่งของบนโต๊ะหนึ่งชิ้น โดยห้ามใช้มือชี้หรือทำท่าประกอบ",
      "en": "The spinner names one object on the table without pointing or using hand gestures."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-B-G-006",
    "difficulty": "basic",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "จำให้แม่น",
      "en": "Memory Snap"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อจำคำ 3 คำที่คนในวงพูดต่อกัน แล้วพูดทวนให้ครบตามลำดับ",
      "en": "The spinner listens to three words said by the group and repeats them in the correct order."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-B-G-007",
    "difficulty": "basic",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ทำท่าตามเสียง",
      "en": "Move to the Sound"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อทำท่าทางให้เข้ากับเสียงที่คนในวงเลือก 5 วินาที",
      "en": "The spinner makes up a movement to match a sound chosen by the group for five seconds."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-B-G-008",
    "difficulty": "basic",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ห้ามพูดคำนี้",
      "en": "Banned Word"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกคำง่าย ๆ หนึ่งคำ แล้วพยายามไม่พูดคำนั้นจนกว่าจะมีคนหมุนรอบถัดไป",
      "en": "The spinner picks a simple word and must avoid saying it until someone spins the wheel again."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-B-G-009",
    "difficulty": "basic",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "เลียนแบบท่าทาง",
      "en": "Copy That Move"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อทำท่าทางหนึ่งท่า แล้วให้คนทางซ้ายทำตามทันที",
      "en": "The spinner makes one simple pose and the person on their left copies it right away."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-B-G-010",
    "difficulty": "basic",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "ร้องท่อนฮุค",
      "en": "Sing the Hook"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อร้องท่อนฮุคเพลงที่ชอบสั้น ๆ ให้คนในวงลองทายชื่อเพลง",
      "en": "The spinner sings a short hook from a favourite song and lets the group guess the title."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-B-G-011",
    "difficulty": "basic",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "เต้นท่าประจำตัว",
      "en": "Signature Dance"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อโชว์ท่าเต้นประจำตัว 10 วินาที จะท่าเท่หรือท่าฮาก็ได้",
      "en": "The spinner shows off their signature dance move for ten seconds. Cool or ridiculous, both count."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-B-G-012",
    "difficulty": "basic",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "ตั้งชื่อค็อกเทล",
      "en": "Name That Cocktail"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อตั้งชื่อเครื่องดื่มแก้วใหม่ให้คนทางซ้าย พร้อมบอกคอนเซปต์สั้น ๆ ไม่ต้องผสมเครื่องดื่มจริง",
      "en": "The spinner invents a name and concept for a new cocktail for the person on their left. No drink needs to be made."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-B-G-013",
    "difficulty": "basic",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "พากย์เสียงตัวเอง",
      "en": "Narrate Yourself"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อพากย์สิ่งที่ตัวเองกำลังทำเหมือนสารคดีธรรมชาติ 10 วินาที",
      "en": "The spinner narrates what they're doing like a wildlife documentary for ten seconds."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-B-G-014",
    "difficulty": "basic",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "เพลงประจำคืนนี้",
      "en": "Tonight's Theme Song"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกเพลงหนึ่งเพลงที่เหมาะกับบรรยากาศคืนนี้ แล้วฮัมให้คนอื่นทาย",
      "en": "The spinner picks a song that fits tonight's vibe and hums it for the group to guess."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-B-G-015",
    "difficulty": "basic",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "ขายของหนึ่งชิ้น",
      "en": "Sell This Thing"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกของใกล้ตัวหนึ่งชิ้น แล้วโฆษณาให้น่าซื้อภายใน 10 วินาที",
      "en": "The spinner picks an ordinary nearby item and pitches it like a must-have product in ten seconds."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-B-G-016",
    "difficulty": "basic",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "ท่าเปิดตัว",
      "en": "Grand Entrance"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อคิดท่าเปิดตัวของตัวเองหนึ่งท่า แล้วทำให้ดูอย่างมั่นใจ",
      "en": "The spinner invents a personal entrance move and performs it with total confidence."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-B-G-017",
    "difficulty": "basic",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "ออกแบบโลโก้ด้วยมือ",
      "en": "Air Logo"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อวาดโลโก้ของวงคืนนี้กลางอากาศด้วยนิ้ว แล้วอธิบายไอเดียสั้น ๆ",
      "en": "The spinner draws an imaginary logo for tonight's group in the air and briefly explains the idea."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-B-G-018",
    "difficulty": "basic",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "พูดเหมือนดีเจ",
      "en": "DJ Mode"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อแนะนำเพลงถัดไปเหมือนดีเจเปิดคลับ 10 วินาที",
      "en": "The spinner introduces the next song like a club DJ for ten seconds."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-B-G-019",
    "difficulty": "basic",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ความสุขเล็ก ๆ",
      "en": "Little Joy"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเล่าเรื่องเล็ก ๆ ที่ทำให้ยิ้มได้ในช่วงสัปดาห์นี้",
      "en": "The spinner shares one small thing that made them smile this week."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-B-G-020",
    "difficulty": "basic",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ทริปในฝัน",
      "en": "Dream Getaway"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกหนึ่งประเทศที่อยากไปกับเพื่อนในวง และบอกเหตุผลหนึ่งข้อ",
      "en": "The spinner picks one country they'd love to visit with friends here and gives one reason why."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-B-G-021",
    "difficulty": "basic",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ฉายาในวัยเด็ก",
      "en": "Childhood Nickname"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเล่าฉายาตอนเด็ก หรือฉายาที่อยากให้คนในวงตั้งให้",
      "en": "The spinner shares a childhood nickname—or lets the group invent a new one."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-B-G-022",
    "difficulty": "basic",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ของที่ขาดไม่ได้",
      "en": "Can't Live Without"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อบอกของธรรมดา 1 อย่างที่ถ้าหายไปจากชีวิตจะคิดถึงมากที่สุด",
      "en": "The spinner names one everyday thing they'd really miss if it disappeared from their life."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-B-G-023",
    "difficulty": "basic",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "พรสวรรค์ลับ",
      "en": "Secret Talent"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อบอกความสามารถเล็ก ๆ ที่คนอื่นอาจยังไม่รู้ จะสาธิตก็ได้",
      "en": "The spinner reveals a small talent the group might not know about. A demonstration is optional."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-B-G-024",
    "difficulty": "basic",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "มื้อที่เลือกได้",
      "en": "One Perfect Meal"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกเมนูหนึ่งมื้อที่อยากกินตอนนี้ พร้อมเครื่องเคียงในฝัน",
      "en": "The spinner builds their perfect meal right now, including the dream side dish."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-B-G-025",
    "difficulty": "basic",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "โมเมนต์น่าจดจำ",
      "en": "A Moment to Remember"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเล่าความทรงจำสนุก ๆ กับเพื่อน โดยไม่ต้องเอ่ยชื่อใคร",
      "en": "The spinner shares a fun memory with friends without needing to name anyone."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-B-G-026",
    "difficulty": "basic",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ถ้าย้อนเวลาได้",
      "en": "One Do-Over"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกหนึ่งทักษะที่อยากกลับไปฝึกตั้งแต่เด็ก",
      "en": "The spinner picks one skill they wish they'd started learning as a kid."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-B-G-027",
    "difficulty": "basic",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "นิยามคืนนี้",
      "en": "Tonight in One Word"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้ออธิบายบรรยากาศคืนนี้ด้วยคำเดียว แล้วบอกเหตุผลสั้น ๆ",
      "en": "The spinner sums up tonight in one word and gives a quick reason."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-B-G-028",
    "difficulty": "basic",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "สำเนียงสุดฮา",
      "en": "Funny Accent"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อพูดประโยค “คืนนี้สนุกกว่าที่คิด” ด้วยสำเนียงหรือเสียงตัวละครที่ตัวเองเลือก",
      "en": "The spinner says “Tonight is more fun than I expected” in an accent or character voice of their choice."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-B-G-029",
    "difficulty": "basic",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "หน้าปกอัลบั้ม",
      "en": "Album Cover Face"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อทำหน้าเหมือนกำลังถ่ายปกอัลบั้มเพลง 5 วินาที",
      "en": "The spinner poses like they're shooting an album cover for five seconds."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-B-G-030",
    "difficulty": "basic",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "รีวิวเว่อร์",
      "en": "Over-the-Top Review"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อรีวิวของใกล้ตัวหนึ่งชิ้นให้เหมือนเป็นของวิเศษระดับตำนาน",
      "en": "The spinner reviews a nearby object as if it's a legendary magical artifact."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-B-G-031",
    "difficulty": "basic",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "เดินแบบซูเปอร์สตาร์",
      "en": "Superstar Walk"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเดินโชว์ตัว 5 ก้าวเหมือนเดินพรมแดง",
      "en": "The spinner takes five runway steps like a superstar on the red carpet."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-B-G-032",
    "difficulty": "basic",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "เสียงเอฟเฟกต์",
      "en": "Human Sound Effect"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อทำเสียงประกอบเหตุการณ์ง่าย ๆ เช่น ประตูเปิด รถแข่ง หรือเสียงเลเซอร์",
      "en": "The spinner makes a sound effect for a simple event—like a door opening, a race car or a laser."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-B-G-033",
    "difficulty": "basic",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "เลียนแบบสัตว์",
      "en": "Animal Impression"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลียนเสียงสัตว์หนึ่งชนิด ให้คนในวงทาย",
      "en": "The spinner imitates one animal sound and lets the group guess."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-B-G-034",
    "difficulty": "basic",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "พิธีกรข่าวด่วน",
      "en": "Breaking News"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อรายงานข่าวด่วนเกี่ยวกับของบนโต๊ะด้วยน้ำเสียงจริงจัง 10 วินาที",
      "en": "The spinner delivers a serious ten-second breaking-news report about something on the table."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-B-G-035",
    "difficulty": "basic",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "ยิ้มแบบตัวร้าย",
      "en": "Villain Smile"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อทำรอยยิ้มตัวร้ายในหนัง แล้วหัวเราะปิดท้ายหนึ่งครั้ง",
      "en": "The spinner gives a movie-villain grin and finishes with one dramatic laugh."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-B-G-036",
    "difficulty": "basic",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ชมคนข้างซ้าย",
      "en": "Kind Words"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อชมข้อดีของคนทางซ้ายหนึ่งอย่างแบบจริงใจ",
      "en": "The spinner gives the person on their left one genuine compliment."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-B-G-037",
    "difficulty": "basic",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ขอบคุณสักเรื่อง",
      "en": "A Quick Thank-You"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อขอบคุณใครสักคนในวงสำหรับเรื่องเล็ก ๆ ที่เคยช่วยกัน",
      "en": "The spinner thanks someone in the group for a small thing they once did."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-B-G-038",
    "difficulty": "basic",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "จับคู่ท่าโพส",
      "en": "Pose Partners"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อชวนคนทางขวาทำท่าโพสคู่กันหนึ่งท่า โดยทั้งคู่เลือกท่าที่สบายใจ",
      "en": "The spinner invites the person on their right to make a two-person pose. Both choose a pose they're comfortable with."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-B-G-039",
    "difficulty": "basic",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "จำเมนูเพื่อน",
      "en": "Friend's Favourite"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อทายเมนูโปรดของคนทางซ้าย ถ้าทายไม่ถูกให้เจ้าตัวเฉลย",
      "en": "The spinner guesses the favourite dish of the person on their left. If it's wrong, they reveal the answer."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-B-G-040",
    "difficulty": "basic",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ตั้งฉายาเชิงบวก",
      "en": "A Positive Nickname"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อตั้งฉายาน่ารัก ๆ ให้ตัวเองหนึ่งชื่อ แล้วบอกที่มา",
      "en": "The spinner gives themselves a sweet new nickname and explains its origin."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-B-G-041",
    "difficulty": "basic",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "เลือกเพลงให้เพื่อน",
      "en": "A Song for You"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกเพลงหนึ่งเพลงที่คิดว่าเข้ากับคนทางขวา แล้วบอกเหตุผล",
      "en": "The spinner picks a song that suits the person on their right and explains why."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-B-G-042",
    "difficulty": "basic",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ไฮไฟว์ถ้าพร้อม",
      "en": "High-Five Moment"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อชวนคนในวงไฮไฟว์ ใครไม่สะดวกส่งยิ้มแทนได้",
      "en": "The spinner invites the group to share a high-five. Anyone who'd rather not can simply smile instead."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-B-G-043",
    "difficulty": "basic",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "คำขอบคุณให้วง",
      "en": "Cheers to the Crew"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อพูดหนึ่งประโยคที่ชอบเกี่ยวกับบรรยากาศหรือคนในวงคืนนี้",
      "en": "The spinner says one thing they appreciate about the group or tonight's atmosphere."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-B-G-044",
    "difficulty": "basic",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "รอดตัว!",
      "en": "You're Safe!"
    },
    "prompt": {
      "th": "รอบนี้รอดตัว ไม่ต้องทำภารกิจ โบกมือให้วงหนึ่งทีแล้วส่งต่อความสนุก",
      "en": "You're off the hook this round. Give the group a wave and pass the good vibes along."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-B-G-045",
    "difficulty": "basic",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "หมุนโบนัส",
      "en": "Bonus Spin"
    },
    "prompt": {
      "th": "ได้สิทธิ์หมุนเพิ่มอีกหนึ่งครั้ง ผลลัพธ์ถัดไปยังใช้กติกาตามปกติ",
      "en": "You earn one bonus spin. The next result follows the usual rules."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-B-G-046",
    "difficulty": "basic",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "เลือกเพลงถัดไป",
      "en": "Pick the Next Song"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อมีสิทธิ์เลือกเพลงถัดไปจาก Music Player หรือเสนอเพลงให้วง",
      "en": "The spinner gets to choose the next track in the Music Player or suggest one for the group."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-B-G-047",
    "difficulty": "basic",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "เปลี่ยนบรรยากาศ",
      "en": "Mood Switch"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกให้ทุกคนทำท่าฉลองพร้อมกันหนึ่งครั้ง ใครไม่สะดวกทำส่งเสียงเชียร์แทนได้",
      "en": "The spinner calls for one group celebration pose. Anyone who'd rather not can cheer instead."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-B-G-048",
    "difficulty": "basic",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "ตัวเลือกอิสระ",
      "en": "Your Own Twist"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกทำภารกิจง่าย ๆ จากหมวด A, B หรือ D ที่ตัวเองอยากทำหนึ่งอย่าง",
      "en": "The spinner picks one easy challenge from family A, B or D that they'd actually enjoy doing."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-B-G-049",
    "difficulty": "basic",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "พักสายตา",
      "en": "Quick Reset"
    },
    "prompt": {
      "th": "ทุกคนพักจากหน้าจอ 5 วินาที มองรอบวงแล้วกลับมาพร้อมเล่นต่อ",
      "en": "Everyone takes their eyes off the screen for five seconds, looks around the group and gets ready to play on."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-B-G-050",
    "difficulty": "basic",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "ส่งต่อไมค์",
      "en": "Pass the Spotlight"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกชวนคนหนึ่งคนในวงมาเป็นคู่หูสำหรับภารกิจถัดไป โดยอีกฝ่ายต้องตกลงก่อน",
      "en": "The spinner may invite someone to be their partner for the next challenge, as long as that person agrees."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-B-18-001",
    "difficulty": "basic",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "เดตในฝัน",
      "en": "Dream Date"
    },
    "prompt": {
      "th": "เล่าไอเดียเดตสำหรับผู้ใหญ่ที่คิดว่าน่าประทับใจที่สุด จะเล่าจากประสบการณ์จริงหรือจินตนาการก็ได้",
      "en": "Describe the most memorable grown-up date you can imagine. It can be real or entirely fictional."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-002",
    "difficulty": "basic",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "เสน่ห์แบบไหนแพ้ทาง",
      "en": "Your Weak Spot"
    },
    "prompt": {
      "th": "บอกเสน่ห์หนึ่งอย่างที่ทำให้คุณหวั่นไหวได้ง่าย โดยไม่ต้องเอ่ยชื่อใคร",
      "en": "Name one kind of charm that easily wins you over. No names needed."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-003",
    "difficulty": "basic",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "ข้อความชวนใจเต้น",
      "en": "A Flirty Text"
    },
    "prompt": {
      "th": "แต่งข้อความจีบแบบสุภาพแต่มีชั้นเชิงหนึ่งประโยค จะส่งให้คนในวงฟังหรืออ่านเองก็ได้",
      "en": "Write one tasteful but clever flirty text. You can read it aloud or keep it to yourself."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-004",
    "difficulty": "basic",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "เดตที่พีคที่สุด",
      "en": "Date Night Story"
    },
    "prompt": {
      "th": "เล่าเรื่องเดตที่น่าจดจำที่สุด จะเป็นเรื่องจริงหรือแต่งขึ้นก็ได้ และข้ามรายละเอียดส่วนตัวได้",
      "en": "Share your most memorable date story, real or made up. Keep private details to yourself."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-005",
    "difficulty": "basic",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "ลุคที่ชอบ",
      "en": "A Look You Love"
    },
    "prompt": {
      "th": "บอกลุคการแต่งตัวที่ทำให้รู้สึกว่าคนคนนั้นดูมีเสน่ห์เป็นพิเศษ",
      "en": "Describe an outfit or style that you find especially attractive."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-006",
    "difficulty": "basic",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "นิยามเคมีที่ใช่",
      "en": "That Chemistry"
    },
    "prompt": {
      "th": "บอกหนึ่งสิ่งที่ทำให้รู้สึกว่าเข้ากับใครสักคนได้ดี",
      "en": "Name one thing that makes you feel a real connection with someone."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-007",
    "difficulty": "basic",
    "family": "B",
    "isAdult": true,
    "label": {
      "th": "คำชมสายผู้ใหญ่",
      "en": "Smooth Compliment"
    },
    "prompt": {
      "th": "คิดคำชมที่มีเสน่ห์ให้คนในวงหนึ่งประโยค โดยอีกฝ่ายเลือกได้ว่าจะรับฟังหรือผ่าน",
      "en": "Give someone in the group a charming compliment. They can choose whether they'd like to hear it or pass."
    },
    "tags": [
      "family-b",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-008",
    "difficulty": "basic",
    "family": "B",
    "isAdult": true,
    "label": {
      "th": "เสียงกระซิบในหนัง",
      "en": "Movie Whisper"
    },
    "prompt": {
      "th": "พูดประโยค “คืนนี้มีอะไรให้ลุ้นอีกเยอะ” ด้วยน้ำเสียงตัวละครในหนังโรแมนติก",
      "en": "Say “Tonight still has plenty of surprises” in the voice of a romantic-movie character."
    },
    "tags": [
      "family-b",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-009",
    "difficulty": "basic",
    "family": "B",
    "isAdult": true,
    "label": {
      "th": "ท่าโพสปกนิตยสาร",
      "en": "Magazine Cover Pose"
    },
    "prompt": {
      "th": "โพสท่าเหมือนถ่ายปกนิตยสารสำหรับผู้ใหญ่ 5 วินาที โดยเลือกท่าที่ตัวเองสบายใจ",
      "en": "Strike a grown-up magazine-cover pose for five seconds, choosing a pose you're comfortable with."
    },
    "tags": [
      "family-b",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-010",
    "difficulty": "basic",
    "family": "B",
    "isAdult": true,
    "label": {
      "th": "ตั้งชื่อบาร์ลับ",
      "en": "Secret Bar Name"
    },
    "prompt": {
      "th": "ตั้งชื่อบาร์ลับในจินตนาการหนึ่งชื่อ พร้อมบรรยายบรรยากาศร้านในหนึ่งประโยค",
      "en": "Invent a name for an imaginary secret bar and describe its atmosphere in one sentence."
    },
    "tags": [
      "family-b",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-011",
    "difficulty": "basic",
    "family": "D",
    "isAdult": true,
    "label": {
      "th": "มุกจีบแป้กก็ได้",
      "en": "Cheesy Pick-Up Line"
    },
    "prompt": {
      "th": "คิดมุกจีบที่แป้กที่สุดหนึ่งมุก แล้วพูดด้วยความมั่นใจเต็มร้อย",
      "en": "Make up the cheesiest pick-up line you can and deliver it with total confidence."
    },
    "tags": [
      "family-d",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-012",
    "difficulty": "basic",
    "family": "D",
    "isAdult": true,
    "label": {
      "th": "สายตาพิฆาต",
      "en": "Dramatic Eye Contact"
    },
    "prompt": {
      "th": "ทำสายตาแบบฉากจีบกันในละคร 3 วินาที แล้วเปลี่ยนเป็นหน้าปกติทันที",
      "en": "Give your best soap-opera flirting look for three seconds, then switch straight back to normal."
    },
    "tags": [
      "family-d",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-013",
    "difficulty": "basic",
    "family": "D",
    "isAdult": true,
    "label": {
      "th": "รีวิวเสน่ห์ตัวเอง",
      "en": "Self-Charm Review"
    },
    "prompt": {
      "th": "รีวิวเสน่ห์ของตัวเองเหมือนกำลังขายสินค้า Premium ภายใน 10 วินาที",
      "en": "Pitch your own charm like a premium product in a ten-second advert."
    },
    "tags": [
      "family-d",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-014",
    "difficulty": "basic",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "ชมสไตล์คนข้าง ๆ",
      "en": "Style Appreciation"
    },
    "prompt": {
      "th": "ชมสไตล์หรือรสนิยมของคนข้างหนึ่งอย่างจริงใจ โดยไม่วิจารณ์รูปร่าง",
      "en": "Give someone nearby a genuine compliment about their style or taste, not their body."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-015",
    "difficulty": "basic",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "คู่เดตสมมติ",
      "en": "Fictional Date Pair"
    },
    "prompt": {
      "th": "ชวนคนหนึ่งคนเล่นบทสัมภาษณ์เดตสมมติ 10 วินาที โดยทั้งคู่ต้องยินยอมก่อน",
      "en": "Invite someone to a ten-second fictional first-date interview. Both people must be comfortable taking part."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-016",
    "difficulty": "basic",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "นิยามความสัมพันธ์ดี ๆ",
      "en": "Green Flag"
    },
    "prompt": {
      "th": "บอก Green Flag หนึ่งข้อที่ทำให้คุณรู้สึกว่าคนคนหนึ่งน่าคบหา",
      "en": "Name one green flag that makes someone feel worth getting to know."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-017",
    "difficulty": "basic",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "คืนนี้ขอเสน่ห์เพิ่ม",
      "en": "Charm Bonus"
    },
    "prompt": {
      "th": "เลือกเพิ่มเสน่ห์ให้ตัวเองหนึ่งอย่างในคืนนี้ เช่น รอยยิ้ม ท่าทาง หรือคำพูด แล้วสาธิต",
      "en": "Choose one charm upgrade for tonight—a smile, a gesture or a line—and demonstrate it."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-018",
    "difficulty": "basic",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "ผ่านแบบมีชั้นเชิง",
      "en": "Graceful Pass"
    },
    "prompt": {
      "th": "รอบนี้เลือกผ่านได้โดยไม่ต้องอธิบาย แล้วส่งยิ้มให้วงหนึ่งครั้ง",
      "en": "You may gracefully pass this round without explaining. Just give the group a smile."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-019",
    "difficulty": "basic",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "คำถามชวนเขิน",
      "en": "Blush Question"
    },
    "prompt": {
      "th": "เลือกตอบหนึ่งข้อ: คุณชอบให้คนเริ่มจีบแบบตรง ๆ หรือแบบเนียน ๆ?",
      "en": "Choose one: do you prefer someone to flirt with you directly or subtly?"
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-B-18-020",
    "difficulty": "basic",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "ประกาศสเปกหนึ่งข้อ",
      "en": "One Green Standard"
    },
    "prompt": {
      "th": "บอกคุณสมบัติหนึ่งข้อที่สำคัญสำหรับความสัมพันธ์ที่ดี โดยไม่ต้องเปิดเผยเรื่องส่วนตัว",
      "en": "Name one quality that matters to you in a healthy relationship, without sharing private details."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-M-G-001",
    "difficulty": "medium",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "พูดวนลิ้นสามรอบ",
      "en": "Tongue-Twister Sprint"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อพูดประโยค “รถรางรอบรั้ว รอเราเรียงราย” ให้ชัด 3 รอบติดกัน",
      "en": "The spinner says “Red lorry, yellow lorry” clearly three times in a row."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-M-G-002",
    "difficulty": "medium",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ห้ามตอบว่าใช่หรือไม่",
      "en": "No Yes or No"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อตอบคำถามจากคนในวง 20 วินาที โดยห้ามพูดคำว่า “ใช่” หรือ “ไม่”",
      "en": "The spinner answers the group's questions for 20 seconds without saying “yes” or “no.”"
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-M-G-003",
    "difficulty": "medium",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "จำแล้วต่อคำ",
      "en": "Chain Memory"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อพูดคำหนึ่งคำ แล้วต่อคำจากคนก่อนหน้าให้เป็นประโยคที่ยังมีความหมาย ห้ามหยุดคิดนานเกิน 3 วินาที",
      "en": "The spinner adds a word to the growing sentence, keeping it meaningful and taking no more than three seconds to respond."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-M-G-004",
    "difficulty": "medium",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ภารกิจมือที่ไม่ถนัด",
      "en": "Other-Hand Challenge"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อวาดรูปดาวและเขียนชื่อตัวเองด้วยมือข้างที่ไม่ถนัดภายใน 15 วินาที",
      "en": "The spinner draws a star and writes their name with their non-dominant hand in 15 seconds."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-M-G-005",
    "difficulty": "medium",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "นับเลขมีหลุมพราง",
      "en": "Number Trap"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อนับเลข 1 ถึง 20 แต่เปลี่ยนเลขที่หาร 3 ลงตัวเป็นคำว่า “ปาร์ตี้”",
      "en": "The spinner counts from 1 to 20, replacing every multiple of three with the word “party.”"
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-M-G-006",
    "difficulty": "medium",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ห้ามหลุดขำ",
      "en": "Keep a Straight Face"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้ออ่านประโยคธรรมดาหนึ่งประโยคด้วยสีหน้าจริงจัง ขณะที่คนอื่นพยายามทำให้หลุดขำโดยไม่แตะตัว",
      "en": "The spinner reads an ordinary sentence with a straight face while everyone else tries to make them laugh without touching them."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-M-G-007",
    "difficulty": "medium",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ตอบตามตัวอักษร",
      "en": "Letter Dash"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อบอกชื่อเมือง อาหาร และสัตว์ ที่ขึ้นต้นด้วยตัวอักษรเดียวกันภายใน 10 วินาที",
      "en": "The spinner names a city, a food and an animal that all start with the same letter within ten seconds."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-M-G-008",
    "difficulty": "medium",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "เรื่องจริงหรือแต่ง",
      "en": "Fact or Fiction"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเล่าเรื่องสั้นหนึ่งเรื่องโดยแทรกรายละเอียดแต่งขึ้นหนึ่งจุด ให้คนในวงช่วยจับผิด",
      "en": "The spinner tells a short story with one made-up detail and lets the group spot the fiction."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-M-G-009",
    "difficulty": "medium",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ห้ามใช้คำซ้ำ",
      "en": "Word Avoidance"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้ออธิบายสิ่งของหนึ่งชิ้นโดยห้ามพูดชื่อสิ่งของและห้ามใช้คำว่า “ของ”",
      "en": "The spinner describes an object without naming it or using the word “thing.”"
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-M-G-010",
    "difficulty": "medium",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "ร้องเพลงคนละแนว",
      "en": "Genre Switch"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกเพลงที่รู้จัก แล้วร้องหนึ่งท่อนในแนวเพลงที่ต่างจากต้นฉบับ",
      "en": "The spinner picks a familiar song and sings one line in a completely different music style."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-M-G-011",
    "difficulty": "medium",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "เต้นตามอารมณ์",
      "en": "Mood Dance"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเต้น 10 วินาทีตามอารมณ์ที่คนในวงเลือก เช่น ดีใจ ง่วง หรือมั่นใจเกินร้อย",
      "en": "The spinner dances for ten seconds to a mood chosen by the group—happy, sleepy or ridiculously confident."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-M-G-012",
    "difficulty": "medium",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "พรีเซนต์ตัวเอง 15 วิ",
      "en": "The 15-Second Pitch"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อขายจุดเด่นของตัวเอง 3 ข้อภายใน 15 วินาทีเหมือนกำลังสมัครงานในฝัน",
      "en": "The spinner pitches three personal strengths in 15 seconds as if applying for a dream job."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-M-G-013",
    "difficulty": "medium",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "แต่งเพลงจากสามคำ",
      "en": "Three-Word Jingle"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อแต่งเพลงสั้น ๆ โดยต้องใส่คำ 3 คำที่คนในวงช่วยเลือก",
      "en": "The spinner makes up a short original jingle using three words chosen by the group."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-M-G-014",
    "difficulty": "medium",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "พากย์ฉากไร้เสียง",
      "en": "Live Voice-Over"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อพากย์สิ่งที่คนหนึ่งคนกำลังทำเหมือนหนังตัวอย่าง 10 วินาที โดยขอเจ้าตัวก่อน",
      "en": "The spinner gives a ten-second movie-trailer voice-over for someone doing an ordinary action, with their agreement."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-M-G-015",
    "difficulty": "medium",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "แนะนำเมนูสุดหรู",
      "en": "Luxury Menu"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกของกินธรรมดาหนึ่งอย่าง แล้วตั้งชื่อเมนูหรูพร้อมบรรยายเหมือนเชฟโรงแรม",
      "en": "The spinner turns an everyday snack into a luxury menu item and describes it like a five-star chef."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-M-G-016",
    "difficulty": "medium",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "แสดงละครสามอารมณ์",
      "en": "Three-Mood Scene"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อพูดประโยคเดียวกัน 3 รอบ โดยเปลี่ยนอารมณ์เป็นเศร้า ตื่นเต้น และโกรธแบบละคร",
      "en": "The spinner delivers the same sentence three times: sad, excited and wildly dramatic."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-M-G-017",
    "difficulty": "medium",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "ท่าเต้นสอนเพื่อน",
      "en": "Teach a Dance Move"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อคิดท่าเต้นสั้น ๆ 2 จังหวะ แล้วชวนคนในวงที่สมัครใจทำตาม",
      "en": "The spinner invents a short two-beat dance move and invites anyone willing to copy it."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-M-G-018",
    "difficulty": "medium",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "โฆษณาของลึกลับ",
      "en": "Mystery Product Ad"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อโฆษณาสิ่งของที่มองไม่เห็นหนึ่งชิ้นให้คนในวงอยากซื้อภายใน 15 วินาที",
      "en": "The spinner advertises an imaginary invisible product and tries to make the group want it in 15 seconds."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-M-G-019",
    "difficulty": "medium",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ความลับที่ไม่ลับมาก",
      "en": "A Harmless Secret"
    },
    "prompt": {
      "th": "เล่าเรื่องเล็ก ๆ ที่เคยปิดบังเพื่อนเพราะกลัวโดนแซว โดยเลือกเรื่องที่สบายใจจะเล่า",
      "en": "Share a small thing you once kept from friends because you feared getting teased. Choose something you're comfortable sharing."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-M-G-020",
    "difficulty": "medium",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ความประทับใจแรก",
      "en": "First Impression"
    },
    "prompt": {
      "th": "บอกความประทับใจแรกที่มีต่อบรรยากาศหรือกลุ่มเพื่อนคืนนี้ โดยไม่พาดพิงให้ใครเสียหน้า",
      "en": "Share your first impression of tonight's group vibe without putting anyone on the spot."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-M-G-021",
    "difficulty": "medium",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "แชตที่จำได้",
      "en": "A Message to Remember"
    },
    "prompt": {
      "th": "เล่าข้อความหนึ่งที่เคยได้รับแล้วทำให้ยิ้มได้ ไม่ต้องเปิดโทรศัพท์หรืออ่านข้อความจริง",
      "en": "Share a message you once received that made you smile. No need to show your phone or read it verbatim."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-M-G-022",
    "difficulty": "medium",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "นิสัยที่อยากเปลี่ยน",
      "en": "One Habit to Change"
    },
    "prompt": {
      "th": "บอกนิสัยหนึ่งอย่างที่กำลังพยายามปรับ และสิ่งเล็ก ๆ ที่เริ่มทำได้",
      "en": "Name one habit you're trying to change and one small step you've taken."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-M-G-023",
    "difficulty": "medium",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ถ้ามีวันหยุดเพิ่ม",
      "en": "An Extra Day Off"
    },
    "prompt": {
      "th": "ถ้าได้วันหยุดเพิ่มหนึ่งวันแบบไม่ต้องวางแผน คุณจะใช้วันนั้นอย่างไร",
      "en": "If you got one totally free extra day off, how would you spend it?"
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-M-G-024",
    "difficulty": "medium",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "คำพูดที่จำขึ้นใจ",
      "en": "Words That Stuck"
    },
    "prompt": {
      "th": "เล่าคำพูดจากใครสักคนที่ยังจำได้จนถึงวันนี้ จะระบุหรือไม่ระบุชื่อก็ได้",
      "en": "Share something someone once said that has stayed with you. Naming the person is optional."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-M-G-025",
    "difficulty": "medium",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "เรื่องเปิ่นในที่สาธารณะ",
      "en": "Public Awkward Moment"
    },
    "prompt": {
      "th": "เล่าเหตุการณ์เปิ่น ๆ ของตัวเองหนึ่งเรื่องที่ตอนนี้ย้อนมาขำได้",
      "en": "Tell the group about one awkward public moment of yours that you can laugh about now."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-M-G-026",
    "difficulty": "medium",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ถ้าเลือกพลังพิเศษ",
      "en": "Pick a Superpower"
    },
    "prompt": {
      "th": "เลือกพลังพิเศษหนึ่งอย่างสำหรับใช้ได้แค่ 24 ชั่วโมง พร้อมบอกว่าจะเอาไปทำอะไร",
      "en": "Choose one superpower for just 24 hours and tell the group what you'd do with it."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-M-G-027",
    "difficulty": "medium",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "เรื่องที่คนมักเข้าใจผิด",
      "en": "Often Misunderstood"
    },
    "prompt": {
      "th": "บอกหนึ่งเรื่องเกี่ยวกับตัวเองที่คนมักเข้าใจผิด แต่คุณอยากอธิบายให้เข้าใจมากขึ้น",
      "en": "Share one thing people often misunderstand about you that you'd like them to understand better."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-M-G-028",
    "difficulty": "medium",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "คำถามที่อยากถามวง",
      "en": "Question for the Circle"
    },
    "prompt": {
      "th": "ตั้งคำถามหนึ่งข้อให้ทุกคนตอบได้ ถ้าไม่สะดวกตอบให้ผ่านได้โดยไม่ต้องอธิบาย",
      "en": "Ask the group one question everyone can answer. Anyone may pass without explaining."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-M-G-029",
    "difficulty": "medium",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "ผู้ประกาศรางวัล",
      "en": "Award Show Host"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อประกาศรางวัลสมมติให้ของบนโต๊ะหนึ่งชิ้น พร้อมกล่าวสุนทรพจน์ 10 วินาที",
      "en": "The spinner gives an imaginary award to an object on the table and delivers a ten-second acceptance speech."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-M-G-030",
    "difficulty": "medium",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "เลียนแบบคนดังแบบไม่เอ่ยชื่อ",
      "en": "Celebrity Impression"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลียนเสียงหรือท่าทางคนดังหนึ่งคน โดยไม่บอกชื่อ ให้คนอื่นทาย",
      "en": "The spinner imitates a celebrity's voice or mannerisms without naming them and lets the group guess."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-M-G-031",
    "difficulty": "medium",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "ละครน้ำเน่า",
      "en": "Soap Opera Moment"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อพูดประโยค “ทำไมต้องเป็นวันนี้ด้วย!” ให้เหมือนฉากดราม่าในละคร",
      "en": "The spinner delivers “Why did it have to be today?!” like the most dramatic soap-opera scene."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-M-G-032",
    "difficulty": "medium",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "แปลภาษามนุษย์ต่างดาว",
      "en": "Alien Translator"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อพูดภาษาต่างดาว 5 วินาที แล้วแปลสิ่งที่ตัวเองพูดอย่างจริงจัง",
      "en": "The spinner speaks alien language for five seconds, then seriously translates what they supposedly said."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-M-G-033",
    "difficulty": "medium",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "รีแอ็กชันเกินจริง",
      "en": "Overreaction"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อแสดงรีแอ็กชันเมื่อได้ยินข่าวดีหรือข่าวร้ายแบบเกินจริง 5 วินาที",
      "en": "The spinner reacts to imaginary good or bad news with an outrageously dramatic expression for five seconds."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-M-G-034",
    "difficulty": "medium",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "พากย์การแข่งขัน",
      "en": "Sports Commentary"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกเหตุการณ์ธรรมดาในวงหนึ่งอย่าง แล้วพากย์เหมือนรอบชิงชนะเลิศ",
      "en": "The spinner narrates an ordinary moment in the room like a championship final."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-M-G-035",
    "difficulty": "medium",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "เดินแบบสามคาแรกเตอร์",
      "en": "Three Runway Styles"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเดิน 3 ก้าวในสามสไตล์: มั่นใจ ง่วง และเหมือนเป็นเจ้าของโลก",
      "en": "The spinner takes three runway steps in three styles: confident, sleepy and world-dominating."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-M-G-036",
    "difficulty": "medium",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "คำคมปลอมแต่จริงจัง",
      "en": "Fake Deep Quote"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อคิดคำคมฟังดูลึกซึ้งแต่แอบตลกหนึ่งประโยค แล้วอธิบายเหมือนเป็นปรัชญาชีวิต",
      "en": "The spinner invents a deep-sounding but ridiculous quote and explains it like life philosophy."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-M-G-037",
    "difficulty": "medium",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ชมแบบเจาะจง",
      "en": "Specific Compliment"
    },
    "prompt": {
      "th": "เลือกคนหนึ่งคนในวงแล้วชมสิ่งที่เขาทำหรือทักษะหนึ่งอย่างอย่างจริงใจ",
      "en": "Choose someone in the group and give them a genuine compliment about something they do or a skill they have."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-M-G-038",
    "difficulty": "medium",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "คู่หูหนึ่งนาที",
      "en": "One-Minute Buddy"
    },
    "prompt": {
      "th": "ชวนคนหนึ่งคนที่สมัครใจมาเป็นคู่หูช่วยคิดชื่อทีมสมมติและคำขวัญหนึ่งประโยค",
      "en": "Invite someone willing to be your buddy to invent an imaginary team name and one-line motto."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-M-G-039",
    "difficulty": "medium",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "เพลงที่เหมาะกับเพื่อน",
      "en": "Friend's Soundtrack"
    },
    "prompt": {
      "th": "เลือกเพลงหนึ่งเพลงที่คิดว่าเข้ากับคนในวงหนึ่งคน แล้วอธิบายเหตุผลโดยไม่แซวแรง",
      "en": "Pick a song that suits someone in the group and explain why without roasting them harshly."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-M-G-040",
    "difficulty": "medium",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ความทรงจำร่วม",
      "en": "Shared Memory"
    },
    "prompt": {
      "th": "ชวนคนหนึ่งคนที่สมัครใจเล่าความทรงจำดี ๆ ที่มีร่วมกันคนละหนึ่งประโยค",
      "en": "Invite someone willing to share a good memory you have together, one sentence each."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-M-G-041",
    "difficulty": "medium",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ยกตำแหน่งให้เพื่อน",
      "en": "Unofficial Title"
    },
    "prompt": {
      "th": "ตั้งตำแหน่งสมมติให้คนในวงหนึ่งคน เช่น CEO สายฮา พร้อมเหตุผลหนึ่งข้อ",
      "en": "Give someone in the group a playful imaginary title—like CEO of Comedy—and explain why."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-M-G-042",
    "difficulty": "medium",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ทายใจเพื่อน",
      "en": "Friend Mind-Read"
    },
    "prompt": {
      "th": "ถามคนทางซ้ายหนึ่งคำถามเกี่ยวกับสิ่งที่เขาชอบ แล้วลองเดาคำตอบก่อนฟังเฉลย",
      "en": "Ask the person on your left one question about something they like, guess their answer, then hear the reveal."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-M-G-043",
    "difficulty": "medium",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ขอบคุณพร้อมเหตุผล",
      "en": "Thank You with a Reason"
    },
    "prompt": {
      "th": "เลือกขอบคุณใครสักคนในวง พร้อมบอกเหตุผลหนึ่งข้อที่มีความหมายกับคุณ",
      "en": "Thank someone in the group and tell them one specific reason it means something to you."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-M-G-044",
    "difficulty": "medium",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "จับคู่คำใบ้",
      "en": "Two-Person Clue"
    },
    "prompt": {
      "th": "ชวนคนหนึ่งคนที่สมัครใจเล่นใบ้คำ 1 รอบ โดยคนหนึ่งใบ้ อีกคนทาย",
      "en": "Invite someone willing to play one round of charades: one gives clues through actions, the other guesses."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-M-G-045",
    "difficulty": "medium",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "สิทธิ์เลือกผู้ช่วย",
      "en": "Choose a Helper"
    },
    "prompt": {
      "th": "เลือกคนหนึ่งคนที่สมัครใจมาเป็นผู้ช่วยในภารกิจรอบนี้ โดยผู้ช่วยมีสิทธิ์ปฏิเสธได้",
      "en": "Choose someone willing to help with this round's challenge. They can say no without explaining."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-M-G-046",
    "difficulty": "medium",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "สลับบทบาท",
      "en": "Role Swap"
    },
    "prompt": {
      "th": "เลือกคนหนึ่งคนที่สมัครใจ แล้วสลับให้เขาเป็นผู้ประกาศภารกิจถัดไป",
      "en": "Invite someone willing to take over as the announcer for the next challenge."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-M-G-047",
    "difficulty": "medium",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "โบนัสคำใบ้",
      "en": "Bonus Hint"
    },
    "prompt": {
      "th": "ก่อนหมุนรอบถัดไป คนที่หมุนวงล้อขอคำใบ้จากคนในวงได้หนึ่งคำ",
      "en": "Before the next spin, the spinner may ask the group for one hint word."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-M-G-048",
    "difficulty": "medium",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "ทุกคนคิดหนึ่งคำ",
      "en": "One Word Each"
    },
    "prompt": {
      "th": "ให้ทุกคนที่สมัครใจพูดคนละหนึ่งคำ แล้วคนที่หมุนวงล้อต้องนำมาสร้างเป็นประโยค",
      "en": "Everyone who wants to participate says one word; the spinner turns them into a sentence."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-M-G-049",
    "difficulty": "medium",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "เปลี่ยนแนวภารกิจ",
      "en": "Switch the Vibe"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกให้ภารกิจรอบถัดไปเป็นแนวแสดงความสามารถหรือแนวตลก โดยไม่เลือกข้อเอง",
      "en": "The spinner chooses whether the next challenge leans toward performance or humour, without choosing the exact prompt."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-M-G-050",
    "difficulty": "medium",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "รอดแบบมีเงื่อนไข",
      "en": "Lucky Escape"
    },
    "prompt": {
      "th": "รอดจากภารกิจนี้ แต่ต้องตั้งชื่อท่าฉลองหนึ่งชื่อและสาธิตให้วงดู",
      "en": "You're safe from this challenge, but you must invent a name for a victory pose and show it to the group."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-M-18-001",
    "difficulty": "medium",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "ใครทำให้ใจเต้น",
      "en": "Who Gives You Butterflies"
    },
    "prompt": {
      "th": "เล่าเสน่ห์หนึ่งอย่างที่ทำให้คุณหวั่นไหวได้ง่าย จะพูดเป็นลักษณะทั่วไปโดยไม่ระบุชื่อก็ได้",
      "en": "Describe one quality that gives you butterflies. You can keep it general without naming anyone."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-002",
    "difficulty": "medium",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "เดตที่อยากลอง",
      "en": "A Date to Try"
    },
    "prompt": {
      "th": "ออกแบบเดตสำหรับผู้ใหญ่ที่อยากลองสักครั้ง โดยกำหนดบรรยากาศและกิจกรรมที่ชอบ",
      "en": "Design a grown-up date you'd like to try, including the atmosphere and activity."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-003",
    "difficulty": "medium",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "เคมีแบบไหนใช่",
      "en": "Your Kind of Chemistry"
    },
    "prompt": {
      "th": "บอกว่าอะไรทำให้คุณรู้สึกว่าเคมีกับใครสักคนตรงกัน โดยไม่ต้องเล่าประสบการณ์ส่วนตัว",
      "en": "Describe what makes you feel chemistry with someone. No personal story is required."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-004",
    "difficulty": "medium",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "มุกจีบในสไตล์คุณ",
      "en": "Your Flirting Style"
    },
    "prompt": {
      "th": "คุณเป็นสายจีบตรง ๆ สายหยอดเนียน ๆ หรือสายแซวขำ ๆ? เลือกหนึ่งแบบแล้วอธิบาย",
      "en": "Are you direct, smooth or playful when flirting? Pick one and explain your style."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-005",
    "difficulty": "medium",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "Green Flag ที่แพ้ทาง",
      "en": "A Green Flag You Love"
    },
    "prompt": {
      "th": "บอก Green Flag หนึ่งอย่างที่ทำให้ใครสักคนดูน่าสนใจขึ้นทันที",
      "en": "Name one green flag that instantly makes someone more attractive to you."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-006",
    "difficulty": "medium",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "คำชมที่จำได้",
      "en": "A Compliment You Remember"
    },
    "prompt": {
      "th": "เล่าคำชมที่เคยได้รับแล้วทำให้รู้สึกดี จะเล่าแบบไม่ระบุคนพูดก็ได้",
      "en": "Share a compliment you've received that made you feel good. You don't need to identify who said it."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-007",
    "difficulty": "medium",
    "family": "B",
    "isAdult": true,
    "label": {
      "th": "พรีเซนต์เสน่ห์ 10 วิ",
      "en": "Ten-Second Charm Pitch"
    },
    "prompt": {
      "th": "พูดแนะนำเสน่ห์ของตัวเอง 2 ข้อภายใน 10 วินาที เหมือนโฆษณาสุดพรีเมียม",
      "en": "Pitch two things about your charm in ten seconds like a premium advert."
    },
    "tags": [
      "family-b",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-008",
    "difficulty": "medium",
    "family": "B",
    "isAdult": true,
    "label": {
      "th": "มุกจีบสามระดับ",
      "en": "Pick-Up Line Levels"
    },
    "prompt": {
      "th": "คิดมุกจีบ 3 แบบ: น่ารัก กวน ๆ และมั่นใจ แล้วเลือกพูดแบบที่ชอบที่สุด",
      "en": "Create three pick-up lines: sweet, cheeky and confident. Deliver your favourite."
    },
    "tags": [
      "family-b",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-009",
    "difficulty": "medium",
    "family": "B",
    "isAdult": true,
    "label": {
      "th": "ฉากสบตา",
      "en": "Movie Eye Contact"
    },
    "prompt": {
      "th": "แสดงฉากสบตาแบบตัวละครในหนังโรแมนติก 5 วินาที โดยเลือกมองกล้องหรือจุดสมมติได้",
      "en": "Act out a five-second romantic-movie eye-contact moment, looking at the camera or an imaginary spot."
    },
    "tags": [
      "family-b",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-010",
    "difficulty": "medium",
    "family": "D",
    "isAdult": true,
    "label": {
      "th": "จีบด้วยสภาพอากาศ",
      "en": "Weather Flirt"
    },
    "prompt": {
      "th": "คิดประโยคจีบที่มีคำว่า “ฝน” หรือ “แดด” แล้วพูดเหมือนเป็นบทกวี",
      "en": "Make up a flirty line using the word “rain” or “sunshine” and deliver it like poetry."
    },
    "tags": [
      "family-d",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-011",
    "difficulty": "medium",
    "family": "D",
    "isAdult": true,
    "label": {
      "th": "รีแอ็กชันเห็นคนถูกใจ",
      "en": "Crush Reaction"
    },
    "prompt": {
      "th": "แสดงรีแอ็กชันเมื่อเห็นคนที่ถูกใจเดินเข้ามา โดยไม่ต้องระบุว่าเป็นใคร",
      "en": "Act out your reaction when someone you fancy walks into the room—no names needed."
    },
    "tags": [
      "family-d",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-012",
    "difficulty": "medium",
    "family": "D",
    "isAdult": true,
    "label": {
      "th": "เสียงพากย์ซีรีส์รัก",
      "en": "Romance Series Voice-Over"
    },
    "prompt": {
      "th": "พากย์ประโยค “เราเจอกันอีกแล้วนะ” ให้เหมือนฉากเปิดซีรีส์รักสุดดราม่า",
      "en": "Voice the line “Well, we meet again” like the opening scene of an over-the-top romance series."
    },
    "tags": [
      "family-d",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-013",
    "difficulty": "medium",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "คำชมที่มีเสน่ห์",
      "en": "A Charming Compliment"
    },
    "prompt": {
      "th": "ให้คำชมคนหนึ่งคนในวงเกี่ยวกับสไตล์หรือบุคลิก โดยอีกฝ่ายเลือกได้ว่าจะรับฟังหรือผ่าน",
      "en": "Give someone in the group a compliment about their style or personality. They can choose to hear it or pass."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-014",
    "difficulty": "medium",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "คู่สัมภาษณ์เดต",
      "en": "First-Date Interview"
    },
    "prompt": {
      "th": "ชวนคนที่สมัครใจมาเล่นบทสัมภาษณ์เดตสมมติ 2 คำถาม โดยทั้งคู่ตกลงก่อนเริ่ม",
      "en": "Invite someone willing to act out a fictional first-date interview with two questions. Both agree before starting."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-015",
    "difficulty": "medium",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "เคมีในหนึ่งคำ",
      "en": "Chemistry in One Word"
    },
    "prompt": {
      "th": "เลือกคำหนึ่งคำที่อธิบายความสัมพันธ์หรือเคมีที่ดีสำหรับคุณ โดยไม่ต้องระบุบุคคล",
      "en": "Choose one word that describes good chemistry or a healthy connection for you. No names needed."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-016",
    "difficulty": "medium",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "บทชมแบบมีชั้นเชิง",
      "en": "Smooth Appreciation"
    },
    "prompt": {
      "th": "ชมคนใกล้ตัวหนึ่งคนด้วยประโยคที่มีเสน่ห์ แต่สุภาพและไม่ล้ำเส้น",
      "en": "Give someone nearby a charming but respectful compliment that stays within their boundaries."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-017",
    "difficulty": "medium",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "สิทธิ์ถามเรื่องหัวใจ",
      "en": "Heart Question"
    },
    "prompt": {
      "th": "ตั้งคำถามชวนเขินหนึ่งข้อให้วง ใครไม่สะดวกตอบสามารถผ่านได้ทันที",
      "en": "Ask the group one blush-worthy question. Anyone uncomfortable can pass immediately."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-018",
    "difficulty": "medium",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "เลือกโหมดฟลิร์ต",
      "en": "Flirt Mode"
    },
    "prompt": {
      "th": "เลือกหนึ่งโหมดให้ตัวเอง: น่ารัก กวน ๆ หรือมั่นใจ แล้วพูดประโยคทักทายตามโหมดนั้น",
      "en": "Pick your flirting mode—sweet, cheeky or confident—and deliver a greeting in that style."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-019",
    "difficulty": "medium",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "ผ่านอย่างมีสไตล์",
      "en": "Stylish Pass"
    },
    "prompt": {
      "th": "เลือกผ่านภารกิจนี้ได้โดยไม่ต้องอธิบาย แล้วคิดประโยคปิดท้ายให้ดูมีสไตล์",
      "en": "You may pass this challenge without explaining, then invent a stylish one-line sign-off."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-M-18-020",
    "difficulty": "medium",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "ตัวเลือกที่ทำให้ใจเต้น",
      "en": "Butterflies Bonus"
    },
    "prompt": {
      "th": "เลือกเล่าเรื่องสมมติสั้น ๆ เกี่ยวกับการเจอคนถูกใจแบบไม่คาดคิด จะให้จบแบบตลกหรือโรแมนติกก็ได้",
      "en": "Tell a short fictional story about unexpectedly meeting someone you like. Make the ending funny or romantic."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-H-G-001",
    "difficulty": "high",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ภารกิจห้ามใช้คำอธิบายตรง ๆ",
      "en": "Describe Without the Obvious"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้ออธิบายคำที่คนในวงลับเลือก โดยห้ามใช้คำใบ้ตรง ๆ 3 คำแรกที่นึกออก ให้คนในวงทายภายใน 30 วินาที",
      "en": "The spinner describes a secret word chosen by the group without using the first three obvious clues that come to mind. The group has 30 seconds to guess."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-H-G-002",
    "difficulty": "high",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "จำลำดับให้ครบ",
      "en": "Sequence Under Pressure"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อจำลำดับท่าทาง 6 ท่าที่คนในวงทำให้ดู แล้วทำซ้ำตามลำดับ หากพลาดเริ่มใหม่ได้หนึ่งครั้ง",
      "en": "The spinner memorizes six gestures demonstrated by the group and repeats them in order. One retry is allowed."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-H-G-003",
    "difficulty": "high",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ตอบเร็วห้ามซ้ำหมวด",
      "en": "Rapid-Fire Categories"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อตอบชื่อสิ่งของในหมวดที่วงเลือก 8 อย่างภายใน 20 วินาที ห้ามตอบซ้ำหรือหยุดเกิน 3 วินาที",
      "en": "The spinner names eight items in a category chosen by the group within 20 seconds, with no repeats or pauses longer than three seconds."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-H-G-004",
    "difficulty": "high",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "เล่าเรื่องตามคำสุ่ม",
      "en": "Random-Word Story"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อแต่งเรื่องสด 30 วินาที โดยต้องใส่คำสุ่ม 5 คำจากคนในวงให้ครบ",
      "en": "The spinner improvises a 30-second story that must include five random words supplied by the group."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-H-G-005",
    "difficulty": "high",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ห้ามพูดตัวอักษรต้องห้าม",
      "en": "Forbidden Letter"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อสนทนากับคนในวง 30 วินาที โดยห้ามใช้คำที่มีตัวอักษรที่วงเลือก ใครติดขัดให้เริ่มประโยคใหม่",
      "en": "The spinner chats with the group for 30 seconds without using words containing a letter chosen by the group. They may restart a sentence if stuck."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-H-G-006",
    "difficulty": "high",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "จับผิดเรื่องเล่า",
      "en": "Spot the Three Twists"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเล่าเรื่อง 4 ประโยค โดยซ่อนรายละเอียดที่ไม่จริง 2 จุด ให้คนในวงช่วยกันหาคำตอบ",
      "en": "The spinner tells a four-sentence story containing two invented details. The group must spot both twists."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-H-G-007",
    "difficulty": "high",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "วาดตามคำสั่งกลับด้าน",
      "en": "Reverse Drawing"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อวาดรูปตามคำสั่งของคนในวง 20 วินาที แต่ห้ามถามย้ำและห้ามยกมือจากกระดาษเกินหนึ่งครั้ง",
      "en": "The spinner draws from the group's instructions for 20 seconds, without asking for clarification and lifting the pen no more than once."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-H-G-008",
    "difficulty": "high",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "สลับกติกาทุกห้าวินาที",
      "en": "Rule-Switch Sprint"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อตอบคำถามง่าย ๆ จากวง แต่ทุก 5 วินาทีต้องเปลี่ยนกติกาการตอบ เช่น ตอบเป็นคำคล้องจองหรือใช้เสียงเบา",
      "en": "The spinner answers simple group questions, but every five seconds the response rule changes—for example, rhyme every answer or whisper."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-H-G-009",
    "difficulty": "high",
    "family": "A",
    "isAdult": false,
    "label": {
      "th": "ภารกิจสามอย่างในยี่สิบวิ",
      "en": "Triple Task"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อทำภารกิจสามอย่างตามลำดับ: ตั้งชื่อทีม แต่งคำขวัญ และคิดท่าประจำทีม ภายใน 20 วินาที",
      "en": "The spinner completes three tasks in order: invent a team name, create a motto and make a signature move—all in 20 seconds."
    },
    "tags": [
      "family-a",
      "general"
    ]
  },
  {
    "id": "G1-H-G-010",
    "difficulty": "high",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "แสดงหนึ่งฉากสามแนว",
      "en": "One Scene, Three Genres"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อแสดงฉาก “มาสายแล้ว” 3 แบบต่อกัน: หนังแอ็กชัน สยองขวัญ และโรแมนติก แบบละ 5 วินาที",
      "en": "The spinner acts out “I'm late” in three styles back-to-back: action, horror and romance, five seconds each."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-H-G-011",
    "difficulty": "high",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "ขายของไร้ประโยชน์",
      "en": "Sell the Useless"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเลือกของธรรมดาหนึ่งชิ้น แล้วพรีเซนต์จุดขาย 3 ข้อเหมือนเป็นนวัตกรรมเปลี่ยนโลก",
      "en": "The spinner picks an ordinary object and pitches three features as if it were a world-changing invention."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-H-G-012",
    "difficulty": "high",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "ร้องเพลงต่อเนื่องแบบสุ่มอารมณ์",
      "en": "Emotion Karaoke"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อร้องเพลงที่รู้จัก 2 บรรทัด โดยคนในวงเปลี่ยนอารมณ์ที่ต้องแสดงระหว่างร้องได้สองครั้ง",
      "en": "The spinner sings two lines of a familiar song while the group changes the required emotion twice."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-H-G-013",
    "difficulty": "high",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "ผู้กำกับฉากเงียบ",
      "en": "Silent Scene Director"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อกำกับตัวเองแสดงเรื่องสั้นโดยไม่ใช้คำพูด 15 วินาที ให้คนในวงทายว่าเกิดอะไรขึ้น",
      "en": "The spinner performs a 15-second silent scene and lets the group guess what is happening."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-H-G-014",
    "difficulty": "high",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "พรีเซนต์ข่าวด่วน",
      "en": "Breaking News Anchor"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อรายงานข่าวสมมติจากเหตุการณ์ธรรมดาในห้องให้เหมือนข่าวด่วนระดับประเทศ 20 วินาที",
      "en": "The spinner turns an ordinary event in the room into a 20-second national breaking-news report."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-H-G-015",
    "difficulty": "high",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "แต่งคำขวัญจากสามเงื่อนไข",
      "en": "Three-Rule Slogan"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อคิดคำขวัญหนึ่งประโยคที่ต้องมีคำคล้องจอง มีตัวเลข และมีชื่ออาหารที่วงเลือก",
      "en": "The spinner invents a one-line slogan containing a rhyme, a number and a food chosen by the group."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-H-G-016",
    "difficulty": "high",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "เต้นเปลี่ยนจังหวะ",
      "en": "Tempo Switch Dance"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเต้น 15 วินาที โดยเปลี่ยนสไตล์ทุก 5 วินาทีตามคำสั่งของวง",
      "en": "The spinner dances for 15 seconds, switching style every five seconds at the group's cue."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-H-G-017",
    "difficulty": "high",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "นักพากย์หลายบุคลิก",
      "en": "Three-Character Voice"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อเล่าเหตุการณ์เดียวกัน 3 รอบ โดยใช้เสียงตัวละครต่างกันอย่างชัดเจน",
      "en": "The spinner narrates the same event three times using three unmistakably different character voices."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-H-G-018",
    "difficulty": "high",
    "family": "B",
    "isAdult": false,
    "label": {
      "th": "แถลงการณ์เรื่องไร้สาระ",
      "en": "Serious Statement"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อแถลงการณ์ 20 วินาทีเพื่อปกป้องเรื่องไร้สาระที่วงเลือก ด้วยเหตุผลที่ฟังดูมีหลักการ",
      "en": "The spinner gives a 20-second formal statement defending a ridiculous topic chosen by the group, using seemingly serious reasoning."
    },
    "tags": [
      "family-b",
      "general"
    ]
  },
  {
    "id": "G1-H-G-019",
    "difficulty": "high",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ความกล้าที่เคยใช้",
      "en": "A Time You Were Brave"
    },
    "prompt": {
      "th": "เล่าเหตุการณ์ที่คุณต้องรวบรวมความกล้าเพื่อทำบางอย่าง และตอนนี้รู้สึกอย่างไรเมื่อมองย้อนกลับไป",
      "en": "Share a time you had to gather courage to do something and how you feel about it now."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-H-G-020",
    "difficulty": "high",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ความเห็นที่เปลี่ยนไป",
      "en": "An Opinion That Changed"
    },
    "prompt": {
      "th": "เล่าความเชื่อหรือความคิดเห็นหนึ่งอย่างที่คุณเคยมั่นใจมาก แต่ภายหลังเปลี่ยนมุมมอง",
      "en": "Describe an opinion you once felt strongly about but later changed your mind on."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-H-G-021",
    "difficulty": "high",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "คำถามที่ตอบยากแต่สนุก",
      "en": "A Fun Difficult Question"
    },
    "prompt": {
      "th": "ตอบคำถามนี้: ถ้าต้องเลือกเก็บความทรงจำหนึ่งวันไว้เล่าได้ตลอดชีวิต คุณจะเลือกวันไหนและเพราะอะไร",
      "en": "Answer this: if you could keep only one day as a story to tell for the rest of your life, which day would it be and why?"
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-H-G-022",
    "difficulty": "high",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "สิ่งที่อยากให้คนเข้าใจ",
      "en": "What You Wish People Knew"
    },
    "prompt": {
      "th": "บอกเรื่องหนึ่งเกี่ยวกับตัวคุณที่คนอื่นอาจไม่สังเกต แต่มีความหมายกับคุณมาก",
      "en": "Share something about yourself that people may not notice but that means a lot to you."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-H-G-023",
    "difficulty": "high",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "บทเรียนจากความพลาด",
      "en": "A Lesson from a Mistake"
    },
    "prompt": {
      "th": "เล่าความผิดพลาดเล็ก ๆ ที่สอนบทเรียนสำคัญให้คุณ โดยเลือกเรื่องที่พร้อมเล่า",
      "en": "Share a small mistake that taught you an important lesson. Choose a story you're comfortable telling."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-H-G-024",
    "difficulty": "high",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "เลือกหนึ่งอย่างที่ต้องปล่อย",
      "en": "Something to Let Go"
    },
    "prompt": {
      "th": "ถ้าปีนี้คุณเลือกปล่อยนิสัยหรือความกังวลหนึ่งอย่างได้ คุณจะเลือกอะไร และเพราะอะไร",
      "en": "If you could let go of one habit or worry this year, what would it be and why?"
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-H-G-025",
    "difficulty": "high",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ตัวเองในอีกห้าปี",
      "en": "A Note to Future You"
    },
    "prompt": {
      "th": "พูดข้อความถึงตัวเองในอีก 5 ปีหนึ่งประโยคที่อยากให้จำไว้",
      "en": "Say one sentence to your future self five years from now that you hope they'll remember."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-H-G-026",
    "difficulty": "high",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "เลือกคำถามให้ตัวเอง",
      "en": "Ask Yourself Anything"
    },
    "prompt": {
      "th": "ตั้งคำถามที่คุณเองก็ยังไม่มีคำตอบ แล้วลองตอบตามความรู้สึกตอนนี้",
      "en": "Ask yourself a question you still don't know the answer to, then give your best answer right now."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-H-G-027",
    "difficulty": "high",
    "family": "C",
    "isAdult": false,
    "label": {
      "th": "ความเสี่ยงที่คุ้มค่า",
      "en": "A Risk Worth Taking"
    },
    "prompt": {
      "th": "เล่าความเสี่ยงที่คุณอยากลองในชีวิตด้านงาน งานอดิเรก หรือการเดินทาง โดยไม่จำเป็นต้องเป็นเรื่องส่วนตัวลึกซึ้ง",
      "en": "Share a risk you'd like to take in work, hobbies or travel. It doesn't need to be deeply personal."
    },
    "tags": [
      "family-c",
      "general"
    ]
  },
  {
    "id": "G1-H-G-028",
    "difficulty": "high",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "ศาลตัดสินเรื่องไร้สาระ",
      "en": "The Silly Court"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อรับบททนาย 20 วินาทีเพื่อปกป้องข้อกล่าวหาสมมติว่า “การนอนต่อคือกีฬา”",
      "en": "The spinner plays a lawyer for 20 seconds, defending the fictional claim that “sleeping in is a sport.”"
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-H-G-029",
    "difficulty": "high",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "สรุปชีวิตเป็นตัวอย่างสินค้า",
      "en": "Your Life as a Product"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อขายตัวเองเป็นสินค้า พร้อมคำเตือนบนฉลากหนึ่งข้อและจุดเด่นสองข้อ",
      "en": "The spinner markets themselves as a product, including one label warning and two selling points."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-H-G-030",
    "difficulty": "high",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "ละครใบ้หลายชั้น",
      "en": "Layered Charades"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อแสดงคำหรือวลีที่วงเลือกโดยห้ามใช้เสียง และต้องใส่อารมณ์ที่วงกำหนดด้วย",
      "en": "The spinner acts out a word or phrase chosen by the group without speaking, while also showing an emotion chosen by the group."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-H-G-031",
    "difficulty": "high",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "นักวิจารณ์อาหารจินตนาการ",
      "en": "Imaginary Food Critic"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อวิจารณ์อาหารสมมติที่ไม่มีอยู่จริงอย่างละเอียดเหมือนนักรีวิวมืออาชีพ 20 วินาที",
      "en": "The spinner reviews an imaginary food that doesn't exist like a professional critic for 20 seconds."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-H-G-032",
    "difficulty": "high",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "พูดประโยคเดียวเก้าชีวิต",
      "en": "One Line, Nine Lives"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อพูดประโยค “ฉันเตรียมตัวมาดีแล้ว” ด้วย 3 อารมณ์และ 3 ระดับความมั่นใจ",
      "en": "The spinner delivers “I came prepared” with three emotions and three levels of confidence."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-H-G-033",
    "difficulty": "high",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "ผู้เชี่ยวชาญมั่วอย่างมั่นใจ",
      "en": "Confidently Wrong Expert"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้ออธิบายวิธีใช้งานสิ่งของธรรมดาแบบผิด ๆ อย่างมั่นใจ 15 วินาที แล้วเฉลยความจริง",
      "en": "The spinner confidently explains a completely wrong way to use an everyday object for 15 seconds, then reveals the real use."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-H-G-034",
    "difficulty": "high",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "บทสัมภาษณ์ตัวเอง",
      "en": "Interview Your Alter Ego"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อสัมภาษณ์ตัวเองในบทบาทอีกบุคลิกหนึ่ง 3 คำถามและตอบเองให้ต่างคาแรกเตอร์",
      "en": "The spinner interviews an alternate version of themselves with three questions, answering in a distinct character."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-H-G-035",
    "difficulty": "high",
    "family": "D",
    "isAdult": false,
    "label": {
      "th": "คำขอโทษระดับชาติ",
      "en": "National Apology"
    },
    "prompt": {
      "th": "คนที่หมุนวงล้อกล่าวคำขอโทษอย่างเป็นทางการต่อเรื่องเล็กน้อยที่วงเลือก เช่น แย่งที่นั่งหรือกินขนมชิ้นสุดท้าย",
      "en": "The spinner delivers a formal national apology for a tiny offence chosen by the group, such as taking a seat or the last snack."
    },
    "tags": [
      "family-d",
      "general"
    ]
  },
  {
    "id": "G1-H-G-036",
    "difficulty": "high",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ส่งต่อสปอตไลต์",
      "en": "Spotlight Pass"
    },
    "prompt": {
      "th": "เลือกคนที่สมัครใจหนึ่งคน แล้วให้เขาเลือกทักษะหรือเรื่องที่อยากให้คุณลองทำตาม 10 วินาที",
      "en": "Choose someone willing to nominate a skill or activity for you to imitate for ten seconds."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-H-G-037",
    "difficulty": "high",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "จับคู่คิดแผนผจญภัย",
      "en": "Adventure Duo"
    },
    "prompt": {
      "th": "ชวนคนที่สมัครใจหนึ่งคนวางแผนทริปสมมติด้วยงบไม่จำกัด โดยมีเวลาเตรียมแผน 20 วินาที",
      "en": "Invite someone willing to plan an imaginary unlimited-budget trip with you. You have 20 seconds to prepare."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-H-G-038",
    "difficulty": "high",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "เพื่อนในเวอร์ชันหนัง",
      "en": "Friend as a Movie Character"
    },
    "prompt": {
      "th": "เลือกเพื่อนที่สมัครใจหนึ่งคนแล้วตั้งชื่อหนังที่เขาจะเป็นตัวเอก พร้อมแนวหนังและ tagline",
      "en": "Choose a willing friend and invent a movie title starring them, including its genre and tagline."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-H-G-039",
    "difficulty": "high",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "บอกจุดแข็งที่เห็นจากเพื่อน",
      "en": "A Strength You See"
    },
    "prompt": {
      "th": "บอกจุดแข็งหนึ่งอย่างที่คุณเห็นในคนที่สมัครใจรับฟัง พร้อมยกตัวอย่างสั้น ๆ",
      "en": "Tell someone willing to hear it one strength you see in them and give a brief example."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-H-G-040",
    "difficulty": "high",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ภารกิจทีมสองคน",
      "en": "Two-Person Team Mission"
    },
    "prompt": {
      "th": "ชวนคนที่สมัครใจหนึ่งคนสร้างท่าประจำทีมและคำขวัญให้เสร็จภายใน 20 วินาที",
      "en": "Invite someone willing to invent a team signature move and motto with you within 20 seconds."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-H-G-041",
    "difficulty": "high",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ประกาศมอบตำแหน่ง",
      "en": "Ceremonial Appointment"
    },
    "prompt": {
      "th": "แต่งตั้งคนที่สมัครใจหนึ่งคนให้เป็นตำแหน่งสมมติ พร้อมกล่าวเหตุผลแบบพิธีการ 15 วินาที",
      "en": "Appoint a willing participant to an imaginary title and give a 15-second ceremonial explanation."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-H-G-042",
    "difficulty": "high",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "ฟังแล้วต่อยอด",
      "en": "Listen and Build"
    },
    "prompt": {
      "th": "ให้คนที่สมัครใจหนึ่งคนเล่าไอเดียหนึ่งประโยค แล้วคุณต้องต่อยอดให้เป็นแผน 3 ขั้นตอน",
      "en": "Ask someone willing to share a one-sentence idea, then build it into a three-step plan."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-H-G-043",
    "difficulty": "high",
    "family": "E",
    "isAdult": false,
    "label": {
      "th": "คำชมแบบเฉพาะเจาะจงสามชั้น",
      "en": "Three-Part Compliment"
    },
    "prompt": {
      "th": "มอบคำชมที่จริงใจให้คนที่สมัครใจหนึ่งคน โดยระบุสิ่งที่เห็น เหตุผล และผลดีที่เกิดขึ้น",
      "en": "Give a willing participant a sincere three-part compliment: what you noticed, why it matters and the positive effect."
    },
    "tags": [
      "family-e",
      "general"
    ]
  },
  {
    "id": "G1-H-G-044",
    "difficulty": "high",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "วงกลมคำถามกลับ",
      "en": "Question Boomerang"
    },
    "prompt": {
      "th": "เลือกคำถามหนึ่งข้อจากคนในวงมาตอบ แล้วถามคำถามเดียวกันกลับไปให้เจ้าของคำถามตอบด้วย",
      "en": "Answer one question from the group, then send the same question back to its asker."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-H-G-045",
    "difficulty": "high",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "สิทธิ์กำหนดกติกา 1 รอบ",
      "en": "One-Round Rule Maker"
    },
    "prompt": {
      "th": "ตั้งกติกาสนุก ๆ หนึ่งข้อสำหรับภารกิจถัดไป โดยต้องไม่ทำให้ใครอึดอัดหรือเสียเปรียบ",
      "en": "Set one fun rule for the next challenge, as long as it doesn't embarrass or disadvantage anyone."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-H-G-046",
    "difficulty": "high",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "เดิมพันด้วยคำทำนาย",
      "en": "Make a Prediction"
    },
    "prompt": {
      "th": "ทำนายอย่างสนุกว่าภารกิจถัดไปจะเป็นแนวไหน แล้วให้คนในวงโหวตว่าคุณจะทายถูกหรือไม่",
      "en": "Make a playful prediction about the next challenge category and let the group vote on whether you'll be right."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-H-G-047",
    "difficulty": "high",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "สุ่มรับบทบาทพิเศษ",
      "en": "Instant Character"
    },
    "prompt": {
      "th": "เลือกบทบาทสมมติหนึ่งอย่างจากคนในวง แล้วพูดแนะนำตัวในบทบาทนั้น 15 วินาที",
      "en": "Take an imaginary role suggested by the group and introduce yourself in character for 15 seconds."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-H-G-048",
    "difficulty": "high",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "เปลี่ยนความพลาดเป็นโชว์",
      "en": "Turn a Miss into a Show"
    },
    "prompt": {
      "th": "ถ้าทำภารกิจนี้พลาด ให้เปลี่ยนเป็นการแสดงท่าฉลองความพลาด 5 วินาที ถ้าทำได้ให้คิดชื่อท่าแทน",
      "en": "If you miss the challenge, turn it into a five-second celebration of failure. If you succeed, invent a name for the move instead."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-H-G-049",
    "difficulty": "high",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "เลือกตอนจบของเรื่อง",
      "en": "Choose the Ending"
    },
    "prompt": {
      "th": "คนในวงเสนอฉากจบสองแบบ แล้วคุณต้องเลือกหนึ่งแบบและแสดงฉากจบนั้นใน 10 วินาที",
      "en": "The group offers two possible endings. Choose one and act it out in ten seconds."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-H-G-050",
    "difficulty": "high",
    "family": "F",
    "isAdult": false,
    "label": {
      "th": "สิทธิ์ส่งต่อแบบมีโชว์",
      "en": "Pass with a Performance"
    },
    "prompt": {
      "th": "คุณสามารถส่งต่อภารกิจนี้ได้โดยไม่ต้องอธิบาย แต่ต้องพูดประโยคส่งต่อในสไตล์ผู้ประกาศรางวัล",
      "en": "You may pass this challenge without explaining, but deliver your pass in the style of an awards-show host."
    },
    "tags": [
      "family-f",
      "general"
    ]
  },
  {
    "id": "G1-H-18-001",
    "difficulty": "high",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "นิยามแรงดึงดูดของคุณ",
      "en": "Your Definition of Attraction"
    },
    "prompt": {
      "th": "อธิบายแรงดึงดูดที่มีความหมายกับคุณมากกว่ารูปลักษณ์ภายนอกหนึ่งอย่าง โดยไม่ต้องเปิดเผยประสบการณ์ส่วนตัว",
      "en": "Describe one kind of attraction that matters to you beyond appearance. No personal experience needs to be shared."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-002",
    "difficulty": "high",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "เส้นแบ่งที่สำคัญ",
      "en": "A Boundary That Matters"
    },
    "prompt": {
      "th": "บอกขอบเขตหนึ่งอย่างที่คุณคิดว่าสำคัญต่อความสัมพันธ์ที่ดี โดยพูดในภาพรวมได้",
      "en": "Name one boundary you think is important in a healthy relationship. You can answer generally."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-003",
    "difficulty": "high",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "คำถามเดตระดับลึกขึ้น",
      "en": "A Deeper Date Question"
    },
    "prompt": {
      "th": "ตั้งคำถามหนึ่งข้อที่คุณอยากรู้จากคนที่กำลังทำความรู้จักกัน และบอกว่าทำไมคำตอบจึงสำคัญ",
      "en": "Ask one question you'd want to know when getting to know someone, and explain why the answer matters."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-004",
    "difficulty": "high",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "เสน่ห์ที่ทำให้ใจอ่อน",
      "en": "A Trait That Wins You Over"
    },
    "prompt": {
      "th": "บอกพฤติกรรมหรือท่าทีหนึ่งอย่างที่ทำให้คุณรู้สึกประทับใจเป็นพิเศษ โดยไม่ระบุชื่อใคร",
      "en": "Describe one behaviour or attitude that especially wins you over, without naming anyone."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-005",
    "difficulty": "high",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "ความสัมพันธ์ในแบบที่เลือก",
      "en": "Your Relationship Green Flags"
    },
    "prompt": {
      "th": "เลือก Green Flag สำคัญที่สุด 3 ข้อสำหรับคุณ แล้วอธิบายข้อที่สำคัญที่สุด",
      "en": "Choose your top three relationship green flags, then explain the one that matters most."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-006",
    "difficulty": "high",
    "family": "C",
    "isAdult": true,
    "label": {
      "th": "ความมั่นใจในแบบของคุณ",
      "en": "Confidence on Your Terms"
    },
    "prompt": {
      "th": "เล่าว่าอะไรทำให้คุณรู้สึกมั่นใจและเป็นตัวเองในสถานการณ์โรแมนติก โดยตอบแบบทั่วไปได้",
      "en": "Share what helps you feel confident and authentic in a romantic situation. A general answer is fine."
    },
    "tags": [
      "family-c",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-007",
    "difficulty": "high",
    "family": "B",
    "isAdult": true,
    "label": {
      "th": "ฉากจีบแบบภาพยนตร์",
      "en": "Cinematic Flirt Scene"
    },
    "prompt": {
      "th": "แสดงบทพูดจีบสมมติ 2 ประโยคในสไตล์หนังที่วงเลือก โดยไม่เจาะจงผู้รับในชีวิตจริง",
      "en": "Perform a fictional two-line flirt scene in a movie style chosen by the group, without targeting anyone in real life."
    },
    "tags": [
      "family-b",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-008",
    "difficulty": "high",
    "family": "B",
    "isAdult": true,
    "label": {
      "th": "มุกจีบต้องมีสามคำ",
      "en": "Three-Word Flirt Challenge"
    },
    "prompt": {
      "th": "แต่งประโยคจีบที่ต้องมีคำสุ่ม 3 คำจากวง แล้วพูดด้วยความมั่นใจเต็มร้อย",
      "en": "Invent a flirty line using three random words from the group and deliver it with complete confidence."
    },
    "tags": [
      "family-b",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-009",
    "difficulty": "high",
    "family": "B",
    "isAdult": true,
    "label": {
      "th": "สุนทรพจน์คนมีเสน่ห์",
      "en": "The Charm Speech"
    },
    "prompt": {
      "th": "กล่าวสุนทรพจน์ 15 วินาทีในหัวข้อ “ทำไมความจริงใจถึงมีเสน่ห์” ด้วยสไตล์พิธีกรประกวด",
      "en": "Give a 15-second speech on “Why sincerity is attractive” in the style of a pageant host."
    },
    "tags": [
      "family-b",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-010",
    "difficulty": "high",
    "family": "D",
    "isAdult": true,
    "label": {
      "th": "บทกวีจีบแบบเว่อร์",
      "en": "Over-the-Top Love Poem"
    },
    "prompt": {
      "th": "แต่งกลอนสั้น 2 บรรทัดเกี่ยวกับการแอบปลื้ม โดยใส่คำที่วงสุ่มให้หนึ่งคำ",
      "en": "Write a two-line poem about having a crush, including one random word chosen by the group."
    },
    "tags": [
      "family-d",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-011",
    "difficulty": "high",
    "family": "D",
    "isAdult": true,
    "label": {
      "th": "รีวิวตัวเองในตลาดความรัก",
      "en": "Romance Market Review"
    },
    "prompt": {
      "th": "รีวิวตัวเองแบบขำ ๆ ในฐานะผู้สมัครเดต โดยระบุจุดเด่น 2 ข้อและข้อควรทราบ 1 ข้อ",
      "en": "Give yourself a funny dating-market review with two strengths and one user note."
    },
    "tags": [
      "family-d",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-012",
    "difficulty": "high",
    "family": "D",
    "isAdult": true,
    "label": {
      "th": "ฉากเขินแบบไร้บท",
      "en": "No-Script Blush Scene"
    },
    "prompt": {
      "th": "แสดงรีแอ็กชันเมื่อได้รับคำชมที่ทำให้เขิน โดยห้ามใช้คำพูด 5 วินาที",
      "en": "Act out receiving a compliment that makes you blush, without speaking for five seconds."
    },
    "tags": [
      "family-d",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-013",
    "difficulty": "high",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "ชมเสน่ห์ที่ไม่ใช่รูปลักษณ์",
      "en": "Beyond-Looks Compliment"
    },
    "prompt": {
      "th": "ให้คำชมคนที่สมัครใจหนึ่งคนในเรื่องทัศนคติ ความคิด หรือความสามารถ โดยไม่แตะเรื่องรูปลักษณ์",
      "en": "Give a willing participant a compliment about their attitude, ideas or abilities—not their appearance."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-014",
    "difficulty": "high",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "คำถามทำความรู้จัก",
      "en": "Get-to-Know-You Question"
    },
    "prompt": {
      "th": "ชวนคนที่สมัครใจหนึ่งคนตอบคำถามชวนคุยเรื่องความสัมพันธ์ที่ดี โดยทั้งคู่มีสิทธิ์ผ่าน",
      "en": "Invite someone willing to answer a conversation question about healthy relationships. Either person may pass."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-015",
    "difficulty": "high",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "เคมีแบบทีมเวิร์ก",
      "en": "Chemistry as a Team"
    },
    "prompt": {
      "th": "ชวนคนที่สมัครใจหนึ่งคนคิดนิยาม “เคมีที่ดี” คนละหนึ่งประโยค แล้วรวมเป็นประโยคเดียว",
      "en": "Invite someone willing to define “good chemistry” in one sentence each, then combine them into one shared definition."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-016",
    "difficulty": "high",
    "family": "E",
    "isAdult": true,
    "label": {
      "th": "ออกแบบเดตที่เคารพกัน",
      "en": "A Thoughtful Date Plan"
    },
    "prompt": {
      "th": "ชวนคนที่สมัครใจหนึ่งคนออกแบบเดตสมมติที่สนุกและเคารพขอบเขตของทั้งสองฝ่าย",
      "en": "Invite someone willing to design an imaginary date that is fun and respects both people's boundaries."
    },
    "tags": [
      "family-e",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-017",
    "difficulty": "high",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "คำถามเขินแต่เลือกผ่านได้",
      "en": "Blush-or-Pass Question"
    },
    "prompt": {
      "th": "ตั้งคำถามชวนเขินหนึ่งข้อให้วง โดยย้ำว่าทุกคนสามารถผ่านได้ทันทีโดยไม่ต้องอธิบาย",
      "en": "Ask the group one blush-worthy question and remind everyone they can pass immediately without explaining."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-018",
    "difficulty": "high",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "โหมดสารภาพแบบสมมติ",
      "en": "Fictional Confession Mode"
    },
    "prompt": {
      "th": "แต่งคำสารภาพรักสมมติหนึ่งประโยคในสไตล์ที่วงเลือก เช่น จริงจัง ตลก หรือโอเวอร์",
      "en": "Invent one fictional confession line in a style chosen by the group: sincere, funny or over-the-top."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-019",
    "difficulty": "high",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "เลือกเส้นเรื่องโรแมนติก",
      "en": "Choose Your Romance Plot"
    },
    "prompt": {
      "th": "เลือกพล็อตสมมติหนึ่งแบบ: พบกันอีกครั้ง เพื่อนกลายเป็นแฟน หรือคู่กัด แล้วเล่าฉากเปิด 15 วินาที",
      "en": "Choose a fictional romance plot—reunion, friends-to-lovers or rivals—and narrate its opening scene for 15 seconds."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  },
  {
    "id": "G1-H-18-020",
    "difficulty": "high",
    "family": "F",
    "isAdult": true,
    "label": {
      "th": "ผ่านอย่างสง่างาม",
      "en": "Graceful Pass"
    },
    "prompt": {
      "th": "คุณสามารถผ่านภารกิจนี้ได้ทันทีโดยไม่ต้องบอกเหตุผล แล้วกล่าวประโยคปิดท้ายให้ดูเหมือนจบฉากหนัง",
      "en": "You may pass this challenge immediately without giving a reason, then deliver a closing line like the end of a movie scene."
    },
    "tags": [
      "family-f",
      "adult"
    ]
  }
];

export function getRandomWheelPool(
  difficulty: Difficulty,
  include18Plus = false
): RandomWheelOutcome[] {
  return RANDOM_WHEEL_CONTENT.filter((outcome) =>
    outcome.difficulty === difficulty && (include18Plus || !outcome.isAdult)
  );
}
