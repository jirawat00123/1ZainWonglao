import type { Difficulty, LocalizedText } from "../model";

export type RandomWheelMode = "general" | "adult";
export type RandomWheelCategory =
  | "duel"
  | "quick-reflex"
  | "chaos-rule"
  | "neighbor-challenge"
  | "shot-penalty"
  | "luck-wildcard";

export interface RandomWheelCategoryDefinition {
  id: RandomWheelCategory;
  label: LocalizedText;
  shortLabel: LocalizedText;
  symbol: string;
  color: string;
}

export const RANDOM_WHEEL_CATEGORIES: RandomWheelCategoryDefinition[] = [
  { id: "duel", label: { th: "ประลองคู่", en: "Duel" }, shortLabel: { th: "ดวล", en: "Duel" }, symbol: "⚔️", color: "#247FD1" },
  { id: "quick-reflex", label: { th: "ประลองความไว", en: "Quick Reflex" }, shortLabel: { th: "ไว", en: "Reflex" }, symbol: "⚡", color: "#E6B936" },
  { id: "chaos-rule", label: { th: "กติกาป่วน", en: "Chaos Rule" }, shortLabel: { th: "ป่วน", en: "Chaos" }, symbol: "🚫", color: "#8061C4" },
  { id: "neighbor-challenge", label: { th: "ภารกิจคนข้าง ๆ", en: "Neighbor Challenge" }, shortLabel: { th: "ข้าง ๆ", en: "Neighbor" }, symbol: "👉", color: "#319A72" },
  { id: "shot-penalty", label: { th: "บทลงโทษช็อต", en: "Shot Penalty" }, shortLabel: { th: "ช็อต", en: "Shot" }, symbol: "🥃", color: "#E9813C" },
  { id: "luck-wildcard", label: { th: "ช่องดวงและเหตุการณ์พิเศษ", en: "Luck / Wildcard" }, shortLabel: { th: "ดวง", en: "Luck" }, symbol: "🎲", color: "#D95A9A" }
];

export interface RandomWheelOutcome {
  id: string;
  mode: RandomWheelMode;
  difficulty: Difficulty;
  category: RandomWheelCategory;
  label: LocalizedText;
  prompt: LocalizedText;
  penaltyShots: 0 | 1 | 2;
}

export const RANDOM_WHEEL_CONTENT: RandomWheelOutcome[] = [
  {
    "id": "G1-G-B-DUEL-001",
    "mode": "general",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "เป่ายิ้งฉุบตัดสิน",
      "en": "Rock, Paper, Scissors"
    },
    "prompt": {
      "th": "เลือกคู่ดวล 1 คน เป่ายิ้งฉุบ 1 ตา ใครแพ้รับ 1 ช็อต ถ้าเสมอให้เล่นใหม่อีกครั้ง",
      "en": "Pick one opponent and play one round of rock, paper, scissors. The loser takes one shot. Replay once if tied."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-DUEL-002",
    "mode": "general",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ศึกจ้องตา",
      "en": "Staring Contest"
    },
    "prompt": {
      "th": "เลือกคู่ดวล จ้องตากัน 8 วินาที ใครหลบตาหรือหลุดขำก่อนแพ้",
      "en": "Choose an opponent and hold eye contact for eight seconds. The first to look away or laugh loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-DUEL-003",
    "mode": "general",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ใครหลุดขำก่อนแพ้",
      "en": "First to Laugh Loses"
    },
    "prompt": {
      "th": "ผลัดกันทำหน้าตลกใส่คู่ดวลเป็นเวลา 5 วินาที ใครหัวเราะก่อนแพ้",
      "en": "Take turns making funny faces at each other for five seconds. The first to laugh loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-DUEL-004",
    "mode": "general",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "กระจกเงา",
      "en": "Mirror Moves"
    },
    "prompt": {
      "th": "คนหมุนทำท่าต่อเนื่อง 3 ท่า คู่ดวลต้องเลียนแบบให้ครบภายใน 5 วินาที ทำผิดแพ้",
      "en": "The spinner performs three gestures. The opponent must copy all three within five seconds. Any mistake loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-DUEL-005",
    "mode": "general",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "มือไวกว่า",
      "en": "Fastest Clap"
    },
    "prompt": {
      "th": "ให้คนอื่นพูดคำว่า GO โดยไม่บอกจังหวะล่วงหน้า คนดวลสองคนต้องปรบมือทันที ใครช้ากว่าแพ้",
      "en": "Ask someone to call “GO” at a random moment. The two players clap immediately. The slower player loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-DUEL-006",
    "mode": "general",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ศึกลิ้นพันกัน",
      "en": "Tongue Twister Duel"
    },
    "prompt": {
      "th": "เลือกคู่ดวล พูดประโยค “ยายกินลำไย น้ำลายยายไหลย้อย” ให้ครบ 2 รอบ ใครพูดผิดก่อนแพ้",
      "en": "Challenge an opponent to repeat “She sells seashells by the seashore” twice. The first to stumble loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-DUEL-007",
    "mode": "general",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ต่อคำห้ามตัน",
      "en": "Fruit Word Duel"
    },
    "prompt": {
      "th": "เลือกคู่ดวล ผลัดกันพูดชื่อผลไม้ ห้ามซ้ำและต้องตอบภายใน 2 วินาที ใครตันก่อนแพ้",
      "en": "Take turns naming different fruits. You have two seconds to answer. Repeat or hesitate and you lose."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-DUEL-008",
    "mode": "general",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "จำท่าให้แม่น",
      "en": "Gesture Memory Duel"
    },
    "prompt": {
      "th": "คนหมุนทำท่ามือ 3 จังหวะ คู่ดวลดูแล้วทำตามทันที ใครจำผิดแพ้",
      "en": "The spinner performs a three-step hand sequence. The opponent copies it immediately. Get it wrong and you lose."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-DUEL-009",
    "mode": "general",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ห้ามกะพริบใจ",
      "en": "No Looking Away"
    },
    "prompt": {
      "th": "เลือกคู่ดวล จ้องหน้ากัน 7 วินาที ใครหลบสายตาหรือยอมแพ้ก่อนแพ้",
      "en": "Face your opponent for seven seconds. The first to look away or give up loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-DUEL-010",
    "mode": "general",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "พูดพร้อมกัน",
      "en": "Same Word Showdown"
    },
    "prompt": {
      "th": "เลือกหมวดสิ่งของ 1 หมวด แล้วนับ 1–2–3 ก่อนพูดชื่อสิ่งของในหมวดนั้นพร้อมกัน ถ้าพูดคำเดียวกันชนะทั้งคู่ ถ้าต่างกันคนหมุนชนะ",
      "en": "Pick a category, count to three, and say an item at the same time. Match words and both win; different words means the spinner wins."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-REFLEX-001",
    "mode": "general",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "นึกให้ทัน",
      "en": "Food Rush"
    },
    "prompt": {
      "th": "พูดชื่ออาหาร 4 อย่างภายใน 3 วินาที ห้ามซ้ำ",
      "en": "Name four different foods within three seconds. No repeats."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-REFLEX-002",
    "mode": "general",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "สัตว์มาไว",
      "en": "Animal Rush"
    },
    "prompt": {
      "th": "พูดชื่อสัตว์ 3 ชนิดภายใน 3 วินาที",
      "en": "Name three different animals within three seconds."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-REFLEX-003",
    "mode": "general",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "นับถอยหลัง",
      "en": "Countdown"
    },
    "prompt": {
      "th": "นับเลขจาก 5 ลงไปถึง 1 ให้ครบภายใน 3 วินาที ห้ามผิดลำดับ",
      "en": "Count backwards from five to one within three seconds without a mistake."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-REFLEX-004",
    "mode": "general",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "วันอะไรนะ",
      "en": "Days in Reverse"
    },
    "prompt": {
      "th": "พูดชื่อวันทั้ง 7 วันย้อนจากวันอาทิตย์ไปวันจันทร์ภายใน 5 วินาที",
      "en": "Say all seven days of the week backwards, from Sunday to Monday, within five seconds."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-REFLEX-005",
    "mode": "general",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "มองหาแล้วตอบ",
      "en": "Spot the Red"
    },
    "prompt": {
      "th": "กวาดตามองรอบตัวแล้วบอกชื่อสิ่งของสีแดง 3 อย่างภายใน 5 วินาที",
      "en": "Look around and name three red objects within five seconds."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-REFLEX-006",
    "mode": "general",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "จำเลขให้แม่น",
      "en": "Number Recall"
    },
    "prompt": {
      "th": "ให้คนข้าง ๆ พูดเลข 3 หลักหนึ่งชุด คนหมุนต้องพูดตามให้ถูกทันที",
      "en": "Ask the person next to you to say a three-digit number. Repeat it correctly immediately."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-REFLEX-007",
    "mode": "general",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "คำไหนต้องตบมือ",
      "en": "Clap on Blue"
    },
    "prompt": {
      "th": "ให้คนข้าง ๆ พูดชื่อสี 5 สีสลับกัน คนหมุนต้องตบมือเฉพาะตอนที่ได้ยินคำว่า “ฟ้า”",
      "en": "Ask the person next to you to name five colours. Clap only when you hear “blue.”"
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-REFLEX-008",
    "mode": "general",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "ของกลมรอบตัว",
      "en": "Round Things"
    },
    "prompt": {
      "th": "บอกชื่อสิ่งของทรงกลม 4 อย่างภายใน 5 วินาที",
      "en": "Name four round objects within five seconds."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-REFLEX-009",
    "mode": "general",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "ขึ้นต้นด้วย ก.",
      "en": "Letter Rush"
    },
    "prompt": {
      "th": "บอกคำที่ขึ้นต้นด้วย ก. ให้ได้ 3 คำภายใน 5 วินาที ห้ามซ้ำ",
      "en": "Name three different words beginning with the “Gor Gai” sound within five seconds."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-REFLEX-010",
    "mode": "general",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "เที่ยวรอบโลกใน 4 วิ",
      "en": "Around the World"
    },
    "prompt": {
      "th": "พูดชื่อประเทศ 3 ประเทศภายใน 4 วินาที ห้ามซ้ำ",
      "en": "Name three different countries within four seconds."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-CHAOS-001",
    "mode": "general",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดคำว่าเออ",
      "en": "No “Yeah”"
    },
    "prompt": {
      "th": "ทุกคนห้ามพูดคำว่า “เออ” เป็นเวลา 15 วินาที ใครหลุดก่อนแพ้",
      "en": "Nobody may say “yeah” for 15 seconds. The first to slip loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-CHAOS-002",
    "mode": "general",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "มือไม่ถนัดเท่านั้น",
      "en": "Non-Dominant Hand"
    },
    "prompt": {
      "th": "ทุกคนห้ามใช้มือข้างถนัดหยิบสิ่งของที่ไม่ใช่แก้ว เครื่องดื่ม หรือของร้อนเป็นเวลา 15 วินาที ใครเผลอใช้มือข้างถนัดก่อนแพ้",
      "en": "For 15 seconds, use only your non-dominant hand to pick up ordinary objects. Do not handle drinks, hot or sharp objects. The first to slip loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-CHAOS-003",
    "mode": "general",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามหัวเราะ",
      "en": "Don't Laugh"
    },
    "prompt": {
      "th": "ทุกคนต้องรักษาหน้านิ่ง 15 วินาที คนแรกที่หัวเราะแพ้",
      "en": "Everyone must keep a straight face for 15 seconds. The first to laugh loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-CHAOS-004",
    "mode": "general",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "พูดต้องมีท่า",
      "en": "Talk with Your Hands"
    },
    "prompt": {
      "th": "ทุกครั้งที่พูดต้องทำท่าประกอบด้วย ใครพูดโดยไม่ทำท่าก่อนแพ้",
      "en": "Every spoken sentence must include a gesture. The first to speak without one loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-CHAOS-005",
    "mode": "general",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดว่าใช่หรือไม่",
      "en": "No Yes or No"
    },
    "prompt": {
      "th": "ห้ามใช้คำว่า “ใช่” และ “ไม่” เป็นเวลา 15 วินาที ใครเผลอพูดแพ้",
      "en": "Nobody may say “yes” or “no” for 15 seconds. The first to slip loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-CHAOS-006",
    "mode": "general",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามกอดอก",
      "en": "No Crossed Arms"
    },
    "prompt": {
      "th": "ทุกคนห้ามกอดอกเป็นเวลา 15 วินาที ใครเผลอกอดอกก่อนแพ้",
      "en": "Keep your arms uncrossed for 15 seconds. The first to cross them loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-CHAOS-007",
    "mode": "general",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ต้องขึ้นต้นว่ารายงานว่า",
      "en": "Start with “Reporting”"
    },
    "prompt": {
      "th": "ทุกประโยคที่พูดต้องขึ้นต้นด้วยคำว่า “รายงานว่า” เป็นเวลา 15 วินาที ใครลืมก่อนแพ้",
      "en": "Every sentence must begin with “Reporting.” The first to forget loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-CHAOS-008",
    "mode": "general",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามชี้นิ้ว",
      "en": "No Pointing"
    },
    "prompt": {
      "th": "ห้ามใช้นิ้วชี้สิ่งของหรือบุคคลเป็นเวลา 15 วินาที ใครเผลอชี้ก่อนแพ้",
      "en": "Nobody may point at an object or person for 15 seconds. The first to point loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-CHAOS-009",
    "mode": "general",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามแตะหน้า",
      "en": "Hands off Your Face"
    },
    "prompt": {
      "th": "ทุกคนห้ามเอามือแตะใบหน้าตัวเองเป็นเวลา 15 วินาที ใครเผลอแตะก่อนแพ้",
      "en": "Keep your hands away from your face for 15 seconds. The first to touch their face loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-CHAOS-010",
    "mode": "general",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดชื่อคน",
      "en": "No Names"
    },
    "prompt": {
      "th": "ทุกคนห้ามเรียกชื่อจริงหรือชื่อเล่นของใครเป็นเวลา 15 วินาที ใครหลุดเรียกชื่อก่อนแพ้",
      "en": "Nobody may say another player's name or nickname for 15 seconds. The first to do so loses."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-NEIGHBOR-001",
    "mode": "general",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "คู่ซ้ายเป่ายิ้งฉุบ",
      "en": "Left-Side RPS"
    },
    "prompt": {
      "th": "ท้าคนทางซ้ายเป่ายิ้งฉุบ 1 ตา ใครแพ้รับ 1 ช็อต",
      "en": "Challenge the person on your left to one round of rock, paper, scissors. The loser takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-NEIGHBOR-002",
    "mode": "general",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ตอบชื่อผัก",
      "en": "Veggie Speed Test"
    },
    "prompt": {
      "th": "ให้คนทางขวาบอกชื่อผัก 3 ชนิดภายใน 4 วินาที ทำไม่ได้รับ 1 ช็อต",
      "en": "Ask the person on your right to name three vegetables within four seconds. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-NEIGHBOR-003",
    "mode": "general",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ทำท่าตามฉัน",
      "en": "Copy My Pose"
    },
    "prompt": {
      "th": "คนหมุนทำท่าหนึ่งท่า ให้คนทางซ้ายทำตามภายใน 3 วินาที ถ้าทำไม่ทันรับ 1 ช็อต",
      "en": "Make one pose and ask the person on your left to copy it within three seconds. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-NEIGHBOR-004",
    "mode": "general",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ลิ้นพันกันข้างวง",
      "en": "Tongue Twister Neighbor"
    },
    "prompt": {
      "th": "ให้คนทางขวาพูด “กิ้งก่ากินไก่” 3 รอบภายใน 5 วินาที พูดผิดรับ 1 ช็อต",
      "en": "Ask the person on your right to repeat “red lorry, yellow lorry” three times within five seconds. Stumble and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-NEIGHBOR-005",
    "mode": "general",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "จำจังหวะให้ได้",
      "en": "Copy the Rhythm"
    },
    "prompt": {
      "th": "คนหมุนปรบมือ 3 จังหวะ ให้คนทางซ้ายทำตามทันที ทำผิดรับ 1 ช็อต",
      "en": "Clap a three-beat rhythm. The person on your left must copy it immediately. Get it wrong and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-NEIGHBOR-006",
    "mode": "general",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "เลียนเสียงสัตว์",
      "en": "Animal Impression"
    },
    "prompt": {
      "th": "ให้คนทางขวาเลียนเสียงสัตว์ที่คนหมุนเลือกภายใน 3 วินาที ทำไม่ได้รับ 1 ช็อต",
      "en": "Ask the person on your right to imitate an animal of your choice within three seconds. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-NEIGHBOR-007",
    "mode": "general",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ของบนโต๊ะมีอะไร",
      "en": "Tabletop Sprint"
    },
    "prompt": {
      "th": "ให้คนทางซ้ายบอกชื่อสิ่งของ 3 อย่างที่อยู่บนโต๊ะภายใน 4 วินาที ทำไม่ได้รับ 1 ช็อต",
      "en": "Ask the person on your left to name three objects on the table within four seconds. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-NEIGHBOR-008",
    "mode": "general",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ทำท่าสามจังหวะ",
      "en": "Three-Move Copy"
    },
    "prompt": {
      "th": "คนหมุนทำท่ามือ 3 จังหวะ คนทางขวาต้องทำตามให้ถูกภายใน 5 วินาที",
      "en": "Perform three hand gestures. The person on your right must copy them correctly within five seconds."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-NEIGHBOR-009",
    "mode": "general",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ตอบคำเดียว",
      "en": "One-Word Answer"
    },
    "prompt": {
      "th": "คนหมุนตั้งคำถามง่าย ๆ หนึ่งข้อ คนทางซ้ายต้องตอบด้วยคำเดียวภายใน 3 วินาที ตอบช้าหรือเกินหนึ่งคำรับ 1 ช็อต",
      "en": "Ask the person on your left a simple question. They must answer with one word within three seconds. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-NEIGHBOR-010",
    "mode": "general",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ชี้ทางเดียวกัน",
      "en": "Point the Same Way"
    },
    "prompt": {
      "th": "คนหมุนกับคนทางขวานับ 1–2–3 แล้วชี้ขึ้น ลง ซ้าย หรือขวาพร้อมกัน ถ้าชี้ไม่ตรงกันคนทางขวารับ 1 ช็อต",
      "en": "Count to three and both point up, down, left, or right. If your directions don't match, the person on your right takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-SHOT-001",
    "mode": "general",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "เจ้าของวงล้อรับไป",
      "en": "Spinner's Shot"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 1 ช็อต",
      "en": "The spinner receives one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-SHOT-002",
    "mode": "general",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "เลือกผู้รับช็อต",
      "en": "Pick the Shot"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คน รับโทษ 1 ช็อต",
      "en": "The spinner chooses one willing player to receive one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-SHOT-003",
    "mode": "general",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนซ้ายรับไป",
      "en": "Left Neighbor's Shot"
    },
    "prompt": {
      "th": "คนที่นั่งทางซ้ายของคนหมุนรับโทษ 1 ช็อต",
      "en": "The person sitting on the spinner's left receives one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-SHOT-004",
    "mode": "general",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนขวารับไป",
      "en": "Right Neighbor's Shot"
    },
    "prompt": {
      "th": "คนที่นั่งทางขวาของคนหมุนรับโทษ 1 ช็อต",
      "en": "The person sitting on the spinner's right receives one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-SHOT-005",
    "mode": "general",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนพูดล่าสุด",
      "en": "Last Speaker"
    },
    "prompt": {
      "th": "คนที่พูดเป็นคนสุดท้ายก่อนวงล้อหยุดรับโทษ 1 ช็อต",
      "en": "The last person who spoke before the wheel stopped receives one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-SHOT-006",
    "mode": "general",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนหัวเราะล่าสุด",
      "en": "Last Laugh"
    },
    "prompt": {
      "th": "คนที่หัวเราะเป็นคนสุดท้ายก่อนเปิดการ์ดรับโทษ 1 ช็อต",
      "en": "The last person who laughed before the card was revealed receives one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-SHOT-007",
    "mode": "general",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนใส่สีเด่น",
      "en": "Brightest Outfit"
    },
    "prompt": {
      "th": "คนที่สวมใส่เสื้อผ้าสีสดที่สุดรับโทษ 1 ช็อต หากเสมอกันให้คนหมุนเลือก",
      "en": "The person wearing the brightest colour receives one shot. The spinner decides if tied."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-SHOT-008",
    "mode": "general",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนถือของสีดำ",
      "en": "Something Black"
    },
    "prompt": {
      "th": "ถ้ามีคนถือหรือสวมสิ่งของสีดำ ให้คนหมุนเลือก 1 คนรับโทษ 1 ช็อต หากไม่มี คนหมุนรับเอง",
      "en": "If anyone is wearing or holding something black, the spinner chooses one of them to receive one shot. Otherwise, the spinner takes it."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-SHOT-009",
    "mode": "general",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คู่ช็อต",
      "en": "Double Trouble"
    },
    "prompt": {
      "th": "คนหมุนเลือกคู่ดวลที่ยินยอม 1 คน ทั้งสองคนรับโทษคนละ 1 ช็อต",
      "en": "The spinner chooses one willing opponent. Both receive one shot each."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-SHOT-010",
    "mode": "general",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "ส่งต่อช็อต",
      "en": "Pass the Shot"
    },
    "prompt": {
      "th": "คนหมุนรับสิทธิ์เลือกผู้เล่นที่ยินยอม 1 คนเพื่อรับโทษแทน 1 ช็อต",
      "en": "The spinner may choose one willing player to receive the one-shot penalty instead."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-LUCK-001",
    "mode": "general",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "รอดตัว!",
      "en": "Lucky Escape"
    },
    "prompt": {
      "th": "รอบนี้คนหมุนรอดจากบทลงโทษ ไม่มีใครต้องรับช็อต",
      "en": "The spinner is safe this round. Nobody takes a shot."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-LUCK-002",
    "mode": "general",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "โดนทั้งวง",
      "en": "Everybody's In"
    },
    "prompt": {
      "th": "ทุกคนในวงรับโทษคนละ 1 ช็อต ตามข้อตกลงและความยินยอมของแต่ละคน",
      "en": "Everyone at the table receives one shot, subject to each person's agreement."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-LUCK-003",
    "mode": "general",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "หมุนเบิ้ลสองรอบ",
      "en": "Double Spin"
    },
    "prompt": {
      "th": "คนหมุนต้องหมุนต่อทันทีอีก 2 ครั้ง และทำภารกิจตามผลทั้งสองครั้ง",
      "en": "The spinner must spin twice more and complete both resulting challenges."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-LUCK-004",
    "mode": "general",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "เจ้ามือเลือกหนึ่งคน",
      "en": "Dealer's Choice"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คน รับโทษ 1 ช็อต",
      "en": "The spinner picks one willing player to receive one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-LUCK-005",
    "mode": "general",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "ดวงแตกเข้าตัว",
      "en": "Bad Luck"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 1 ช็อตทันที",
      "en": "The spinner takes one shot immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-LUCK-006",
    "mode": "general",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "โล่คุ้มกัน",
      "en": "Lucky Shield"
    },
    "prompt": {
      "th": "คนหมุนได้รับสิทธิ์ยกเว้นบทลงโทษจากการ์ด Shot Penalty ครั้งถัดไป 1 ครั้ง",
      "en": "The spinner gets one free pass from the next Shot Penalty card."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-LUCK-007",
    "mode": "general",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "เลือกชะตา",
      "en": "Choose Your Fate"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คน แล้วเป่ายิ้งฉุบกัน ผู้แพ้รับ 1 ช็อต",
      "en": "Pick one willing opponent for rock, paper, scissors. The loser takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-LUCK-008",
    "mode": "general",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "หมุนชี้ชะตา",
      "en": "Fate Re-spin"
    },
    "prompt": {
      "th": "หมุนวงล้อซ้ำอีก 1 ครั้งทันที โดยผลรอบนี้ใช้แทนผลลัพธ์ปัจจุบัน",
      "en": "Spin the wheel one more time immediately. The new result replaces this one."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-B-LUCK-009",
    "mode": "general",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "เงียบทั้งวง",
      "en": "Silent Table"
    },
    "prompt": {
      "th": "ทุกคนต้องเงียบ 10 วินาที คนแรกที่พูดออกมารับ 1 ช็อต",
      "en": "Everyone must stay silent for ten seconds. The first person to speak takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-B-LUCK-010",
    "mode": "general",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "เลือกหมวดเอง",
      "en": "Pick Your Category"
    },
    "prompt": {
      "th": "คนหมุนเลือก 1 ใน 6 หมวดให้ระบบสุ่มภารกิจใหม่จากหมวดนั้นทันที",
      "en": "The spinner chooses one of the six categories for an immediate new draw."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-M-DUEL-001",
    "mode": "general",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "เป่ายิ้งฉุบสามตัดสิน",
      "en": "Best-of-Three RPS"
    },
    "prompt": {
      "th": "เลือกคู่ดวล เป่ายิ้งฉุบแบบชนะ 2 ใน 3 ภายใน 15 วินาที ผู้แพ้รับ 1 ช็อต",
      "en": "Choose one opponent for a best-of-three rock-paper-scissors duel. Finish within 15 seconds. The loser takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-DUEL-002",
    "mode": "general",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "จังหวะห้ามพลาด",
      "en": "Five-Beat Copy"
    },
    "prompt": {
      "th": "คนหมุนปรบมือเป็นจังหวะ 5 จังหวะ คู่ดวลต้องทำตามให้ถูกภายใน 6 วินาที ทำผิดรับ 1 ช็อต",
      "en": "The spinner claps a five-beat rhythm. The opponent must copy it correctly within six seconds. A mistake costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-DUEL-003",
    "mode": "general",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "นับเลขหลบสาม",
      "en": "Count-and-Dodge"
    },
    "prompt": {
      "th": "ผลัดกันนับเลข 1 ถึง 20 แต่ต้องพูด “ป๊อก” แทนเลขที่หาร 3 ลงตัว ใครพูดผิดหรือช้ากว่า 2 วินาทีแพ้ รับ 1 ช็อต",
      "en": "Take turns counting from 1 to 20, saying “pop” instead of numbers divisible by three. Make a mistake or hesitate for over two seconds and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-DUEL-004",
    "mode": "general",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "ลิ้นพันสามรอบ",
      "en": "Triple Tongue Twister"
    },
    "prompt": {
      "th": "เลือกคู่ดวล พูดประโยค “ยายกินลำไย น้ำลายยายไหลย้อย” ให้ครบ 3 รอบภายใน 8 วินาที ใครพูดผิดก่อนแพ้ รับ 1 ช็อต",
      "en": "Pick an opponent and repeat “She sells seashells by the seashore” three times within eight seconds. The first to stumble takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-DUEL-005",
    "mode": "general",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "ต่อคำห้ามซ้ำ",
      "en": "No-Repeat Word Duel"
    },
    "prompt": {
      "th": "เลือกหมวดสัตว์ ผลัดกันพูดชื่อสัตว์คนละคำภายใน 2 วินาที ห้ามซ้ำหรือใช้ชื่อเดิมต่างภาษา ใครตันก่อนรับ 1 ช็อต",
      "en": "Choose the animal category. Take turns naming an animal within two seconds. No repeats, including translations. The first to stall takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-DUEL-006",
    "mode": "general",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "จำท่าสวนทาง",
      "en": "Reverse Gesture Duel"
    },
    "prompt": {
      "th": "คนหมุนทำท่ามือ 4 จังหวะ คู่ดวลต้องทำตามย้อนลำดับภายใน 7 วินาที ทำผิดรับ 1 ช็อต",
      "en": "The spinner performs four hand gestures. The opponent must repeat them in reverse order within seven seconds. Get it wrong and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-DUEL-007",
    "mode": "general",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "เลขนิ้วประลอง",
      "en": "Finger-Sum Showdown"
    },
    "prompt": {
      "th": "คนหมุนกับคู่ดวลซ่อนมือไว้ แล้วชูนิ้ว 0–5 พร้อมกัน ต้องเดาผลรวมก่อนเปิดมือ ใครเดาใกล้กว่าเป็นผู้ชนะ ถ้าเสมอให้เล่นใหม่ ผู้แพ้รับ 1 ช็อต",
      "en": "Hide your hands, then reveal zero to five fingers at the same time. Both must guess the total before revealing. The closer guess wins; replay once if tied. The loser takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-DUEL-008",
    "mode": "general",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "ห้ามหลุดจังหวะ",
      "en": "Rhythm Switch"
    },
    "prompt": {
      "th": "คนหมุนเคาะโต๊ะเบา ๆ 4 จังหวะ คู่ดวลต้องเคาะตอบกลับโดยสลับจังหวะหนัก-เบาตามที่กำหนดภายใน 6 วินาที ทำผิดรับ 1 ช็อต",
      "en": "The spinner taps a four-beat pattern on the table. The opponent must echo it with the required loud-soft pattern within six seconds. A mistake costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-DUEL-009",
    "mode": "general",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "ตอบตรงข้าม",
      "en": "Opposite Answer Duel"
    },
    "prompt": {
      "th": "คนหมุนพูดคำง่าย ๆ 5 คำ คู่ดวลต้องตอบคำตรงข้ามทันทีภายใน 1 วินาทีต่อคำ ตอบผิดหรือช้ากว่า 2 คำแพ้ รับ 1 ช็อต",
      "en": "The spinner says five simple words. The opponent must give an opposite for each within one second. Two wrong or late answers mean a one-shot penalty."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-DUEL-010",
    "mode": "general",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "ห้ามขยับก่อน",
      "en": "Freeze Reaction Duel"
    },
    "prompt": {
      "th": "เลือกคู่ดวล ทั้งสองวางมือบนตัก คนอื่นนับถอยหลังแบบหลอก ๆ แล้วพูด GO เมื่อไรก็ได้ ใครยกมือก่อน GO หรือช้ากว่าคู่ดวลแพ้ รับ 1 ช็อต",
      "en": "Choose an opponent and place both hands on your laps. Someone gives a fake countdown and says “GO” at a random moment. Move before GO or later than your opponent and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-REFLEX-001",
    "mode": "general",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "ประเทศสปีดรัน",
      "en": "Country Sprint"
    },
    "prompt": {
      "th": "พูดชื่อประเทศ 6 ประเทศภายใน 5 วินาที ห้ามซ้ำ ทำไม่ได้รับ 1 ช็อต",
      "en": "Name six different countries within five seconds. No repeats. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-REFLEX-002",
    "mode": "general",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "ผลไม้ย้อนกลับ",
      "en": "Reverse Fruit List"
    },
    "prompt": {
      "th": "พูดชื่อผลไม้ 5 ชนิด แล้วพูดทวนย้อนลำดับภายใน 8 วินาที พลาดรับ 1 ช็อต",
      "en": "Name five fruits, then repeat them in reverse order within eight seconds. Make a mistake and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-REFLEX-003",
    "mode": "general",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "เดือนถอยหลัง",
      "en": "Months in Reverse"
    },
    "prompt": {
      "th": "พูดชื่อเดือนทั้ง 12 เดือนย้อนจากธันวาคมถึงมกราคมภายใน 8 วินาที พลาดหรือข้ามเดือนได้ไม่เกินหนึ่งครั้ง ถ้าพลาดมากกว่านั้นรับ 1 ช็อต",
      "en": "Say all twelve months backwards, from December to January, within eight seconds. One slip is allowed; more than one means a one-shot penalty."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-REFLEX-004",
    "mode": "general",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "สแกนสี",
      "en": "Colour Scan"
    },
    "prompt": {
      "th": "มองรอบตัวแล้วบอกสิ่งของสีเขียว 4 อย่างภายใน 4 วินาที ห้ามนับสิ่งของชิ้นเดียวกันซ้ำ รับ 1 ช็อตหากทำไม่ได้",
      "en": "Scan the room and name four green objects within four seconds. Do not count the same object twice. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-REFLEX-005",
    "mode": "general",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "จำเลขหกหลัก",
      "en": "Six-Digit Recall"
    },
    "prompt": {
      "th": "ให้คนข้าง ๆ พูดเลข 6 หลักหนึ่งชุด คนหมุนต้องพูดทวนให้ถูกภายใน 5 วินาที ผิดรับ 1 ช็อต",
      "en": "Ask the person next to you to say a six-digit number. Repeat it correctly within five seconds. Get it wrong and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-REFLEX-006",
    "mode": "general",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "คิดเลขทันที",
      "en": "Mental Math Rush"
    },
    "prompt": {
      "th": "ตอบโจทย์ 3 ข้อติดกันภายใน 5 วินาที: 7+8, 15−6 และ 4×3 ตอบผิดข้อใดข้อหนึ่งรับ 1 ช็อต",
      "en": "Answer three quick sums within five seconds: 7+8, 15−6 and 4×3. Any wrong answer costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-REFLEX-007",
    "mode": "general",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "คำขึ้นต้นเดียวกัน",
      "en": "Same-Letter Sprint"
    },
    "prompt": {
      "th": "พูดคำภาษาไทยที่ขึ้นต้นด้วย “ส” ให้ได้ 5 คำภายใน 5 วินาที ห้ามซ้ำ รับ 1 ช็อตหากไม่ครบ",
      "en": "Name five different Thai words beginning with “ส” within five seconds. Fail to complete the list and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-REFLEX-008",
    "mode": "general",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "ฟังแล้วทำ",
      "en": "Listen and React"
    },
    "prompt": {
      "th": "ให้คนอื่นพูดชื่อสี 6 สีแบบสุ่ม คนหมุนต้องยกนิ้วโป้งเฉพาะตอนคำว่า “เหลือง” และห้ามขยับตอนสีอื่น พลาดเกิน 1 ครั้งรับ 1 ช็อต",
      "en": "Ask someone to call out six colours in random order. Thumbs-up only for “yellow” and stay still for every other colour. More than one mistake costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-REFLEX-009",
    "mode": "general",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "หนังสือ-เพลง-หนัง",
      "en": "Three-Category Burst"
    },
    "prompt": {
      "th": "พูดชื่อหนัง 2 เรื่อง เพลง 2 เพลง และหนังสือ 2 เล่ม ภายใน 7 วินาที ห้ามซ้ำชื่อ รับ 1 ช็อตหากไม่ครบ",
      "en": "Name two movies, two songs and two books within seven seconds. No repeated titles. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-REFLEX-010",
    "mode": "general",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "สลับเลขสลับคำ",
      "en": "Number-Word Switch"
    },
    "prompt": {
      "th": "นับ 1 ถึง 10 แต่เลขคู่ต้องพูด “บึ้ม” แทน ใครพูดผิดหรือช้ากว่า 2 วินาทีรับ 1 ช็อต",
      "en": "Count from one to ten, but say “boom” instead of every even number. Make a mistake or hesitate for over two seconds and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-CHAOS-001",
    "mode": "general",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามใช้สรรพนามตัวเอง",
      "en": "No First-Person Words"
    },
    "prompt": {
      "th": "ทุกคนห้ามพูดคำว่า “ฉัน” “ผม” หรือ “เรา” เป็นเวลา 20 วินาที ใครหลุดก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, nobody may say “I,” “me” or “we.” The first person to slip takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-CHAOS-002",
    "mode": "general",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ตอบเป็นคำถามเท่านั้น",
      "en": "Questions Only"
    },
    "prompt": {
      "th": "ทุกคนต้องตอบทุกประโยคด้วยประโยคคำถามเป็นเวลา 20 วินาที ใครตอบเป็นประโยคบอกเล่าก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, every reply must be phrased as a question. The first person to make a statement takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-CHAOS-003",
    "mode": "general",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "พูดมือซ้ายทำงาน",
      "en": "Left-Hand Gesture"
    },
    "prompt": {
      "th": "ทุกครั้งที่พูดต้องทำท่าประกอบด้วยมือซ้ายเท่านั้นเป็นเวลา 20 วินาที ใครลืมหรือใช้มือขวารับ 1 ช็อต",
      "en": "For 20 seconds, every spoken sentence must include a gesture using only the left hand. Forget or use the right hand and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-CHAOS-004",
    "mode": "general",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพยักหน้า",
      "en": "No Nodding"
    },
    "prompt": {
      "th": "ทุกคนห้ามพยักหน้าหรือส่ายหน้าเป็นเวลา 20 วินาที ใครเผลอขยับหัวตอบรับก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, nobody may nod or shake their head to respond. The first person to do so takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-CHAOS-005",
    "mode": "general",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ประโยคละสามคำ",
      "en": "Three Words Only"
    },
    "prompt": {
      "th": "ทุกประโยคที่พูดต้องมีไม่เกิน 3 คำเป็นเวลา 20 วินาที ใครพูดยาวเกินก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, every sentence must contain no more than three words. The first person to exceed the limit takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-CHAOS-006",
    "mode": "general",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดชื่อสี",
      "en": "No Colour Names"
    },
    "prompt": {
      "th": "ทุกคนห้ามพูดชื่อสีใด ๆ เป็นเวลา 20 วินาที ใครพูดชื่อสีออกมาก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, nobody may say the name of any colour. The first person to do so takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-CHAOS-007",
    "mode": "general",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ต้องลงท้ายว่าครับผม",
      "en": "End with “Roger That”"
    },
    "prompt": {
      "th": "ทุกประโยคต้องลงท้ายด้วยคำว่า “รับทราบครับผม” เป็นเวลา 20 วินาที ใครลืมก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, every sentence must end with “Roger that.” The first person to forget takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-CHAOS-008",
    "mode": "general",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามใช้มือข้างถนัด",
      "en": "Non-Dominant Hand Only"
    },
    "prompt": {
      "th": "ทุกคนต้องใช้มือข้างที่ไม่ถนัดทำท่าประกอบเวลาพูด ห้ามหยิบแก้วหรือของบนโต๊ะ ใครเผลอใช้มือข้างถนัดรับ 1 ช็อต",
      "en": "For 20 seconds, use only your non-dominant hand for gestures while speaking. Do not pick up glasses or table objects. The first person to slip takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-CHAOS-009",
    "mode": "general",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดคำว่าอะไร",
      "en": "No “What?”"
    },
    "prompt": {
      "th": "ทุกคนห้ามพูดคำว่า “อะไร” “ห๊ะ” หรือ “ว่าไงนะ” เป็นเวลา 20 วินาที ใครหลุดก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, nobody may say “what?” or “pardon?” The first person to slip takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-CHAOS-010",
    "mode": "general",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ทุกคำต้องมีท่าประกอบ",
      "en": "Gesture Every Word"
    },
    "prompt": {
      "th": "ทุกครั้งที่พูดต้องทำท่าประกอบอย่างน้อยหนึ่งท่าต่อประโยคเป็นเวลา 20 วินาที ใครพูดโดยไม่ทำท่ารับ 1 ช็อต",
      "en": "For 20 seconds, every sentence must include at least one gesture. The first person to speak without a gesture takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-NEIGHBOR-001",
    "mode": "general",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "คำขึ้นต้นห้าคำ",
      "en": "Five-Word Sprint"
    },
    "prompt": {
      "th": "เลือกคนทางซ้าย ให้พูดคำที่ขึ้นต้นด้วย “ม” 5 คำภายใน 5 วินาที ห้ามซ้ำ ทำไม่ได้รับ 1 ช็อต",
      "en": "Choose the person on your left. They must name five different words beginning with “M” within five seconds. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-NEIGHBOR-002",
    "mode": "general",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "ทวนเลขกลับหลัง",
      "en": "Reverse Number Echo"
    },
    "prompt": {
      "th": "เลือกคนทางขวา ให้ฟังเลข 4 หลักจากคนหมุนแล้วพูดทวนย้อนลำดับภายใน 5 วินาที ผิดรับ 1 ช็อต",
      "en": "Choose the person on your right. They hear a four-digit number from the spinner and must repeat it backwards within five seconds. Get it wrong and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-NEIGHBOR-003",
    "mode": "general",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "นักพากย์จำเป็น",
      "en": "Instant Voice Actor"
    },
    "prompt": {
      "th": "เลือกคนข้าง ๆ ให้พากย์เสียงผู้ประกาศข่าวรายงานเรื่อง “แมวขโมยปลา” เป็นเวลา 8 วินาที หยุดกลางคันรับ 1 ช็อต",
      "en": "Choose a neighbor to deliver an eight-second breaking-news report about “a cat stealing fish.” Freeze or stop early and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-NEIGHBOR-004",
    "mode": "general",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "ห้ามหลุดขำกับมุกแป้ก",
      "en": "Deadpan Challenge"
    },
    "prompt": {
      "th": "คนหมุนเล่ามุกแป้ก 2 มุกให้คนทางซ้ายฟัง คนทางซ้ายต้องหน้านิ่ง 10 วินาที หลุดขำรับ 1 ช็อต",
      "en": "Tell the person on your left two deliberately bad jokes. They must keep a straight face for ten seconds. Laugh and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-NEIGHBOR-005",
    "mode": "general",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "จำลำดับห้าท่า",
      "en": "Five-Move Memory"
    },
    "prompt": {
      "th": "เลือกคนทางขวา ทำท่ามือ 5 จังหวะให้ดูหนึ่งครั้ง เขาต้องทำตามให้ครบภายใน 8 วินาที ผิดรับ 1 ช็อต",
      "en": "Choose the person on your right. Show five hand gestures once; they must copy all five within eight seconds. Any mistake costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-NEIGHBOR-006",
    "mode": "general",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "สัตว์ห้ามซ้ำ",
      "en": "Animal Chain"
    },
    "prompt": {
      "th": "เลือกคนข้าง ๆ ให้พูดชื่อสัตว์ 5 ชนิดภายใน 5 วินาที โดยห้ามใช้สัตว์ที่คนหมุนพูดนำไปแล้ว ทำไม่ได้รับ 1 ช็อต",
      "en": "Choose a neighbor to name five animals within five seconds, excluding any animal the spinner has already named. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-NEIGHBOR-007",
    "mode": "general",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "อ่านปากให้รู้เรื่อง",
      "en": "Read My Lips"
    },
    "prompt": {
      "th": "คนหมุนพูดชื่อสิ่งของโดยไม่ออกเสียง 3 คำ ให้คนทางซ้ายทายให้ถูกอย่างน้อย 2 คำภายใน 10 วินาที ไม่ถึงรับ 1 ช็อต",
      "en": "Mouth three object names silently. The person on your left must guess at least two within ten seconds. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-NEIGHBOR-008",
    "mode": "general",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "พูดกลับคำ",
      "en": "Backwards Phrase"
    },
    "prompt": {
      "th": "เลือกคนทางขวา ให้พูดวลี “วันนี้อากาศดีมาก” ย้อนลำดับคำภายใน 5 วินาที พลาดรับ 1 ช็อต",
      "en": "Ask the person on your right to say “The weather is really nice today” with the words in reverse order within five seconds. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-NEIGHBOR-009",
    "mode": "general",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "ห้ามตอบซ้ำ",
      "en": "Three Different Answers"
    },
    "prompt": {
      "th": "ถามคนทางซ้าย 3 คำถามเร็ว ๆ เช่น ชอบสีอะไร ชอบกินอะไร ชอบเที่ยวไหน เขาต้องตอบแต่ละข้อไม่ซ้ำคำเดิมภายใน 6 วินาที ตอบซ้ำรับ 1 ช็อต",
      "en": "Ask the person on your left three quick questions: favourite colour, food and travel destination. They must answer within six seconds without repeating the same answer. Repeat and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-NEIGHBOR-010",
    "mode": "general",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "ท่าตรงข้าม",
      "en": "Opposite Move"
    },
    "prompt": {
      "th": "คนหมุนยกมือซ้ายหรือขวาแบบสุ่ม คนทางขวาต้องยกมือฝั่งตรงข้ามให้ทัน 5 ครั้งภายใน 7 วินาที ผิดเกิน 1 ครั้งรับ 1 ช็อต",
      "en": "Raise your left or right hand at random. The person on your right must raise the opposite hand for five rounds within seven seconds. More than one mistake costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-SHOT-001",
    "mode": "general",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "คนหมุนรับสอง",
      "en": "Spinner Takes Two"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 2 ช็อต",
      "en": "The spinner receives a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-M-SHOT-002",
    "mode": "general",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "เลือกผู้รับสองช็อต",
      "en": "Pick a Double"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คน รับโทษ 2 ช็อต",
      "en": "The spinner chooses one willing player to receive a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-M-SHOT-003",
    "mode": "general",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "ซ้ายหนึ่ง ขวาหนึ่ง",
      "en": "Neighbours Split"
    },
    "prompt": {
      "th": "คนทางซ้ายและคนทางขวาของคนหมุนรับโทษคนละ 1 ช็อต",
      "en": "The spinner's left and right neighbours each receive one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-SHOT-004",
    "mode": "general",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "คนพูดล่าสุดรับสอง",
      "en": "Last Speaker Takes Two"
    },
    "prompt": {
      "th": "คนที่พูดเป็นคนสุดท้ายก่อนวงล้อหยุดรับโทษ 2 ช็อต",
      "en": "The last person who spoke before the wheel stopped receives a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-M-SHOT-005",
    "mode": "general",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "ผู้แพ้ดวลรับสอง",
      "en": "Duel Loser Takes Two"
    },
    "prompt": {
      "th": "คนหมุนเลือกคู่ดวลที่ยินยอม เป่ายิ้งฉุบ 1 ตา ผู้แพ้รับโทษ 2 ช็อต",
      "en": "The spinner chooses a willing opponent for one round of rock-paper-scissors. The loser receives a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-M-SHOT-006",
    "mode": "general",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "คนใกล้ประตู",
      "en": "Closest to the Door"
    },
    "prompt": {
      "th": "คนที่นั่งใกล้ประตูที่สุดรับโทษ 1 ช็อต หากเสมอกันให้คนหมุนเลือก",
      "en": "The person sitting closest to the door receives one shot. The spinner decides if tied."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-SHOT-007",
    "mode": "general",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "สีซ้ำกัน",
      "en": "Matching Colours"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ใส่สีเสื้อเหมือนตัวเอง 1 คน ทั้งคู่รับโทษคนละ 1 ช็อต หากไม่มีสีตรงกัน คนหมุนรับ 1 ช็อต",
      "en": "The spinner chooses one person wearing the same shirt colour. Both receive one shot each. If nobody matches, the spinner takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-SHOT-008",
    "mode": "general",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "คนหัวเราะล่าสุดรับไป",
      "en": "Last Laugh Takes Two"
    },
    "prompt": {
      "th": "คนที่หัวเราะเป็นคนสุดท้ายก่อนเปิดการ์ดรับโทษ 2 ช็อต",
      "en": "The last person who laughed before the card was revealed receives a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-M-SHOT-009",
    "mode": "general",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "สองคนรับคนละหนึ่ง",
      "en": "Two-Person Penalty"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 2 คน แต่ละคนรับโทษ 1 ช็อต",
      "en": "The spinner chooses two willing players. Each receives one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-SHOT-010",
    "mode": "general",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "เจ้ามือกำหนด",
      "en": "Dealer Assigns"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คน รับโทษ 1 หรือ 2 ช็อต โดยต้องไม่เกิน 2 ช็อต",
      "en": "The spinner chooses one willing player and assigns a one- or two-shot penalty, never exceeding two."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-M-LUCK-001",
    "mode": "general",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "รอดแบบเฉียดฉิว",
      "en": "Narrow Escape"
    },
    "prompt": {
      "th": "คนหมุนรอดจากบทลงโทษรอบนี้ ไม่มีใครต้องรับช็อต",
      "en": "The spinner narrowly escapes this round. Nobody takes a shot."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-M-LUCK-002",
    "mode": "general",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "ทั้งวงรับหนึ่ง",
      "en": "Whole Table Shot"
    },
    "prompt": {
      "th": "ทุกคนในวงรับโทษคนละ 1 ช็อต โดยทุกคนสามารถปฏิเสธหรือพักได้",
      "en": "Everyone at the table receives one shot each. Anyone may decline or take a break."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-LUCK-003",
    "mode": "general",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "หมุนเพิ่มสองครั้ง",
      "en": "Two Bonus Spins"
    },
    "prompt": {
      "th": "คนหมุนได้หมุนเพิ่มอีก 2 ครั้งและต้องทำภารกิจตามผลแต่ละรอบ แยกนับเพดานโทษไม่เกิน 2 ช็อตต่อคนต่อผลลัพธ์",
      "en": "The spinner earns two bonus spins and must resolve each result. The two-shot cap applies separately to each result."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-M-LUCK-004",
    "mode": "general",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "เปลี่ยนผู้รับช็อต",
      "en": "Redirect the Penalty"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คนเพื่อรับโทษ 1 ช็อตแทนตนเอง",
      "en": "The spinner may choose one willing player to receive a one-shot penalty instead."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-LUCK-005",
    "mode": "general",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "ดวงกลับด้าน",
      "en": "Double or Safe"
    },
    "prompt": {
      "th": "คนหมุนเลือกก่อนเปิดผลว่าจะรับโทษ 2 ช็อต หรือเสี่ยงดวงโดยให้คนข้างซ้ายเป่ายิ้งฉุบ หากคนหมุนชนะรอด หากแพ้รับ 1 ช็อต",
      "en": "Before the outcome, the spinner chooses: take two shots, or play rock-paper-scissors with the person on the left. Win and escape; lose and take one shot."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-M-LUCK-006",
    "mode": "general",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "โล่ช่วยเพื่อน",
      "en": "Shield a Friend"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คน รับโล่ยกเว้นบทลงโทษ Shot Penalty ครั้งถัดไป 1 ครั้ง",
      "en": "The spinner chooses one willing player to receive a shield that cancels their next Shot Penalty once."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-M-LUCK-007",
    "mode": "general",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "ชะตาคู่",
      "en": "Fate Duel"
    },
    "prompt": {
      "th": "คนหมุนเลือกคู่ดวลที่ยินยอม เล่นเกมเดานิ้วรวม ผู้แพ้รับ 2 ช็อต",
      "en": "The spinner chooses a willing opponent for a finger-sum guessing duel. The loser takes two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-M-LUCK-008",
    "mode": "general",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "หมวดเดิมอีกที",
      "en": "Same Category Again"
    },
    "prompt": {
      "th": "ระบบสุ่มหมวดเดิมอีกหนึ่งครั้งและเปิดภารกิจใหม่ทันที ผลใหม่ถือเป็นผลลัพธ์แยกจากการ์ดนี้",
      "en": "Draw the same category once more and reveal a new task immediately. The new draw is a separate result."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-M-LUCK-009",
    "mode": "general",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "เจ้ามือชี้ชะตา",
      "en": "Dealer's Call"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คน ให้เป่ายิ้งฉุบกับคนทางขวา ผู้แพ้รับ 1 ช็อต",
      "en": "The spinner chooses one willing player to play rock-paper-scissors against the person on their right. The loser takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-M-LUCK-010",
    "mode": "general",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "ย้อนผลหนึ่งครั้ง",
      "en": "Reverse Fate"
    },
    "prompt": {
      "th": "คนหมุนเลือกว่าจะรับโทษ 1 ช็อตทันที หรือให้คนข้างขวาเลือกผู้เล่นที่ยินยอมมาดวลเป่ายิ้งฉุบ ผู้แพ้รับ 2 ช็อต",
      "en": "The spinner chooses: take one shot immediately, or let the person on the right choose a willing opponent for rock-paper-scissors. The loser takes two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-DUEL-001",
    "mode": "general",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "เป่ายิ้งฉุบชิงสามแต้ม",
      "en": "First to Three RPS"
    },
    "prompt": {
      "th": "เลือกคู่ดวล เป่ายิ้งฉุบแข่งกัน ใครชนะครบ 3 ตาก่อนเป็นผู้ชนะ เล่นได้ไม่เกิน 7 ตา ผู้แพ้รับ 2 ช็อต",
      "en": "Choose one opponent for rock-paper-scissors. The first to win three rounds wins. Play no more than seven rounds. The loser takes two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-DUEL-002",
    "mode": "general",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "จำท่าย้อนหกจังหวะ",
      "en": "Six-Gesture Reverse"
    },
    "prompt": {
      "th": "คนหมุนทำท่ามือ 6 จังหวะหนึ่งครั้ง คู่ดวลต้องทำย้อนลำดับให้ครบภายใน 8 วินาที ผิดแม้แต่จังหวะเดียวแพ้ รับ 1 ช็อต",
      "en": "The spinner performs six hand gestures once. The opponent must repeat them in reverse order within eight seconds. One mistake loses and costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-DUEL-003",
    "mode": "general",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "ต่อคำสายฟ้า",
      "en": "Lightning Word Chain"
    },
    "prompt": {
      "th": "เลือกคู่ดวล ผลัดกันพูดคำที่ขึ้นต้นด้วยเสียงท้ายของคำก่อนหน้า ต้องตอบภายใน 2 วินาที ห้ามชื่อเฉพาะและห้ามซ้ำ ใครตันก่อนรับ 2 ช็อต",
      "en": "Choose an opponent. Take turns saying a word that begins with the final sound of the previous word. Answer within two seconds; no proper nouns or repeats. The first to stall takes two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-DUEL-004",
    "mode": "general",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "คิดเลขสลับมือ",
      "en": "Reverse Math Duel"
    },
    "prompt": {
      "th": "คนหมุนถามโจทย์ 5 ข้อต่อเนื่องกัน: 3+4, 9+5, 12−3, 4×3 และ 20−7 คู่ดวลต้องตอบผลลัพธ์ที่น้อยกว่าคำตอบจริง 1 ทุกข้อให้ถูกภายใน 10 วินาที ผิดเกิน 1 ข้อแพ้ รับ 1 ช็อต",
      "en": "The spinner asks five quick sums: 3+4, 9+5, 12−3, 4×3 and 20−7. The opponent must answer one less than each correct result, all within ten seconds. More than one mistake loses and costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-DUEL-005",
    "mode": "general",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "ห้ามพูดเลขต้องห้าม",
      "en": "Forbidden Number Duel"
    },
    "prompt": {
      "th": "ผลัดกันนับ 1 ถึง 30 แต่ห้ามพูดเลขที่มีเลข 3 หรือหาร 3 ลงตัว ต้องพูด “สลับ” แทน ใครพลาดหรือช้ากว่า 2 วินาทีแพ้ รับ 2 ช็อต",
      "en": "Take turns counting from 1 to 30. Never say a number containing the digit 3 or divisible by 3; say “switch” instead. A mistake or pause over two seconds loses and costs two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-DUEL-006",
    "mode": "general",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "จับจังหวะหลอก",
      "en": "Fake-Out Reaction"
    },
    "prompt": {
      "th": "คนหมุนยกมือขึ้นลง 6 ครั้ง คู่ดวลต้องปรบมือเฉพาะตอนที่มือหยุดนิ่ง ห้ามปรบตอนมือกำลังเคลื่อน ทำผิดก่อนแพ้ รับ 1 ช็อต",
      "en": "The spinner moves a hand up and down six times. The opponent must clap only when the hand stops, never while it is moving. The first mistake loses and takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-DUEL-007",
    "mode": "general",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "ทวนคำสลับลำดับ",
      "en": "Reverse Word Recall"
    },
    "prompt": {
      "th": "คนหมุนพูดคำ 6 คำต่อเนื่องกัน คู่ดวลต้องพูดทวนย้อนลำดับให้ถูกภายใน 8 วินาที ผิดรับ 2 ช็อต",
      "en": "The spinner says six words in sequence. The opponent must repeat them in reverse order within eight seconds. Get it wrong and take two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-DUEL-008",
    "mode": "general",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "คำตรงข้ามห้ามช้า",
      "en": "Instant Opposites"
    },
    "prompt": {
      "th": "คนหมุนพูดคำ 8 คำ คู่ดวลต้องตอบคำตรงข้ามภายใน 1 วินาทีต่อคำ ตอบผิดหรือช้าเกิน 2 ครั้งแพ้ รับ 1 ช็อต",
      "en": "The spinner says eight words. The opponent must give an opposite within one second for each. More than two wrong or late answers loses and costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-DUEL-009",
    "mode": "general",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "จ้องตาพร้อมภารกิจ",
      "en": "Stare and Calculate"
    },
    "prompt": {
      "th": "เลือกคู่ดวล จ้องตากัน 10 วินาที ระหว่างนั้นคนหมุนถามโจทย์เลขง่าย ๆ 3 ข้อ คู่ดวลต้องตอบให้ถูกโดยไม่หลบตา พลาดหรือหลบตาก่อนแพ้ รับ 1 ช็อต",
      "en": "Choose an opponent and maintain eye contact for ten seconds while the spinner asks three simple math questions. Answer correctly without looking away. The first to fail loses and takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-DUEL-010",
    "mode": "general",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "สลับกติกาเป่ายิ้งฉุบ",
      "en": "Rule-Switch RPS"
    },
    "prompt": {
      "th": "เลือกคู่ดวล เป่ายิ้งฉุบ 5 ตา โดยคนหมุนประกาศก่อนแต่ละตาว่าตานั้นให้ “ชนะ” หรือ “แพ้” ถึงจะได้แต้ม ใครทำตามกติกาพลาด 2 ครั้งก่อนแพ้ รับ 1 ช็อต",
      "en": "Choose an opponent for five rounds of rock-paper-scissors. Before each round, the spinner announces whether the goal is to win or lose that round. The first to misunderstand the rule twice loses and takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-REFLEX-001",
    "mode": "general",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "แปดประเทศในห้าวิ",
      "en": "Eight-Country Burst"
    },
    "prompt": {
      "th": "พูดชื่อประเทศ 8 ประเทศภายใน 5 วินาที ห้ามซ้ำ ทำไม่ครบรับ 1 ช็อต",
      "en": "Name eight different countries within five seconds. Fail to complete the list and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-REFLEX-002",
    "mode": "general",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "หมวดสลับฉับไว",
      "en": "Category Switch"
    },
    "prompt": {
      "th": "พูดชื่อสัตว์ 2 ชนิด อาหาร 2 อย่าง และจังหวัด 2 จังหวัด สลับหมวดทีละคำให้ครบภายใน 7 วินาที ห้ามซ้ำ รับ 1 ช็อตหากพลาด",
      "en": "Name two animals, two foods and two provinces, switching category after every word. Finish within seven seconds with no repeats. A mistake costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-REFLEX-003",
    "mode": "general",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "เลขแปดหลักย้อนกลับ",
      "en": "Eight-Digit Reverse Recall"
    },
    "prompt": {
      "th": "ให้คนข้าง ๆ พูดเลข 8 หลักหนึ่งชุด คนหมุนต้องพูดทวนย้อนกลับให้ถูกภายใน 7 วินาที ผิดรับ 2 ช็อต",
      "en": "Ask the person next to you to say an eight-digit number. Repeat it backwards correctly within seven seconds. Get it wrong and take two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-REFLEX-004",
    "mode": "general",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "คิดเลขสามชั้น",
      "en": "Three-Step Mental Math"
    },
    "prompt": {
      "th": "คำนวณ 18 บวก 7 แล้วคูณ 2 จากนั้นลบ 9 ต้องตอบภายใน 5 วินาที ตอบผิดรับ 1 ช็อต",
      "en": "Calculate 18 plus 7, multiply the result by 2, then subtract 9. Answer within five seconds. Get it wrong and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-REFLEX-005",
    "mode": "general",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "พูดเรียงย้อน",
      "en": "Reverse Alphabet Sprint"
    },
    "prompt": {
      "th": "พูดตัวอักษรภาษาอังกฤษ Z ถึง T ให้ครบภายใน 5 วินาที ข้ามหรือสลับลำดับรับ 1 ช็อต",
      "en": "Say the English letters from Z back to T within five seconds. Skip or scramble a letter and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-REFLEX-006",
    "mode": "general",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "ห้าสิ่งที่ไม่ใช่ของบนโต๊ะ",
      "en": "Not on This Table"
    },
    "prompt": {
      "th": "บอกชื่อสิ่งของ 7 อย่างที่ไม่มีอยู่บนโต๊ะนี้ภายใน 6 วินาที ห้ามซ้ำและห้ามพูดชื่อคนหรือสถานที่ รับ 1 ช็อตหากไม่ครบ",
      "en": "Name seven different objects that are not on this table within six seconds. No repeats, people or places. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-REFLEX-007",
    "mode": "general",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "จำแล้วตัดออก",
      "en": "Recall and Remove"
    },
    "prompt": {
      "th": "คนข้าง ๆ พูดชื่อสี 6 สี คนหมุนต้องพูดทวนทั้งหมดโดยตัดสีที่ 2 และ 5 ออกภายใน 6 วินาที ผิดรับ 1 ช็อต",
      "en": "Ask the person next to you to name six colours. Repeat the list within six seconds but omit the second and fifth colours. Get it wrong and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-REFLEX-008",
    "mode": "general",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "คำสุดท้ายต่อคำแรก",
      "en": "Last-to-First Chain"
    },
    "prompt": {
      "th": "เริ่มด้วยคำว่า “ปาร์ตี้” แล้วพูดคำใหม่ที่ขึ้นต้นด้วยเสียงท้ายของคำก่อนหน้าให้ครบ 8 คำภายใน 8 วินาที ห้ามซ้ำหรือหยุดเกิน 1 วินาที รับ 2 ช็อตหากไม่สำเร็จ",
      "en": "Start with “party,” then create an eight-word chain where each new word begins with the final sound of the previous word. No repeats or pauses over one second. Fail and take two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-REFLEX-009",
    "mode": "general",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "จำคำสลับตัวเลข",
      "en": "Word-Number Switch"
    },
    "prompt": {
      "th": "พูด 1 ถึง 12 แต่เลขคี่ต้องพูดชื่อสีแทน และเลขคู่ต้องพูดเลขตามปกติ ทำให้ครบภายใน 8 วินาที ผิดรับ 1 ช็อต",
      "en": "Count from 1 to 12, but say a colour name instead of each odd number and the number itself for each even number. Finish within eight seconds. Any mistake costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-REFLEX-010",
    "mode": "general",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "ตอบตามเงื่อนไข",
      "en": "Conditional Quickfire"
    },
    "prompt": {
      "th": "คนอื่นถามคำถามใช่/ไม่ใช่ 6 ข้อ คนหมุนต้องตอบ “ใช่” เฉพาะข้อที่มีคำว่า “วันนี้” อยู่ในคำถาม และตอบ “ไม่” สำหรับข้ออื่น พลาดเกิน 1 ครั้งรับ 1 ช็อต",
      "en": "Have someone ask six yes-or-no questions. Answer “yes” only when the question contains the word “today,” and “no” for all others. More than one mistake costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-CHAOS-001",
    "mode": "general",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามตอบตรงคำถาม",
      "en": "Opposite Answers Only"
    },
    "prompt": {
      "th": "ทุกคนต้องตอบด้วยความหมายตรงข้ามกับคำถามเป็นเวลา 20 วินาที ใครเผลอตอบตรงคำถามก่อนรับ 2 ช็อต",
      "en": "For 20 seconds, every answer must mean the opposite of what the question expects. The first person to answer normally takes two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-CHAOS-002",
    "mode": "general",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "คำตอบต้องคล้องจอง",
      "en": "Rhyme Every Reply"
    },
    "prompt": {
      "th": "ทุกคำตอบต้องลงท้ายด้วยคำที่คล้องจองกับคำว่า “ใจ” เป็นเวลา 20 วินาที ใครตอบไม่คล้องจองก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, every reply must end with a word that rhymes with “day.” The first person to miss the rhyme takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-CHAOS-003",
    "mode": "general",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามใช้มือข้างถนัด",
      "en": "Non-Dominant Gestures"
    },
    "prompt": {
      "th": "ทุกคนต้องใช้มือข้างที่ไม่ถนัดทำท่าประกอบทุกครั้งที่พูด ห้ามหยิบสิ่งของหรือแก้ว ใครลืมก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, every spoken sentence must include a gesture using only the non-dominant hand. Do not pick up objects or glasses. The first to forget takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-CHAOS-004",
    "mode": "general",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดคำตอบหนึ่งพยางค์",
      "en": "No One-Syllable Replies"
    },
    "prompt": {
      "th": "ทุกคนห้ามตอบด้วยคำสั้นเพียงพยางค์เดียวเป็นเวลา 20 วินาที ต้องตอบอย่างน้อยสองพยางค์ ใครหลุดก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, nobody may reply with a one-syllable word. Every answer must have at least two syllables. The first to slip takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-CHAOS-005",
    "mode": "general",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "พูดเหมือนผู้ประกาศ",
      "en": "News Anchor Mode"
    },
    "prompt": {
      "th": "ทุกประโยคต้องพูดด้วยน้ำเสียงผู้ประกาศข่าวจริงจังเป็นเวลา 20 วินาที ใครกลับไปพูดปกติก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, every sentence must be delivered in a serious news-anchor voice. The first person to speak normally takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-CHAOS-006",
    "mode": "general",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามใช้คำลงท้ายเดิม",
      "en": "No Sentence Enders"
    },
    "prompt": {
      "th": "ห้ามใช้คำลงท้าย “ครับ” “ค่ะ” “จ้า” หรือ “นะ” เป็นเวลา 20 วินาที ใครเผลอใช้ก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, nobody may end a sentence with common polite or softening particles. The first to slip takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-CHAOS-007",
    "mode": "general",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "มือค้างหนึ่งท่า",
      "en": "Freeze One Hand"
    },
    "prompt": {
      "th": "ทุกคนต้องค้างมือข้างหนึ่งไว้ในท่าที่คนหมุนกำหนดตลอด 20 วินาที อีกมือใช้ได้ตามปกติ ใครเปลี่ยนท่าก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, everyone must hold one hand in the pose chosen by the spinner. The other hand may move normally. The first to change pose takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-CHAOS-008",
    "mode": "general",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "พูดเป็นประโยคคำถามเท่านั้น",
      "en": "Questions Only Plus"
    },
    "prompt": {
      "th": "ทุกประโยคต้องเป็นคำถามและต้องมีคำว่า “ทำไม” อยู่ด้วยเป็นเวลา 20 วินาที ใครพูดผิดเงื่อนไขก่อนรับ 2 ช็อต",
      "en": "For 20 seconds, every sentence must be a question and must include the word “why.” The first to break either rule takes two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-CHAOS-009",
    "mode": "general",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามเรียกชื่อและห้ามชี้",
      "en": "No Names, No Pointing"
    },
    "prompt": {
      "th": "ทุกคนห้ามเรียกชื่อหรือชี้ไปที่บุคคลอื่นเป็นเวลา 20 วินาที ใครทำอย่างใดอย่างหนึ่งก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, nobody may say another person's name or point at anyone. The first to do either takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-CHAOS-010",
    "mode": "general",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ทำท่าตรงข้ามคำพูด",
      "en": "Opposite Gesture"
    },
    "prompt": {
      "th": "ทุกครั้งที่พูดคำว่า “ขึ้น” ต้องทำมือชี้ลง และเมื่อพูด “ลง” ต้องชี้ขึ้น เป็นเวลา 20 วินาที ใครทำผิดก่อนรับ 1 ช็อต",
      "en": "For 20 seconds, point down whenever you say “up” and point up whenever you say “down.” The first to make the wrong gesture takes one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-NEIGHBOR-001",
    "mode": "general",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "จำเจ็ดคำย้อนลำดับ",
      "en": "Seven-Word Reverse"
    },
    "prompt": {
      "th": "คนหมุนพูดคำ 7 คำให้คนทางซ้ายฟังหนึ่งครั้ง คนทางซ้ายต้องพูดทวนย้อนลำดับให้ครบภายใน 10 วินาที ผิดรับ 2 ช็อต",
      "en": "Say seven words once to the person on your left. They must repeat them in reverse order within ten seconds. Any mistake costs two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-NEIGHBOR-002",
    "mode": "general",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "สลับคำสั่งมือ",
      "en": "Opposite Hand Commands"
    },
    "prompt": {
      "th": "คนหมุนออกคำสั่ง “ซ้าย” “ขวา” สลับกัน 8 ครั้ง คนทางขวาต้องยกมือฝั่งตรงข้ามทุกครั้ง ผิดเกิน 1 ครั้งรับ 1 ช็อต",
      "en": "Call “left” or “right” in a sequence of eight commands. The person on your right must raise the opposite hand each time. More than one mistake costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-NEIGHBOR-003",
    "mode": "general",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "อธิบายห้ามบอกชื่อ",
      "en": "Describe Without Naming It"
    },
    "prompt": {
      "th": "คนหมุนเลือกสิ่งของหนึ่งอย่างจากบนโต๊ะโดยไม่บอกชื่อ คนทางซ้ายต้องอธิบายให้คนอื่นทายภายใน 10 วินาที ห้ามพูดชื่อสิ่งของนั้นโดยตรง ทายไม่ออกหรือเผลอพูดชื่อรับ 1 ช็อต",
      "en": "Choose an object from the table without saying its name. The person on your left must describe it so others can guess within ten seconds, without saying the object's name. Fail or say its name and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-NEIGHBOR-004",
    "mode": "general",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "ต่อเลขเปลี่ยนกติกา",
      "en": "Number Rule Relay"
    },
    "prompt": {
      "th": "ให้คนทางขวานับ 1 ถึง 20 โดยเลขที่หาร 4 ลงตัวต้องพูด “ว้าว” และเลขที่มีเลข 6 ต้องปรบมือแทน พลาดรับ 2 ช็อต",
      "en": "Ask the person on your right to count from 1 to 20. Say “wow” for multiples of four and clap instead of saying any number containing six. Make a mistake and take two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-NEIGHBOR-005",
    "mode": "general",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "ทวนท่าหกจังหวะ",
      "en": "Six-Move Echo"
    },
    "prompt": {
      "th": "คนหมุนทำท่ามือ 6 จังหวะ คนทางซ้ายต้องทำตามให้ถูกในลำดับเดิมและย้อนลำดับทันทีภายใน 10 วินาที ผิดรับ 1 ช็อต",
      "en": "Perform six hand gestures. The person on your left must copy them in the same order and then immediately in reverse within ten seconds. Fail and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-NEIGHBOR-006",
    "mode": "general",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "แปลคำแบบห้ามติดขัด",
      "en": "Instant Translation"
    },
    "prompt": {
      "th": "คนหมุนพูดคำภาษาไทยง่าย ๆ 5 คำ คนทางขวาต้องบอกคำภาษาอังกฤษให้ครบภายใน 7 วินาที ตอบผิดหรือช้ารับ 1 ช็อต",
      "en": "Say five simple Thai words. The person on your right must give the English translation for all five within seven seconds. Any mistake or delay costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-NEIGHBOR-007",
    "mode": "general",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "อ่านกลับหลัง",
      "en": "Backwards Phrase"
    },
    "prompt": {
      "th": "ให้คนทางซ้ายพูดประโยค “วันนี้เราจะเล่นให้สุด” โดยเรียงคำย้อนกลับภายใน 5 วินาที ผิดลำดับรับ 1 ช็อต",
      "en": "Ask the person on your left to say “We are going all out today” with the words in reverse order within five seconds. Get the order wrong and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-NEIGHBOR-008",
    "mode": "general",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "จำแล้วตัดคำ",
      "en": "Recall with Two Missing"
    },
    "prompt": {
      "th": "คนหมุนพูดชื่อสิ่งของ 8 อย่าง คนทางขวาต้องพูดทวนทั้งหมดโดยข้ามคำที่ 3 และ 6 ภายใน 10 วินาที พลาดรับ 2 ช็อต",
      "en": "Name eight objects. The person on your right must repeat the list while omitting items three and six within ten seconds. Any mistake costs two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-NEIGHBOR-009",
    "mode": "general",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "คำตอบห้ามมีเสียงซ้ำ",
      "en": "No Repeated Starting Sound"
    },
    "prompt": {
      "th": "คนหมุนถามหมวดอาหาร คนทางซ้ายต้องตอบชื่ออาหาร 5 อย่าง โดยแต่ละคำต้องขึ้นต้นด้วยเสียงต่างกันภายใน 7 วินาที ห้ามซ้ำเสียงต้น รับ 1 ช็อตหากพลาด",
      "en": "Ask for foods. The person on your left must name five foods within seven seconds, each beginning with a different sound. Repeating an opening sound costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-NEIGHBOR-010",
    "mode": "general",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "ทำตามคำสั่งสลับขั้ว",
      "en": "Reverse Command Chain"
    },
    "prompt": {
      "th": "คนหมุนสลับพูดคำสั่ง 6 คำจากคู่ต่อไปนี้: ยกมือ/ลดมือ, ยิ้ม/ทำหน้านิ่ง, เอียงหัวซ้าย/เอียงหัวขวา คนทางขวาต้องทำท่าตรงข้ามของคำสั่งทุกครั้งภายใน 8 วินาที ผิดเกิน 1 ครั้งรับ 1 ช็อต",
      "en": "The spinner calls six commands from these pairs: raise/lower your hand, smile/keep a straight face, tilt your head left/right. The person on the right must perform the opposite action each time within eight seconds. More than one mistake costs one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-SHOT-001",
    "mode": "general",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คนหมุนรับสองช็อต",
      "en": "Spinner Takes Two"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 2 ช็อต",
      "en": "The spinner receives a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-SHOT-002",
    "mode": "general",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "เจ้ามือเลือกผู้รับสอง",
      "en": "Dealer Picks Two"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คน รับโทษ 2 ช็อต",
      "en": "The spinner chooses one willing player to receive a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-SHOT-003",
    "mode": "general",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คู่ดวลรับคนละหนึ่ง",
      "en": "Duel Pair Penalty"
    },
    "prompt": {
      "th": "คนหมุนเลือกคู่ดวลที่ยินยอม ทั้งสองคนรับโทษคนละ 1 ช็อต",
      "en": "The spinner chooses a willing opponent. Both players receive one shot each."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-SHOT-004",
    "mode": "general",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คนพูดล่าสุดรับสอง",
      "en": "Last Speaker Takes Two"
    },
    "prompt": {
      "th": "คนที่พูดเป็นคนสุดท้ายก่อนวงล้อหยุดรับโทษ 2 ช็อต",
      "en": "The last person who spoke before the wheel stopped receives a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-SHOT-005",
    "mode": "general",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คนหัวเราะล่าสุดรับสอง",
      "en": "Last Laugh Takes Two"
    },
    "prompt": {
      "th": "คนที่หัวเราะเป็นคนสุดท้ายก่อนเปิดการ์ดรับโทษ 2 ช็อต",
      "en": "The last person who laughed before the card was revealed receives a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-SHOT-006",
    "mode": "general",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "ซ้ายและขวารับคนละหนึ่ง",
      "en": "Both Neighbours"
    },
    "prompt": {
      "th": "คนทางซ้ายและขวาของคนหมุนรับโทษคนละ 1 ช็อต",
      "en": "The spinner's left and right neighbours each receive one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-SHOT-007",
    "mode": "general",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "เลือกสองคนคนละหนึ่ง",
      "en": "Pick Two Players"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 2 คน แต่ละคนรับโทษ 1 ช็อต",
      "en": "The spinner chooses two willing players. Each receives one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-SHOT-008",
    "mode": "general",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คนแพ้ดวลรับสอง",
      "en": "Duel Loser Takes Two"
    },
    "prompt": {
      "th": "คนหมุนเลือกคู่ดวลที่ยินยอม เล่นเป่ายิ้งฉุบ 1 ตา ผู้แพ้รับโทษ 2 ช็อต",
      "en": "The spinner chooses a willing opponent for one round of rock-paper-scissors. The loser receives a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-SHOT-009",
    "mode": "general",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คนที่นั่งติดคนหมุน",
      "en": "Neighbour of the Spinner"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนทางซ้ายหรือขวาที่สมัครใจ 1 คน รับโทษ 2 ช็อต",
      "en": "The spinner chooses one willing neighbour on either side to receive a two-shot penalty."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-SHOT-010",
    "mode": "general",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "เจ้ามือแบ่งโทษ",
      "en": "Dealer Splits the Penalty"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 2 คนเพื่อรับโทษคนละ 1 ช็อต ห้ามเปลี่ยนเป็น 2 ช็อตให้คนเดียว",
      "en": "The spinner chooses two willing players to receive one shot each. This may not be changed into two shots for one person."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-LUCK-001",
    "mode": "general",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "รอดหวุดหวิด",
      "en": "Narrow Escape"
    },
    "prompt": {
      "th": "คนหมุนรอดจากบทลงโทษรอบนี้ ไม่มีใครต้องรับช็อต",
      "en": "The spinner narrowly escapes this round. Nobody takes a shot."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-H-LUCK-002",
    "mode": "general",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "ทั้งวงรับหนึ่ง",
      "en": "Whole Table Shot"
    },
    "prompt": {
      "th": "ทุกคนในวงรับโทษคนละ 1 ช็อต ทุกคนยังปฏิเสธหรือพักได้",
      "en": "Everyone at the table receives one shot each. Anyone may still decline or take a break."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-LUCK-003",
    "mode": "general",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "หมุนเพิ่มสองภารกิจ",
      "en": "Two Bonus Challenges"
    },
    "prompt": {
      "th": "คนหมุนได้หมุนเพิ่มอีก 2 ครั้งและทำภารกิจทั้งสองผล แต่ละผลลัพธ์ใช้เพดานโทษไม่เกิน 2 ช็อตต่อคนแยกกัน",
      "en": "The spinner earns two bonus spins and completes both challenges. The two-shot cap applies separately to each result."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-LUCK-004",
    "mode": "general",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "โล่กันโทษ",
      "en": "Penalty Shield"
    },
    "prompt": {
      "th": "คนหมุนได้รับโล่ยกเว้นบทลงโทษจากการ์ด Shot Penalty ครั้งถัดไป 1 ครั้ง",
      "en": "The spinner receives a shield that cancels one future Shot Penalty card for them."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-H-LUCK-005",
    "mode": "general",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "เจ้ามือชี้ชะตา",
      "en": "Dealer's Fate"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คน จากนั้นทั้งคู่เป่ายิ้งฉุบ 1 ตา ผู้แพ้รับ 2 ช็อต",
      "en": "The spinner chooses one willing player, then both play one round of rock-paper-scissors. The loser takes two shots."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-LUCK-006",
    "mode": "general",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "ทายเลขชี้ชะตา",
      "en": "Finger Guess Fate"
    },
    "prompt": {
      "th": "คนทางขวาชูนิ้ว 0–5 ซ่อนไว้ คนหมุนต้องทายจำนวนก่อนเปิดมือ ทายถูกได้รับโล่ยกเว้นโทษครั้งถัดไป 1 ครั้ง ทายผิดรับ 1 ช็อต",
      "en": "The person on the right secretly holds up zero to five fingers. The spinner guesses before the hand is revealed. Guess correctly and earn one shield against a future penalty; guess wrong and take one shot."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-G-H-LUCK-007",
    "mode": "general",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "ดับเบิลดรอว์",
      "en": "Double Draw"
    },
    "prompt": {
      "th": "สุ่มภารกิจเพิ่มอีก 1 รายการจากหมวดเดิมและทำต่อทันที แต่ละผลลัพธ์แยกเพดานโทษไม่เกิน 2 ช็อตต่อคน",
      "en": "Draw one additional task from the same category and complete it immediately. Each result has its own two-shot-per-person cap."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-LUCK-008",
    "mode": "general",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "เลือกผู้รอด",
      "en": "Save One Person"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คนให้ได้รับสิทธิ์ยกเว้นบทลงโทษครั้งถัดไป 1 ครั้ง คนอื่นไม่ได้รับผลเพิ่มเติม",
      "en": "The spinner chooses one willing player to receive a one-time exemption from their next penalty. Nobody else receives an extra penalty."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-G-H-LUCK-009",
    "mode": "general",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "ดวงแตกสองช็อต",
      "en": "Bad Luck Double"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 2 ช็อตทันที",
      "en": "The spinner takes a two-shot penalty immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-G-H-LUCK-010",
    "mode": "general",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "หมุนชี้ชะตาอีกครั้ง",
      "en": "Fate Re-spin"
    },
    "prompt": {
      "th": "หมุนวงล้อใหม่ทันที ผลลัพธ์ใหม่แทนที่ผลลัพธ์ปัจจุบัน ไม่มีการสะสมบทลงโทษจากการ์ดที่ถูกแทนที่",
      "en": "Spin again immediately. The new result replaces the current one; the replaced card's penalty does not carry over."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-A-B-DUEL-001",
    "mode": "adult",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "สบตาไม่หลบ",
      "en": "Eyes on Me"
    },
    "prompt": {
      "th": "เลือกคู่ดวลแล้วจ้องตากัน 7 วินาที ใครหลบตาหรือหลุดหัวเราะก่อนแพ้ รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Choose an opponent and hold eye contact for 7 seconds. The first to look away or laugh loses and takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-DUEL-002",
    "mode": "adult",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ยิ้มมุมปาก",
      "en": "Smirk-Off"
    },
    "prompt": {
      "th": "ผลัดกันส่งยิ้มเจ้าเล่ห์ใส่กัน 10 วินาที ใครหลุดยิ้มหรือหัวเราะก่อนแพ้ รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Take turns giving each other a cheeky smile for 10 seconds. The first to break into a laugh loses and takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-DUEL-003",
    "mode": "adult",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ชมให้ไว",
      "en": "Compliment Duel"
    },
    "prompt": {
      "th": "ผลัดกันพูดคำชมให้อีกฝ่าย คนละหนึ่งประโยค ต้องคิดและพูดภายใน 3 วินาที ใครคิดไม่ทันหรือพูดซ้ำแพ้ รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Take turns giving each other a compliment. You have 3 seconds to respond each time. Hesitate or repeat a compliment and you lose 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-DUEL-004",
    "mode": "adult",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "อ่านปากคำรัก",
      "en": "Read My Lips"
    },
    "prompt": {
      "th": "คนหมุนเลือกคำว่า “รัก”, “เดต” หรือ “เขิน” แล้วขยับปากโดยไม่ออกเสียง คู่ดวลต้องทายให้ถูกใน 5 วินาที ทายผิดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner silently mouths “love,” “date,” or “blush.” The opponent must guess within 5 seconds. Get it wrong and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-DUEL-005",
    "mode": "adult",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ทำท่าตามใจ",
      "en": "Copy My Moves"
    },
    "prompt": {
      "th": "คนหมุนทำท่ามือ 2 จังหวะจากท่าหัวใจ ขยิบตา หรือ V-sign คู่ดวลต้องทำตามให้ถูก ใครทำผิดแพ้ รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner performs two hand gestures using a heart, wink, or peace sign. The opponent copies them. Get the sequence wrong and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-DUEL-006",
    "mode": "adult",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ต่อประโยคชวนเขิน",
      "en": "Finish the Flirt"
    },
    "prompt": {
      "th": "คนหมุนเริ่มประโยคว่า “ถ้าได้ไปเดตกับเธอ...” คู่ดวลต้องต่อประโยคให้จบภายใน 3 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner starts with “If I went on a date with you...” The opponent must finish the sentence within 3 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-DUEL-007",
    "mode": "adult",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "วัดใจเป่ายิ้งฉุบ",
      "en": "Rock Paper Romance"
    },
    "prompt": {
      "th": "เลือกคู่ดวลเป่ายิ้งฉุบ 1 ตา ใครแพ้รับ 1 ช็อต หากเสมอให้เป่าใหม่อีกครั้ง หากยังเสมอทั้งคู่รอด — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Challenge an opponent to one round of rock-paper-scissors. The loser takes 1 shot. If tied, play once more. If tied again, both are safe. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-DUEL-008",
    "mode": "adult",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ตอบกลับทันใจ",
      "en": "Flirty Comeback"
    },
    "prompt": {
      "th": "คนหมุนพูดคำชมหนึ่งประโยค เช่น “วันนี้ดูดีนะ” คู่ดวลต้องตอบกลับด้วยคำชมทันทีภายใน 3 วินาที ตอบไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gives a compliment, such as “You look great today.” The opponent must return a compliment within 3 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-DUEL-009",
    "mode": "adult",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "จำจังหวะหัวใจ",
      "en": "Heartbeat Copy"
    },
    "prompt": {
      "th": "คนหมุนปรบมือเป็นจังหวะสั้น ๆ 3 จังหวะ คู่ดวลต้องปรบมือตามให้ถูกทันที ทำผิดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner claps a short three-beat rhythm. The opponent must copy it immediately. Get it wrong and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-DUEL-010",
    "mode": "adult",
    "difficulty": "basic",
    "category": "duel",
    "label": {
      "th": "ลิ้นพันคำรัก",
      "en": "Love Tongue Twister"
    },
    "prompt": {
      "th": "พูดคำว่า “รักเร็ว รักเรา” ให้ครบ 3 รอบภายใน 5 วินาที พูดผิดหรือไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Say “Love, lovely, loving” three times within 5 seconds. Stumble or run out of time and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-REFLEX-001",
    "mode": "adult",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "ธงเขียวมาไว",
      "en": "Green Flag Rush"
    },
    "prompt": {
      "th": "พูดถึง 3 นิสัยที่คิดว่าเป็น Green Flag ภายใน 5 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three personality traits you consider green flags within 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-REFLEX-002",
    "mode": "adult",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "นัดเดตที่ไหนดี",
      "en": "Date Destination"
    },
    "prompt": {
      "th": "บอกสถานที่ที่อยากไปเดต 3 แห่งภายใน 5 วินาที ห้ามซ้ำ คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three places you would like to go on a date within 5 seconds. No repeats. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-REFLEX-003",
    "mode": "adult",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "ชมให้ครบ",
      "en": "Three Sweet Words"
    },
    "prompt": {
      "th": "พูดคำชม 3 คำโดยห้ามใช้คำว่า “สวย” หรือ “หล่อ” ภายใน 5 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Give three compliments without using the words “beautiful” or “handsome” within 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-REFLEX-004",
    "mode": "adult",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "เลือกทันที",
      "en": "Pick Your Date"
    },
    "prompt": {
      "th": "ตอบให้ครบ 3 คู่ภายใน 5 วินาที: ทะเลหรือภูเขา, ดูหนังหรือกินข้าว, กลางวันหรือกลางคืน ตอบไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Answer all three choices within 5 seconds: beach or mountains, movies or dinner, daytime or nighttime. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-REFLEX-005",
    "mode": "adult",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "ชวนเดตไม่ซ้ำ",
      "en": "Ask Me Out"
    },
    "prompt": {
      "th": "คิดประโยคชวนใครสักคนไปเดต 3 แบบภายใน 5 วินาที ห้ามใช้ประโยคซ้ำ คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Come up with three different ways to ask someone on a date within 5 seconds. No repeats. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-REFLEX-006",
    "mode": "adult",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "อะไรทำให้เขิน",
      "en": "Blush Triggers"
    },
    "prompt": {
      "th": "บอก 3 สิ่งที่ทำให้คนเขินได้ภายใน 5 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three things that can make someone blush within 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-REFLEX-007",
    "mode": "adult",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "หัวใจตอบกลับ",
      "en": "Heart Reply"
    },
    "prompt": {
      "th": "สมมติว่ามีคนส่งรูปหัวใจมา ต้องพูดคำตอบกลับให้ทันภายใน 3 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Someone sends you a heart emoji. Say your reply within 3 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-REFLEX-008",
    "mode": "adult",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "เพลงรักติดปาก",
      "en": "Love Song Sprint"
    },
    "prompt": {
      "th": "พูดชื่อเพลงรัก 3 เพลงภายใน 5 วินาที ห้ามซ้ำ คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three different love songs within 5 seconds. No repeats. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-REFLEX-009",
    "mode": "adult",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "เสียงหวานสามแบบ",
      "en": "Three Sweet Voices"
    },
    "prompt": {
      "th": "พูดประโยค “คืนนี้ดูดีมาก” ด้วยน้ำเสียง 3 แบบภายใน 5 วินาที ทำไม่ครบรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Say “You look amazing tonight” in three different voices within 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-REFLEX-010",
    "mode": "adult",
    "difficulty": "basic",
    "category": "quick-reflex",
    "label": {
      "th": "ชมตัวเองให้ทัน",
      "en": "Self-Love Sprint"
    },
    "prompt": {
      "th": "พูดข้อดีของตัวเอง 3 อย่างภายใน 5 วินาที ห้ามซ้ำ คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three things you like about yourself within 5 seconds. No repeats. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-CHAOS-001",
    "mode": "adult",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "เรียกคนโปรด",
      "en": "Call Me Darling"
    },
    "prompt": {
      "th": "ทุกคนต้องเรียกคนหมุนว่า “คนโปรด” ตลอด 15 วินาที ใครเผลอเรียกชื่ออื่นก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone must call the spinner “Darling” for 15 seconds. The first to use another name takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-CHAOS-002",
    "mode": "adult",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดคำว่าเขิน",
      "en": "No Blushing"
    },
    "prompt": {
      "th": "ทุกคนห้ามพูดคำว่า “เขิน” เป็นเวลา 15 วินาที ใครเผลอพูดก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Nobody may say the word “blush” for 15 seconds. The first to slip takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-CHAOS-003",
    "mode": "adult",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ได้ยินแล้วทำหัวใจ",
      "en": "Heart on Cue"
    },
    "prompt": {
      "th": "เมื่อได้ยินคำว่า “จริงเหรอ” ทุกคนต้องทำมือเป็นรูปหัวใจทันที ใครช้าหรือไม่ทำรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whenever someone says “Really?”, everyone must immediately make a hand heart. The first to react late or miss it takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-CHAOS-004",
    "mode": "adult",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ว่าไงคนโปรด",
      "en": "Sweet Greeting"
    },
    "prompt": {
      "th": "ทุกครั้งที่มีคนเรียกชื่อ ทุกคนต้องตอบว่า “ว่าไงคนโปรด” ใครลืมก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whenever anyone is called by name, everyone must reply, “Hey, darling.” The first to forget takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-CHAOS-005",
    "mode": "adult",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามเรียกชื่อจริง",
      "en": "No Real Names"
    },
    "prompt": {
      "th": "ห้ามเรียกชื่อจริงหรือชื่อเล่นของคนในวงเป็นเวลา 15 วินาที ให้ใช้คำว่า “คุณคนโปรด” แทน ใครหลุดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Nobody may use real names or nicknames for 15 seconds. Say “Darling” instead. The first to slip takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-CHAOS-006",
    "mode": "adult",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามกอดอก",
      "en": "No Crossed Arms"
    },
    "prompt": {
      "th": "ทุกคนห้ามกอดอกเป็นเวลา 15 วินาที ใครเผลอกอดอกก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Nobody may cross their arms for 15 seconds. The first to do so takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-CHAOS-007",
    "mode": "adult",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "โอเคคนดี",
      "en": "Okay, Sweetheart"
    },
    "prompt": {
      "th": "ทุกประโยคที่ตอบคนอื่นต้องขึ้นต้นด้วยคำว่า “โอเคคนดี” เป็นเวลา 15 วินาที ใครลืมรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Every reply must begin with “Okay, sweetheart” for 15 seconds. The first to forget takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-CHAOS-008",
    "mode": "adult",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ยกแก้วแล้วเชียร์",
      "en": "Cheers on Cue"
    },
    "prompt": {
      "th": "ทุกครั้งที่คนหมุนยกแก้ว ทุกคนต้องพูดว่า “Cheers!” พร้อมกัน ใครช้าที่สุดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whenever the spinner raises their glass, everyone must say “Cheers!” together. The last to respond takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-CHAOS-009",
    "mode": "adult",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามหลุดยิ้ม",
      "en": "Keep That Smile In"
    },
    "prompt": {
      "th": "คนหมุนจะพูดคำชมให้ทุกคนฟัง ทุกคนต้องรักษาหน้านิ่งไว้ 15 วินาที ใครหลุดยิ้มหรือหัวเราะก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gives compliments to the group. Everyone must keep a straight face for 15 seconds. The first to smile or laugh takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-CHAOS-010",
    "mode": "adult",
    "difficulty": "basic",
    "category": "chaos-rule",
    "label": {
      "th": "คำว่าไม่ต้องตบมือ",
      "en": "Clap on No"
    },
    "prompt": {
      "th": "ทุกครั้งที่ใครพูดคำว่า “ไม่” ทุกคนต้องตบมือ 1 ครั้งทันที ใครลืมก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whenever anyone says “No,” everyone must clap once immediately. The first to forget takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-NEIGHBOR-001",
    "mode": "adult",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "สบตาคนข้าง ๆ",
      "en": "Close Your Eyes on Me"
    },
    "prompt": {
      "th": "เลือกคนข้าง ๆ แล้วสบตากัน 5 วินาที ใครหลบตาหรือหัวเราะก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Choose a neighbor and hold eye contact for 5 seconds. The first to look away or laugh takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-NEIGHBOR-002",
    "mode": "adult",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "คล้องแขนชนแก้ว",
      "en": "Linked-Arms Cheers"
    },
    "prompt": {
      "th": "คล้องแขนกับคนข้าง ๆ ชนแก้วแล้วจิบเครื่องดื่มพร้อมกันคนละ 1 จิบ — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Link arms with your neighbor, clink glasses, and each take one sip together. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-A-B-NEIGHBOR-003",
    "mode": "adult",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "คำชมข้างหู",
      "en": "One Sweet Compliment"
    },
    "prompt": {
      "th": "พูดคำชมให้คนข้าง ๆ 1 ประโยคภายใน 3 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Give your neighbor one compliment within 3 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-NEIGHBOR-004",
    "mode": "adult",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "หัวใจพร้อมกัน",
      "en": "Matching Hearts"
    },
    "prompt": {
      "th": "คนหมุนนับ 1–2–3 แล้วทั้งคู่ต้องทำมือเป็นรูปหัวใจพร้อมกัน ทำไม่ทันหรือทำไม่ตรงกัน คนหมุนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Count to three and both make a hand heart at the same time. If you are late or out of sync, the spinner takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-NEIGHBOR-005",
    "mode": "adult",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "เดตสไตล์ไหน",
      "en": "Guess Their Date"
    },
    "prompt": {
      "th": "ทายว่าคนข้าง ๆ จะเลือกเดตแบบทะเลหรือภูเขา จากนั้นให้เจ้าตัวเฉลย ทายผิดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Guess whether your neighbor would choose a beach date or a mountain date. Guess wrong and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-NEIGHBOR-006",
    "mode": "adult",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ตั้งชื่อให้คนโปรด",
      "en": "Give Me a Nickname"
    },
    "prompt": {
      "th": "ให้คนข้าง ๆ ตั้งฉายาน่ารัก ๆ ให้คนหมุน 1 ชื่อ คนหมุนต้องพูดตามพร้อมยิ้มภายใน 3 วินาที ทำไม่ได้รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Let your neighbor give you a cute nickname. Repeat it with a smile within 3 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-NEIGHBOR-007",
    "mode": "adult",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ขยิบตามให้ทัน",
      "en": "Copy That Wink"
    },
    "prompt": {
      "th": "คนข้าง ๆ ขยิบตา 1 ครั้ง คนหมุนต้องขยิบตาตามให้ทันภายใน 2 วินาที ทำไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Your neighbor winks once. Copy the wink within 2 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-NEIGHBOR-008",
    "mode": "adult",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "มุกจีบหนึ่งประโยค",
      "en": "One-Line Flirt"
    },
    "prompt": {
      "th": "ให้คนหมุนพูดมุกจีบหนึ่งประโยคกับคนข้าง ๆ ภายใน 5 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Deliver one cheesy pickup line to your neighbor within 5 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-NEIGHBOR-009",
    "mode": "adult",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ทักเหมือนนัดแรก",
      "en": "First Date Hello"
    },
    "prompt": {
      "th": "ทั้งคู่ผลัดกันทักทายเหมือนเพิ่งเจอกันในเดตแรก คนละหนึ่งประโยคภายใน 5 วินาที ใครคิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Greet each other as if meeting on a first date. Each person gets one sentence within 5 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-NEIGHBOR-010",
    "mode": "adult",
    "difficulty": "basic",
    "category": "neighbor-challenge",
    "label": {
      "th": "ต่อประโยคคนละคำ",
      "en": "Two-Person Love Line"
    },
    "prompt": {
      "th": "คนหมุนเริ่มประโยคด้วยคำว่า “คืนนี้...” จากนั้นทั้งคู่ต้องผลัดกันเติมคำคนละ 1 คำให้กลายเป็นประโยคที่สมบูรณ์ ใครคิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner starts a sentence with “Tonight...” Take turns adding one word each to complete it. The first to hesitate takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-SHOT-001",
    "mode": "adult",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "เจ้าของวงล้อรับไป",
      "en": "Spinner's Shot"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-SHOT-002",
    "mode": "adult",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนซ้ายรับไป",
      "en": "Left Neighbor's Shot"
    },
    "prompt": {
      "th": "คนที่นั่งทางซ้ายของคนหมุนรับโทษ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The person sitting to the spinner's left takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-SHOT-003",
    "mode": "adult",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนขวารับไป",
      "en": "Right Neighbor's Shot"
    },
    "prompt": {
      "th": "คนที่นั่งทางขวาของคนหมุนรับโทษ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The person sitting to the spinner's right takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-SHOT-004",
    "mode": "adult",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "เลือกผู้รับช็อต",
      "en": "Pick the Shot"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนในวง 1 คนเพื่อรับโทษ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one person in the group to take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-SHOT-005",
    "mode": "adult",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนหลุดขำ",
      "en": "First to Laugh"
    },
    "prompt": {
      "th": "ทุกคนพยายามหน้านิ่ง 5 วินาที คนแรกที่หัวเราะรับโทษ 1 ช็อต หากไม่มีใครหัวเราะ คนหมุนรับแทน — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone keeps a straight face for 5 seconds. The first to laugh takes 1 shot. If nobody laughs, the spinner takes it. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-SHOT-006",
    "mode": "adult",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนพูดล่าสุด",
      "en": "Last Speaker"
    },
    "prompt": {
      "th": "คนที่พูดเป็นคนสุดท้ายก่อนวงล้อหยุดรับโทษ 1 ช็อต หากไม่มีใครพูดในช่วงนั้น คนหมุนรับแทน — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The last person who spoke before the wheel stopped takes 1 shot. If nobody spoke, the spinner takes it. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-SHOT-007",
    "mode": "adult",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "ทั้งวงชนแก้ว",
      "en": "Group Shot"
    },
    "prompt": {
      "th": "ทุกคนในวงรับโทษคนละ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone in the group receives a 1-shot penalty. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-SHOT-008",
    "mode": "adult",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คู่ดวลรับคู่",
      "en": "Double Trouble"
    },
    "prompt": {
      "th": "คนหมุนเลือกคู่ดวล 1 คน ทั้งสองคนรับโทษคนละ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one opponent. Both take 1 shot each. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-SHOT-009",
    "mode": "adult",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนพูดคำว่าเขิน",
      "en": "Blush Catcher"
    },
    "prompt": {
      "th": "คนที่พูดคำว่า “เขิน” เป็นคนล่าสุดก่อนเปิดการ์ดรับโทษ 1 ช็อต หากไม่มีคนพูดคำนี้ คนหมุนรับแทน — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The last person to say “blush” before the card was revealed takes 1 shot. If nobody said it, the spinner takes it. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-SHOT-010",
    "mode": "adult",
    "difficulty": "basic",
    "category": "shot-penalty",
    "label": {
      "th": "คนขยิบตาล่าสุด",
      "en": "Last Wink"
    },
    "prompt": {
      "th": "คนที่ขยิบตาเป็นคนล่าสุดก่อนเปิดการ์ดรับโทษ 1 ช็อต หากไม่มีใครขยิบตา คนหมุนรับแทน — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The last person to wink before the card was revealed takes 1 shot. If nobody winked, the spinner takes it. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-LUCK-001",
    "mode": "adult",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "รอดตัวแบบมีเสน่ห์",
      "en": "Lucky Escape"
    },
    "prompt": {
      "th": "คนหมุนรอดจากบทลงโทษรอบนี้ ไม่มีใครต้องรับช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gets a lucky escape this round. Nobody takes a shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-A-B-LUCK-002",
    "mode": "adult",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "ดวงหมุนสองต่อ",
      "en": "Double Spin"
    },
    "prompt": {
      "th": "คนหมุนหมุนวงล้อต่อทันทีอีก 1 ครั้ง และทำภารกิจตามผลลัพธ์ใหม่ — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gets one immediate extra spin and completes the new result. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-A-B-LUCK-003",
    "mode": "adult",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "โล่กันช็อต",
      "en": "Lucky Shield"
    },
    "prompt": {
      "th": "คนหมุนได้รับโล่ป้องกันโทษ 1 ช็อตจากผลลัพธ์ Shot Penalty ครั้งถัดไป หากการหมุนครั้งถัดไปไม่ใช่ Shot Penalty โล่จะหมดอายุ — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gets a shield against one shot from the next Shot Penalty result. If the next spin is not a Shot Penalty, the shield expires. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-LUCK-004",
    "mode": "adult",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "คู่ดวลตามดวง",
      "en": "Lucky Duel"
    },
    "prompt": {
      "th": "คนหมุนเลือกคู่ดวล 1 คน แล้วเป่ายิ้งฉุบกัน ผู้แพ้รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses an opponent for rock-paper-scissors. The loser takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-LUCK-005",
    "mode": "adult",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "ชมคนข้าง ๆ",
      "en": "Neighbor Compliment"
    },
    "prompt": {
      "th": "ทุกคนพูดคำชมให้คนที่นั่งข้างตัวเองคนละ 1 คำภายใน 5 วินาที ใครคิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone gives the person next to them one compliment within 5 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-LUCK-006",
    "mode": "adult",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "แก้ดวงหมุนใหม่",
      "en": "Fate Re-spin"
    },
    "prompt": {
      "th": "คนหมุนได้รับสิทธิ์หมุนวงล้อใหม่ทันที ผลใหม่จะใช้แทนผลลัพธ์ใบนี้ — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gets an immediate re-spin. The new result replaces this card. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-A-B-LUCK-007",
    "mode": "adult",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "เจ้ามือเลือกคู่",
      "en": "Dealer's Choice"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คน แล้วให้คนนั้นเป็นผู้เลือกภารกิจประลองสั้น ๆ ระหว่างเป่ายิ้งฉุบหรือทำท่าตาม ผลแพ้รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing person, who picks a quick duel: rock-paper-scissors or gesture copying. The loser takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-LUCK-008",
    "mode": "adult",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "ดวงส่งต่อ",
      "en": "Pass the Luck"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนในวง 1 คนเพื่อรับโทษแทน 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one person in the group to take 1 shot instead. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-LUCK-009",
    "mode": "adult",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "เลขนำโชค",
      "en": "Lucky Fingers"
    },
    "prompt": {
      "th": "คนหมุนกับคู่ดวลชูนิ้ว 1–5 พร้อมกัน ใครชูเลขมากกว่าเป็นผู้ชนะ ผู้แพ้รับ 1 ช็อต หากเสมอกันคนหมุนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner and opponent show one to five fingers at the same time. The higher number wins. The loser takes 1 shot. If tied, the spinner takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-B-LUCK-010",
    "mode": "adult",
    "difficulty": "basic",
    "category": "luck-wildcard",
    "label": {
      "th": "คู่หูจังหวะหัวใจ",
      "en": "Lucky Partner"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนข้าง ๆ เป็นคู่หู คนหมุนทำท่าหัวใจ ขยิบตา หรือ V-sign หนึ่งท่า อีกฝ่ายต้องทำตามให้ทันภายใน 3 วินาที ทำไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses a neighbor as a partner and performs a heart, wink, or peace-sign gesture. The partner must copy it within 3 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-DUEL-001",
    "mode": "adult",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "สบตาวัดใจ",
      "en": "Eyes Don't Lie"
    },
    "prompt": {
      "th": "เลือกคู่ดวลแล้วจ้องตากัน 10 วินาที ห้ามหลบตาหรือหัวเราะ ใครหลุดก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Choose an opponent and hold eye contact for 10 seconds. No looking away or laughing. The first to break takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-DUEL-002",
    "mode": "adult",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "กระซิบคำหวาน",
      "en": "Whisper It"
    },
    "prompt": {
      "th": "คนหมุนกระซิบคำชมสั้น ๆ ข้างหูคู่ดวล 1 ประโยค อีกฝ่ายต้องพูดทวนให้ถูกภายใน 5 วินาที ทำไม่ได้รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner whispers one short compliment near the opponent's ear. The opponent must repeat it correctly within 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-DUEL-003",
    "mode": "adult",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "จับมือห้ามเขิน",
      "en": "Hold That Hand"
    },
    "prompt": {
      "th": "ทั้งคู่จับมือกันแล้วสบตา 10 วินาที ใครปล่อยมือหรือหลุดหัวเราะก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Hold hands and maintain eye contact for 10 seconds. The first to let go or laugh takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-DUEL-004",
    "mode": "adult",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "เธอรู้ใจฉันไหม",
      "en": "Know My Type?"
    },
    "prompt": {
      "th": "คนหมุนเลือกสเปกหนึ่งอย่างของตัวเองจากหน้าตา นิสัย หรือสไตล์การแต่งตัว แล้วให้คู่ดวลทาย ทายผิดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner picks one personal preference: appearance, personality, or fashion style. The opponent guesses which one. Guess wrong and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-DUEL-005",
    "mode": "adult",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "ชมให้ใจสั่น",
      "en": "Make Me Blush"
    },
    "prompt": {
      "th": "ผลัดกันชมอีกฝ่ายคนละ 1 ประโยค ห้ามใช้คำว่า “สวย” หรือ “หล่อ” ใครคิดไม่ทันภายใน 5 วินาทีรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Take turns complimenting each other. You cannot use “beautiful” or “handsome.” Hesitate for more than 5 seconds and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-DUEL-006",
    "mode": "adult",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "ใกล้กว่านี้ได้ไหม",
      "en": "A Little Closer"
    },
    "prompt": {
      "th": "ทั้งคู่ขยับเข้าหากันทีละก้าวจนฝ่ายใดฝ่ายหนึ่งยกมือหยุด ใครยกมือก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Take turns stepping closer until one person raises a hand to stop. The first to stop takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-DUEL-007",
    "mode": "adult",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "คำตอบต้องจริง",
      "en": "No-Filter Answer"
    },
    "prompt": {
      "th": "คนหมุนถามคู่ดวลว่า “อะไรทำให้คุณหวั่นไหวกับใครสักคนมากที่สุด?” ต้องตอบภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner asks, “What makes you fall for someone the most?” Answer within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-DUEL-008",
    "mode": "adult",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "มุกจีบห้ามซ้ำ",
      "en": "Flirt Battle"
    },
    "prompt": {
      "th": "ผลัดกันพูดมุกจีบคนละ 1 มุก ห้ามซ้ำกับที่อีกฝ่ายพูด ใครคิดไม่ทันหรือพูดซ้ำรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Take turns delivering one pickup line each. No repeating the other's line. Hesitate or repeat and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-DUEL-009",
    "mode": "adult",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "อ่านใจจากสายตา",
      "en": "Read My Eyes"
    },
    "prompt": {
      "th": "คนหมุนเลือกอารมณ์หนึ่งอย่าง เช่น คิดถึง หึง หรือแอบชอบ แล้วสื่อผ่านสายตาโดยไม่พูด คู่ดวลต้องทายให้ถูกใน 5 วินาที ทายผิดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner silently acts out an emotion through eye contact: missing someone, jealousy, or having a crush. Guess within 5 seconds. Get it wrong and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-DUEL-010",
    "mode": "adult",
    "difficulty": "medium",
    "category": "duel",
    "label": {
      "th": "คำถามก่อนนอน",
      "en": "After-Dark Question"
    },
    "prompt": {
      "th": "คนหมุนถามคู่ดวลว่า “เวลาสองคนอยู่ด้วยกันตามลำพัง คุณชอบบรรยากาศแบบไหน?” ต้องตอบภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner asks, “When you're alone with someone, what kind of atmosphere do you like?” Answer within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-REFLEX-001",
    "mode": "adult",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "สเปกสามข้อ",
      "en": "My Type in Three"
    },
    "prompt": {
      "th": "บอกสเปกคนที่ชอบ 3 ข้อภายใน 5 วินาที ห้ามซ้ำ ใครตอบไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three traits of your ideal type within 5 seconds. No repeats. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-REFLEX-002",
    "mode": "adult",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "เรื่องลับก่อนนอน",
      "en": "Late-Night Preferences"
    },
    "prompt": {
      "th": "บอก 2 สิ่งที่ชอบทำเมื่ออยู่กับคนรักตามลำพังภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name two things you enjoy doing when alone with a partner within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-REFLEX-003",
    "mode": "adult",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "จุดแพ้ทาง",
      "en": "My Weak Spot"
    },
    "prompt": {
      "th": "บอก 3 อย่างที่ทำให้ใจอ่อนเวลาโดนจีบภายใน 5 วินาที ตอบไม่ครบรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three things that make you melt when someone flirts with you within 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-REFLEX-004",
    "mode": "adult",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "จูบหรือกอด",
      "en": "Kiss or Hug"
    },
    "prompt": {
      "th": "ตอบทันที 3 รอบตามสถานการณ์ที่คนหมุนถาม เช่น เจอกันครั้งแรก กลับจากเดต และก่อนนอน ต้องเลือก “จูบ” หรือ “กอด” ภายใน 2 วินาทีต่อข้อ ตอบไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Answer three quick scenarios from the spinner—first meeting, after a date, and before bed. Choose “kiss” or “hug” within 2 seconds each time. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-REFLEX-005",
    "mode": "adult",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "เดตลับในฝัน",
      "en": "Secret Date"
    },
    "prompt": {
      "th": "บอกสถานที่เดตที่อยากไปกับคนที่ชอบ 3 แห่งภายใน 5 วินาที ห้ามซ้ำ คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three places you'd love to visit on a date with someone you like within 5 seconds. No repeats. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-REFLEX-006",
    "mode": "adult",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "ชอบตรงไหนก่อน",
      "en": "First Thing You Notice"
    },
    "prompt": {
      "th": "ตอบให้ทันว่าเวลาเจอคนที่ถูกใจ คุณมองอะไรก่อนเป็นอย่างแรก ภายใน 3 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Say the first thing you notice when you meet someone you're attracted to within 3 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-REFLEX-007",
    "mode": "adult",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "บรรยากาศบนเตียง",
      "en": "Before Sleep Mood"
    },
    "prompt": {
      "th": "เลือกทันทีระหว่าง “คุยกันยาว ๆ”, “กอดกันเงียบ ๆ” หรือ “เปิดหนังดูด้วยกัน” ภายใน 3 วินาที ตอบไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Pick one within 3 seconds: “talk all night,” “cuddle in silence,” or “watch a movie together.” Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-REFLEX-008",
    "mode": "adult",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "ประโยคชวนใจเต้น",
      "en": "Heart-Racing Line"
    },
    "prompt": {
      "th": "พูดประโยคหนึ่งที่ทำให้คนฟังรู้สึกเหมือนกำลังถูกจีบภายใน 5 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Say one line that would make someone feel they're being flirted with within 5 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-REFLEX-009",
    "mode": "adult",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "กล้าตอบไหม",
      "en": "Dare to Answer"
    },
    "prompt": {
      "th": "ตอบทันทีว่าเคยแอบชอบคนในวงหรือไม่ หากตอบว่าเคย ให้บอกหนึ่งเหตุผลภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Answer immediately: Have you ever had a crush on someone in this group? If yes, give one reason within 5 seconds. Refuse to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-REFLEX-010",
    "mode": "adult",
    "difficulty": "medium",
    "category": "quick-reflex",
    "label": {
      "th": "เลือกคนในฝัน",
      "en": "Dream Partner"
    },
    "prompt": {
      "th": "บอก 3 คุณสมบัติของคนที่อยากใช้เวลาค้างคืนด้วย ภายใน 5 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three qualities of someone you'd want to spend a night with within 5 seconds. Hesitate or fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-CHAOS-001",
    "mode": "adult",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดว่ารัก",
      "en": "No Love Allowed"
    },
    "prompt": {
      "th": "ทุกคนห้ามพูดคำว่า “รัก” เป็นเวลา 15 วินาที ใครหลุดก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Nobody may say “love” for 15 seconds. The first to slip takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-CHAOS-002",
    "mode": "adult",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ได้ยินคำว่าคืนนี้",
      "en": "Tonight's Signal"
    },
    "prompt": {
      "th": "เมื่อได้ยินคำว่า “คืนนี้” ทุกคนต้องขยิบตาทันที ใครช้าหรือไม่ทำรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whenever someone says “tonight,” everyone must wink immediately. The first to react late or miss it takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-CHAOS-003",
    "mode": "adult",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามสบตาคนหมุน",
      "en": "Don't Look at Me"
    },
    "prompt": {
      "th": "ทุกคนห้ามสบตาคนหมุนเป็นเวลา 15 วินาที ใครเผลอสบตาก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Nobody may make eye contact with the spinner for 15 seconds. The first to do so takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-CHAOS-004",
    "mode": "adult",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ตอบด้วยคำหวาน",
      "en": "Sweet Replies Only"
    },
    "prompt": {
      "th": "ทุกคำตอบต้องมีคำว่า “คนดี” อยู่ด้วยเป็นเวลา 15 วินาที ใครลืมรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Every reply must include the word “sweetheart” for 15 seconds. The first to forget takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-CHAOS-005",
    "mode": "adult",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "มือรูปหัวใจ",
      "en": "Heart Hands Only"
    },
    "prompt": {
      "th": "ทุกครั้งที่มีคนพูดชื่อคนในวง ทุกคนต้องทำมือเป็นรูปหัวใจทันที ใครทำไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whenever anyone says a player's name, everyone must make a hand heart immediately. The first to miss it takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-CHAOS-006",
    "mode": "adult",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามหัวเราะใส่คำชม",
      "en": "Compliment Face"
    },
    "prompt": {
      "th": "คนหมุนพูดคำชมให้คนในวงทีละคน ทุกคนต้องหน้านิ่ง ใครหัวเราะหรือยิ้มก่อนครบ 15 วินาทีรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner compliments each person one by one. Everyone must keep a straight face for 15 seconds. The first to smile or laugh takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-CHAOS-007",
    "mode": "adult",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดว่าใช่",
      "en": "No Yes"
    },
    "prompt": {
      "th": "ทุกคนห้ามพูดคำว่า “ใช่” หรือ “Yes” เป็นเวลา 15 วินาที ใครหลุดก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Nobody may say “yes” for 15 seconds. The first to slip takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-CHAOS-008",
    "mode": "adult",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ยิ้มเมื่อถูกเรียก",
      "en": "Smile on Your Name"
    },
    "prompt": {
      "th": "เมื่อมีคนเรียกชื่อ ทุกคนต้องยิ้มให้คนที่ถูกเรียกทันที ใครทำไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whenever someone's name is called, everyone must smile at that person immediately. The first to react late takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-CHAOS-009",
    "mode": "adult",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามใช้คำว่าคิดถึง",
      "en": "No Missing You"
    },
    "prompt": {
      "th": "ทุกคนห้ามพูดคำว่า “คิดถึง” เป็นเวลา 15 วินาที ใครเผลอพูดรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Nobody may say “I miss you” for 15 seconds. The first to slip takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-CHAOS-010",
    "mode": "adult",
    "difficulty": "medium",
    "category": "chaos-rule",
    "label": {
      "th": "ยกมือเมื่อได้ยินคำว่าชอบ",
      "en": "Hands Up for a Crush"
    },
    "prompt": {
      "th": "เมื่อได้ยินคำว่า “ชอบ” ทุกคนต้องยกมือขึ้นทันที ใครช้าที่สุดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whenever someone says “crush” or “like,” everyone must raise a hand immediately. The last to react takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-NEIGHBOR-001",
    "mode": "adult",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "กระซิบข้างหู",
      "en": "Whisper a Secret"
    },
    "prompt": {
      "th": "กระซิบคำหวานหรือคำชมให้คนข้าง ๆ ฟัง 1 ประโยค อีกฝ่ายต้องพูดทวนให้ถูกภายใน 5 วินาที ทำไม่ได้รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whisper one sweet compliment to your neighbor. They must repeat it correctly within 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-NEIGHBOR-002",
    "mode": "adult",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "ป้อนคำหวาน",
      "en": "Feed Me"
    },
    "prompt": {
      "th": "เลือกขนมหรือเครื่องดื่มที่มีอยู่ แล้วป้อนให้คนข้าง ๆ 1 คำหรือ 1 จิบ ทำไม่สำเร็จรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Pick an available snack or drink and feed your neighbor one bite or one sip. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-NEIGHBOR-003",
    "mode": "adult",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "จับมือทายใจ",
      "en": "Hold My Hand"
    },
    "prompt": {
      "th": "จับมือคนข้าง ๆ 10 วินาที ระหว่างนั้นให้ทายว่าอีกฝ่ายกำลังคิดถึงอะไรจากตัวเลือกที่คนหมุนตั้งให้ ทายผิดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Hold your neighbor's hand for 10 seconds and guess what they're thinking from choices given by the spinner. Guess wrong and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-NEIGHBOR-004",
    "mode": "adult",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "บอกจุดที่ชอบ",
      "en": "Tell Me What You Like"
    },
    "prompt": {
      "th": "บอกคนข้าง ๆ หนึ่งอย่างที่คุณชอบในตัวเขา ภายใน 5 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Tell your neighbor one thing you like about them within 5 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-NEIGHBOR-005",
    "mode": "adult",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "ใกล้จนใจเต้น",
      "en": "Heartbeat Distance"
    },
    "prompt": {
      "th": "คนหมุนกับคนข้าง ๆ สบตากันพร้อมนับ 1–10 ใครหลบตาหรือหัวเราะก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner and neighbor hold eye contact while counting from 1 to 10. The first to look away or laugh takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-NEIGHBOR-006",
    "mode": "adult",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "ทายใจเรื่องความรัก",
      "en": "Love Preference Guess"
    },
    "prompt": {
      "th": "คนหมุนถามคนข้าง ๆ ว่าชอบให้คนรักแสดงความรักแบบไหน: คำพูด การสัมผัส หรือการใช้เวลา อีกฝ่ายต้องเลือกทันที หากตอบไม่ได้รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Ask your neighbor how they prefer to receive affection: words, touch, or quality time. They must choose immediately. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-NEIGHBOR-007",
    "mode": "adult",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "ลูบผมหนึ่งครั้ง",
      "en": "Hair-Raise Moment"
    },
    "prompt": {
      "th": "คนหมุนขออนุญาตคนข้าง ๆ แล้วลูบผมเบา ๆ 1 ครั้ง อีกฝ่ายต้องทำหน้านิ่ง 5 วินาที ใครหัวเราะก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner asks their neighbor and gently brushes their hair once. The neighbor must keep a straight face for 5 seconds. The first to laugh takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-NEIGHBOR-008",
    "mode": "adult",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "มือบนไหล่",
      "en": "A Hand on Your Shoulder"
    },
    "prompt": {
      "th": "คนหมุนวางมือบนไหล่คนข้าง ๆ 5 วินาที แล้วพูดคำชม 1 ประโยค พูดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner places a hand on their neighbor's shoulder for 5 seconds and gives one compliment. Fail to deliver it and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-NEIGHBOR-009",
    "mode": "adult",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "เลือกคำถามคนข้าง ๆ",
      "en": "Pick My Question"
    },
    "prompt": {
      "th": "คนหมุนให้คนข้าง ๆ เลือกถามหนึ่งข้อ: “สเปกของคุณคืออะไร?” หรือ “อะไรทำให้คุณใจเต้น?” คนหมุนต้องตอบภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Let your neighbor choose: “What's your type?” or “What makes your heart race?” The spinner must answer within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-NEIGHBOR-010",
    "mode": "adult",
    "difficulty": "medium",
    "category": "neighbor-challenge",
    "label": {
      "th": "ชนแก้วคล้องแขน",
      "en": "Linked-Arms Toast"
    },
    "prompt": {
      "th": "คล้องแขนกับคนข้าง ๆ ชนแก้วแล้วจิบพร้อมกันคนละ 1 จิบ ทำไม่สำเร็จรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Link arms with your neighbor, clink glasses, and take one sip together. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-SHOT-001",
    "mode": "adult",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "เจ้าของวงล้อรับสอง",
      "en": "Spinner's Double"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-SHOT-002",
    "mode": "adult",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "คนซ้ายรับไป",
      "en": "Left Neighbor's Shot"
    },
    "prompt": {
      "th": "คนที่นั่งทางซ้ายของคนหมุนรับโทษ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The person sitting to the spinner's left takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-SHOT-003",
    "mode": "adult",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "คนขวารับสอง",
      "en": "Right Neighbor's Double"
    },
    "prompt": {
      "th": "คนที่นั่งทางขวาของคนหมุนรับโทษ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The person sitting to the spinner's right takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-SHOT-004",
    "mode": "adult",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "เลือกผู้รับช็อต",
      "en": "Pick the Penalty"
    },
    "prompt": {
      "th": "คนหมุนเลือกผู้เล่นที่ยินยอม 1 คน รับโทษ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing player to take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-SHOT-005",
    "mode": "adult",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "คู่ดวลรับคนละหนึ่ง",
      "en": "Double Trouble"
    },
    "prompt": {
      "th": "คนหมุนเลือกคู่ดวล 1 คน ทั้งสองคนรับโทษคนละ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one opponent. Both take 1 shot each. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-SHOT-006",
    "mode": "adult",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "คนเขินรับไป",
      "en": "Blush Penalty"
    },
    "prompt": {
      "th": "คนที่หน้าแดงหรือหลุดยิ้มเป็นคนแรกหลังเปิดการ์ดรับโทษ 1 ช็อต หากไม่มีใครแสดงอาการ คนหมุนรับแทน — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The first person to blush or smile after the card is revealed takes 1 shot. If nobody reacts, the spinner takes it. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-SHOT-007",
    "mode": "adult",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "ทั้งวงรับคนละหนึ่ง",
      "en": "Everyone's Turn"
    },
    "prompt": {
      "th": "ทุกคนในวงรับโทษคนละ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone in the group takes 1 shot each. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-SHOT-008",
    "mode": "adult",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "คนตอบช้ารับสอง",
      "en": "Slow Answer"
    },
    "prompt": {
      "th": "คนที่ตอบคำถามล่าสุดช้าที่สุดก่อนวงล้อหยุดรับโทษ 2 ช็อต หากไม่มีคำถามก่อนหน้า คนหมุนรับแทน — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The slowest person to answer the most recent question before the wheel stopped takes 2 shots. If there was no question, the spinner takes it. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-SHOT-009",
    "mode": "adult",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "คนสบตาคนสุดท้าย",
      "en": "Last Eye Contact"
    },
    "prompt": {
      "th": "คนที่สบตาคนหมุนเป็นคนสุดท้ายก่อนเปิดการ์ดรับโทษ 1 ช็อต หากไม่มีใครสบตา คนหมุนรับแทน — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The last person to make eye contact with the spinner before the card was revealed takes 1 shot. If nobody did, the spinner takes it. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-SHOT-010",
    "mode": "adult",
    "difficulty": "medium",
    "category": "shot-penalty",
    "label": {
      "th": "เลือกรับสอง",
      "en": "Choose Two"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คนให้รับโทษ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing player to take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-LUCK-001",
    "mode": "adult",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "รอดแบบมีชั้นเชิง",
      "en": "Lucky Escape"
    },
    "prompt": {
      "th": "คนหมุนรอดจากโทษรอบนี้ ไม่มีใครต้องรับช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gets a lucky escape. Nobody takes a shot this round. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-A-M-LUCK-002",
    "mode": "adult",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "หมุนต่ออีกหนึ่ง",
      "en": "One More Spin"
    },
    "prompt": {
      "th": "คนหมุนได้สิทธิ์หมุนวงล้ออีก 1 ครั้งทันที และทำตามผลลัพธ์ใหม่ — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gets one immediate extra spin and completes the new result. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-A-M-LUCK-003",
    "mode": "adult",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "โล่กันสองช็อต",
      "en": "Double Shield"
    },
    "prompt": {
      "th": "คนหมุนได้รับโล่ป้องกันโทษ 1 ครั้ง จากผลลัพธ์ Shot Penalty ครั้งถัดไปที่มีโทษไม่เกิน 2 ช็อต หากไม่เจอผลลัพธ์ดังกล่าวในการหมุนครั้งถัดไป โล่หมดอายุ — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gets one shield against the next Shot Penalty result of up to 2 shots. If the next spin is not a Shot Penalty, the shield expires. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-LUCK-004",
    "mode": "adult",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "เลือกคู่ใจ",
      "en": "Choose Your Partner"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คน แล้วทั้งคู่จับมือกัน 10 วินาที ใครปล่อยมือก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing person. Hold hands for 10 seconds. The first to let go takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-LUCK-005",
    "mode": "adult",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "คำถามเปิดใจ",
      "en": "Open-Heart Question"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนในวง 1 คนให้ตอบคำถาม “อะไรคือสิ่งที่ทำให้คุณรู้สึกใกล้ชิดกับใครสักคน?” ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one person to answer: “What makes you feel truly close to someone?” Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-LUCK-006",
    "mode": "adult",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "ส่งต่อโชคชะตา",
      "en": "Pass the Fate"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คนให้รับโทษแทน 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing person to take 1 shot instead. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-LUCK-007",
    "mode": "adult",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "ป้อนหรือรับช็อต",
      "en": "Feed or Take"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คน แล้วเลือกป้อนขนมหรือเครื่องดื่มให้กัน 1 คำหรือ 1 จิบ หากไม่ทำ รับโทษ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing person and they feed each other one bite or one sip of a snack or drink. Decline the task and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-LUCK-008",
    "mode": "adult",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "ดวงเลือกคำถาม",
      "en": "Fate Picks a Question"
    },
    "prompt": {
      "th": "คนหมุนเลือกหนึ่งข้อให้คนในวงตอบ: “คุณชอบให้คนรักกระซิบอะไร?” หรือ “อะไรทำให้คุณใจเต้นเวลาอยู่ใกล้ใครสักคน?” ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner picks one question for someone to answer: “What would you like a partner to whisper to you?” or “What makes your heart race when someone is close?” Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-M-LUCK-009",
    "mode": "adult",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "คู่หูคนพิเศษ",
      "en": "Special Partner"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คน ทั้งคู่ต้องสบตากัน 10 วินาที แล้วพูดคำชมให้กันคนละ 1 ประโยค ใครทำไม่ครบรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing person. Hold eye contact for 10 seconds, then exchange one compliment each. Anyone who fails takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-M-LUCK-010",
    "mode": "adult",
    "difficulty": "medium",
    "category": "luck-wildcard",
    "label": {
      "th": "โชคชะตาสองช็อต",
      "en": "Double Fate"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 2 ช็อตทันที หรือเลือกคนที่ยินยอม 1 คนให้รับโทษแทน 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner takes 2 shots immediately or chooses one willing person to take the 2-shot penalty instead. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-DUEL-001",
    "mode": "adult",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "จ้องตาระยะประชิด",
      "en": "15-Second Stare"
    },
    "prompt": {
      "th": "เลือกคู่ดวล ยืนสบตากันระยะใกล้ 15 วินาที ห้ามหลบตาหรือหัวเราะ ใครหลุดก่อนรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Choose an opponent and hold close eye contact for 15 seconds. No looking away or laughing. The first to break takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-DUEL-002",
    "mode": "adult",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "คำถามหลังเที่ยงคืน",
      "en": "After-Midnight Question"
    },
    "prompt": {
      "th": "คนหมุนถามคู่ดวลว่า “อะไรคือสิ่งที่คุณอยากลองกับคนรักแต่ยังไม่เคยกล้าพูด?” ตอบภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner asks, “What's something you've wanted to try with a partner but haven't dared to say?” Answer within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-DUEL-003",
    "mode": "adult",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "ทายจุดแพ้ทาง",
      "en": "Guess My Weak Spot"
    },
    "prompt": {
      "th": "คนหมุนให้คู่ดวลทายจุดแพ้ทางของตัวเองจาก 3 ตัวเลือก เช่น คำกระซิบ การจับมือ หรือการสบตา ทายผิดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gives three possible weak spots, such as whispering, hand-holding, or eye contact. The opponent must guess correctly. Get it wrong and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-DUEL-004",
    "mode": "adult",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "คล้องแขนวัดใจ",
      "en": "Linked-Arms Shot"
    },
    "prompt": {
      "th": "เลือกคู่ดวล คล้องแขนกันแล้วยกแก้วชนกัน ทั้งคู่จิบช็อตตามขนาดที่ตกลงกัน คนละ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Choose an opponent, link arms and clink glasses. Each takes one agreed-size shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-DUEL-005",
    "mode": "adult",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "ใกล้อีกนิด",
      "en": "Face-to-Face"
    },
    "prompt": {
      "th": "ยืนประจันหน้ากับคู่ดวลในระยะใกล้ 10 วินาที ห้ามพูด ห้ามหัวเราะ ใครถอยหรือหลุดก่อนรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Stand face-to-face at close range with your opponent for 10 seconds. No talking or laughing. The first to step back or break takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-DUEL-006",
    "mode": "adult",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "กระซิบประโยควัดใจ",
      "en": "The Bold Whisper"
    },
    "prompt": {
      "th": "คนหมุนกระซิบประโยคจีบแบบกล้า ๆ ให้คู่ดวลฟัง 1 ประโยค อีกฝ่ายต้องพูดทวนให้ครบภายใน 5 วินาที ทำไม่ได้รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner whispers one daring flirt line to the opponent. They must repeat it within 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-DUEL-007",
    "mode": "adult",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "เผยสิ่งที่ดึงดูด",
      "en": "What Pulls You In"
    },
    "prompt": {
      "th": "บอกหนึ่งอย่างที่ดึงดูดใจในตัวคู่ดวล พร้อมเหตุผลภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name one thing you find attractive about your opponent and explain why within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-DUEL-008",
    "mode": "adult",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "มือใครสั่นก่อน",
      "en": "Don't Let Go"
    },
    "prompt": {
      "th": "ทั้งคู่จับมือกันและสบตา 15 วินาที ใครปล่อยมือหรือหลบตาก่อนรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Hold hands and maintain eye contact for 15 seconds. The first to let go or look away takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-DUEL-009",
    "mode": "adult",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "ถ้าอยู่กันสองคน",
      "en": "Just Us Two"
    },
    "prompt": {
      "th": "คนหมุนถามคู่ดวลว่า “ถ้าคืนนี้เราอยู่ด้วยกันสองคน คุณจะชวนทำอะไรเป็นอย่างแรก?” ตอบภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner asks, “If it were just the two of us tonight, what would you suggest doing first?” Answer within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-DUEL-010",
    "mode": "adult",
    "difficulty": "high",
    "category": "duel",
    "label": {
      "th": "ชมแบบไม่มีกั๊ก",
      "en": "No-Holding-Back Compliment"
    },
    "prompt": {
      "th": "ผลัดกันพูดคำชมที่กล้าที่สุดให้อีกฝ่ายคนละ 1 ประโยค ห้ามซ้ำและห้ามคิดเกิน 5 วินาที ใครทำไม่ได้รับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Take turns giving each other your boldest compliment. No repeats, and you have 5 seconds to respond. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-REFLEX-001",
    "mode": "adult",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "จุดแพ้ทางสามอย่าง",
      "en": "Three Weak Spots"
    },
    "prompt": {
      "th": "บอก 3 อย่างที่ทำให้คุณใจอ่อนเวลาอยู่ใกล้คนที่ชอบ ภายใน 5 วินาที ตอบไม่ครบรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three things that make you melt around someone you like within 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-REFLEX-002",
    "mode": "adult",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "คำถาม 18+ ห้าวินาที",
      "en": "Five-Second 18+"
    },
    "prompt": {
      "th": "ตอบคำถาม “อะไรทำให้บรรยากาศระหว่างคนสองคนร้อนแรงขึ้น?” ภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Answer: “What makes the chemistry between two people more intense?” within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-REFLEX-003",
    "mode": "adult",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "สเปกที่ซ่อนอยู่",
      "en": "Hidden Type"
    },
    "prompt": {
      "th": "บอก 3 คุณสมบัติของคนที่ทำให้คุณหวั่นไหว โดยห้ามใช้คำว่า “หล่อ” หรือ “สวย” ภายใน 5 วินาที ทำไม่ครบรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three traits that make you feel attracted to someone without saying “handsome” or “beautiful.” You have 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-REFLEX-004",
    "mode": "adult",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "จูบ กอด กระซิบ",
      "en": "Kiss, Hug, Whisper"
    },
    "prompt": {
      "th": "คนหมุนพูดสถานการณ์ 3 แบบ คุณต้องเลือกทันทีว่าจะ “จูบ”, “กอด” หรือ “กระซิบ” ภายใน 2 วินาทีต่อข้อ ตอบช้ารับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gives three scenarios. Choose “kiss,” “hug,” or “whisper” within 2 seconds each time. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-REFLEX-005",
    "mode": "adult",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "เดตที่ไม่อยากให้จบ",
      "en": "Never-Ending Date"
    },
    "prompt": {
      "th": "บอก 3 กิจกรรมที่อยากทำกับคนที่ถูกใจในคืนเดต ภายใน 5 วินาที ห้ามซ้ำ คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Name three things you'd love to do with someone you're attracted to on a date night within 5 seconds. No repeats. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-REFLEX-006",
    "mode": "adult",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "คำถามเรื่องสัมผัส",
      "en": "What's Your Love Language?"
    },
    "prompt": {
      "th": "ตอบทันทีว่าคุณชอบการแสดงความรักแบบไหนที่สุด: จับมือ กอด กระซิบ หรือคำชม ไม่ตอบภายใน 3 วินาทีรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Choose your favourite expression of affection: hand-holding, hugging, whispering, or compliments. Answer within 3 seconds or take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-REFLEX-007",
    "mode": "adult",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "เรื่องที่ไม่ค่อยกล้าบอก",
      "en": "Something I Rarely Admit"
    },
    "prompt": {
      "th": "บอกหนึ่งเรื่องเกี่ยวกับความรักหรือความใกล้ชิดที่คุณไม่ค่อยกล้าพูดภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Share one thing about romance or intimacy you rarely admit within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-REFLEX-008",
    "mode": "adult",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "ถ้าเขากระซิบมา",
      "en": "What Would You Say?"
    },
    "prompt": {
      "th": "เติมประโยค “ถ้ามีคนที่ฉันชอบกระซิบว่า...” ให้จบภายใน 5 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Complete the sentence, “If someone I liked whispered...” within 5 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-REFLEX-009",
    "mode": "adult",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "เคยแอบคิดไหม",
      "en": "Have You Ever?"
    },
    "prompt": {
      "th": "ตอบทันทีว่าเคยจินตนาการถึงการเดตกับคนที่อยู่ในวงหรือไม่ ถ้าเคยให้บอกหนึ่งเหตุผลภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Answer immediately: Have you ever imagined dating someone in this group? If yes, give one reason within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-REFLEX-010",
    "mode": "adult",
    "difficulty": "high",
    "category": "quick-reflex",
    "label": {
      "th": "เลือกความรู้สึก",
      "en": "Pick Your Chemistry"
    },
    "prompt": {
      "th": "เลือกหนึ่งอย่างที่ทำให้ใจเต้นแรงที่สุด: สบตาใกล้ ๆ กระซิบข้างหู จับมือ หรือถูกชมตรง ๆ ตอบภายใน 3 วินาที ไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Pick what makes your heart race most: close eye contact, a whisper near your ear, holding hands, or a direct compliment. Answer within 3 seconds or take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-CHAOS-001",
    "mode": "adult",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามหลบสายตา",
      "en": "Eyes on the Spinner"
    },
    "prompt": {
      "th": "ทุกคนต้องสบตาคนหมุนเป็นเวลา 15 วินาที ใครหลบตาหรือหัวเราะก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone must maintain eye contact with the spinner for 15 seconds. The first to look away or laugh takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-CHAOS-002",
    "mode": "adult",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดคำว่าชอบ",
      "en": "No “I Like You”"
    },
    "prompt": {
      "th": "ทุกคนห้ามพูดคำว่า “ชอบ” เป็นเวลา 15 วินาที ใครหลุดก่อนรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Nobody may say “like” for 15 seconds. The first to slip takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-CHAOS-003",
    "mode": "adult",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามปล่อยมือ",
      "en": "Hands Together"
    },
    "prompt": {
      "th": "ทุกคนต้องวางมือทั้งสองข้างบนโต๊ะเป็นเวลา 15 วินาที ห้ามยกมือหรือเอามือออก ใครทำผิดก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone must keep both hands on the table for 15 seconds. The first to lift or move a hand takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-CHAOS-004",
    "mode": "adult",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "กระซิบทั้งวง",
      "en": "Whisper Only"
    },
    "prompt": {
      "th": "ทุกคนต้องพูดด้วยเสียงกระซิบตลอด 15 วินาที ใครเผลอพูดเสียงปกติก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone must whisper for 15 seconds. The first to speak at normal volume takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-CHAOS-005",
    "mode": "adult",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "คำหวานทุกประโยค",
      "en": "Sweet Talk Only"
    },
    "prompt": {
      "th": "ทุกประโยคที่พูดต้องมีคำชมอยู่ด้วยเป็นเวลา 15 วินาที ใครพูดประโยคที่ไม่มีคำชมรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Every sentence must include a compliment for 15 seconds. The first to forget takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-CHAOS-006",
    "mode": "adult",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามหัวเราะห้ามหลบ",
      "en": "Don't Break"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนหนึ่งคนให้จ้องตาทุกคนทีละคน ทุกคนต้องหน้านิ่งและไม่หลบตา 15 วินาที ใครหลุดก่อนรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one person to make eye contact with everyone in turn. Keep a straight face and don't look away for 15 seconds. The first to break takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-CHAOS-007",
    "mode": "adult",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "เรียกฉันว่าคนโปรด",
      "en": "Call Me Your Favourite"
    },
    "prompt": {
      "th": "ทุกคนต้องเรียกคนหมุนว่า “คนโปรด” เท่านั้นตลอด 15 วินาที ใครเผลอเรียกชื่ออื่นรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone must call the spinner “My Favourite” for 15 seconds. The first to use another name takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-CHAOS-008",
    "mode": "adult",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามพูดคำว่าไม่",
      "en": "No Means No"
    },
    "prompt": {
      "th": "ทุกคนห้ามพูดคำว่า “ไม่” หรือ “No” เป็นเวลา 15 วินาที ใครหลุดก่อนรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Nobody may say “no” for 15 seconds. The first to slip takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-CHAOS-009",
    "mode": "adult",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "หัวใจตามคำสั่ง",
      "en": "Heart on Command"
    },
    "prompt": {
      "th": "เมื่อคนหมุนพูดคำว่า “มองตา” ทุกคนต้องทำมือเป็นรูปหัวใจทันที ใครช้าที่สุดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whenever the spinner says “Look at me,” everyone must make a hand heart immediately. The last to react takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-CHAOS-010",
    "mode": "adult",
    "difficulty": "high",
    "category": "chaos-rule",
    "label": {
      "th": "ห้ามชมซ้ำ",
      "en": "No Repeated Compliments"
    },
    "prompt": {
      "th": "ทุกคนต้องพูดคำชมคนละหนึ่งคำ โดยห้ามซ้ำกับคนก่อนหน้า ใครคิดไม่ทันภายใน 3 วินาทีหรือพูดซ้ำรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone must give one compliment without repeating the previous person's word. Hesitate for 3 seconds or repeat one and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-NEIGHBOR-001",
    "mode": "adult",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "มือบนเอว",
      "en": "Hand on the Waist"
    },
    "prompt": {
      "th": "วางมือบนเอวคนข้าง ๆ 5 วินาที พร้อมสบตากัน ใครหลบตาหรือหัวเราะก่อนรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Place a hand on your neighbor's waist for 5 seconds while maintaining eye contact. The first to look away or laugh takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-NEIGHBOR-002",
    "mode": "adult",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "ลูบผมชวนใจเต้น",
      "en": "Heart-Racing Hair Touch"
    },
    "prompt": {
      "th": "ลูบผมคนข้าง ๆ เบา ๆ 1 ครั้ง แล้วพูดคำชมตรง ๆ 1 ประโยคภายใน 5 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Gently stroke your neighbor's hair once and give one direct compliment within 5 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-NEIGHBOR-003",
    "mode": "adult",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "จับมือจ้องตา",
      "en": "Hold Me Close"
    },
    "prompt": {
      "th": "จับมือคนข้าง ๆ แล้วจ้องตากัน 15 วินาที ใครปล่อยมือหรือหลบตาก่อนรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Hold your neighbor's hand and maintain eye contact for 15 seconds. The first to let go or look away takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-NEIGHBOR-004",
    "mode": "adult",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "กระซิบความในใจ",
      "en": "Whisper Your Thoughts"
    },
    "prompt": {
      "th": "กระซิบข้างหูคนข้าง ๆ ว่า “มีอะไรบางอย่างในตัวคุณที่ทำให้ฉันใจเต้น” แล้วให้อีกฝ่ายตอบกลับภายใน 5 วินาที ไม่ตอบรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Whisper, “There's something about you that makes my heart race.” Your neighbor must respond within 5 seconds. Refuse or fail to answer and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-NEIGHBOR-005",
    "mode": "adult",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "ป้อนคำที่เลือก",
      "en": "Feed Me a Bite"
    },
    "prompt": {
      "th": "เลือกขนมหรือเครื่องดื่มที่มีอยู่ แล้วป้อนให้คนข้าง ๆ 1 คำหรือ 1 จิบ จากนั้นสลับให้อีกฝ่ายป้อนกลับ — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Choose an available snack or drink and feed your neighbor one bite or one sip, then switch. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-A-H-NEIGHBOR-006",
    "mode": "adult",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "มือบนไหล่บอกความรู้สึก",
      "en": "Shoulder and a Confession"
    },
    "prompt": {
      "th": "วางมือบนไหล่คนข้าง ๆ แล้วบอกหนึ่งอย่างที่ทำให้คุณรู้สึกดึงดูดใจในตัวเขา ภายใน 5 วินาที คิดไม่ทันรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Place a hand on your neighbor's shoulder and say one thing you find attractive about them within 5 seconds. Hesitate and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-NEIGHBOR-007",
    "mode": "adult",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "คล้องแขนช็อตวัดใจ",
      "en": "Linked-Arms Challenge"
    },
    "prompt": {
      "th": "คล้องแขนกับคนข้าง ๆ ชนแก้วแล้วจิบช็อตคนละ 1 ช็อตตามขนาดที่ตกลงกัน — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Link arms with your neighbor, clink glasses, and each take one agreed-size shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-NEIGHBOR-008",
    "mode": "adult",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "ทายจุดอ่อนไหว",
      "en": "Guess Their Weak Spot"
    },
    "prompt": {
      "th": "ทายสิ่งที่ทำให้คนข้าง ๆ ใจอ่อนที่สุดจาก 3 ตัวเลือก ได้แก่ คำกระซิบ การสัมผัส หรือคำชม ทายผิดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Guess what makes your neighbor melt most: whispering, touch, or compliments. Guess wrong and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-NEIGHBOR-009",
    "mode": "adult",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "บอกความลับหนึ่งข้อ",
      "en": "One Honest Secret"
    },
    "prompt": {
      "th": "บอกคนข้าง ๆ หนึ่งเรื่องที่คุณไม่ค่อยกล้าบอกใครเกี่ยวกับความรักหรือความใกล้ชิดภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Tell your neighbor one thing you rarely admit about romance or intimacy within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-NEIGHBOR-010",
    "mode": "adult",
    "difficulty": "high",
    "category": "neighbor-challenge",
    "label": {
      "th": "จ้องตาแล้วบอกชอบ",
      "en": "Look at Me and Say It"
    },
    "prompt": {
      "th": "จับมือคนข้าง ๆ จ้องตากัน แล้วพูดว่า “คุณมีเสน่ห์กว่าที่คิด” ให้ชัดเจนภายใน 5 วินาที ทำไม่ครบรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Hold your neighbor's hand, look them in the eye, and clearly say, “You're more charming than I expected,” within 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-SHOT-001",
    "mode": "adult",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "เจ้าของวงล้อสองช็อต",
      "en": "Spinner's Double"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-SHOT-002",
    "mode": "adult",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คนซ้ายสองช็อต",
      "en": "Left Neighbor's Double"
    },
    "prompt": {
      "th": "คนที่นั่งทางซ้ายของคนหมุนรับโทษ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The person sitting to the spinner's left takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-SHOT-003",
    "mode": "adult",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คนขวารับไป",
      "en": "Right Neighbor's Shot"
    },
    "prompt": {
      "th": "คนที่นั่งทางขวาของคนหมุนรับโทษ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The person sitting to the spinner's right takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-SHOT-004",
    "mode": "adult",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "เลือกคนรับสอง",
      "en": "Pick the Double"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คน รับโทษ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing person to take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-SHOT-005",
    "mode": "adult",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คู่ดวลช็อตคู่",
      "en": "Two-Person Penalty"
    },
    "prompt": {
      "th": "คนหมุนเลือกคู่ดวล 1 คน ทั้งสองคนรับโทษคนละ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one opponent. Both take 2 shots each. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-SHOT-006",
    "mode": "adult",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "ทั้งวงรับไป",
      "en": "Everyone's Penalty"
    },
    "prompt": {
      "th": "ทุกคนในวงรับโทษคนละ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone in the group takes 1 shot each. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-SHOT-007",
    "mode": "adult",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คนหลบตารับสอง",
      "en": "The First to Look Away"
    },
    "prompt": {
      "th": "ทุกคนสบตาคนหมุนพร้อมกัน คนแรกที่หลบตารับโทษ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "Everyone makes eye contact with the spinner. The first to look away takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-SHOT-008",
    "mode": "adult",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คนตอบไม่ทัน",
      "en": "Too Slow to Answer"
    },
    "prompt": {
      "th": "คนหมุนถามคำถามสั้น ๆ หนึ่งข้อ ทุกคนตอบพร้อมกัน คนที่ตอบเป็นคนสุดท้ายรับโทษ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner asks one quick question. Everyone answers at once. The last person to answer takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-SHOT-009",
    "mode": "adult",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "คนเขินรับไป",
      "en": "Blush Penalty"
    },
    "prompt": {
      "th": "คนที่หัวเราะหรือหลบตาเป็นคนแรกหลังเปิดการ์ดรับโทษ 1 ช็อต หากไม่มีใครแสดงอาการ คนหมุนรับแทน — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The first person to laugh or look away after the card is revealed takes 1 shot. If nobody reacts, the spinner takes it. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-SHOT-010",
    "mode": "adult",
    "difficulty": "high",
    "category": "shot-penalty",
    "label": {
      "th": "ชะตาสองช็อต",
      "en": "Double Fate"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 2 ช็อต หรือเลือกคนที่ยินยอม 1 คนรับโทษแทน 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner takes 2 shots or chooses one willing person to take the 2-shot penalty instead. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-LUCK-001",
    "mode": "adult",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "รอดแบบเหนือชั้น",
      "en": "Lucky Escape"
    },
    "prompt": {
      "th": "คนหมุนรอดจากบทลงโทษรอบนี้ ไม่มีใครต้องรับช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner escapes the penalty this round. Nobody takes a shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-A-H-LUCK-002",
    "mode": "adult",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "หมุนชี้ชะตา",
      "en": "Fate Re-Spin"
    },
    "prompt": {
      "th": "คนหมุนได้สิทธิ์หมุนวงล้อใหม่ทันที ผลใหม่ใช้แทนผลลัพธ์ใบนี้ — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gets an immediate re-spin. The new result replaces this card. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 0
  },
  {
    "id": "G1-A-H-LUCK-003",
    "mode": "adult",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "โล่กันสองช็อต",
      "en": "Double Shield"
    },
    "prompt": {
      "th": "คนหมุนได้รับโล่ป้องกันโทษ 1 ครั้ง จากผลลัพธ์ Shot Penalty ครั้งถัดไปที่มีโทษไม่เกิน 2 ช็อต หากหมุนครั้งถัดไปไม่ใช่ Shot Penalty โล่หมดอายุ — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner gets one shield against the next Shot Penalty result of up to 2 shots. If the next spin is not a Shot Penalty, the shield expires. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-LUCK-004",
    "mode": "adult",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "เลือกคู่ประจันหน้า",
      "en": "Pick Your Face-Off"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คน แล้วทั้งคู่จ้องตากัน 15 วินาที ใครหลบตาหรือหัวเราะก่อนรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing person. Hold eye contact for 15 seconds. The first to look away or laugh takes 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-LUCK-005",
    "mode": "adult",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "คำถามไม่มีกั๊ก",
      "en": "No-Filter Question"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนในวง 1 คนถามว่า “อะไรคือสิ่งที่คุณกล้าทำกับคนที่คุณชอบ แต่ไม่กล้าพูดต่อหน้าคนอื่น?” ตอบภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner asks one person, “What's something you'd dare to do with someone you like but wouldn't admit in front of others?” Answer within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-LUCK-006",
    "mode": "adult",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "เจ้ามือเลือกสองคน",
      "en": "Dealer Picks Two"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 2 คน ให้แข่งกันพูดคำชมที่กล้าที่สุด คนที่คิดไม่ทันหรือไม่กล้าพูดรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses two willing people to compete by giving their boldest compliments. Anyone who hesitates or won't say one takes 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-LUCK-007",
    "mode": "adult",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "คล้องแขนส่งช็อต",
      "en": "Linked-Arms Fate"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คน คล้องแขนชนแก้วแล้วจิบช็อตคนละ 1 ช็อตตามขนาดที่ตกลงกัน — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing person. Link arms, clink glasses, and each take one agreed-size shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-LUCK-008",
    "mode": "adult",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "เปิดไพ่จุดแพ้ทาง",
      "en": "Reveal Your Weak Spot"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนในวง 1 คน ให้บอกจุดแพ้ทางเรื่องความรักหนึ่งอย่างภายใน 5 วินาที ไม่ตอบรับ 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one person to reveal one romantic weak spot within 5 seconds. Refuse or fail to answer and take 2 shots. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  },
  {
    "id": "G1-A-H-LUCK-009",
    "mode": "adult",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "ภารกิจสัมผัสวัดใจ",
      "en": "Heart-Racing Touch"
    },
    "prompt": {
      "th": "คนหมุนเลือกคนที่ยินยอม 1 คน แล้วเลือกหนึ่งอย่าง: จับมือ ลูบผม หรือวางมือบนไหล่ 5 วินาที ทำภารกิจไม่สำเร็จรับ 1 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner chooses one willing person and picks one action: hold hands, gently stroke their hair, or place a hand on their shoulder for 5 seconds. Fail and take 1 shot. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 1
  },
  {
    "id": "G1-A-H-LUCK-010",
    "mode": "adult",
    "difficulty": "high",
    "category": "luck-wildcard",
    "label": {
      "th": "ช็อตปิดท้าย",
      "en": "Final Double"
    },
    "prompt": {
      "th": "คนหมุนรับโทษ 2 ช็อตทันที หรือเลือกคนที่ยินยอม 1 คนรับโทษแทน 2 ช็อต — ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที",
      "en": "The spinner takes 2 shots immediately or chooses one willing person to take the 2-shot penalty instead. — Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."
    },
    "penaltyShots": 2
  }
] satisfies RandomWheelOutcome[];

const EXPECTED_DIFFICULTIES: Difficulty[] = ["basic", "medium", "high"];
const EXPECTED_MODES: RandomWheelMode[] = ["general", "adult"];
const REQUIRED_ADULT_CONSENT_TH = "ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที";
const REQUIRED_ADULT_CONSENT_EN = "Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately.";

export function validateRandomWheelContent(
  content: readonly RandomWheelOutcome[] = RANDOM_WHEEL_CONTENT
): void {
  const expectedPackSize = 60;
  const expectedCategoryCount = 10;
  const ids = new Set<string>();

  if (content.length !== 360) {
    throw new Error(`G1 content registry must contain 360 records; found ${content.length}.`);
  }

  for (const record of content) {
    if (ids.has(record.id)) {
      throw new Error(`Duplicate G1 content ID: ${record.id}`);
    }
    ids.add(record.id);

    if (!record.label.th.trim() || !record.label.en.trim()
      || !record.prompt.th.trim() || !record.prompt.en.trim()) {
      throw new Error(`G1 record is missing a Thai or English field: ${record.id}`);
    }

    if (record.penaltyShots !== 0 && record.penaltyShots !== 1 && record.penaltyShots !== 2) {
      throw new Error(`Invalid shot allowance in G1 record: ${record.id}`);
    }

    if (record.mode === "adult") {
      if (!record.prompt.th.includes(REQUIRED_ADULT_CONSENT_TH)
        || !record.prompt.en.includes(REQUIRED_ADULT_CONSENT_EN)) {
        throw new Error(`Adult G1 record is missing its per-card consent footer: ${record.id}`);
      }
    }
  }

  for (const mode of EXPECTED_MODES) {
    for (const difficulty of EXPECTED_DIFFICULTIES) {
      const pack = content.filter((item) => item.mode === mode && item.difficulty === difficulty);
      if (pack.length !== expectedPackSize) {
        throw new Error(`G1 ${mode}/${difficulty} pack must contain 60 records; found ${pack.length}.`);
      }

      for (const category of RANDOM_WHEEL_CATEGORIES) {
        const categoryCount = pack.filter((item) => item.category === category.id).length;
        if (categoryCount !== expectedCategoryCount) {
          throw new Error(
            `G1 ${mode}/${difficulty}/${category.id} must contain 10 records; found ${categoryCount}.`
          );
        }
      }
    }
  }
}

validateRandomWheelContent();

export function getRandomWheelPool(
  mode: RandomWheelMode,
  difficulty: Difficulty,
  category?: RandomWheelCategory
): RandomWheelOutcome[] {
  return RANDOM_WHEEL_CONTENT.filter((outcome) =>
    outcome.mode === mode
    && outcome.difficulty === difficulty
    && (category === undefined || outcome.category === category)
  );
}
