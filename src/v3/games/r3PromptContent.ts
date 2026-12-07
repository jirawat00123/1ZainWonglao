import type { Difficulty, GameId, LocalizedText, PromptContentMode } from "../model";

export interface R3PromptRecord {
  id: string;
  gameId: "never-have-i-ever" | "most-likely-to";
  mode: PromptContentMode;
  difficulty: Difficulty;
  category: string;
  text: LocalizedText;
}

export interface R3CategoryDefinition {
  id: string;
  label: LocalizedText;
  icon: string;
  suffix: Record<PromptContentMode, LocalizedText>;
}

const G2_CATEGORIES: R3CategoryDefinition[] = [
  { id: "life-experiences", label: { th: "ประสบการณ์ชีวิต", en: "Life Experiences" }, icon: "🌍", suffix: {
    general: { th: "ในชีวิตประจำวัน", en: "in everyday life" },
    adult: { th: "จากประสบการณ์ชีวิตของผู้ใหญ่", en: "from adult life experience" }
  } },
  { id: "love-relationships", label: { th: "ความรักและความสัมพันธ์", en: "Love & Relationships" }, icon: "💗", suffix: {
    general: { th: "เพราะเรื่องหัวใจ", en: "because of a crush or relationship" },
    adult: { th: "ในความสัมพันธ์ของผู้ใหญ่", en: "in an adult relationship" }
  } },
  { id: "friends-social", label: { th: "เพื่อนและสังคม", en: "Friends & Social" }, icon: "🫂", suffix: {
    general: { th: "กับเพื่อนในแก๊ง", en: "with friends in my circle" },
    adult: { th: "กับคนในวงสังคมของตัวเอง", en: "with someone in my social circle" }
  } },
  { id: "party-lifestyle", label: { th: "ปาร์ตี้และไลฟ์สไตล์", en: "Party & Lifestyle" }, icon: "🎉", suffix: {
    general: { th: "ในงานปาร์ตี้", en: "at a party" },
    adult: { th: "ในบรรยากาศปาร์ตี้ของผู้ใหญ่", en: "at an adults-only party" }
  } },
  { id: "funny-embarrassing", label: { th: "เรื่องตลกและน่าอาย", en: "Funny & Embarrassing" }, icon: "🤣", suffix: {
    general: { th: "แล้วโป๊ะแตกจนคนอื่นจับได้", en: "and got caught in the act" },
    adult: { th: "แล้วเขินจนทำตัวไม่ถูก", en: "and got so flustered I couldn't play it cool" }
  } },
  { id: "secrets-personal-stories", label: { th: "ความลับและเรื่องส่วนตัว", en: "Secrets & Personal Stories" }, icon: "🤫", suffix: {
    general: { th: "แล้วเก็บเรื่องนั้นไว้ไม่เล่าให้ใครฟัง", en: "and kept it to myself" },
    adult: { th: "แล้วเก็บเรื่องนั้นเป็นความลับส่วนตัว", en: "and kept it as a private secret" }
  } }
];

const G3_CATEGORIES: R3CategoryDefinition[] = [
  { id: "personality", label: { th: "นิสัยและบุคลิก", en: "Personality" }, icon: "🧠", suffix: {
    general: { th: "เวลาอยู่กับคนอื่น", en: "around other people" },
    adult: { th: "เมื่ออยู่ในความสัมพันธ์ของผู้ใหญ่", en: "in an adult relationship" }
  } },
  { id: "everyday-behavior", label: { th: "พฤติกรรมประจำวัน", en: "Everyday Behavior" }, icon: "☀️", suffix: {
    general: { th: "ในชีวิตประจำวัน", en: "in everyday life" },
    adult: { th: "ในชีวิตส่วนตัวของผู้ใหญ่", en: "in their private adult life" }
  } },
  { id: "friends-social", label: { th: "เพื่อนและสังคม", en: "Friends & Social" }, icon: "🫂", suffix: {
    general: { th: "ในแก๊งเพื่อน", en: "in your friend group" },
    adult: { th: "ในวงสังคมของตัวเอง", en: "in their own social circle" }
  } },
  { id: "love-crushes", label: { th: "ความรักและคนที่แอบชอบ", en: "Love & Crushes" }, icon: "💘", suffix: {
    general: { th: "เวลาแอบชอบใครสักคน", en: "when they have a crush" },
    adult: { th: "ในเรื่องความรักและความใกล้ชิด", en: "when it comes to love and intimacy" }
  } },
  { id: "funny-situations", label: { th: "สถานการณ์ตลก", en: "Funny Situations" }, icon: "😂", suffix: {
    general: { th: "ในสถานการณ์สุดฮา", en: "in a ridiculous situation" },
    adult: { th: "ในจังหวะเขิน ๆ ของผู้ใหญ่", en: "in an awkward adult moment" }
  } },
  { id: "hypotheticals", label: { th: "สถานการณ์สมมติ", en: "Hypotheticals" }, icon: "🔮", suffix: {
    general: { th: "ถ้าเจอสถานการณ์ไม่คาดคิด", en: "if something unexpected happened" },
    adult: { th: "ถ้าเจอสถานการณ์ส่วนตัวที่ท้าทาย", en: "if faced with a daring private situation" }
  } },
  { id: "party", label: { th: "ปาร์ตี้", en: "Party" }, icon: "🥳", suffix: {
    general: { th: "ในงานปาร์ตี้", en: "at a party" },
    adult: { th: "ในปาร์ตี้สำหรับผู้ใหญ่", en: "at an adults-only party" }
  } }
];

type Phrase = { th: string; en: string };
type PhraseBank = Record<PromptContentMode, Record<Difficulty, Phrase[]>>;

const G2_PHRASES: PhraseBank = {
  general: {
    basic: [
      { th: "แกล้งทำเป็นไม่เห็นข้อความเพื่อเลี่ยงการตอบ", en: "pretended not to see a message to avoid replying" },
      { th: "หัวเราะตามเพื่อนทั้งที่ยังไม่เข้าใจมุก", en: "laughed along even though I didn't get the joke" },
      { th: "แต่งเรื่องเล็ก ๆ เพื่อให้ตัวเองดูเท่ขึ้น", en: "made up a little story to sound cooler" },
      { th: "ร้องเพลงผิดเนื้อแบบมั่นใจเต็มร้อย", en: "sang completely wrong lyrics with total confidence" },
      { th: "เผลอหลับทั้งที่บอกว่ายังไหว", en: "nodded off after insisting I was still wide awake" },
      { th: "เดินเข้าห้องแล้วลืมว่าตัวเองมาทำอะไร", en: "walked into a room and forgot why I was there" },
      { th: "ส่งสติกเกอร์ผิดแชตแล้วรีบทำเนียน", en: "sent a sticker to the wrong chat and tried to play it cool" },
      { th: "แอบกินของเพื่อนแล้วทำเป็นไม่รู้เรื่อง", en: "snuck a bite of a friend's food and acted innocent" },
      { th: "เต้นตามเพลงทั้งที่ไม่มีใครเต้นด้วย", en: "danced to a song when nobody else was dancing" },
      { th: "บอกว่าอีกห้านาทีถึง ทั้งที่ยังไม่ได้ออกจากบ้าน", en: "said I was five minutes away before even leaving home" }
    ],
    medium: [
      { th: "แอบส่องโปรไฟล์ใครบางคนจนเผลอกดไลก์รูปเก่า", en: "deep-dived someone's profile and accidentally liked an old photo" },
      { th: "เก็บเรื่องที่ตัวเองพลาดไว้เพราะกลัวโดนเพื่อนแซว", en: "hid a mistake because I knew my friends would roast me" },
      { th: "เคยพูดว่าไม่สนใจใคร ทั้งที่จริง ๆ แอบชอบอยู่", en: "claimed I wasn't into someone when I secretly had a crush" },
      { th: "เคยกลับไปคุยกับคนที่เพื่อนเตือนแล้วว่าไม่ควร", en: "went back to talking to someone my friends warned me about" },
      { th: "เคยโกหกเรื่องเล็ก ๆ เพื่อรักษาหน้าตัวเอง", en: "told a small lie just to save face" },
      { th: "เคยเก็บความน้อยใจไว้แล้วทำเหมือนไม่มีอะไร", en: "kept quiet about being hurt and acted like nothing happened" },
      { th: "เคยแอบอ่านแชตเก่าของตัวเองแล้วย้อนคิดถึงวันนั้น", en: "reread an old chat and got lost in the memories" },
      { th: "เคยทำเป็นยุ่งเพื่อไม่ต้องตอบคำถามตรง ๆ", en: "pretended to be busy to dodge a direct question" },
      { th: "เคยแอบหึงทั้งที่ไม่มีสถานะให้หึง", en: "got jealous even though I had no claim to be jealous" },
      { th: "เคยสร้างภาพว่าชีวิตโอเคทั้งที่วันนั้นพังมาก", en: "acted like everything was fine when I was having a rough day" }
    ],
    high: [
      { th: "ปิดบังความจริงสำคัญเพราะกลัวคนใกล้ตัวผิดหวัง", en: "hid an important truth because I feared disappointing someone close" },
      { th: "เคยทำเหมือนไม่รู้สึกอะไรทั้งที่เสียใจมาก", en: "acted unbothered when I was genuinely hurt" },
      { th: "เคยทำให้คนสองคนเข้าใจผิดเกี่ยวกับความสัมพันธ์ของตัวเอง", en: "let two people misunderstand where they stood with me" },
      { th: "เคยเก็บความลับที่ถ้าหลุดออกไปเพื่อนคงมองไม่เหมือนเดิม", en: "kept a secret that could change how my friends see me" },
      { th: "เคยกลับไปหาคนที่รู้ทั้งรู้ว่าจะทำให้ตัวเองเจ็บ", en: "went back to someone even though I knew it would hurt" },
      { th: "เคยโยนความผิดให้คนอื่นทั้งที่ตัวเองก็มีส่วน", en: "shifted the blame even though I was part of the problem" },
      { th: "เคยโกหกคนที่ไว้ใจที่สุดเพื่อปกป้องความลับของตัวเอง", en: "lied to someone who trusted me most to protect my own secret" },
      { th: "เคยตัดสินใจครั้งใหญ่โดยไม่บอกคนที่ควรรู้", en: "made a major decision without telling someone who deserved to know" },
      { th: "เคยรู้ความจริงบางอย่างแล้วเลือกเงียบเพื่อรักษาความสัมพันธ์", en: "learned a hard truth and stayed silent to protect a relationship" },
      { th: "เคยทำสิ่งที่ตัวเองยังไม่กล้าเล่าให้เพื่อนสนิทฟัง", en: "done something I still haven't dared to tell my closest friend" }
    ]
  },
  adult: {
    basic: [
      { th: "เคยจูบใครทั้งที่เพิ่งรู้จักกันไม่นาน", en: "kissed someone I had only just met" },
      { th: "เคยส่งข้อความจีบใครก่อนแล้วรอคำตอบใจเต้น", en: "sent the first flirty message and anxiously waited for a reply" },
      { th: "เคยมีจังหวะใกล้ชิดที่ทำให้ตัวเองเขินจนพูดไม่ออก", en: "had an intimate moment that left me too shy to speak" },
      { th: "เคยแอบเช็กว่าคนที่สนใจยังโสดอยู่ไหม", en: "quietly checked whether someone I liked was single" },
      { th: "เคยเล่นหยอดคำหวานทั้งที่ตั้งใจแค่แซว", en: "flirted with sweet talk when I meant it as a tease" },
      { th: "เคยจูบแล้วแกล้งทำเป็นไม่รู้สึกอะไร", en: "kissed someone and pretended it meant nothing" },
      { th: "เคยมีเดตที่จบด้วยการนั่งคุยกันจนดึก", en: "had a date that turned into a late-night conversation" },
      { th: "เคยส่งรูปเซลฟี่ให้คนที่กำลังคุยด้วยเพื่อเรียกความสนใจ", en: "sent a selfie to someone I was seeing to get their attention" },
      { th: "เคยแอบชอบคนที่เจอในงานปาร์ตี้", en: "had a crush on someone I met at a party" },
      { th: "เคยมีโมเมนต์โรแมนติกที่เกิดขึ้นแบบไม่ทันตั้งตัว", en: "had an unexpected romantic moment" }
    ],
    medium: [
      { th: "เคยมีประสบการณ์ทางเพศที่ไม่เคยเล่าให้เพื่อนฟัง", en: "had a sexual experience I never told my friends about" },
      { th: "เคยคุยเรื่องความต้องการบนเตียงกับคนรักอย่างตรงไปตรงมา", en: "spoken openly with a partner about what I want in bed" },
      { th: "เคยลองสร้างบรรยากาศโรแมนติกแบบที่ตัวเองไม่เคยทำมาก่อน", en: "tried a romantic move I had never made before" },
      { th: "เคยมีความสัมพันธ์แบบไม่ผูกมัดโดยที่ทุกฝ่ายเข้าใจตรงกัน", en: "had a casual connection where everyone understood the arrangement" },
      { th: "เคยเก็บความชอบส่วนตัวเรื่องความใกล้ชิดไว้ไม่บอกคนรัก", en: "kept a personal intimacy preference from a partner" },
      { th: "เคยเป็นฝ่ายเริ่มบทสนทนาเรื่องขอบเขตและความยินยอม", en: "started a conversation about boundaries and consent" },
      { th: "เคยเดตกับคนที่มีประสบการณ์ความสัมพันธ์ต่างจากตัวเองมาก", en: "dated someone with very different relationship experience" },
      { th: "เคยมีความรู้สึกดึงดูดคนมากกว่าหนึ่งคนในช่วงเวลาเดียวกัน", en: "felt attracted to more than one person at the same time" },
      { th: "เคยลองอะไรใหม่ ๆ ในความสัมพันธ์หลังจากคุยตกลงกันแล้ว", en: "tried something new in a relationship after talking it through" },
      { th: "เคยยอมรับกับคนรักว่าตัวเองมีความต้องการที่ไม่เคยพูดออกมา", en: "admitted to a partner that I had an unspoken desire" }
    ],
    high: [
      { th: "เคยเปิดเผยรสนิยมเรื่องบนเตียงที่ไม่เคยบอกใครมาก่อน", en: "revealed a bedroom preference I had never shared before" },
      { th: "เคยมีประสบการณ์ใกล้ชิดที่เปลี่ยนมุมมองเรื่องความสัมพันธ์ของตัวเอง", en: "had an intimate experience that changed how I view relationships" },
      { th: "เคยพูดความต้องการทางเพศของตัวเองอย่างตรงไปตรงมาแม้จะเขิน", en: "spoken frankly about my sexual needs even though I felt nervous" },
      { th: "เคยลองบทบาทหรือบรรยากาศใหม่ในความสัมพันธ์โดยตกลงกันทุกฝ่าย", en: "explored a new role or dynamic with everyone's clear agreement" },
      { th: "เคยยอมรับว่าความต้องการของตัวเองต่างจากภาพที่คนอื่นคิด", en: "admitted that my desires differ from what people assume about me" },
      { th: "เคยคุยกับคนรักถึงขอบเขตที่อยากลองและสิ่งที่ไม่ยอมรับ", en: "discussed both the boundaries I wanted to explore and the ones I won't cross" },
      { th: "เคยมีความสัมพันธ์ที่ต้องกล้าพูดเรื่องความซื่อสัตย์อย่างจริงจัง", en: "been in a relationship that required a serious talk about honesty" },
      { th: "เคยเปิดเผยความลับเรื่องความใกล้ชิดที่ทำให้ตัวเองกลัวถูกตัดสิน", en: "shared an intimate secret I feared being judged for" },
      { th: "เคยเปลี่ยนใจระหว่างกิจกรรมใกล้ชิดและสื่อสารให้หยุดทันที", en: "changed my mind during an intimate moment and clearly asked to stop" },
      { th: "เคยบอกคนรักตรง ๆ ว่าอะไรทำให้ตัวเองรู้สึกดีหรือไม่สบายใจ", en: "told a partner plainly what feels good and what doesn't feel right" }
    ]
  }
};

const G3_PHRASES: PhraseBank = {
  general: {
    basic: [
      { th: "ทำเป็นรู้ทุกเรื่องทั้งที่เพิ่งได้ยินครั้งแรก", en: "act like they know everything after hearing it for the first time" },
      { th: "มาสายแต่มีข้อแก้ตัวได้สร้างสรรค์ที่สุด", en: "show up late with the most creative excuse" },
      { th: "หลุดขำในจังหวะที่ทุกคนกำลังจริงจัง", en: "crack up at the exact moment everyone is serious" },
      { th: "จำชื่อคนผิดแต่ยังคุยต่ออย่างมั่นใจ", en: "get someone's name wrong and keep chatting with confidence" },
      { th: "กลายเป็นคนเปิดฟลอร์เต้นโดยไม่มีใครขอ", en: "be the first to hit the dance floor without being asked" },
      { th: "สั่งอาหารเยอะที่สุดแล้วบอกว่ากินไม่หมด", en: "order the most food and then say they can't finish it" },
      { th: "เผลอส่งข้อความผิดกลุ่มแล้วรีบแก้ตัว", en: "send a message to the wrong group chat and scramble to explain" },
      { th: "เป็นคนเล่าเรื่องเดิมซ้ำแต่ยังสนุกทุกครั้ง", en: "tell the same story again and enjoy it every time" },
      { th: "หัวเราะดังที่สุดกับมุกที่ตัวเองเล่น", en: "laugh the loudest at their own joke" },
      { th: "บอกว่าไปก่อนแต่ยังยืนคุยต่ออีกชั่วโมง", en: "say they're leaving but keep chatting for another hour" }
    ],
    medium: [
      { th: "แอบชอบใครในวงแต่ทำเนียนเก่งที่สุด", en: "secretly have a crush on someone here and hide it best" },
      { th: "รู้ความลับของทุกคนแต่เก็บสีหน้าเก่งที่สุด", en: "know everyone's secrets and keep a straight face" },
      { th: "ทำเป็นไม่หึงทั้งที่อาการออกชัดที่สุด", en: "claim they're not jealous while making it painfully obvious" },
      { th: "กลับไปคุยกับคนเดิมทั้งที่เคยบอกว่าจะไม่กลับไป", en: "go back to someone they swore they were done with" },
      { th: "เปลี่ยนเรื่องเก่งที่สุดเวลาโดนถามเรื่องความรัก", en: "change the subject fastest when love life comes up" },
      { th: "มีเรื่องเล่าแสบ ๆ ที่เพื่อนยังไม่เคยได้ยิน", en: "have a wild story their friends haven't heard yet" },
      { th: "เก็บอาการเก่งที่สุดเวลาเจอคนที่ตัวเองชอบ", en: "stay the coolest when their crush walks in" },
      { th: "ให้คำปรึกษาความรักคนอื่นแต่ชีวิตตัวเองวุ่นที่สุด", en: "give great relationship advice while their own love life is chaos" },
      { th: "แอบอ่านข้อความเก่าแล้วกลับไปคิดมาก", en: "reread old messages and overthink everything" },
      { th: "ทำตัวเหมือนไม่แคร์แต่จำรายละเอียดได้หมด", en: "act unbothered while remembering every little detail" }
    ],
    high: [
      { th: "กล้าพูดความจริงที่ทั้งวงไม่เคยคาดคิด", en: "be brave enough to say a truth nobody here expected" },
      { th: "เก็บความลับใหญ่ที่สุดไว้ได้นานโดยไม่มีใครจับได้", en: "keep a major secret for ages without being found out" },
      { th: "ตัดสินใจเปลี่ยนชีวิตแบบไม่บอกใครล่วงหน้า", en: "make a life-changing decision without telling anyone first" },
      { th: "ยอมรับความผิดของตัวเองต่อหน้าทุกคนได้ตรงที่สุด", en: "own up to their mistake in front of everyone most honestly" },
      { th: "ทำให้คนอื่นเข้าใจผิดทั้งที่ตัวเองรู้ความจริง", en: "let someone misunderstand the truth even though they know better" },
      { th: "กล้าเผชิญหน้ากับเรื่องที่ทุกคนพยายามเลี่ยง", en: "face the issue everyone else keeps avoiding" },
      { th: "กลับไปแก้ไขความสัมพันธ์ที่ตัวเองเคยทำพัง", en: "try to repair a relationship they once damaged" },
      { th: "พูดสิ่งที่คิดจริง ๆ โดยไม่หลบหลังมุกตลก", en: "say what they really think without hiding behind jokes" },
      { th: "ยอมรับความรู้สึกที่ตัวเองปฏิเสธมานาน", en: "admit a feeling they've denied for a long time" },
      { th: "กล้าตัดคนที่ทำร้ายใจออกจากชีวิต", en: "finally cut someone harmful out of their life" }
    ]
  },
  adult: {
    basic: [
      { th: "ส่งสัญญาณจีบคนที่ถูกใจได้เนียนที่สุด", en: "flirt with someone they like without making it obvious" },
      { th: "จูบก่อนแล้วค่อยคิดทีหลัง", en: "go in for a kiss before overthinking it" },
      { th: "มีเสน่ห์ที่สุดเวลาอยู่ในเดตแรก", en: "be at their most charming on a first date" },
      { th: "แอบเช็กเคมีระหว่างตัวเองกับคนที่เพิ่งรู้จัก", en: "quietly test the chemistry with someone they just met" },
      { th: "กล้าชวนคนที่สนใจออกเดตตรง ๆ", en: "ask someone they're into on a date directly" },
      { th: "ทำให้บรรยากาศโรแมนติกขึ้นได้โดยไม่ต้องพูดเยอะ", en: "make a moment romantic without saying much" },
      { th: "เขินที่สุดเวลาโดนชมเรื่องรูปร่างหน้าตา", en: "get the most flustered by a compliment about their looks" },
      { th: "เป็นฝ่ายเริ่มบทสนทนาเรื่องความสัมพันธ์", en: "start a conversation about where a relationship is going" },
      { th: "มีเรื่องเดตแรกที่เล่าแล้วเพื่อนต้องร้องว้าว", en: "have a first-date story that makes everyone go wow" },
      { th: "รู้วิธีบอกความต้องการของตัวเองอย่างน่ารัก", en: "know how to communicate what they want in a charming way" }
    ],
    medium: [
      { th: "กล้าพูดเรื่องความต้องการบนเตียงอย่างตรงไปตรงมา", en: "speak openly about what they want in bed" },
      { th: "มีประสบการณ์เดตที่ซับซ้อนแต่เล่าได้สนุกที่สุด", en: "have the most complicated but entertaining dating history" },
      { th: "คุยเรื่องขอบเขตและความยินยอมได้เป็นธรรมชาติที่สุด", en: "talk about boundaries and consent most naturally" },
      { th: "ลองรูปแบบความสัมพันธ์ใหม่หลังตกลงกันทุกฝ่าย", en: "explore a different relationship dynamic with everyone's agreement" },
      { th: "มีรสนิยมเรื่องความใกล้ชิดที่คนอื่นคาดไม่ถึง", en: "have an intimacy preference nobody would guess" },
      { th: "เปิดใจคุยเรื่องความต้องการที่ไม่ค่อยกล้าพูด", en: "open up about a desire they rarely talk about" },
      { th: "กล้าชวนคนรักลองสร้างบรรยากาศใหม่ ๆ", en: "suggest a new intimate atmosphere to their partner" },
      { th: "จัดการสถานการณ์รักซ้อนด้วยการพูดตรงที่สุด", en: "handle a complicated romantic situation with the most honesty" },
      { th: "รู้วิธีปฏิเสธสิ่งที่ไม่สบายใจอย่างชัดเจน", en: "set a clear boundary when something doesn't feel right" },
      { th: "เคยมีเรื่องใกล้ชิดที่กลายเป็นความทรงจำไม่ลืม", en: "have an intimate memory they will never forget" }
    ],
    high: [
      { th: "เปิดเผยรสนิยมบนเตียงของตัวเองได้ตรงไปตรงมาที่สุด", en: "be the most open about their bedroom preferences" },
      { th: "กล้าคุยกับคนรักเรื่องแฟนตาซีส่วนตัวโดยเคารพขอบเขต", en: "talk about a personal fantasy while respecting every boundary" },
      { th: "เคยมีประสบการณ์ทางเพศที่เปลี่ยนมุมมองเรื่องความสัมพันธ์", en: "have had a sexual experience that changed how they view relationships" },
      { th: "กล้าบอกสิ่งที่ชอบและไม่ชอบอย่างไม่อ้อมค้อม", en: "say exactly what they like and don't like without sugarcoating" },
      { th: "กล้าเริ่มบทสนทนาเรื่องความซื่อสัตย์และความสัมพันธ์แบบเปิด", en: "start a frank conversation about honesty and open relationships" },
      { th: "มีความลับเรื่องความใกล้ชิดที่พร้อมเล่าโดยไม่เปิดเผยข้อมูลคนอื่น", en: "share an intimate secret without exposing anyone else's privacy" },
      { th: "สื่อสารให้หยุดทันทีเมื่อเปลี่ยนใจระหว่างช่วงใกล้ชิด", en: "speak up and stop an intimate moment when they change their mind" },
      { th: "เป็นคนที่กล้าขอความยินยอมอย่างชัดเจนก่อนทุกครั้ง", en: "be the one who clearly checks for consent every time" },
      { th: "กล้ายอมรับว่าความต้องการของตัวเองเปลี่ยนไปตามช่วงชีวิต", en: "admit that their desires have changed over time" },
      { th: "กล้าเปิดใจเรื่องความสัมพันธ์ที่เคยเก็บเป็นความลับ", en: "open up about a relationship they once kept private" }
    ]
  }
};

function makeG2Record(
  mode: PromptContentMode,
  difficulty: Difficulty,
  category: R3CategoryDefinition,
  phrase: Phrase,
  index: number
): R3PromptRecord {
  const modeWord = mode === "adult" ? "adult" : "general";
  return {
    id: `g2-${modeWord}-${difficulty}-${category.id}-${String(index + 1).padStart(2, "0")}`,
    gameId: "never-have-i-ever",
    mode,
    difficulty,
    category: category.id,
    text: {
      th: `ฉันไม่เคย${phrase.th.replace(/^/, " ")} ${category.suffix[mode].th}`,
      en: `I've never ${phrase.en} ${category.suffix[mode].en}.`
    }
  };
}

function makeG3Record(
  mode: PromptContentMode,
  difficulty: Difficulty,
  category: R3CategoryDefinition,
  phrase: Phrase,
  index: number
): R3PromptRecord {
  const modeWord = mode === "adult" ? "adult" : "general";
  return {
    id: `g3-${modeWord}-${difficulty}-${category.id}-${String(index + 1).padStart(2, "0")}`,
    gameId: "most-likely-to",
    mode,
    difficulty,
    category: category.id,
    text: {
      th: `ใครมีโอกาสมากที่สุดที่จะ${phrase.th.replace(/^/, " ")} ${category.suffix[mode].th}?`,
      en: `Who is most likely to ${phrase.en} ${category.suffix[mode].en}?`
    }
  };
}

function buildPack(
  gameId: GameId,
  categories: R3CategoryDefinition[],
  banks: PhraseBank,
  mode: PromptContentMode,
  difficulty: Difficulty
): R3PromptRecord[] {
  return categories.flatMap((category) => banks[mode][difficulty].map((phrase, index) =>
    gameId === "never-have-i-ever"
      ? makeG2Record(mode, difficulty, category, phrase, index)
      : makeG3Record(mode, difficulty, category, phrase, index)
  ));
}

export const R3_PROMPTS: R3PromptRecord[] = (["general", "adult"] as const).flatMap((mode) =>
  (["basic", "medium", "high"] as const).flatMap((difficulty) => [
    ...buildPack("never-have-i-ever", G2_CATEGORIES, G2_PHRASES, mode, difficulty),
    ...buildPack("most-likely-to", G3_CATEGORIES, G3_PHRASES, mode, difficulty)
  ])
);

export function getR3Categories(gameId: "never-have-i-ever" | "most-likely-to"): R3CategoryDefinition[] {
  return gameId === "never-have-i-ever" ? G2_CATEGORIES : G3_CATEGORIES;
}

export function getR3PromptPool(
  gameId: "never-have-i-ever" | "most-likely-to",
  mode: PromptContentMode,
  difficulty: Difficulty,
  selectedCategories: string[]
): R3PromptRecord[] {
  // Exclusive 18+ is one dedicated pool across every category. General alone
  // respects the category selection made in Setup.
  if (mode === "general" && selectedCategories.length === 0) return [];
  const selected = new Set(selectedCategories);
  return R3_PROMPTS.filter((item) =>
    item.gameId === gameId
    && item.mode === mode
    && item.difficulty === difficulty
    && (mode === "adult" || selected.has(item.category))
  );
}

export function validateR3PromptRegistry(records: R3PromptRecord[] = R3_PROMPTS): string[] {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const seenText = new Set<string>();
  const expectedCounts = new Map<string, number>();
  for (const item of records) {
    if (seenIds.has(item.id)) errors.push(`Duplicate ID: ${item.id}`);
    seenIds.add(item.id);
    if (!item.text.th.trim() || !item.text.en.trim()) errors.push(`Missing bilingual text: ${item.id}`);
    const key = `${item.gameId}|${item.mode}|${item.difficulty}|${item.category}`;
    expectedCounts.set(key, (expectedCounts.get(key) ?? 0) + 1);
    const normalizedTh = item.text.th.trim().toLocaleLowerCase();
    const normalizedEn = item.text.en.trim().toLocaleLowerCase();
    if (seenText.has(`${item.gameId}|th|${normalizedTh}`)) errors.push(`Duplicate Thai prompt: ${item.id}`);
    if (seenText.has(`${item.gameId}|en|${normalizedEn}`)) errors.push(`Duplicate English prompt: ${item.id}`);
    seenText.add(`${item.gameId}|th|${normalizedTh}`);
    seenText.add(`${item.gameId}|en|${normalizedEn}`);
  }
  for (const gameId of ["never-have-i-ever", "most-likely-to"] as const) {
    const categories = gameId === "never-have-i-ever" ? G2_CATEGORIES : G3_CATEGORIES;
    const expectedTotal = categories.length * 10 * 3 * 2;
    const actualTotal = records.filter((item) => item.gameId === gameId).length;
    if (actualTotal !== expectedTotal) errors.push(`${gameId} expected ${expectedTotal} prompts, got ${actualTotal}`);
    for (const mode of ["general", "adult"] as const) {
      for (const difficulty of ["basic", "medium", "high"] as const) {
        for (const category of categories) {
          const key = `${gameId}|${mode}|${difficulty}|${category.id}`;
          const count = expectedCounts.get(key) ?? 0;
          if (count !== 10) errors.push(`${key} expected 10 prompts, got ${count}`);
        }
      }
    }
  }
  return errors;
}

export const R3_PROMPT_VALIDATION_ERRORS = validateR3PromptRegistry();
if (R3_PROMPT_VALIDATION_ERRORS.length > 0) {
  throw new Error(`Invalid R3 prompt registry: ${R3_PROMPT_VALIDATION_ERRORS.join("; ")}`);
}
