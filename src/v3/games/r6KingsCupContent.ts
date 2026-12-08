import type { Difficulty, LocalizedText } from "../model";
import type { R6Archetype, R6CardSnapshot, R6Mode, R6Rank, R6Suit } from "./r6KingsCupTypes";
import { R6_SUITS } from "./r6KingsCupTypes";

export const R6_CONTENT_PACK_VERSION = 2;

type R6CardText = {
  archetype: R6Archetype;
  title: LocalizedText;
  instruction: LocalizedText;
  consentNote?: LocalizedText;
  finalChallenge?: LocalizedText;
};

type RawPack = {
  id: string;
  mode: R6Mode;
  difficulty: Difficulty;
  prompts: Record<"2" | "3" | "5" | "6" | "9" | "10", R6CardText[]>;
  finalChallenge: LocalizedText;
};

const adultConsentNote: LocalizedText = {
  th: "ทุกคนที่ร่วมกิจกรรมต้องยินยอมอย่างชัดเจนก่อนเริ่ม และถอนความยินยอมได้ทุกเมื่อ หากมีใครไม่แน่ใจหรือบอกให้หยุด ต้องหยุดทันที",
  en: "Everyone involved must affirmatively agree before it starts and may withdraw consent at any time. Stop immediately if anyone is unsure or says stop."
};

const adultClothingConsentNote: LocalizedText = {
  th: "ทุกคนที่ร่วมกิจกรรมต้องยินยอมอย่างชัดเจนก่อนเริ่ม และถอนความยินยอมได้ทุกเมื่อ หากมีใครไม่แน่ใจหรือบอกให้หยุด ต้องหยุดทันที ห้ามถอดชุดชั้นในหรือเปิดเผยร่างกายในที่สาธารณะ",
  en: "Everyone involved must affirmatively agree before it starts and may withdraw consent at any time. Stop immediately if anyone is unsure or says stop. Underwear removal and public exposure are not allowed."
};

const coreTitles: Record<string, LocalizedText> = {
  A: { th: "Waterfall", en: "Waterfall" },
  "4": { th: "Floor", en: "Floor" },
  "7": { th: "Heaven", en: "Heaven" },
  "8": { th: "Mate", en: "Mate" },
  J: { th: "Rule", en: "Rule" },
  Q: { th: "Question Master", en: "Question Master" },
  K: { th: "King's Cup", en: "King's Cup" }
};

function coreContent(mode: R6Mode, difficulty: Difficulty, finalChallenge: LocalizedText): Record<"A" | "4" | "7" | "8" | "J" | "Q" | "K", R6CardText> {
  const adult = mode === "adult";
  const intensity = difficulty === "high" ? 3 : difficulty === "medium" ? 2 : 1;
  const mateInstruction: LocalizedText = adult
    ? difficulty === "basic"
      ? { th: "จับคู่เล่นชั่วคราว แล้วกระซิบมุกจีบข้างหูคู่เล่นหนึ่งประโยค", en: "Pair up temporarily and whisper one flirty line by your partner's ear." }
      : difficulty === "medium"
        ? { th: "นั่งตักคู่เล่น 10 วินาที", en: "Sit on your temporary partner's lap for 10 seconds." }
        : { th: "จูบไล่จากซอกคอถึงไหปลาร้าของคู่เล่น 5 วินาที", en: "Kiss your temporary partner from the neck to the collarbone for 5 seconds." }
    : difficulty === "basic"
      ? { th: "จับคู่เล่นชั่วคราว แล้วตั้งชื่อคู่หนึ่งชื่อ", en: "Pair up temporarily and invent a name for your duo." }
      : difficulty === "medium"
        ? { th: "จับคู่เล่นชั่วคราว แล้วคิดชื่อคู่หูสุดป่วนหนึ่งชื่อ", en: "Pair up temporarily and invent a name for your chaotic duo." }
        : { th: "จับคู่เล่นชั่วคราว แล้วเล่าเรื่องพลาดที่ขำที่สุดให้กันฟัง", en: "Pair up temporarily and share your funniest mistake with each other." };
  const ruleInstruction: LocalizedText = adult
    ? difficulty === "high"
      ? { th: "ตั้งกฎ 18+ หนึ่งข้อแบบกล้า ๆ ใช้ถึง J ใบถัดไป", en: "Create one daring 18+ rule that lasts until the next Jack." }
      : { th: "ตั้งกฎ 18+ หนึ่งข้อ ใช้ถึง J ใบถัดไป", en: "Create one 18+ rule that lasts until the next Jack." }
    : difficulty === "basic"
      ? { th: "ตั้งกฎขำ ๆ หนึ่งข้อ ใช้ถึง J ใบถัดไป", en: "Create one funny rule that lasts until the next Jack." }
      : difficulty === "medium"
        ? { th: "ตั้งกฎสั้น ๆ หนึ่งข้อ ใช้ถึง J ใบถัดไป", en: "Create one short rule that lasts until the next Jack." }
        : { th: "ตั้งกฎวงหนึ่งข้อ ใช้ถึง J ใบถัดไป", en: "Set one group rule that lasts until the next Jack." };
  const questionInstruction: LocalizedText = adult
    ? difficulty === "basic"
      ? { th: "ถามเรื่องสเปก ความชอบ หรือประสบการณ์รักหนึ่งข้อ", en: "Ask one question about adult preferences, attraction or relationship experiences." }
      : difficulty === "medium"
        ? { th: "ถามเรื่องความชอบบนเตียง Sexting หรือขอบเขตความใกล้ชิดหนึ่งข้อ", en: "Ask one question about bedroom preferences, sexting or intimacy boundaries." }
        : { th: "ถามตรง ๆ ว่าท่าไหนทำให้ถึงจุดสุดยอดเร็วที่สุด หรือมีแฟนตาซีลับอะไรที่อยากลอง", en: "Ask directly which position gets you to orgasm fastest or what secret fantasy you want to try." }
    : difficulty === "basic"
      ? { th: "ตั้งคำถามสั้น ๆ ให้ทั้งวงตอบ", en: "Ask the whole group one short question." }
      : difficulty === "medium"
        ? { th: "ตั้งคำถามชวนคิดหนึ่งข้อให้ทั้งวง", en: "Ask the group one thought-provoking question." }
        : { th: "ถามคำถามชวนคิดแบบตรง ๆ ให้ทั้งวง", en: "Ask the whole group one direct, thought-provoking question." };
  return {
    A: {
      archetype: "waterfall",
      title: coreTitles.A,
      instruction: { th: "ยกแก้วพร้อมกัน ใครเลือกดื่มจิบเล็กน้อยได้หนึ่งจิบ", en: "Raise your drinks together. Anyone choosing to drink may take one small sip." }
    },
    "4": {
      archetype: "floor",
      title: coreTitles["4"],
      instruction: { th: "ชี้พื้นหรือแตะพื้นจากที่นั่ง", en: "Point to or touch the floor from your seat." }
    },
    "7": {
      archetype: "heaven",
      title: coreTitles["7"],
      instruction: { th: "ชูมือเหนือศีรษะค้างไว้ " + (intensity + 1) + " วินาที", en: "Raise a hand overhead and hold it for " + (intensity + 1) + " seconds." }
    },
    "8": {
      archetype: "mate",
      title: coreTitles["8"],
      instruction: mateInstruction,
      consentNote: adult && difficulty !== "basic" ? adultConsentNote : undefined
    },
    J: {
      archetype: "rule",
      title: coreTitles.J,
      instruction: ruleInstruction
    },
    Q: {
      archetype: "question-master",
      title: coreTitles.Q,
      instruction: questionInstruction
    },
    K: {
      archetype: "kings-cup",
      title: coreTitles.K,
      instruction: { th: "เพิ่มตัวนับ King หนึ่งใบ", en: "Add one King to the counter." },
      finalChallenge
    }
  };
}

const rawPacks: RawPack[] = [
  {
    id: "r6-general-basic", mode: "general", difficulty: "basic",
    finalChallenge: { th: "ทุกคนพูดคำเดียวแทนความทรงจำของวงคืนนี้", en: "Everyone shares one word that captures tonight's memory." },
    prompts: {
      "2": [
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "เพลงไหนที่เปิดเมื่อไรก็ร้องตามได้ทันที?", en: "What song can you sing along to as soon as it starts?" } },
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "เมนูไหนที่กินได้ทุกวันโดยไม่เบื่อ?", en: "What food could you eat every day without getting bored?" } },
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "ตอนเด็กเคยเชื่อเรื่องอะไรแบบจริงจัง?", en: "What did you seriously believe when you were a child?" } },
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "วันหยุดในฝันอยากใช้เวลาทำอะไร?", en: "How would you spend your ideal day off?" } }
      ],
      "3": [
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "ทำหน้าตกใจสุดชีวิต 3 วินาที", en: "Make your most dramatic shocked face for 3 seconds." } },
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "พูดชื่อเต็มตัวเองเหมือนประกาศรางวัล", en: "Announce your full name like you're receiving an award." } },
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "ทำเสียงนกหนึ่งเสียงให้เหมือนที่สุด", en: "Make your best imitation of a bird call." } },
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "ทำท่าดีใจเหมือนได้รางวัลใหญ่ 3 วินาที", en: "Celebrate like you just won a huge prize for 3 seconds." } }
      ],
      "5": [
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "บอกชื่อผลไม้คนละหนึ่งอย่าง ห้ามซ้ำกัน", en: "Name one fruit each without repeating an answer." } },
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "ไล่ชื่อจังหวัดริมทะเลคนละหนึ่งแห่ง", en: "Take turns naming a coastal province." } },
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "บอกชื่อสัตว์ที่อยู่ในน้ำคนละหนึ่งชนิด", en: "Name one animal that lives in water." } },
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "ไล่ชื่อเมนูเส้นคนละหนึ่งเมนู", en: "Take turns naming a noodle dish." } }
      ],
      "6": [
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "ทะเลหรือภูเขา? เลือกหนึ่งอย่าง", en: "Beach or mountains? Pick one." } },
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "ตื่นเช้าหรือนอนดึก? เลือกหนึ่งอย่าง", en: "Early bird or night owl? Pick one." } },
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "ชาเย็นหรือกาแฟ? เลือกหนึ่งอย่าง", en: "Iced tea or coffee? Pick one." } },
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "เที่ยวแบบลุยหรือเที่ยวแบบพักผ่อน? เลือกหนึ่งอย่าง", en: "Adventure trip or relaxing getaway? Pick one." } }
      ],
      "9": [
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “ทะเล” คนละหนึ่งคำ ห้ามซ้ำ", en: "Starting with “ocean,” add one related word each without repeating." } },
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “วันหยุด” คนละหนึ่งคำ", en: "Build a word chain starting with “day off.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “ของกิน” คนละหนึ่งคำ", en: "Build a word chain starting with “snacks.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “เสียงเพลง” คนละหนึ่งคำ", en: "Build a word chain starting with “music.”" } }
      ],
      "10": [
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "ทุกคนทำเสียงสัตว์คนละแบบพร้อมกัน 3 วินาที", en: "Everyone makes a different animal sound at the same time for 3 seconds." } },
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "ทุกคนยิ้มกว้างพร้อมกัน 5 วินาที", en: "Everyone gives their biggest smile for 5 seconds." } },
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "ทุกคนพูดคำว่า “ไชโย” พร้อมกันสามครั้ง", en: "Everyone says “cheers” together three times." } },
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "ทุกคนทำท่าหัวใจด้วยมือพร้อมกัน", en: "Everyone makes a heart shape with their hands." } }
      ]
    }
  },
  {
    id: "r6-general-medium", mode: "general", difficulty: "medium",
    finalChallenge: { th: "ทุกคนเล่าเรื่องหนึ่งอย่างที่อยากทำร่วมกันในทริปหน้า", en: "Everyone names one thing they'd like the group to do on its next trip." },
    prompts: {
      "2": [
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "เรื่องเปิ่นที่สุดที่เล่าแล้วตอนนี้ยังขำตัวเองคือเรื่องอะไร?", en: "What is your most ridiculous mishap that still makes you laugh?" } },
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "เคยแอบชอบใครแล้วเก็บอาการไม่อยู่ตอนไหน?", en: "When did you have a crush and fail to hide it?" } },
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "คำโกหกเล็ก ๆ ที่เคยใช้เอาตัวรอดคืออะไร?", en: "What's a small lie you once used to get out of a situation?" } },
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "ถ้าย้อนกลับไปแก้เรื่องหนึ่งในวัยเรียน จะเลือกเรื่องอะไร?", en: "What one school-era moment would you change if you could?" } }
      ],
      "3": [
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "เลียนแบบพิธีกรรายการโปรด 5 วินาที", en: "Imitate your favorite TV host for 5 seconds." } },
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "พูดประโยคธรรมดาเหมือนกำลังพากย์หนังแอ็กชัน", en: "Say an ordinary sentence like you're narrating an action movie." } },
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "ทำท่าเต้นท่อนฮุกเพลงที่ชอบ 5 วินาที", en: "Do the chorus dance from a favorite song for 5 seconds." } },
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "ขายปากกาที่อยู่ใกล้ตัวให้เหมือนโฆษณาทีวี", en: "Sell a nearby pen like a television commercial." } }
      ],
      "5": [
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "ไล่ชื่อเมนูอาหารที่กินตอนดึก คนละหนึ่งอย่าง ห้ามซ้ำ", en: "Take turns naming late-night foods, one each with no repeats." } },
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "บอกชื่อเพลงที่มีชื่อสีอยู่ในเพลง คนละหนึ่งเพลง", en: "Name songs that have a color in the title." } },
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "ไล่ชื่อข้ออ้างเวลามาสาย คนละหนึ่งข้อ", en: "Take turns naming excuses for being late." } },
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "บอกชื่อสิ่งของที่มักลืมพกเวลาออกจากบ้าน", en: "Name things people often forget to bring when leaving home." } }
      ],
      "6": [
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "เที่ยวแบบวางแผนทุกนาที หรือออกเดินทางแบบไม่รู้จุดหมาย?", en: "A trip planned down to every minute, or a spontaneous trip with no set destination?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "ได้หยุดงานเพิ่มหนึ่งวัน หรือได้เงินพิเศษหนึ่งวัน?", en: "An extra day off or an extra day's pay?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "อ่านใจคนได้ หรือหายตัวได้?", en: "Read minds or become invisible?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "กินของโปรดได้ทุกวัน หรือได้เที่ยวฟรีปีละครั้ง?", en: "Eat your favorite food every day or get one free trip each year?" } }
      ],
      "9": [
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “วันหยุด” ให้เป็นเรื่องสั้นทีละคำ", en: "Build a tiny story one word at a time, starting with “day off.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “ความลับ” ให้เป็นประโยคขำ ๆ", en: "Turn the word “secret” into a funny sentence, one word at a time." } },
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “วันเงินเดือนออก” คนละหนึ่งคำ", en: "Build a word chain starting with “payday.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “ทริปในฝัน” คนละหนึ่งคำ", en: "Build a word chain starting with “dream trip.”" } }
      ],
      "10": [
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "ทุกคนเล่าเรื่องดี ๆ ที่เกิดขึ้นในสัปดาห์นี้คนละหนึ่งประโยค", en: "Everyone shares one sentence about something good that happened this week." } },
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "ทุกคนทำท่าประจำตัวของตัวเองพร้อมกัน", en: "Everyone performs their signature pose at the same time." } },
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "แต่งชื่อวงดนตรีให้กลุ่มนี้ภายใน 10 วินาที", en: "Invent a band name for this group in 10 seconds." } },
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "ทุกคนเลียนแบบเสียงเอฟเฟกต์หนังคนละหนึ่งเสียง", en: "Everyone imitates one movie sound effect." } }
      ]
    }
  },
  {
    id: "r6-general-high", mode: "general", difficulty: "high",
    finalChallenge: { th: "ทุกคนพูดคำชมจริงใจให้วงคนละหนึ่งประโยค", en: "Everyone gives the group one sincere compliment." },
    prompts: {
      "2": [
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "มีเรื่องฮาที่เคยปิดไว้เพราะกลัวโดนแซว แต่ตอนนี้เล่าได้ไหม?", en: "Is there a funny story you once kept quiet because you feared being teased, but can share now?" } },
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "เคยทำเรื่องกล้า ๆ อะไรเพื่อให้ใครสักคนประทับใจ?", en: "What's the boldest thing you've done to impress someone?" } },
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "มีความฝันอะไรที่ไม่ค่อยกล้าบอกใคร?", en: "What's a dream you rarely tell anyone about?" } },
        { archetype: "secret-question", title: { th: "คำถามลับ", en: "Secret Question" }, instruction: { th: "เรื่องไหนที่เคยคิดว่าไม่มีวันทำ แต่สุดท้ายก็ทำจนได้?", en: "What did you once swear you'd never do but eventually did?" } }
      ],
      "3": [
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "ขายของธรรมดาหนึ่งชิ้นให้เหมือนเป็นของล้ำค่าระดับโลก 10 วินาที", en: "Sell an ordinary object as if it were a priceless world-class treasure for 10 seconds." } },
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "พูดประโยค “ฉันทำได้” ให้ครบ 3 อารมณ์", en: "Say “I can do this” in three completely different emotions." } },
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "ทำท่าเดินแฟชั่นโชว์ 5 วินาทีโดยไม่ต้องลุกจากที่", en: "Do a 5-second runway walk using only your upper body." } },
        { archetype: "quick-dare", title: { th: "คำท้าไว", en: "Quick Dare" }, instruction: { th: "เล่าเรื่องธรรมดาให้เหมือนข่าวด่วนระดับประเทศ", en: "Report an ordinary event like breaking national news." } }
      ],
      "5": [
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "ไล่ชื่อข้ออ้างตลก ๆ ที่คนใช้หนีงานบ้าน ห้ามซ้ำ", en: "Name funny excuses people use to dodge chores, with no repeats." } },
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "บอกชื่อสิ่งที่คนชอบอวดบนโซเชียล คนละหนึ่งอย่าง", en: "Name one thing people love to show off on social media." } },
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "ไล่ชื่อเหตุผลที่ทำให้คนตกหลุมรัก คนละหนึ่งข้อ", en: "Take turns naming reasons people fall in love." } },
        { archetype: "categories", title: { th: "หมวดหมู่", en: "Categories" }, instruction: { th: "บอกชื่อเรื่องที่คนมักเก็บเป็นความลับในกลุ่มเพื่อน", en: "Name things friends often keep secret from one another." } }
      ],
      "6": [
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "ยอมร้องคาราโอเกะคนเดียว หรือเต้นคนเดียวกลางวง?", en: "Sing karaoke solo or dance solo in the middle of the group?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "ยอมให้เพื่อนเลือกชุดหนึ่งวัน หรือให้เพื่อนเลือกทรงผมหนึ่งเดือน?", en: "Let a friend choose your outfit for a day or your hairstyle for a month?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "ยอมพูดความจริงทุกเรื่องหนึ่งวัน หรือห้ามพูดหนึ่งวัน?", en: "Tell the truth about everything for a day or stay completely silent for a day?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้าง", en: "This or That" }, instruction: { th: "ยอมขึ้นเวทีร้องเพลงสด หรือพูดสุนทรพจน์ต่อหน้าคนร้อยคน?", en: "Sing live on stage or give a speech to a hundred people?" } }
      ],
      "9": [
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “ความลับ” ให้กลายเป็นเรื่องตลกทีละคำ", en: "Turn the word “secret” into a funny story, one word at a time." } },
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “ความกล้า” ให้เป็นประโยคเดียว", en: "Build one sentence starting with “courage.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “คืนที่จำไม่ลืม” คนละหนึ่งคำ", en: "Build a word chain starting with “unforgettable night.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำ", en: "Word Chain" }, instruction: { th: "ต่อคำจาก “เรื่องพีค” ให้เป็นพล็อตหนัง", en: "Turn the phrase “plot twist” into a movie plot, one word at a time." } }
      ],
      "10": [
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "ทุกคนโพสท่าเดินพรมแดงพร้อมกัน 5 วินาที", en: "Everyone strikes a red-carpet pose for 5 seconds." } },
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "ทุกคนตั้งฉายาให้ตัวเองหนึ่งชื่อ แล้วแนะนำตัว", en: "Everyone invents a nickname and introduces themselves with it." } },
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "แต่งคำขวัญประจำวงให้ได้ภายใน 15 วินาที", en: "Create a group motto within 15 seconds." } },
        { archetype: "group-challenge", title: { th: "ภารกิจกลุ่ม", en: "Group Challenge" }, instruction: { th: "ทุกคนเล่าเรื่องน่าอายแบบเบา ๆ ที่หัวเราะได้คนละหนึ่งประโยค", en: "Everyone shares one lighthearted embarrassing moment in a single sentence." } }
      ]
    }
  },
  {
    id: "r6-adult-basic", mode: "adult", difficulty: "basic",
    finalChallenge: { th: "แต่ละคนบอกสิ่งหนึ่งที่ทำให้ตัวเองรู้สึกมีเสน่ห์ หรือเลือกผ่านได้", en: "Each person may share one thing that makes them feel attractive, or pass." },
    prompts: {
      "2": [
        { archetype: "secret-question", title: { th: "คำถามผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "จูบแรกแบบผู้ใหญ่เกิดขึ้นที่ไหน?", en: "Where did your first adult kiss happen?" } },
        { archetype: "secret-question", title: { th: "คำถามผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "สเปกคนที่ทำให้ใจเต้นแรงที่สุดคือแบบไหน?", en: "What kind of person makes your heart race the most?" } },
        { archetype: "secret-question", title: { th: "คำถามผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "ชอบจูบแบบหวาน ๆ หรือจูบแบบเร่าร้อน?", en: "Do you prefer a sweet kiss or a passionate kiss?" } },
        { archetype: "secret-question", title: { th: "คำถามผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "อะไรคือสัญญาณแรกที่ทำให้รู้สึกว่าอยากใกล้ชิดใครสักคน?", en: "What's the first sign that makes you want to get intimate with someone?" } }
      ],
      "3": [
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "จูบแก้มคนทางขวา 3 วินาที", en: "Kiss the person on your right on the cheek for 3 seconds." }, consentNote: adultConsentNote },
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "กระซิบมุกจีบข้างหูคนทางซ้ายหนึ่งประโยค", en: "Whisper one flirty line by the person on your left's ear." }, consentNote: adultConsentNote },
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "ส่งสายตายั่วยวนให้คนตรงหน้า 5 วินาที", en: "Give the person across from you a seductive look for 5 seconds." } },
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "พูดคำชมเรื่องเสน่ห์ของคนทางขวาหนึ่งประโยค", en: "Give the person on your right one direct compliment about their appeal." } }
      ],
      "5": [
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "ไล่ชื่อสเปกที่ทำให้ใจเต้น คนละหนึ่งอย่าง", en: "Take turns naming one trait that makes someone attractive." } },
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "บอกชื่อสถานการณ์ที่ทำให้บรรยากาศโรแมนติก คนละหนึ่งแบบ", en: "Name one situation that creates a romantic atmosphere." } },
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "ไล่ชื่อสไตล์จูบที่รู้จัก คนละหนึ่งแบบ", en: "Take turns naming a style of kiss." } },
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "บอกชื่อสิ่งที่ทำให้รู้สึกมั่นใจในเสน่ห์ตัวเอง", en: "Name one thing that makes you feel confident in your appeal." } }
      ],
      "6": [
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "จูบหน้าผากหรือจูบแก้ม? เลือกหนึ่งอย่าง", en: "A forehead kiss or a cheek kiss? Choose one." } },
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "กระซิบคำหวานหรือส่งสายตาเจ้าชู้? เลือกหนึ่งอย่าง", en: "A sweet whisper or a flirty look? Choose one." } },
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "เดตใต้แสงเทียนหรือเดตในโรงแรมวิวสวย? เลือกหนึ่งอย่าง", en: "A candlelit date or a date at a hotel with a beautiful view?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "ชอบเป็นฝ่ายเริ่มจูบหรือให้อีกฝ่ายเริ่มก่อน?", en: "Do you prefer initiating a kiss or having the other person start?" } }
      ],
      "9": [
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “จูบแรก” คนละหนึ่งคำ", en: "Build a word chain starting with “first kiss.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “เสน่ห์” ให้เป็นประโยคจีบคนละหนึ่งคำ", en: "Build a flirty sentence starting with “charm,” one word at a time." } },
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “ความใกล้ชิด” คนละหนึ่งคำ", en: "Build a word chain starting with “intimacy.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “เดตในฝัน” คนละหนึ่งคำ", en: "Build a word chain starting with “dream date.”" } }
      ],
      "10": [
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "ส่งสายตายั่วยวนให้คนทางซ้าย 3 วินาที", en: "Give the person on your left a seductive look for 3 seconds." } },
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "ทุกคนบอกคำชมเรื่องเสน่ห์ของตัวเองหนึ่งข้อ", en: "Everyone shares one thing they find attractive about themselves." } },
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "เลือกเพลงหนึ่งเพลงที่เหมาะกับบรรยากาศเดต แล้วเปิดท่อนฮุก", en: "Choose a song for a date-night mood and play its chorus." } },
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "พูดประโยคจีบที่คิดว่าได้ผลที่สุดหนึ่งประโยค", en: "Deliver the pickup line you think works best." } }
      ]
    }
  },
  {
    id: "r6-adult-medium", mode: "adult", difficulty: "medium",
    finalChallenge: { th: "แต่ละคนอาจบอกความต้องการใกล้ชิดหนึ่งข้อและขอบเขตหนึ่งข้อ หรือเลือกผ่านได้", en: "Each person may share one intimacy preference and one boundary, or pass." },
    prompts: {
      "2": [
        { archetype: "secret-question", title: { th: "ความลับผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "เคยส่ง Sexting แบบไหนที่ทำให้ใจเต้นแรงที่สุด?", en: "What kind of sexting has made your heart race the most?" } },
        { archetype: "secret-question", title: { th: "ความลับผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "เคยมี ONS หรือ FWB แล้วรู้สึกอย่างไรกับประสบการณ์นั้น?", en: "Have you had an ONS or FWB experience, and how did you feel about it?" } },
        { archetype: "secret-question", title: { th: "ความลับผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "มีรูปวาบหวิวแบบไหนที่รู้สึกมั่นใจจะถ่าย แต่ไม่อยากส่งให้ใคร?", en: "What kind of suggestive photo would you feel confident taking but prefer not to send?" } },
        { archetype: "secret-question", title: { th: "ความลับผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "มีของเล่นผู้ใหญ่แบบไหนที่อยากลองหรืออยากรู้จักมากขึ้น?", en: "What kind of adult toy would you like to try or learn more about?" } }
      ],
      "3": [
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "จูบซอกคอคนทางขวา 5 วินาที", en: "Kiss the person on your right along the neck for 5 seconds." }, consentNote: adultConsentNote },
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "นวดไหล่คนทางซ้าย 10 วินาที", en: "Massage the person on your left's shoulders for 10 seconds." }, consentNote: adultConsentNote },
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "กระซิบคำชวนใจเต้นข้างหูคนตรงหน้า", en: "Whisper a heart-racing line by the person across from you." }, consentNote: adultConsentNote },
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "นั่งตักคนทางซ้าย 10 วินาที", en: "Sit on the person on your left's lap for 10 seconds." }, consentNote: adultConsentNote }
      ],
      "5": [
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "ไล่ชื่อของเล่นผู้ใหญ่ที่รู้จัก คนละหนึ่งอย่าง", en: "Take turns naming an adult toy you know." } },
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "บอกชื่อขอบเขตเรื่อง Sexting ที่ควรคุยกันก่อน คนละหนึ่งข้อ", en: "Name one sexting boundary partners should discuss first." } },
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "ไล่ชื่อรูปแบบความใกล้ชิดที่ทำให้รู้สึกผ่อนคลาย", en: "Take turns naming forms of intimacy that feel relaxing." } },
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "บอกชื่อสิ่งที่ช่วยสร้างบรรยากาศก่อนเริ่มจูบ", en: "Name one thing that sets the mood before a kiss." } }
      ],
      "6": [
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "เลือกอย่างเดียว: นวดไหล่คนทางซ้าย 10 วินาที หรือให้คนทางซ้ายนวดไหล่ 10 วินาที", en: "Choose one: give the person on your left a 10-second shoulder massage or receive one from them." }, consentNote: adultConsentNote },
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "ชอบจูบซอกคอหรือจูบใบหูมากกว่า?", en: "Do you prefer neck kisses or ear kisses?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "ชอบเป็นฝ่ายเริ่มก่อนหรือให้อีกฝ่ายเป็นคนคุมจังหวะ?", en: "Do you prefer initiating or letting the other person set the pace?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "ชอบบรรยากาศโรแมนติกช้า ๆ หรือเร่าร้อนแบบฉับพลัน?", en: "Do you prefer a slow romantic mood or sudden passion?" } }
      ],
      "9": [
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “Sexting” คนละหนึ่งคำหรือวลี", en: "Build a word or phrase chain starting with “sexting.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “ของเล่นผู้ใหญ่” คนละหนึ่งคำ", en: "Build a word chain starting with “adult toys.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “ความต้องการ” ให้เป็นประโยคชวนคิด", en: "Turn the word “desire” into a thought-provoking sentence." } },
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “ขอบเขตบนเตียง” คนละหนึ่งคำ", en: "Build a word chain starting with “bedroom boundaries.”" } }
      ],
      "10": [
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "จูบใบหูคนทางขวา 3 วินาที", en: "Kiss the person on your right's ear for 3 seconds." }, consentNote: adultConsentNote },
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "จูบหลังมือคนทางซ้าย 3 วินาที", en: "Kiss the person on your left's hand for 3 seconds." }, consentNote: adultConsentNote },
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "กอดแนบชิดคนที่เลือก 5 วินาที", en: "Share a close embrace with someone you choose for 5 seconds." }, consentNote: adultConsentNote },
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "ทำท่าโพสยั่วยวนหนึ่งท่าให้กลุ่มดู", en: "Strike one seductive pose for the group." } }
      ]
    }
  },
  {
    id: "r6-adult-high", mode: "adult", difficulty: "high",
    finalChallenge: { th: "แต่ละคนอาจบอกแฟนตาซีผู้ใหญ่หนึ่งอย่างและขอบเขตหนึ่งข้อ หรือเลือกผ่านได้", en: "Each person may share one adult fantasy and one boundary, or pass." },
    prompts: {
      "2": [
        { archetype: "secret-question", title: { th: "ความลับผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "บนเตียงชอบเป็นฝ่ายรุกหรือรับมากกว่า? ท่าไหนทำให้ถึงจุดสุดยอดได้ง่ายที่สุด?", en: "In bed, do you prefer taking the lead or being led? Which position makes it easiest for you to climax?" } },
        { archetype: "secret-question", title: { th: "ความลับผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "แฟนตาซีผู้ใหญ่เรื่องไหนที่ยังไม่เคยเล่าให้ใครฟัง?", en: "What adult fantasy have you never told anyone about?" } },
        { archetype: "secret-question", title: { th: "ความลับผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "มีท่าโปรดหรือจังหวะแบบไหนที่ทำให้ถึงจุดสุดยอดได้ง่ายที่สุด?", en: "What position or rhythm makes it easiest for you to orgasm?" } },
        { archetype: "secret-question", title: { th: "ความลับผู้ใหญ่", en: "Adult Secret" }, instruction: { th: "เรื่องไหนบนเตียงที่อยากลอง แต่ยังไม่เคยเอ่ยปากขอ?", en: "What's something in bed you've wanted to try but never asked for?" } }
      ],
      "3": [
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "เต้น Lap Dance บนตัก 10–15 วินาที", en: "Give a 10–15 second lap dance." }, consentNote: adultConsentNote },
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "จูบซอกคอลงมาถึงไหปลาร้า 5 วินาที", en: "Kiss along the neck down to the collarbone for 5 seconds." }, consentNote: adultConsentNote },
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "จูบปากแบบ French Kiss 10 วินาที", en: "Share a 10-second French kiss." }, consentNote: adultConsentNote },
        { archetype: "quick-dare", title: { th: "คำท้าผู้ใหญ่", en: "Adult Dare" }, instruction: { th: "เต้นยั่วยวนใกล้ชิด 10 วินาที", en: "Do a 10-second close, seductive dance." }, consentNote: adultConsentNote }
      ],
      "5": [
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "ไล่ชื่อแฟนตาซีลับบนเตียงคนละหนึ่งอย่าง", en: "Take turns naming one secret bedroom fantasy." } },
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "ไล่ชื่อของเล่นผู้ใหญ่ที่รู้จัก คนละหนึ่งอย่าง", en: "Take turns naming an adult toy you know." } },
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "บอกชื่อขอบเขตเรื่อง Sexting ที่ควรคุยกันก่อน คนละหนึ่งข้อ", en: "Name one sexting boundary partners should discuss first." } },
        { archetype: "categories", title: { th: "หมวดหมู่ผู้ใหญ่", en: "Adult Categories" }, instruction: { th: "ไล่ชื่อสิ่งที่ช่วยเพิ่มความเร่าร้อนในบรรยากาศส่วนตัว", en: "Take turns naming things that intensify a private atmosphere." } }
      ],
      "6": [
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "ถอดเสื้อชั้นนอกหนึ่งชิ้น หรือบอกแฟนตาซีลับบนเตียงหนึ่งอย่าง", en: "Remove one outer clothing layer or share one secret bedroom fantasy." }, consentNote: adultClothingConsentNote, consentNote: adultConsentNote },
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "ชอบเป็นฝ่ายเริ่มเกมบนเตียง หรือให้อีกฝ่ายคุมจังหวะ?", en: "Do you prefer initiating in bed or letting the other person set the pace?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "ชอบจูบ French Kiss หรือจูบไล้ซอกคอมากกว่า?", en: "Do you prefer a French kiss or kisses along the neck?" } },
        { archetype: "this-or-that", title: { th: "เลือกข้างผู้ใหญ่", en: "Adult This or That" }, instruction: { th: "ชอบบรรยากาศช้า ๆ เร้าอารมณ์ หรือเร่าร้อนแบบไม่ทันตั้งตัว?", en: "Do you prefer a slow build-up or sudden passion?" } }
      ],
      "9": [
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “แฟนตาซีลับ” คนละหนึ่งคำ", en: "Build a word chain starting with “secret fantasy.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “แฟนตาซีลับ” ให้เป็นวลีผู้ใหญ่", en: "Turn “secret fantasy” into a mature phrase, one word at a time." } },
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “จังหวะเร่าร้อน” คนละหนึ่งคำ", en: "Build a word chain starting with “passionate rhythm.”" } },
        { archetype: "word-chain", title: { th: "ต่อคำผู้ใหญ่", en: "Adult Word Chain" }, instruction: { th: "ต่อคำจาก “ความต้องการบนเตียง” ให้เป็นประโยคตรง ๆ", en: "Turn “bedroom desire” into one direct sentence, one word at a time." } }
      ],
      "10": [
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "จูบปากแบบ French Kiss 10 วินาที", en: "Share a 10-second French kiss." }, consentNote: adultConsentNote },
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "กระซิบบอกความต้องการผู้ใหญ่ข้างหูคนที่เลือกหนึ่งประโยค", en: "Whisper one adult desire in the ear of someone you choose." }, consentNote: adultConsentNote },
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "จูบหลังมือคนที่เลือก 5 วินาที", en: "Kiss the hand of someone you choose for 5 seconds." }, consentNote: adultConsentNote },
        { archetype: "group-challenge", title: { th: "ภารกิจผู้ใหญ่", en: "Adult Group Challenge" }, instruction: { th: "ถอดเสื้อคลุมชั้นนอกหนึ่งชิ้น", en: "Remove one outer clothing layer." }, consentNote: adultClothingConsentNote }
      ]
    }
  }
];

const CORE_RANKS = ["A", "4", "7", "8", "J", "Q", "K"] as const;
const PROMPT_RANKS = ["2", "3", "5", "6", "9", "10"] as const;
const SUIT_ORDER: R6Suit[] = [...R6_SUITS];

function cardId(packId: string, rank: R6Rank, suit: R6Suit): string {
  return packId + "-" + rank.toLowerCase() + "-" + suit;
}

function makePack(raw: RawPack): R6CardSnapshot[] {
  const core = coreContent(raw.mode, raw.difficulty, raw.finalChallenge);
  const records: R6CardSnapshot[] = [];
  for (const rank of CORE_RANKS) {
    const rule = core[rank];
    for (const suit of SUIT_ORDER) {
      records.push({
        cardId: cardId(raw.id, rank, suit),
        packId: raw.id,
        mode: raw.mode,
        difficulty: raw.difficulty,
        rank,
        suit,
        contentKey: raw.id + ":core:" + rank,
        archetype: rule.archetype,
        title: rule.title,
        instruction: rule.instruction,
        consentNote: rule.consentNote ?? null,
        finalChallenge: rule.finalChallenge ?? null
      });
    }
  }
  for (const rank of PROMPT_RANKS) {
    const prompts = raw.prompts[rank];
    if (prompts.length !== 4) throw new Error(raw.id + " rank " + rank + " must have exactly four suit prompts.");
    prompts.forEach((prompt, index) => {
      const suit = SUIT_ORDER[index];
      records.push({
        cardId: cardId(raw.id, rank, suit),
        packId: raw.id,
        mode: raw.mode,
        difficulty: raw.difficulty,
        rank,
        suit,
        contentKey: raw.id + ":prompt:" + rank + ":" + suit,
        archetype: prompt.archetype,
        title: prompt.title,
        instruction: prompt.instruction,
        consentNote: prompt.consentNote ?? null,
        finalChallenge: null
      });
    });
  }
  return records;
}

export const R6_KINGS_CUP_CONTENT: R6CardSnapshot[] = rawPacks.flatMap(makePack);

export function getR6PackId(mode: R6Mode, difficulty: Difficulty): string {
  return "r6-" + mode + "-" + difficulty;
}

export function getR6EligibleCards(mode: R6Mode, difficulty: Difficulty): R6CardSnapshot[] {
  const packId = getR6PackId(mode, difficulty);
  return R6_KINGS_CUP_CONTENT.filter((card) => card.packId === packId && card.mode === mode && card.difficulty === difficulty);
}

export function getR6CardById(id: string): R6CardSnapshot | null {
  return R6_KINGS_CUP_CONTENT.find((card) => card.cardId === id) ?? null;
}

function normalizeText(value: string): string {
  return value.normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
}

export function validateR6Content(): { valid: boolean; errors: string[]; packCounts: Record<string, number> } {
  const errors: string[] = [];
  const packCounts: Record<string, number> = {};
  const packIds = ["r6-general-basic", "r6-general-medium", "r6-general-high", "r6-adult-basic", "r6-adult-medium", "r6-adult-high"];
  if (R6_KINGS_CUP_CONTENT.length !== 312) errors.push("Expected 312 physical cards, received " + R6_KINGS_CUP_CONTENT.length + ".");
  if (new Set(R6_KINGS_CUP_CONTENT.map((card) => card.cardId)).size !== R6_KINGS_CUP_CONTENT.length) errors.push("Card IDs are not globally unique.");

  for (const packId of packIds) {
    const cards = R6_KINGS_CUP_CONTENT.filter((card) => card.packId === packId);
    packCounts[packId] = cards.length;
    if (cards.length !== 52) errors.push(packId + " must contain exactly 52 cards.");
    const rankSuitPairs = new Set(cards.map((card) => card.rank + ":" + card.suit));
    if (rankSuitPairs.size !== 52) errors.push(packId + " has a missing or duplicate rank/suit pair.");
    for (const rank of CORE_RANKS) {
      const group = cards.filter((card) => card.rank === rank);
      if (group.length !== 4 || new Set(group.map((card) => card.contentKey)).size !== 1) errors.push(packId + " core rank " + rank + " must share one contentKey across four suits.");
      if (new Set(group.map((card) => normalizeText(card.instruction.th) + "|" + normalizeText(card.instruction.en))).size !== 1) errors.push(packId + " core rank " + rank + " has inconsistent localized rules across suits.");
    }
    const prompts = cards.filter((card) => (PROMPT_RANKS as readonly string[]).includes(card.rank));
    if (prompts.length !== 24) errors.push(packId + " must contain 24 suit-specific prompts.");
    if (new Set(prompts.map((card) => normalizeText(card.instruction.th))).size !== 24) errors.push(packId + " has repeated Thai suit-specific prompts.");
    if (new Set(prompts.map((card) => normalizeText(card.instruction.en))).size !== 24) errors.push(packId + " has repeated English suit-specific prompts.");
    for (const card of cards) {
      if (!card.title.th.trim() || !card.title.en.trim() || !card.instruction.th.trim() || !card.instruction.en.trim()) errors.push(card.cardId + " has an empty localized field.");
      if (card.instruction.th.includes("คุณ") || /(?:ครับ|ค่ะ|คะ)[.!?…]?$/u.test(card.instruction.th.trim())) errors.push(card.cardId + " violates Thai editorial rules.");
      if (card.mode === "general" && card.consentNote) errors.push(card.cardId + " General card must not include an Adult consentNote.");
      const bannedMainPhrases = ["ที่ตกลงร่วมกัน", "โดยอีกฝ่ายตกลงเล่นด้วย", "โดยไม่ใช้คำบรรยายโจ่งแจ้ง", "ห้ามบังคับดื่มหรือสัมผัสตัว", "คนที่ยินยอม"];
      if (bannedMainPhrases.some((phrase) => card.instruction.th.includes(phrase)) || card.instruction.en.includes("someone who agrees")) {
        errors.push(card.cardId + " contains consent/safety caveats in its main instruction.");
      }
      if (card.consentNote) {
        if (card.mode !== "adult") errors.push(card.cardId + " consentNote is only allowed in Adult packs.");
        if (!card.consentNote.th.includes("ยินยอมอย่างชัดเจน") || !card.consentNote.th.includes("ถอนความยินยอมได้ทุกเมื่อ") || !card.consentNote.th.includes("ต้องหยุดทันที")) {
          errors.push(card.cardId + " consentNote must cover affirmative consent, withdrawal and immediate stopping.");
        }
        if (!card.consentNote.en.includes("affirmatively agree") || !card.consentNote.en.includes("withdraw consent") || !card.consentNote.en.includes("Stop immediately")) {
          errors.push(card.cardId + " English consentNote must match the full consent reminder.");
        }
      }
      const contactAction = card.mode === "adult"
        && (card.archetype === "quick-dare" || card.archetype === "group-challenge" || card.archetype === "mate")
        && /จูบ|นวด|นั่งตัก|กอดแนบชิด|ถอดเสื้อ|เต้นยั่วยวนใกล้ชิด/u.test(card.instruction.th);
      if (contactAction && !card.consentNote) errors.push(card.cardId + " contact/intimate action requires a separate consentNote.");
      if (card.rank !== "K" && card.finalChallenge) errors.push(card.cardId + " has a Final Challenge outside the King rank.");
      if (card.rank === "K" && !card.finalChallenge) errors.push(card.cardId + " is missing the pack Final Challenge.");
    }
  }
  return { valid: errors.length === 0, errors, packCounts };
}
