import type { Difficulty, LocalizedText, PromptContentMode } from "../model";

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
}

type PromptGroup = {
  gameId: "g2" | "g3";
  mode: PromptContentMode;
  difficulty: Difficulty;
  category: string;
  prompts: LocalizedText[];
};

const G2_CATEGORIES: R3CategoryDefinition[] = [
  {
    "id": "life-experiences",
    "label": {
      "th": "ประสบการณ์ชีวิต",
      "en": "Life Experiences"
    },
    "icon": "🌍"
  },
  {
    "id": "love-relationships",
    "label": {
      "th": "ความรักและความสัมพันธ์",
      "en": "Love & Relationships"
    },
    "icon": "💗"
  },
  {
    "id": "friends-social",
    "label": {
      "th": "เพื่อนและสังคม",
      "en": "Friends & Social"
    },
    "icon": "🫂"
  },
  {
    "id": "party-lifestyle",
    "label": {
      "th": "ปาร์ตี้และไลฟ์สไตล์",
      "en": "Party & Lifestyle"
    },
    "icon": "🎉"
  },
  {
    "id": "funny-embarrassing",
    "label": {
      "th": "เรื่องตลกและน่าอาย",
      "en": "Funny & Embarrassing"
    },
    "icon": "🤣"
  },
  {
    "id": "secrets-personal-stories",
    "label": {
      "th": "ความลับและเรื่องส่วนตัว",
      "en": "Secrets & Personal Stories"
    },
    "icon": "🤫"
  }
];

const G3_CATEGORIES: R3CategoryDefinition[] = [
  {
    "id": "personality",
    "label": {
      "th": "นิสัยและบุคลิก",
      "en": "Personality"
    },
    "icon": "🧠"
  },
  {
    "id": "everyday-behavior",
    "label": {
      "th": "พฤติกรรมประจำวัน",
      "en": "Everyday Behavior"
    },
    "icon": "☀️"
  },
  {
    "id": "friends-social",
    "label": {
      "th": "เพื่อนและสังคม",
      "en": "Friends & Social"
    },
    "icon": "🫂"
  },
  {
    "id": "love-crushes",
    "label": {
      "th": "ความรักและคนที่แอบชอบ",
      "en": "Love & Crushes"
    },
    "icon": "💘"
  },
  {
    "id": "funny-situations",
    "label": {
      "th": "สถานการณ์ตลก",
      "en": "Funny Situations"
    },
    "icon": "😂"
  },
  {
    "id": "hypotheticals",
    "label": {
      "th": "สถานการณ์สมมติ",
      "en": "Hypotheticals"
    },
    "icon": "🔮"
  },
  {
    "id": "party",
    "label": {
      "th": "ปาร์ตี้",
      "en": "Party"
    },
    "icon": "🥳"
  }
];

/**
 * Approved bilingual prompt bank.
 * All prompts are complete sentences. Category suffixes are not appended.
 */
const PROMPT_BANK: PromptGroup[] = [
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "basic",
    "category": "life-experiences",
    "prompts": [
      {
        "th": "ฉันไม่เคยขึ้นรถผิดสายแล้วเพิ่งรู้ตัวตอนเลยป้ายที่จะลง",
        "en": "I've never taken the wrong bus and realized it only after passing my stop."
      },
      {
        "th": "ฉันไม่เคยทำอาหารเมนูใหม่ด้วยตัวเองแล้วออกมาดีกว่าที่คิด",
        "en": "I've never cooked a new recipe on my own and had it turn out better than I expected."
      },
      {
        "th": "ฉันไม่เคยออกเดินทางไปเที่ยวต่างจังหวัดโดยไม่ได้วางแผนล่วงหน้า",
        "en": "I've never taken an impromptu trip to another province without planning ahead."
      },
      {
        "th": "ฉันไม่เคยหลงทางในห้างจนต้องเปิดแผนที่ในมือถือเพื่อหาทางออก",
        "en": "I've never gotten lost in a shopping mall and had to use my phone's map to find the exit."
      },
      {
        "th": "ฉันไม่เคยตื่นตั้งแต่ฟ้ายังไม่สว่างเพื่อไปดูพระอาทิตย์ขึ้น",
        "en": "I've never gotten up before dawn just to watch the sunrise."
      },
      {
        "th": "ฉันไม่เคยเริ่มงานอดิเรกใหม่เพราะเห็นคนอื่นทำแล้วอยากลอง",
        "en": "I've never picked up a new hobby after seeing someone else do it."
      },
      {
        "th": "ฉันไม่เคยลืมของสำคัญไว้ที่บ้านจนต้องย้อนกลับไปเอา",
        "en": "I've never left something important at home and had to go back to get it."
      },
      {
        "th": "ฉันไม่เคยชวนคนที่ไม่รู้จักคุยระหว่างรอคิวแล้วคุยกันเพลินจนลืมเวลา",
        "en": "I've never started chatting with a stranger while waiting in line and ended up losing track of time."
      },
      {
        "th": "ฉันไม่เคยใช้เวลาทั้งวันโดยไม่หยิบโทรศัพท์ขึ้นมาใช้เลย",
        "en": "I've never gone a whole day without picking up my phone."
      },
      {
        "th": "ฉันไม่เคยไปดูหนังคนเดียวที่โรงภาพยนตร์",
        "en": "I've never gone to the cinema by myself."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "medium",
    "category": "life-experiences",
    "prompts": [
      {
        "th": "ฉันไม่เคยใช้เงินเก็บก้อนใหญ่กับสิ่งที่ตัวเองต้องการจริง ๆ ทั้งที่รู้ว่าต้องกลับมาเริ่มเก็บเงินใหม่",
        "en": "I've never spent a large part of my savings on something I genuinely wanted, knowing I would have to build them up again."
      },
      {
        "th": "ฉันไม่เคยปิดบังเรื่องสำคัญจากครอบครัวเพราะกลัวว่าพวกเขาจะเป็นห่วง",
        "en": "I've never kept something important from my family because I was afraid it would worry them."
      },
      {
        "th": "ฉันไม่เคยยอมรับความผิดพลาดในงานหรือการเรียนทั้งที่รู้ว่าอาจต้องรับผลตามมา",
        "en": "I've never admitted a mistake at work or school when I knew I might have to face the consequences."
      },
      {
        "th": "ฉันไม่เคยปล่อยโอกาสสำคัญให้หลุดมือไปเพียงเพราะไม่มั่นใจในความสามารถของตัวเอง",
        "en": "I've never let an important opportunity slip away simply because I doubted my own abilities."
      },
      {
        "th": "ฉันไม่เคยเป็นฝ่ายขอโทษก่อนทั้งที่ในใจยังคิดว่าตัวเองก็มีเหตุผล",
        "en": "I've never been the first to apologize even though I still believed I had a valid point."
      },
      {
        "th": "ฉันไม่เคยเดินทางคนเดียวแล้วต้องแก้ปัญหาเฉพาะหน้าในสถานที่ที่ไม่รู้จักโดยไม่มีใครให้พึ่งพา",
        "en": "I've never traveled alone and had to solve an unexpected problem in an unfamiliar place without anyone to rely on."
      },
      {
        "th": "ฉันไม่เคยรับงานเสริมต่อเนื่องหลายเดือนเพื่อให้ถึงเป้าหมายทางการเงินจนแทบไม่มีเวลาพัก",
        "en": "I've never taken on extra work for months to reach a financial goal, leaving myself with almost no time to rest."
      },
      {
        "th": "ฉันไม่เคยกลับไปติดต่อคนที่ไม่ได้คุยกันมาหลายปีเพราะคิดถึงช่วงเวลาดี ๆ ที่ผ่านมาด้วยกัน",
        "en": "I've never reached out to someone after years of silence because I missed the good times we shared."
      },
      {
        "th": "ฉันไม่เคยเลือกเส้นทางที่มั่นคงน้อยกว่าเพราะรู้สึกว่ามันใกล้เคียงกับชีวิตที่ตัวเองต้องการมากกว่า",
        "en": "I've never chosen a less secure path because it felt closer to the life I truly wanted."
      },
      {
        "th": "ฉันไม่เคยต้องเริ่มต้นใหม่หลังจากแผนใหญ่ที่ทุ่มเททำมาพังลงไม่เป็นท่า",
        "en": "I've never had to start over after a major plan I had worked hard on fell apart."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "high",
    "category": "life-experiences",
    "prompts": [
      {
        "th": "ฉันไม่เคยลาออกจากงานหรือเส้นทางที่มั่นคงเพื่อเริ่มต้นชีวิตในแบบที่ตัวเองเชื่อ แม้ไม่รู้ว่าข้างหน้าจะเป็นอย่างไร",
        "en": "I've never left a secure job or career path to pursue a life I believed in, without knowing what lay ahead."
      },
      {
        "th": "ฉันไม่เคยย้ายไปอยู่ในเมืองที่ไม่มีคนรู้จักและสร้างชีวิตใหม่ทุกอย่างด้วยตัวเอง",
        "en": "I've never moved to a city where I knew no one and built a new life entirely on my own."
      },
      {
        "th": "ฉันไม่เคยยุติความสัมพันธ์ที่ยังรักกันอยู่ เพราะรู้ว่าการฝืนอยู่ต่อจะทำให้ทั้งคู่เจ็บปวดกว่าเดิม",
        "en": "I've never ended a relationship while we still loved each other because I knew staying together would hurt us both even more."
      },
      {
        "th": "ฉันไม่เคยเลือกเส้นทางชีวิตที่ขัดกับความคาดหวังของครอบครัว แม้รู้ว่าพวกเขาอาจไม่เข้าใจการตัดสินใจนั้น",
        "en": "I've never chosen a life path that went against my family's expectations, knowing they might not understand my decision."
      },
      {
        "th": "ฉันไม่เคยเป็นคนบอกข่าวร้ายกับคนในครอบครัว แล้วต้องรวบรวมสติเพื่อเป็นหลักให้ทุกคนในช่วงเวลานั้น",
        "en": "I've never been the one to deliver bad news to my family and had to stay composed to support everyone through that moment."
      },
      {
        "th": "ฉันไม่เคยยอมรับกับคนใกล้ตัวว่าตัวเองกำลังไปต่อไม่ไหว และขอความช่วยเหลืออย่างจริงจัง",
        "en": "I've never admitted to someone close to me that I couldn't keep going on my own and seriously asked for help."
      },
      {
        "th": "ฉันไม่เคยเปิดเผยความผิดพลาดครั้งใหญ่ที่ปกปิดมานาน ทั้งที่รู้ว่าความจริงอาจเปลี่ยนความสัมพันธ์กับคนบางคน",
        "en": "I've never revealed a major mistake I'd kept hidden for a long time, knowing the truth might change my relationships with certain people."
      },
      {
        "th": "ฉันไม่เคยต้องเลือกว่าจะรักษาความสัมพันธ์ไว้หรือพูดความจริงที่อีกฝ่ายไม่อยากฟัง",
        "en": "I've never had to choose between preserving a relationship and telling a truth the other person didn't want to hear."
      },
      {
        "th": "ฉันไม่เคยพบความจริงเกี่ยวกับคนที่ตัวเองไว้ใจมากที่สุด จนต้องทบทวนความสัมพันธ์นั้นใหม่ทั้งหมด",
        "en": "I've never discovered something about the person I trusted most that made me rethink our entire relationship."
      },
      {
        "th": "ฉันไม่เคยยืนหยัดปกป้องคนอื่นในสถานการณ์ที่ไม่เป็นธรรม ทั้งที่รู้ว่าตัวเองอาจเสียโอกาสหรือได้รับผลกระทบไปด้วย",
        "en": "I've never stood up for someone in an unfair situation, knowing I might lose an opportunity or face consequences myself."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "basic",
    "category": "love-relationships",
    "prompts": [
      {
        "th": "ฉันไม่เคยเผลอยิ้มออกมาตอนเห็นข้อความจากคนที่กำลังแอบชอบ",
        "en": "I've never caught myself smiling when I saw a message from someone I had a crush on."
      },
      {
        "th": "ฉันไม่เคยเปลี่ยนชุดหลายรอบเพราะอยากให้ตัวเองดูดีตอนนัดเจอใครสักคน",
        "en": "I've never changed outfits several times because I wanted to look good for a date."
      },
      {
        "th": "ฉันไม่เคยให้เพื่อนช่วยเลือกคำตอบก่อนส่งข้อความไปหาคนที่ตัวเองสนใจ",
        "en": "I've never asked a friend to help choose my reply before texting someone I was interested in."
      },
      {
        "th": "ฉันไม่เคยจำเมนูโปรดหรือเครื่องดื่มประจำของคนที่ชอบได้โดยไม่ต้องจด",
        "en": "I've never remembered a crush's favorite dish or usual drink without having to write it down."
      },
      {
        "th": "ฉันไม่เคยส่งเพลงให้ใครสักคนเพื่อบอกความรู้สึกแทนคำพูด",
        "en": "I've never sent someone a song to express feelings I couldn't put into words."
      },
      {
        "th": "ฉันไม่เคยตื่นเต้นกับการเดตครั้งแรกจนพูดเร็วหรือพูดไม่ค่อยรู้เรื่อง",
        "en": "I've never been so nervous on a first date that I talked too fast or struggled to make sense."
      },
      {
        "th": "ฉันไม่เคยซ้อมบทสนทนาในหัวก่อนโทรหาคนที่ตัวเองสนใจ",
        "en": "I've never rehearsed a conversation in my head before calling someone I was interested in."
      },
      {
        "th": "ฉันไม่เคยลองไปร้านกาแฟหรือร้านอาหารที่ตัวเองไม่ได้สนใจเป็นพิเศษเพียงเพราะอีกคนชอบ",
        "en": "I've never tried a café or restaurant I wasn't particularly interested in just because someone I liked enjoyed it."
      },
      {
        "th": "ฉันไม่เคยเก็บของชิ้นเล็ก ๆ จากวันนัดเจอไว้เป็นที่ระลึก",
        "en": "I've never kept a small item from a date as a keepsake."
      },
      {
        "th": "ฉันไม่เคยเป็นฝ่ายชวนอีกคนไปเจอกันอีกครั้งหลังจากเดตแรกจบลงด้วยดี",
        "en": "I've never been the one to ask someone out again after a first date went well."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "medium",
    "category": "love-relationships",
    "prompts": [
      {
        "th": "ฉันไม่เคยเป็นฝ่ายพูดความรู้สึกตรง ๆ ก่อนแทนที่จะปล่อยให้อีกคนต้องเดา",
        "en": "I've never been the first to express my feelings openly instead of leaving the other person guessing."
      },
      {
        "th": "ฉันไม่เคยปรับตารางชีวิตประจำวันเพื่อให้มีเวลาให้คนรักมากขึ้น",
        "en": "I've never adjusted my daily schedule to make more time for my partner."
      },
      {
        "th": "ฉันไม่เคยคุยเรื่องการแบ่งค่าใช้จ่ายกับคนรักอย่างจริงจังก่อนตัดสินใจทำอะไรด้วยกัน",
        "en": "I've never had a serious conversation with my partner about sharing expenses before making a decision together."
      },
      {
        "th": "ฉันไม่เคยยอมรับว่าตัวเองหึงแล้วเลือกพูดคุยแทนการประชดอีกฝ่าย",
        "en": "I've never admitted that I was jealous and chosen to talk about it instead of making sarcastic remarks."
      },
      {
        "th": "ฉันไม่เคยเป็นฝ่ายเริ่มคุยเพื่อเคลียร์ความเข้าใจผิดหลังต่างคนต่างเงียบใส่กัน",
        "en": "I've never been the one to start a conversation to clear up a misunderstanding after we had both gone silent."
      },
      {
        "th": "ฉันไม่เคยพาคนรักไปพบกลุ่มเพื่อนสนิทเป็นครั้งแรกแล้วลุ้นว่าทุกคนจะเข้ากันได้ไหม",
        "en": "I've never introduced my partner to my close friends for the first time while wondering whether everyone would get along."
      },
      {
        "th": "ฉันไม่เคยคุยกับคนรักอย่างจริงจังเรื่องการแบ่งเวลาให้กันและพื้นที่ส่วนตัว",
        "en": "I've never had a serious conversation with my partner about balancing time together and personal space."
      },
      {
        "th": "ฉันไม่เคยสนับสนุนให้คนรักสมัครงานหรือลองโอกาสใหม่ทั้งที่เขายังไม่มั่นใจในตัวเอง",
        "en": "I've never encouraged my partner to apply for a job or pursue a new opportunity when they weren't confident in themselves."
      },
      {
        "th": "ฉันไม่เคยชะลอความสัมพันธ์เพื่อทำความเข้าใจความคาดหวังของกันและกันก่อนจะเดินหน้าต่อ",
        "en": "I've never slowed down a relationship to understand each other's expectations before moving forward."
      },
      {
        "th": "ฉันไม่เคยวางแผนเซอร์ไพรส์เล็ก ๆ เพื่อให้คนรักรู้สึกว่าตัวเองได้รับความใส่ใจ",
        "en": "I've never planned a small surprise to make my partner feel appreciated."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "high",
    "category": "love-relationships",
    "prompts": [
      {
        "th": "ฉันไม่เคยรักษาความสัมพันธ์ทางไกลในช่วงที่ต่างฝ่ายต่างมีภาระจนแทบไม่มีเวลาให้กัน",
        "en": "I've never worked to keep a long-distance relationship going during a period when both of us were so busy that we barely had time for each other."
      },
      {
        "th": "ฉันไม่เคยยืนหยัดเลือกความสัมพันธ์ของตัวเองท่ามกลางแรงกดดันจากครอบครัว",
        "en": "I've never stood by my relationship while facing pressure from my family."
      },
      {
        "th": "ฉันไม่เคยผ่านช่วงที่ความไว้ใจในความสัมพันธ์สั่นคลอนจนต้องใช้เวลานานกว่าจะกลับมาคุยกันได้",
        "en": "I've never gone through a period when trust in my relationship was shaken and it took a long time before we could talk openly again."
      },
      {
        "th": "ฉันไม่เคยคุยเรื่องการแต่งงานหรือการมีลูกอย่างตรงไปตรงมา แม้คำตอบของเราอาจไม่เหมือนกัน",
        "en": "I've never had an honest conversation about marriage or having children, even when our answers might be different."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจขอความช่วยเหลือจากผู้เชี่ยวชาญเพื่อแก้ปัญหาความสัมพันธ์ที่จัดการกันเองไม่ไหว",
        "en": "I've never decided to seek professional help for relationship problems we couldn't resolve on our own."
      },
      {
        "th": "ฉันไม่เคยยอมรับว่าความต้องการของตัวเองเปลี่ยนไปจนต้องทบทวนข้อตกลงในความสัมพันธ์",
        "en": "I've never admitted that my needs had changed so much that we had to reconsider the boundaries of our relationship."
      },
      {
        "th": "ฉันไม่เคยเปิดเผยความไม่มั่นใจในตัวเองกับคนรักทั้งที่กลัวว่าอีกฝ่ายจะมองตัวเองเปลี่ยนไป",
        "en": "I've never shared my insecurities with my partner because I was afraid they might see me differently."
      },
      {
        "th": "ฉันไม่เคยยอมรับส่วนที่ตัวเองทำให้ความสัมพันธ์แย่ลงโดยไม่โยนความผิดให้อีกฝ่าย",
        "en": "I've never acknowledged my part in damaging a relationship without blaming the other person."
      },
      {
        "th": "ฉันไม่เคยอยู่เคียงข้างคนรักระหว่างการเปลี่ยนแปลงครั้งใหญ่ที่ทำให้ชีวิตประจำวันของเราต้องเปลี่ยนไปทั้งหมด",
        "en": "I've never stood by my partner through a major change that completely reshaped our everyday life."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจให้อภัยเรื่องที่กระทบความรู้สึกอย่างมากโดยต้องใช้เวลาทบทวนขอบเขตของตัวเองก่อน",
        "en": "I've never decided to forgive something deeply hurtful without first taking time to reconsider my own boundaries."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "basic",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ฉันไม่เคยเข้าไปชวนคนที่เพิ่งรู้จักในกิจกรรมกลุ่มคุยต่อจนได้เพื่อนใหม่",
        "en": "I've never started a conversation with someone I had just met at a group activity and ended up making a new friend."
      },
      {
        "th": "ฉันไม่เคยสนิทกับคนที่นั่งข้างกันในห้องเรียนหรือที่ทำงานจนกลายเป็นเพื่อนนอกเวลา",
        "en": "I've never become close friends with someone who sat next to me in class or at work and started hanging out outside of it."
      },
      {
        "th": "ฉันไม่เคยลองทำกิจกรรมที่ตัวเองไม่ถนัดเพียงเพราะเพื่อนชวน",
        "en": "I've never tried an activity I wasn't good at simply because a friend invited me."
      },
      {
        "th": "ฉันไม่เคยแบ่งขนมชิ้นสุดท้ายให้เพื่อนทั้งที่ตัวเองก็อยากกิน",
        "en": "I've never shared the last piece of a snack with a friend even though I wanted it too."
      },
      {
        "th": "ฉันไม่เคยรวมตัวกับเพื่อนทำอาหารกินกันที่บ้านแทนการออกไปข้างนอก",
        "en": "I've never gathered with friends to cook and eat at someone's home instead of going out."
      },
      {
        "th": "ฉันไม่เคยตั้งชื่อเล่นเฉพาะกลุ่มให้เพื่อนคนหนึ่งจนทุกคนเรียกตาม",
        "en": "I've never given a friend a nickname that became so popular the whole group started using it."
      },
      {
        "th": "ฉันไม่เคยถ่ายรูปหมู่กับเพื่อนซ้ำหลายรอบเพราะยังไม่มีรูปไหนถูกใจทุกคน",
        "en": "I've never retaken group photos with friends several times because no picture pleased everyone."
      },
      {
        "th": "ฉันไม่เคยเล่นเกมทายคำกับเพื่อนแล้วใบ้คำจนทุกคนเดาผิดไปคนละทาง",
        "en": "I've never played a word-guessing game with friends and given a clue that sent everyone in the wrong direction."
      },
      {
        "th": "ฉันไม่เคยนั่งฟังเพื่อนเล่าเรื่องเดิมซ้ำ ๆ โดยยังตั้งใจฟังเหมือนรอบแรก",
        "en": "I've never listened to a friend tell the same story again while paying attention as if it were the first time."
      },
      {
        "th": "ฉันไม่เคยช่วยเพื่อนเลือกของขวัญให้คนอื่นจนสุดท้ายใช้เวลาตัดสินใจนานกว่าคนซื้อเอง",
        "en": "I've never helped a friend choose a gift for someone else and ended up taking longer to decide than the actual buyer."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "medium",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ฉันไม่เคยบอกเพื่อนตรง ๆ ว่าคำพูดบางอย่างของเขาทำให้ฉันรู้สึกแย่",
        "en": "I've never told a friend directly that something they said made me feel bad."
      },
      {
        "th": "ฉันไม่เคยช่วยเพื่อนวางแผนจัดการภาระค่าใช้จ่ายโดยไม่เข้าไปตัดสินการใช้เงินของเขา",
        "en": "I've never helped a friend plan how to manage their expenses without judging how they spent their money."
      },
      {
        "th": "ฉันไม่เคยรับหน้าที่จัดทริปกลุ่มแล้วต้องตามเก็บเงินจากเพื่อนทุกคนให้ครบ",
        "en": "I've never taken charge of organizing a group trip and had to chase everyone for their share of the money."
      },
      {
        "th": "ฉันไม่เคยปฏิเสธช่วยเพื่อนในเรื่องที่ขัดกับหลักการของตัวเอง แม้จะกลัวว่าเขาจะเสียความรู้สึก",
        "en": "I've never refused to help a friend with something that went against my principles, even though I worried they might be upset."
      },
      {
        "th": "ฉันไม่เคยปรับแผนของตัวเองเพื่อช่วยเพื่อนในช่วงที่เขามีปัญหาเรื่องงานหรือการเรียน",
        "en": "I've never changed my own plans to help a friend through a problem at work or school."
      },
      {
        "th": "ฉันไม่เคยเป็นคนกลางไกล่เกลี่ยเมื่อเพื่อนสองคนในกลุ่มทะเลาะกัน",
        "en": "I've never acted as a mediator when two friends in my group had an argument."
      },
      {
        "th": "ฉันไม่เคยแสดงความยินดีกับเพื่อนอย่างจริงใจทั้งที่ตัวเองกำลังผิดหวังกับเรื่องเดียวกัน",
        "en": "I've never sincerely congratulated a friend while feeling disappointed about not achieving the same thing myself."
      },
      {
        "th": "ฉันไม่เคยให้เพื่อนยืมของสำคัญแล้วต้องรวบรวมความกล้าเพื่อทวงคืนเมื่อถึงเวลา",
        "en": "I've never lent a friend something important and then had to work up the courage to ask for it back."
      },
      {
        "th": "ฉันไม่เคยเตือนเพื่อนตรง ๆ เกี่ยวกับพฤติกรรมที่อาจสร้างปัญหาให้เขาในอนาคต",
        "en": "I've never directly warned a friend about behavior that could cause problems for them in the future."
      },
      {
        "th": "ฉันไม่เคยยอมรับต่อหน้ากลุ่มเพื่อนว่าตัวเองเป็นต้นเหตุที่ทำให้แผนของทุกคนผิดพลาด",
        "en": "I've never admitted in front of my friend group that I was the reason everyone's plans went wrong."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "high",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ฉันไม่เคยยุติมิตรภาพที่ผูกพันกันมานานเพราะอีกฝ่ายละเมิดขอบเขตของตัวเองซ้ำ ๆ",
        "en": "I've never ended a long-standing friendship because the other person repeatedly crossed my boundaries."
      },
      {
        "th": "ฉันไม่เคยเผชิญหน้ากับเพื่อนสนิทเรื่องการกระทำที่ทำร้ายคนอื่น แม้รู้ว่าอาจทำให้เราห่างกัน",
        "en": "I've never confronted a close friend about behavior that hurt others, even though I knew it might drive us apart."
      },
      {
        "th": "ฉันไม่เคยเลือกไม่ร่วมโกหกเพื่อปกป้องเพื่อน แม้ความจริงอาจทำให้เขาเสียประโยชน์",
        "en": "I've never refused to lie to protect a friend, even though the truth might put them at a disadvantage."
      },
      {
        "th": "ฉันไม่เคยยอมรับกับเพื่อนสนิทว่าตัวเองรู้สึกอิจฉาความสำเร็จของเขา",
        "en": "I've never admitted to a close friend that I felt jealous of their success."
      },
      {
        "th": "ฉันไม่เคยอยู่เคียงข้างเพื่อนในช่วงที่เขาสูญเสียสิ่งสำคัญและต้องใช้เวลานานกว่าจะฟื้นตัว",
        "en": "I've never stood by a friend after they lost something important and needed a long time to recover."
      },
      {
        "th": "ฉันไม่เคยรับผิดชอบต่อผลกระทบที่ตัวเองสร้างให้เพื่อน แม้รู้ว่าคำขอโทษอาจทำให้ทุกอย่างกลับมาเหมือนเดิมไม่ได้",
        "en": "I've never taken responsibility for the harm I caused a friend, even knowing that an apology might not make things the way they were before."
      },
      {
        "th": "ฉันไม่เคยเปิดใจคุยกับเพื่อนสนิทหลังพบว่ามุมมองการใช้ชีวิตของเราเปลี่ยนไปมาก",
        "en": "I've never had an open conversation with a close friend after realizing our views on life had changed significantly."
      },
      {
        "th": "ฉันไม่เคยเลือกถอยออกจากความขัดแย้งในกลุ่มเพราะไม่อยากเป็นคนเติมเชื้อไฟให้สถานการณ์แย่ลง",
        "en": "I've never stepped away from a group conflict because I didn't want to make the situation worse."
      },
      {
        "th": "ฉันไม่เคยยอมรับต่อหน้าเพื่อนทั้งกลุ่มว่าข้อมูลที่ตัวเองเล่าทำให้เกิดความเข้าใจผิด",
        "en": "I've never admitted in front of my whole friend group that something I said had caused a misunderstanding."
      },
      {
        "th": "ฉันไม่เคยให้ความช่วยเหลือเพื่อนในเรื่องใหญ่โดยไม่คาดหวังว่าจะได้รับสิ่งตอบแทน",
        "en": "I've never given a friend major help without expecting anything in return."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "basic",
    "category": "party-lifestyle",
    "prompts": [
      {
        "th": "ฉันไม่เคยร้องเพลงคาราโอเกะต่อหน้าคนทั้งห้องทั้งที่ร้องเพลงไม่เก่ง",
        "en": "I've never sung karaoke in front of a whole room even though I wasn't a good singer."
      },
      {
        "th": "ฉันไม่เคยแต่งตัวตามธีมงานปาร์ตี้อย่างเต็มที่จนคนจำได้ทั้งงาน",
        "en": "I've never gone all out with a party theme outfit and become memorable to everyone there."
      },
      {
        "th": "ฉันไม่เคยออกไปเต้นกลางฟลอร์ทั้งที่ไม่รู้จังหวะหรือท่าเต้นเลย",
        "en": "I've never gone out to dance in the middle of the floor without knowing the rhythm or moves."
      },
      {
        "th": "ฉันไม่เคยเล่นเกมในงานปาร์ตี้ทั้งที่ยังไม่เข้าใจกติกาแล้วค่อยเรียนรู้ระหว่างเล่น",
        "en": "I've never joined a party game without understanding the rules and figured them out as I played."
      },
      {
        "th": "ฉันไม่เคยแวะกินอาหารร้านรถเข็นช่วงดึกหลังออกจากงานปาร์ตี้",
        "en": "I've never stopped for some late-night street food after leaving a party."
      },
      {
        "th": "ฉันไม่เคยลองสั่งเครื่องดื่มสูตรใหม่ที่ยังไม่รู้จักมาก่อนในงานสังสรรค์",
        "en": "I've never tried ordering a new drink I wasn't familiar with at a social gathering."
      },
      {
        "th": "ฉันไม่เคยอยู่ช่วยเก็บสถานที่หลังงานเลี้ยงจบจนเป็นกลุ่มสุดท้ายที่กลับ",
        "en": "I've never stayed behind to help clean up after a party and ended up being among the last people to leave."
      },
      {
        "th": "ฉันไม่เคยถ่ายรูปกับเพื่อนในตู้ถ่ายรูปอัตโนมัติแล้วเก็บแถบรูปไว้เป็นที่ระลึก",
        "en": "I've never taken photos with friends in a photo booth and kept the photo strip as a souvenir."
      },
      {
        "th": "ฉันไม่เคยรับหน้าที่เลือกเพลงเปิดในงานปาร์ตี้แล้วต้องคอยดูว่าเพลงไหนทำให้คนสนุก",
        "en": "I've never been in charge of choosing party music and had to watch which songs got everyone excited."
      },
      {
        "th": "ฉันไม่เคยไปถึงสถานที่จัดงานก่อนเวลาเพื่อช่วยเพื่อนตกแต่งสถานที่",
        "en": "I've never arrived early at an event venue to help friends decorate it."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "medium",
    "category": "party-lifestyle",
    "prompts": [
      {
        "th": "ฉันไม่เคยวางงบประมาณสำหรับไปคอนเสิร์ตหรืองานเทศกาลแล้วต้องเลือกระหว่างค่าบัตรกับค่าเดินทาง",
        "en": "I've never planned a budget for a concert or festival and had to choose between spending on the ticket and transportation."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจไปงานอีเวนต์คนเดียวหลังจากเพื่อนที่นัดกันไว้ยกเลิกกะทันหัน",
        "en": "I've never decided to attend an event alone after a friend who had planned to come suddenly cancelled."
      },
      {
        "th": "ฉันไม่เคยต้องคอยนัดจุดรวมตัวให้เพื่อนในงานที่มีคนเยอะจนกลัวว่าจะพลัดหลงกัน",
        "en": "I've never had to coordinate a meeting point for friends at a crowded event because we were worried about getting separated."
      },
      {
        "th": "ฉันไม่เคยต้องแก้ปัญหาการจองที่พักหรือการเดินทางให้กลุ่มเพื่อนก่อนออกไปงานเทศกาล",
        "en": "I've never had to fix a booking problem for my friends' accommodation or transportation before heading to a festival."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจออกจากงานก่อนเวลาเพราะรู้สึกว่าจำนวนคนหรือบรรยากาศเริ่มไม่เหมาะกับตัวเอง",
        "en": "I've never decided to leave an event early because the crowd or atmosphere no longer felt right for me."
      },
      {
        "th": "ฉันไม่เคยจ่ายเงินซื้อตั๋วงานแสดงไปแล้วต้องปรับแผนเพราะกำหนดการเปลี่ยนกะทันหัน",
        "en": "I've never bought a ticket to a show and then had to change my plans because the schedule suddenly changed."
      },
      {
        "th": "ฉันไม่เคยจัดการเรื่องรถกลับให้เพื่อนทั้งกลุ่มก่อนงานเลี้ยงจะเลิก",
        "en": "I've never arranged transportation home for my entire group of friends before a party ended."
      },
      {
        "th": "ฉันไม่เคยต้องคุยกับผู้จัดงานเพื่อแก้ปัญหาเมื่อรายละเอียดสำคัญของงานเปลี่ยนไปในวันจริง",
        "en": "I've never had to speak with an event organizer to resolve an issue when important details changed on the day."
      },
      {
        "th": "ฉันไม่เคยสมัครเข้าร่วมกิจกรรมบนเวทีในงานเทศกาลทั้งที่ไม่รู้ว่าจะต้องเจอกับอะไร",
        "en": "I've never signed up for a stage activity at a festival without knowing what to expect."
      },
      {
        "th": "ฉันไม่เคยต้องจัดการปัญหาการจองโต๊ะผิดพลาดเมื่อพาเพื่อนกลุ่มใหญ่ไปงานสังสรรค์",
        "en": "I've never had to deal with a reservation mix-up when bringing a large group of friends to a social gathering."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "high",
    "category": "party-lifestyle",
    "prompts": [
      {
        "th": "ฉันไม่เคยปฏิเสธการดื่มต่อหน้าคนทั้งวงแม้จะถูกกดดันให้ชนแก้ว",
        "en": "I've never refused a drink in front of the whole group even when I was pressured to raise a glass."
      },
      {
        "th": "ฉันไม่เคยเข้าไปหยุดสถานการณ์เมื่อเห็นใครสักคนแสดงพฤติกรรมไม่เหมาะสมต่อเพื่อนในงาน",
        "en": "I've never stepped in when I saw someone behaving inappropriately toward my friend at an event."
      },
      {
        "th": "ฉันไม่เคยออกจากงานเลี้ยงเพื่อดูแลเพื่อนที่รู้สึกไม่สบายแทนที่จะสนุกกับงานต่อ",
        "en": "I've never left a party to take care of a friend who felt unwell instead of continuing to enjoy the event."
      },
      {
        "th": "ฉันไม่เคยรับผิดชอบต่อปัญหาเสียงดังจากงานที่ตัวเองจัดและต้องออกไปขอโทษเพื่อนบ้าน",
        "en": "I've never taken responsibility for noise caused by an event I organized and had to apologize to the neighbors."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจยกเลิกงานเพราะพบว่าสถานที่จัดงานไม่ปลอดภัยต่อผู้เข้าร่วม",
        "en": "I've never decided to cancel an event after discovering that the venue was unsafe for attendees."
      },
      {
        "th": "ฉันไม่เคยรับหน้าที่ประสานงานหลักเมื่อกิจกรรมที่จัดไว้เกิดปัญหาหลายอย่างพร้อมกัน",
        "en": "I've never taken over as the main coordinator when an event ran into several problems at once."
      },
      {
        "th": "ฉันไม่เคยต้องเผชิญคำวิจารณ์จากผู้เข้าร่วมหลังงานที่ตัวเองจัดไม่เป็นไปตามที่คาดหวัง",
        "en": "I've never had to face criticism from attendees after an event I organized failed to meet expectations."
      },
      {
        "th": "ฉันไม่เคยยอมรับต่อหน้าผู้ร่วมงานว่าตัวเองตัดสินใจผิดพลาดเรื่องงบประมาณจนต้องปรับแผนทั้งหมด",
        "en": "I've never admitted in front of event participants that I made a budget mistake that required the entire plan to change."
      },
      {
        "th": "ฉันไม่เคยแจ้งผู้จัดงานเกี่ยวกับเหตุการณ์ไม่เหมาะสมที่เกิดขึ้น แม้คนที่เกี่ยวข้องจะเป็นคนรู้จักของตัวเอง",
        "en": "I've never reported inappropriate behavior at an event even when the person involved was someone I knew."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจหยุดกิจกรรมของกลุ่มเมื่อเห็นว่าบรรยากาศเริ่มไม่ปลอดภัย แม้คนส่วนใหญ่จะไม่เห็นด้วย",
        "en": "I've never decided to stop a group activity when the atmosphere started to feel unsafe, even though most people disagreed."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "basic",
    "category": "funny-embarrassing",
    "prompts": [
      {
        "th": "ฉันไม่เคยโบกมือทักคนแปลกหน้าเพราะคิดว่าเป็นเพื่อนตัวเอง",
        "en": "I've never waved at a stranger because I thought they were my friend."
      },
      {
        "th": "ฉันไม่เคยหัวเราะมุกของตัวเองก่อนพูดจบจนคนอื่นต้องรอให้เล่าต่อ",
        "en": "I've never laughed at my own joke before finishing it and made everyone wait for the rest."
      },
      {
        "th": "ฉันไม่เคยร้องเพลงผิดเนื้ออย่างมั่นใจจนเพื่อนต้องช่วยแก้ให้",
        "en": "I've never confidently sung the wrong lyrics until my friends had to correct me."
      },
      {
        "th": "ฉันไม่เคยเรียกชื่อคนผิดระหว่างบทสนทนาจนต้องรีบแก้ตัว",
        "en": "I've never called someone by the wrong name during a conversation and had to quickly correct myself."
      },
      {
        "th": "ฉันไม่เคยเดินไปเปิดประตูผิดบานเพราะมัวแต่มองโทรศัพท์",
        "en": "I've never walked up to the wrong door because I was too busy looking at my phone."
      },
      {
        "th": "ฉันไม่เคยผลักประตูทั้งที่ต้องดึงจนคนข้างหลังต้องรอ",
        "en": "I've never pushed a door that clearly needed to be pulled and made the person behind me wait."
      },
      {
        "th": "ฉันไม่เคยเดินเข้าห้องแล้วลืมทันทีว่าตัวเองเข้ามาทำไม",
        "en": "I've never walked into a room and immediately forgotten why I went in."
      },
      {
        "th": "ฉันไม่เคยยิ้มทักคนที่เดินสวนมาแล้วเพิ่งรู้ว่าเขาไม่ได้มองเรา",
        "en": "I've never smiled at someone passing by and then realized they weren't looking at me."
      },
      {
        "th": "ฉันไม่เคยลืมชื่อคนที่เพิ่งได้รับการแนะนำให้รู้จัก",
        "en": "I've never forgotten the name of someone I had just been introduced to."
      },
      {
        "th": "ฉันไม่เคยเดินตามคนผิดเพราะคิดว่าเป็นเพื่อนที่เดินนำหน้า",
        "en": "I've never followed the wrong person because I thought they were the friend walking ahead of me."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "medium",
    "category": "funny-embarrassing",
    "prompts": [
      {
        "th": "ฉันไม่เคยเผลอกดถูกใจรูปเก่า ๆ ของใครบนโซเชียลแล้วรีบกดยกเลิกทันที",
        "en": "I've never accidentally liked someone's old photo on social media and immediately undone it."
      },
      {
        "th": "ฉันไม่เคยส่งข้อความผิดกลุ่มจนคนที่ไม่เกี่ยวข้องได้อ่านข้อความนั้น",
        "en": "I've never sent a message to the wrong group chat and had people who weren't involved read it."
      },
      {
        "th": "ฉันไม่เคยเข้าประชุมออนไลน์ผิดห้องแล้วทักทายทุกคนอย่างมั่นใจ",
        "en": "I've never joined the wrong online meeting and confidently greeted everyone."
      },
      {
        "th": "ฉันไม่เคยเล่ามุกให้คนอื่นฟังแล้วพบว่าคนฟังไม่เข้าใจว่ามันตลกตรงไหน",
        "en": "I've never told someone a joke and realized they couldn't see what was funny about it."
      },
      {
        "th": "ฉันไม่เคยทำเสียงโทรศัพท์ดังขึ้นในสถานที่เงียบจนทุกคนหันมามอง",
        "en": "I've never had my phone make a loud noise in a quiet place and made everyone turn to look."
      },
      {
        "th": "ฉันไม่เคยเปิดฟิลเตอร์แปลก ๆ ระหว่างวิดีโอคอลโดยไม่รู้ตัว",
        "en": "I've never accidentally had a strange filter turned on during a video call without realizing it."
      },
      {
        "th": "ฉันไม่เคยแชร์หน้าจอระหว่างประชุมออนไลน์แล้วเพิ่งรู้ว่ายังเปิดแท็บส่วนตัวค้างอยู่",
        "en": "I've never shared my screen during an online meeting only to realize a personal tab was still open."
      },
      {
        "th": "ฉันไม่เคยเดินชนประตูกระจกเพราะคิดว่าเป็นทางเดินเปิดโล่ง",
        "en": "I've never walked into a glass door because I thought the way was clear."
      },
      {
        "th": "ฉันไม่เคยอ่านชื่อเมนูผิดตอนสั่งอาหารจนได้อาหารคนละอย่างกับที่ตั้งใจ",
        "en": "I've never misread a menu item while ordering and ended up with a completely different dish from the one I intended to get."
      },
      {
        "th": "ฉันไม่เคยเล่าเรื่องใครสักคนแล้วเพิ่งรู้ว่าคนที่ฟังก็คือคนที่อยู่ในเรื่องนั้น",
        "en": "I've never told a story about someone and then realized the person listening was the very person in the story."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "high",
    "category": "funny-embarrassing",
    "prompts": [
      {
        "th": "ฉันไม่เคยขึ้นพูดต่อหน้าคนจำนวนมากแล้วลืมเนื้อหาที่เตรียมมาจนต้องด้นสดทั้งหมด",
        "en": "I've never spoken in front of a large audience, forgotten my prepared speech, and had to improvise the whole thing."
      },
      {
        "th": "ฉันไม่เคยสะดุดล้มต่อหน้าคนจำนวนมากในจังหวะที่ทุกสายตากำลังมองมา",
        "en": "I've never tripped and fallen in front of a large crowd while everyone was watching."
      },
      {
        "th": "ฉันไม่เคยเข้ารับการสัมภาษณ์แล้วตื่นเต้นจนตอบคำถามง่าย ๆ ไม่ออก",
        "en": "I've never gone to an interview and been so nervous that I couldn't answer simple questions."
      },
      {
        "th": "ฉันไม่เคยเดินขึ้นเวทีผิดคนเพราะเข้าใจว่าพิธีกรกำลังเรียกชื่อตัวเอง",
        "en": "I've never walked onto a stage by mistake because I thought the host was calling my name."
      },
      {
        "th": "ฉันไม่เคยพยายามทำตัวให้ดูเท่ต่อหน้าคนอื่นแล้วลงเอยด้วยความเปิ่นมากกว่าเดิม",
        "en": "I've never tried to look cool in front of others and ended up looking even more awkward."
      },
      {
        "th": "ฉันไม่เคยให้คำแนะนำผิด ๆ อย่างมั่นใจแล้วต้องย้อนกลับไปขอโทษคนที่ทำตาม",
        "en": "I've never confidently given someone incorrect advice and then had to go back and apologize when they followed it."
      },
      {
        "th": "ฉันไม่เคยเห็นภาพตัวเองในอดีตถูกนำขึ้นจอให้คนจำนวนมากดูโดยไม่ทันตั้งตัว",
        "en": "I've never had an old photo of myself unexpectedly displayed on a screen in front of a large audience."
      },
      {
        "th": "ฉันไม่เคยพูดผิดในงานสำคัญจนต้องหยุดอธิบายและแก้ไขต่อหน้าทุกคน",
        "en": "I've never said something wrong at an important event and had to stop to explain and correct myself in front of everyone."
      },
      {
        "th": "ฉันไม่เคยกล่าวหาคนอื่นผิด ๆ ต่อหน้ากลุ่มแล้วต้องขอโทษต่อหน้าทุกคน",
        "en": "I've never wrongly accused someone in front of a group and had to apologize publicly."
      },
      {
        "th": "ฉันไม่เคยเรียกตำแหน่งหรือคำนำหน้าของใครผิดในงานทางการจนบรรยากาศเงียบไปทั้งห้อง",
        "en": "I've never used the wrong title for someone at a formal event and made the whole room go silent."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "basic",
    "category": "secrets-personal-stories",
    "prompts": [
      {
        "th": "ฉันไม่เคยทำเป็นเข้าใจเรื่องที่คนอื่นคุยกันทั้งที่จริง ๆ ตามไม่ทัน",
        "en": "I've never pretended to understand a conversation when I was actually lost."
      },
      {
        "th": "ฉันไม่เคยแอบชอบรายการหรือแนวเพลงที่เพื่อนชอบแซวแล้วไม่กล้าบอก",
        "en": "I've never secretly enjoyed a show or music genre that my friends teased me about and felt too shy to admit it."
      },
      {
        "th": "ฉันไม่เคยเก็บของสะสมชิ้นเล็ก ๆ ไว้ในที่ส่วนตัวโดยไม่ให้ใครเห็น",
        "en": "I've never kept a small collection in a private place where nobody else could see it."
      },
      {
        "th": "ฉันไม่เคยซ้อมร้องเพลงหรือเต้นอยู่คนเดียวแล้วหยุดทันทีเมื่อมีคนเดินเข้ามา",
        "en": "I've never practiced singing or dancing alone and immediately stopped when someone walked in."
      },
      {
        "th": "ฉันไม่เคยอ้างเหตุผลอื่นเพื่อปฏิเสธนัดเพราะจริง ๆ แค่อยากอยู่บ้าน",
        "en": "I've never made up another reason to turn down an invitation when I simply wanted to stay home."
      },
      {
        "th": "ฉันไม่เคยซ่อนขนมหรือของกินไว้ในห้องเพื่อเก็บไว้กินคนเดียว",
        "en": "I've never hidden snacks or food in my room so I could enjoy them by myself."
      },
      {
        "th": "ฉันไม่เคยบอกว่าดูหนังเรื่องหนึ่งแล้วทั้งที่ยังไม่ได้ดูเพื่อให้คุยกับเพื่อนรู้เรื่อง",
        "en": "I've never claimed to have watched a movie I hadn't seen just to keep up with a conversation with friends."
      },
      {
        "th": "ฉันไม่เคยแอบอ่านรีวิวหรือดูสปอยล์ก่อนดูหนังแล้วทำเป็นเดาเนื้อเรื่องได้เอง",
        "en": "I've never secretly read reviews or watched spoilers before a movie and then pretended I had figured out the plot myself."
      },
      {
        "th": "ฉันไม่เคยใช้ชื่อในเกมหรือชื่อบัญชีออนไลน์ที่ไม่อยากให้คนรู้จักในชีวิตจริงรู้",
        "en": "I've never used a gaming name or online username that I didn't want people I knew in real life to discover."
      },
      {
        "th": "ฉันไม่เคยตั้งชื่อให้ต้นไม้หรือของใช้ชิ้นโปรดแล้วพูดกับมันเหมือนเป็นเพื่อน",
        "en": "I've never given a name to a plant or favorite possession and talked to it as if it were a friend."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "medium",
    "category": "secrets-personal-stories",
    "prompts": [
      {
        "th": "ฉันไม่เคยเก็บเรื่องที่กำลังสมัครงานใหม่ไว้เป็นความลับจนกว่าจะรู้ผลแน่นอน",
        "en": "I've never kept a job application secret until I knew the final result."
      },
      {
        "th": "ฉันไม่เคยทำตัวมั่นใจต่อหน้าคนอื่นทั้งที่ข้างในกลัวว่าจะทำสิ่งนั้นไม่สำเร็จ",
        "en": "I've never acted confident in front of others while secretly fearing I would fail."
      },
      {
        "th": "ฉันไม่เคยเขียนบันทึกความรู้สึกส่วนตัวแล้วไม่ยอมให้ใครอ่านแม้แต่คนสนิท",
        "en": "I've never written a personal journal and refused to let anyone read it, even someone close to me."
      },
      {
        "th": "ฉันไม่เคยแสดงท่าทีว่าชอบของขวัญที่ได้รับทั้งที่จริง ๆ ไม่ตรงกับรสนิยมของตัวเอง",
        "en": "I've never acted as though I liked a gift even though it wasn't really my taste."
      },
      {
        "th": "ฉันไม่เคยซ่อนทักษะพิเศษของตัวเองจากเพื่อนร่วมงานจนกว่าจะถึงเวลาที่เหมาะสม",
        "en": "I've never kept a special skill hidden from my coworkers until the right moment."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจเรื่องสำคัญด้วยตัวเองโดยไม่เล่าให้กลุ่มเพื่อนฟังล่วงหน้า",
        "en": "I've never made an important decision on my own without telling my friend group beforehand."
      },
      {
        "th": "ฉันไม่เคยเก็บความรู้สึกผิดหวังจากคนใกล้ตัวไว้เพราะไม่อยากให้เขารู้สึกผิด",
        "en": "I've never hidden my disappointment in someone close to me because I didn't want them to feel guilty."
      },
      {
        "th": "ฉันไม่เคยช่วยเหลือใครอยู่เบื้องหลังโดยตั้งใจไม่ให้คนอื่นรู้ว่าตัวเองเป็นคนทำ",
        "en": "I've never helped someone behind the scenes while deliberately keeping others from knowing I was responsible."
      },
      {
        "th": "ฉันไม่เคยเก็บความเสียใจจากการตัดสินใจครั้งหนึ่งไว้คนเดียวโดยไม่เล่าให้ใครฟัง",
        "en": "I've never kept the regret of a particular decision to myself without telling anyone about it."
      },
      {
        "th": "ฉันไม่เคยตั้งเป้าหมายส่วนตัวบางอย่างไว้เงียบ ๆ แล้วลงมือทำโดยไม่ประกาศให้ใครรู้",
        "en": "I've never quietly set a personal goal and worked toward it without announcing it to anyone."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "general",
    "difficulty": "high",
    "category": "secrets-personal-stories",
    "prompts": [
      {
        "th": "ฉันไม่เคยเก็บการตัดสินใจครั้งใหญ่ไว้กับตัวเองเป็นเวลานานเพราะกลัวว่าจะถูกคนรอบข้างคัดค้าน",
        "en": "I've never kept a major decision to myself for a long time because I was afraid people around me would object."
      },
      {
        "th": "ฉันไม่เคยยอมรับกับตัวเองว่าภาพลักษณ์ที่แสดงต่อคนอื่นต่างจากความรู้สึกข้างในอย่างมาก",
        "en": "I've never admitted to myself that the image I showed others was very different from how I truly felt inside."
      },
      {
        "th": "ฉันไม่เคยบอกคนที่ไว้ใจว่าความสำเร็จที่คนอื่นชื่นชมต้องแลกกับบางสิ่งที่ตัวเองสูญเสียไป",
        "en": "I've never told someone I trusted that a success others admired had cost me something important."
      },
      {
        "th": "ฉันไม่เคยเก็บความรู้สึกผิดจากการตัดสินใจในอดีตไว้จนส่งผลต่อความมั่นใจในตัวเองปัจจุบัน",
        "en": "I've never held on to guilt over a past decision until it affected my confidence in the present."
      },
      {
        "th": "ฉันไม่เคยปิดบังความต้องการที่แท้จริงของตัวเองเพียงเพื่อให้คนรอบข้างมองว่าทุกอย่างเรียบร้อยดี",
        "en": "I've never hidden what I truly wanted just to make people around me believe everything was fine."
      },
      {
        "th": "ฉันไม่เคยแสดงความเข้มแข็งต่อหน้าทุกคนทั้งที่ภายในกำลังรู้สึกเปราะบางอย่างมาก",
        "en": "I've never acted strong in front of everyone while feeling extremely vulnerable inside."
      },
      {
        "th": "ฉันไม่เคยเก็บความฝันที่สำคัญที่สุดของตัวเองไว้เงียบ ๆ เพราะกลัวว่าจะถูกหัวเราะเยาะ",
        "en": "I've never kept my most important dream to myself because I was afraid people would laugh at it."
      },
      {
        "th": "ฉันไม่เคยเลือกเงียบเพื่อรักษาบรรยากาศทั้งที่มีเรื่องสำคัญที่ตัวเองควรพูดออกไป",
        "en": "I've never chosen to stay silent to keep the peace when there was something important I should have said."
      },
      {
        "th": "ฉันไม่เคยยอมรับกับคนใกล้ตัวว่าตัวเองกำลังใช้ชีวิตตามความคาดหวังของคนอื่นมากกว่าความต้องการของตัวเอง",
        "en": "I've never admitted to someone close to me that I was living according to other people's expectations more than my own wishes."
      },
      {
        "th": "ฉันไม่เคยเปิดเผยเรื่องส่วนตัวที่ฝังใจให้คนที่ไว้ใจฟังทั้งที่รู้ว่าการพูดออกมาอาจทำให้ตัวเองรู้สึกสะเทือนใจ",
        "en": "I've never shared a deeply personal experience with someone I trusted, even though I knew talking about it might be emotionally difficult."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "basic",
    "category": "life-experiences",
    "prompts": [
      {
        "th": "ฉันไม่เคยเดินเข้าไปร้านจำหน่ายสินค้าเพื่อผู้ใหญ่แล้วเลือกซื้อของด้วยตัวเอง",
        "en": "I've never walked into an adult store and chosen something for myself."
      },
      {
        "th": "ฉันไม่เคยดูหนังอีโรติกกับคนที่ไว้ใจแล้วแกล้งทำเป็นไม่เขิน",
        "en": "I've never watched an erotic film with someone I trusted and pretended I wasn't blushing."
      },
      {
        "th": "ฉันไม่เคยเลือกชุดนอนหรือชุดชั้นในที่ดูเซ็กซี่กว่าปกติเพื่อคืนพิเศษ",
        "en": "I've never chosen sleepwear or lingerie that was sexier than usual for a special night."
      },
      {
        "th": "ฉันไม่เคยไปชมการแสดงเบอร์เลสก์หรือคาบาเรต์สำหรับผู้ใหญ่",
        "en": "I've never attended an adults-only burlesque or cabaret performance."
      },
      {
        "th": "ฉันไม่เคยอ่านนิยายอีโรติกจนต้องวางหนังสือเพราะเนื้อหาทำให้เขิน",
        "en": "I've never had to put down an erotic novel because its content made me blush."
      },
      {
        "th": "ฉันไม่เคยได้รับคำชมเรื่องรูปร่างจากคนที่ไม่ใช่คนรักแล้วแอบปลื้มอยู่ทั้งวัน",
        "en": "I've never received a compliment about my figure from someone who wasn't my partner and secretly felt pleased all day."
      },
      {
        "th": "ฉันไม่เคยซื้อเทียนหอมหรือน้ำมันนวดเพื่อสร้างบรรยากาศในคืนพิเศษ",
        "en": "I've never bought scented candles or massage oil to set the mood for a special evening."
      },
      {
        "th": "ฉันไม่เคยถ่ายภาพตัวเองในลุคเย้ายวนเพื่อเก็บไว้ดูเป็นการส่วนตัว",
        "en": "I've never taken a sensual photo of myself to keep for private viewing."
      },
      {
        "th": "ฉันไม่เคยจองบริการสปาหรือห้องอาบน้ำส่วนตัวสำหรับคู่รักกับคนที่กำลังคบหา",
        "en": "I've never booked a couples' spa or private bathing experience with someone I was dating."
      },
      {
        "th": "ฉันไม่เคยคุยเรื่องความชอบส่วนตัวสำหรับผู้ใหญ่กับเพื่อนสนิทอย่างเปิดอก",
        "en": "I've never openly discussed adult preferences with a close friend."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "medium",
    "category": "life-experiences",
    "prompts": [
      {
        "th": "ฉันไม่เคยคุยกับคนรักอย่างตรงไปตรงมาเรื่องการคุมกำเนิดและการป้องกันโรคติดต่อทางเพศก่อนมีความใกล้ชิด",
        "en": "I've never had an open conversation with my partner about contraception and STI prevention before becoming intimate."
      },
      {
        "th": "ฉันไม่เคยเป็นฝ่ายชวนคนรักไปพักค้างคืนในที่พักส่วนตัวเพื่อใช้เวลาสองต่อสอง",
        "en": "I've never been the one to suggest an overnight stay somewhere private to spend time alone with my partner."
      },
      {
        "th": "ฉันไม่เคยทดลองสวมบทบาทสมมติในสถานการณ์โรแมนติกกับคู่หลังจากตกลงขอบเขตตรงกัน",
        "en": "I've never tried romantic role-play with a partner after agreeing on boundaries together."
      },
      {
        "th": "ฉันไม่เคยบอกคนรักตรง ๆ ว่าการสัมผัสแบบไหนทำให้สบายใจหรือไม่สบายใจ",
        "en": "I've never directly told my partner which kinds of touch made me feel comfortable or uncomfortable."
      },
      {
        "th": "ฉันไม่เคยส่งข้อความหยอกล้อเชิงยั่วยวนให้คนรักในเวลาที่เหมาะสม",
        "en": "I've never sent my partner a suggestive, teasing message at an appropriate moment."
      },
      {
        "th": "ฉันไม่เคยเล่นเกมการ์ดคำถามสำหรับผู้ใหญ่เพื่อเปิดประเด็นเรื่องความใกล้ชิดกับคู่",
        "en": "I've never played an adult-themed question card game to start a conversation about intimacy with my partner."
      },
      {
        "th": "ฉันไม่เคยลองใช้ผ้าปิดตาในกิจกรรมใกล้ชิดหลังจากทั้งคู่ตกลงกันไว้",
        "en": "I've never tried using a blindfold during an intimate activity after we had both agreed to it."
      },
      {
        "th": "ฉันไม่เคยเข้าคลาสเต้นคู่ที่มีท่าทางใกล้ชิดมากกว่าที่ตัวเองถนัด",
        "en": "I've never taken a partner dance class with moves that felt more intimate than I was used to."
      },
      {
        "th": "ฉันไม่เคยทดลองใช้อุปกรณ์สำหรับผู้ใหญ่ร่วมกับคู่หลังจากพูดคุยและตกลงกันก่อน",
        "en": "I've never tried an adult product with a partner after discussing it and agreeing beforehand."
      },
      {
        "th": "ฉันไม่เคยตกลงใช้คำหยุด (Safe Word) ก่อนลองกิจกรรมใหม่ที่ต้องอาศัยขอบเขตชัดเจน",
        "en": "I've never agreed on a safe word before trying a new activity that required clear boundaries."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "high",
    "category": "life-experiences",
    "prompts": [
      {
        "th": "ฉันไม่เคยคุยกับคนรักอย่างจริงจังเมื่อระดับความต้องการทางเพศของเราต่างกัน",
        "en": "I've never had a serious conversation with my partner about having different levels of sexual desire."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจตรวจโรคติดต่อทางเพศสัมพันธ์ร่วมกับคู่ก่อนเริ่มความสัมพันธ์ทางเพศ",
        "en": "I've never decided to get screened for sexually transmitted infections together with a partner before becoming sexually involved."
      },
      {
        "th": "ฉันไม่เคยยอมรับกับคนรักว่าความกังวลเกี่ยวกับรูปร่างทำให้ไม่กล้าเปิดเผยตัวเองในช่วงใกล้ชิด",
        "en": "I've never admitted to my partner that concerns about my body made me feel hesitant during intimacy."
      },
      {
        "th": "ฉันไม่เคยหยุดความใกล้ชิดกลางคันแล้วอธิบายว่าตัวเองยังไม่พร้อม แม้กลัวอีกฝ่ายผิดหวัง",
        "en": "I've never paused an intimate moment to explain that I wasn't ready, even though I worried the other person might be disappointed."
      },
      {
        "th": "ฉันไม่เคยพูดคุยเรื่องจินตนาการหรือความชอบที่แตกต่างกันกับคู่โดยไม่กดดันให้อีกฝ่ายต้องทำตาม",
        "en": "I've never discussed different fantasies or preferences with a partner without pressuring them to try anything."
      },
      {
        "th": "ฉันไม่เคยคุยอย่างจริงจังว่าต้องการความสัมพันธ์แบบผูกขาดหรือเปิดกว้างก่อนตกลงผูกพันกัน",
        "en": "I've never had a serious conversation about whether I wanted an exclusive or open relationship before making a commitment."
      },
      {
        "th": "ฉันไม่เคยยอมรับกับคนรักว่าตัวเองกังวลว่าจะทำให้อีกฝ่ายผิดหวังในช่วงเวลาส่วนตัว",
        "en": "I've never admitted to my partner that I worried I might disappoint them during an intimate moment."
      },
      {
        "th": "ฉันไม่เคยขอคำปรึกษาจากผู้เชี่ยวชาญเกี่ยวกับปัญหาความใกล้ชิดหรือสุขภาพทางเพศที่เราคุยกันเองแล้วยังแก้ไม่ได้",
        "en": "I've never sought professional advice about an intimacy or sexual-health concern that we couldn't resolve by talking together."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจไม่สานต่อความสัมพันธ์เพราะความต้องการและขอบเขตเรื่องความใกล้ชิดไม่เข้ากัน",
        "en": "I've never chosen not to continue a relationship because our needs and boundaries around intimacy were incompatible."
      },
      {
        "th": "ฉันไม่เคยเปิดเผยประสบการณ์ใกล้ชิดในอดีตให้คนรักฟัง เพราะประสบการณ์นั้นส่งผลต่อสิ่งที่ทำให้รู้สึกปลอดภัยในความสัมพันธ์ปัจจุบัน",
        "en": "I've never shared a past intimate experience with my partner because it affected what made me feel safe in our relationship today."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "basic",
    "category": "love-relationships",
    "prompts": [
      {
        "th": "ฉันไม่เคยเป็นฝ่ายเริ่มจูบก่อนเมื่อมั่นใจว่าอีกฝ่ายก็ต้องการเหมือนกัน",
        "en": "I've never initiated a kiss when I was sure the other person wanted it too."
      },
      {
        "th": "ฉันไม่เคยจับมือคนที่กำลังเดตกันระหว่างเดินเล่นในที่สาธารณะ",
        "en": "I've never held hands with someone I was dating while walking together in public."
      },
      {
        "th": "ฉันไม่เคยจงใจสบตาคนที่ถูกใจนานกว่าปกติเพื่อส่งสัญญาณว่ากำลังสนใจ",
        "en": "I've never deliberately held eye contact longer than usual to show someone I was interested in them."
      },
      {
        "th": "ฉันไม่เคยหยอกคนที่กำลังคุยด้วยด้วยคำพูดสองแง่สองง่ามแบบมีชั้นเชิง",
        "en": "I've never teased someone I was seeing with a cleverly suggestive remark."
      },
      {
        "th": "ฉันไม่เคยได้รับจูบที่แก้มหรือหน้าผากจากคนที่กำลังเดตแล้วแอบเขิน",
        "en": "I've never received a kiss on the cheek or forehead from someone I was dating and secretly felt shy about it."
      },
      {
        "th": "ฉันไม่เคยเต้นแนบชิดกับคนที่ถูกใจในงานสังสรรค์โดยต่างฝ่ายต่างเต็มใจ",
        "en": "I've never danced closely with someone I was attracted to at a social event when we both wanted to."
      },
      {
        "th": "ฉันไม่เคยจูบคนที่กำลังเดตในลิฟต์ที่มีเพียงเราสองคน",
        "en": "I've never kissed someone I was dating in an elevator when it was just the two of us."
      },
      {
        "th": "ฉันไม่เคยจูบกับใครในรถที่จอดอยู่หลังจากเดตจบลง",
        "en": "I've never kissed someone in a parked car after a date."
      },
      {
        "th": "ฉันไม่เคยรู้สึกใจเต้นเพราะอีกฝ่ายกระซิบชมใกล้ ๆ ระหว่างออกเดต",
        "en": "I've never felt my heart race when someone whispered a compliment close to my ear during a date."
      },
      {
        "th": "ฉันไม่เคยพูดชมรูปร่างหรือเสน่ห์ทางกายของคนที่กำลังเดตด้วยอย่างตรงไปตรงมา",
        "en": "I've never openly complimented someone I was dating on their figure or physical attractiveness."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "medium",
    "category": "love-relationships",
    "prompts": [
      {
        "th": "ฉันไม่เคยทำอาหารมื้อพิเศษให้คนรักแล้วมัวแต่หยอกกันจนเกือบลืมว่าอาหารอยู่บนเตา",
        "en": "I've never cooked a special meal for my partner and gotten so caught up teasing each other that we nearly forgot the food on the stove."
      },
      {
        "th": "ฉันไม่เคยมีรอยลิปสติกติดปกเสื้อหลังเดตจนต้องหาทางเนียนก่อนกลับไปเจอคนอื่น",
        "en": "I've never had a lipstick mark on my collar after a date and had to find a way to cover it up before seeing other people."
      },
      {
        "th": "ฉันไม่เคยตั้งชื่อเล่นลับ ๆ ที่ฟังแล้วชวนเขินไว้เรียกคนรักตอนอยู่กันสองคน",
        "en": "I've never given my partner a secret, slightly embarrassing nickname that I only used when we were alone."
      },
      {
        "th": "ฉันไม่เคยแกล้งทำเป็นไม่รู้ว่าคนรักกำลังหยอดทั้งที่จับทางได้ตั้งแต่ประโยคแรก",
        "en": "I've never pretended not to notice my partner flirting when I knew exactly what they were doing from the first line."
      },
      {
        "th": "ฉันไม่เคยเข้าร้านสินค้าเพื่อผู้ใหญ่กับคนรักแล้วต่างคนต่างเขินจนเลือกอะไรไม่ถูก",
        "en": "I've never gone into an adult store with my partner and had us both get so shy that we couldn't decide what to choose."
      },
      {
        "th": "ฉันไม่เคยเตรียมบรรยากาศค่ำคืนหวาน ๆ ไว้เต็มที่แล้วแผนสะดุดเพราะรูมเมตกลับมาก่อนเวลา",
        "en": "I've never prepared a romantic evening only for the plan to be interrupted because my roommate came home early."
      },
      {
        "th": "ฉันไม่เคยเล่นเกมลงโทษขำ ๆ กับคนรักโดยตกลงกติกาและสิ่งที่ไม่โอเคกันก่อน",
        "en": "I've never played a playful forfeit game with my partner after agreeing on the rules and boundaries beforehand."
      },
      {
        "th": "ฉันไม่เคยแอบทิ้งโน้ตข้อความสองแง่สองง่ามไว้ให้คนรักเจอระหว่างวัน",
        "en": "I've never left a cheeky, suggestive note for my partner to find during the day."
      },
      {
        "th": "ฉันไม่เคยเลือกเกมกระดานสำหรับคู่รักที่มีคำถามชวนวาบหวิวมาเล่นกันสองคน",
        "en": "I've never picked an adults-only couples' board game with suggestive questions to play together."
      },
      {
        "th": "ฉันไม่เคยใช้น้ำหอมหรือโลชั่นกลิ่นพิเศษเป็นกลิ่นประจำตัวที่คนรักจดจำได้",
        "en": "I've never used a special perfume or lotion scent as a signature fragrance for my partner to remember."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "high",
    "category": "love-relationships",
    "prompts": [
      {
        "th": "ฉันไม่เคยตกลงมีความสัมพันธ์แบบ Friends with Benefits แล้วพบว่าตัวเองเริ่มมีใจเกินกว่าที่ตั้งใจไว้",
        "en": "I've never agreed to a friends-with-benefits arrangement and then found myself developing stronger feelings than I had intended."
      },
      {
        "th": "ฉันไม่เคยมีความสัมพันธ์ชั่วข้ามคืนกับคนที่เพิ่งรู้จัก โดยทั้งสองฝ่ายยินยอมและเข้าใจตรงกันว่าไม่ผูกมัด",
        "en": "I've never had a one-night stand with someone I had just met when we both consented and understood that it was noncommittal."
      },
      {
        "th": "ฉันไม่เคยมีประสบการณ์สามคนโดยทุกฝ่ายพูดคุยขอบเขตและยินยอมพร้อมใจกันก่อน",
        "en": "I've never had a threesome after everyone had discussed their boundaries and given clear consent beforehand."
      },
      {
        "th": "ฉันไม่เคยทดลองความสัมพันธ์แบบเปิดกับคนรักจริง ๆ หลังจากตกลงกติกากันชัดเจน",
        "en": "I've never actually tried an open relationship with a partner after clearly agreeing on the rules together."
      },
      {
        "th": "ฉันไม่เคยกลับไปมีความสัมพันธ์ทางกายกับแฟนเก่าหลังจากเลิกรากันไปแล้ว",
        "en": "I've never become physically intimate with an ex again after we had broken up."
      },
      {
        "th": "ฉันไม่เคยเดตคนมากกว่าหนึ่งคนในช่วงเวลาเดียวกันโดยบอกทุกฝ่ายตรง ๆ ว่ายังไม่ได้ตกลงคบแบบ Exclusive",
        "en": "I've never dated more than one person at the same time while being honest with everyone that I hadn't agreed to an exclusive relationship."
      },
      {
        "th": "ฉันไม่เคยยอมรับกับคู่เดตว่าตัวเองต้องการความสัมพันธ์แบบไม่ผูกมัดมากกว่าการคบจริงจัง",
        "en": "I've never admitted to someone I was dating that I preferred a casual relationship over a serious commitment."
      },
      {
        "th": "ฉันไม่เคยมีความสัมพันธ์ทางกายกับเพื่อนร่วมงานแล้วต้องตกลงกันว่าจะวางตัวอย่างไรเมื่อกลับไปทำงาน",
        "en": "I've never become physically involved with a coworker and then had to agree on how to act around each other at work."
      },
      {
        "th": "ฉันไม่เคยมีประสบการณ์ใกล้ชิดกับคนที่พบระหว่างเดินทางแล้วต้องกลับมาคุยกันว่าจะสานต่อความสัมพันธ์อย่างไร",
        "en": "I've never had an intimate encounter with someone I met while traveling and then had to discuss whether to continue the relationship afterward."
      },
      {
        "th": "ฉันไม่เคยหยุดแผนความใกล้ชิดเพราะอีกฝ่ายดื่มมากจนไม่สามารถยืนยันความยินยอมได้อย่างชัดเจน",
        "en": "I've never stopped an intimate encounter because the other person had been drinking too much to give clear consent."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "basic",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ฉันไม่เคยเล่นเกมทายคำสองแง่สองง่ามกับเพื่อนแล้วหัวเราะกันจนเกมแทบไปต่อไม่ได้",
        "en": "I've never played a suggestive word-guessing game with friends and laughed so much that we could barely continue."
      },
      {
        "th": "ฉันไม่เคยส่งมีมติดเรตลงกรุ๊ปเพื่อนแล้วมีคนตอบกลับมาแซ่บกว่าต้นฉบับ",
        "en": "I've never sent an adults-only meme to the group chat and had someone reply with something even cheekier."
      },
      {
        "th": "ฉันไม่เคยเดินดูสินค้าในร้านผู้ใหญ่กับเพื่อนสนิทแล้วอ่านชื่อสินค้าออกเสียงให้กันฟัง",
        "en": "I've never browsed products in an adult store with a close friend and read the product names aloud to each other."
      },
      {
        "th": "ฉันไม่เคยดูตลกเดี่ยวไมโครโฟนที่มีมุก 18+ กับเพื่อนแล้วขำดังเกินกว่าจะเก็บอาการ",
        "en": "I've never watched an adult-themed stand-up comedy show with friends and laughed too loudly to keep a straight face."
      },
      {
        "th": "ฉันไม่เคยเล่นเกมปาร์ตี้ที่มีคำถามแซ่บ ๆ กับเพื่อนแล้วต้องขอผ่านบางคำถาม",
        "en": "I've never played a party game with spicy questions and had to skip some of them."
      },
      {
        "th": "ฉันไม่เคยช่วยเพื่อนเลือกของขวัญแกล้งเจ้าบ่าวหรือเจ้าสาวในงานปาร์ตี้สละโสด",
        "en": "I've never helped a friend choose a cheeky gag gift for a bachelor or bachelorette party."
      },
      {
        "th": "ฉันไม่เคยได้ยินเพื่อนเล่าประสบการณ์เดตแบบติดเรตแล้วต้องขอรายละเอียดเพิ่ม",
        "en": "I've never heard a friend tell a spicy dating story and asked for more details."
      },
      {
        "th": "ฉันไม่เคยเล่นเกม Never Have I Ever ฉบับผู้ใหญ่กับเพื่อนแล้วรีบยกแก้วเพราะไม่อยากอธิบายต่อ",
        "en": "I've never played an adults-only version of Never Have I Ever with friends and quickly raised my glass to avoid explaining further."
      },
      {
        "th": "ฉันไม่เคยร้องเพลงที่มีเนื้อหาสองแง่สองง่ามในคาราโอเกะแล้วหันไปแซวเพื่อนระหว่างร้อง",
        "en": "I've never sung a song with suggestive lyrics at karaoke and turned to tease my friends while singing."
      },
      {
        "th": "ฉันไม่เคยแต่งมุกทะลึ่งขึ้นมาเองกลางวงแล้วกลายเป็นคนที่เพื่อนคอยขอให้เล่ามุกอีก",
        "en": "I've never made up a naughty joke in the middle of a gathering and become the person everyone kept asking for more jokes."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "medium",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ฉันไม่เคยรับฟังเรื่องความสัมพันธ์ลับ ๆ ของเพื่อนแล้วเก็บเรื่องนั้นไว้โดยไม่เอาไปเมาท์ต่อ",
        "en": "I've never listened to a friend's secret relationship story and kept it to myself instead of gossiping about it."
      },
      {
        "th": "ฉันไม่เคยช่วยเพื่อนร่างข้อความบอกคนที่กำลังคุยด้วยว่าต้องการความสัมพันธ์แบบไหนให้ชัดเจน",
        "en": "I've never helped a friend draft a message to clarify what kind of relationship they wanted with someone they were seeing."
      },
      {
        "th": "ฉันไม่เคยไปเป็นเพื่อนซื้อสินค้าเพื่อผู้ใหญ่ให้เพื่อนที่เขินเกินกว่าจะเข้าไปคนเดียว",
        "en": "I've never accompanied a friend to buy adult products because they were too shy to go alone."
      },
      {
        "th": "ฉันไม่เคยคุยกับเพื่อนอย่างเปิดอกเรื่องการตรวจโรคติดต่อทางเพศสัมพันธ์และการดูแลสุขภาพทางเพศ",
        "en": "I've never openly discussed STI testing and sexual health with a friend."
      },
      {
        "th": "ฉันไม่เคยเข้าไปช่วยเพื่อนตั้งขอบเขตกับคนที่เข้ามาหยอดไม่หยุดจนทำให้รู้สึกอึดอัด",
        "en": "I've never helped a friend set boundaries with someone whose constant flirting made them uncomfortable."
      },
      {
        "th": "ฉันไม่เคยเป็นคนตั้งกติกาเกมผู้ใหญ่ในปาร์ตี้ให้ทุกคนสามารถขอผ่านคำถามหรือภารกิจได้",
        "en": "I've never been the one to set ground rules for an adults-only party game so everyone could skip any question or challenge."
      },
      {
        "th": "ฉันไม่เคยบอกเพื่อนตรง ๆ ว่ามุกติดเรตบางอย่างในวงเริ่มทำให้คนอื่นรู้สึกไม่สบายใจ",
        "en": "I've never told a friend directly that some of the adults-only jokes in our group were making others uncomfortable."
      },
      {
        "th": "ฉันไม่เคยเก็บความลับเรื่องชีวิตทางเพศของเพื่อนที่เผลอเล่าออกมาในวงสังสรรค์",
        "en": "I've never kept a friend's sexual secret after they accidentally shared it during a social gathering."
      },
      {
        "th": "ฉันไม่เคยช่วยเพื่อนวางแผนกลับบ้านอย่างปลอดภัยหลังจากนัดเจอคนที่เพิ่งรู้จัก",
        "en": "I've never helped a friend plan a safe trip home after meeting someone they had just met."
      },
      {
        "th": "ฉันไม่เคยปฏิเสธส่งต่อรูปส่วนตัวของคนอื่นในกรุ๊ปเพื่อน แม้ทุกคนจะอยากรู้อยากเห็น",
        "en": "I've never refused to forward someone else's private photo in a group chat even when everyone was curious to see it."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "high",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ฉันไม่เคยไปทริปค้างคืนกับกลุ่มเพื่อนที่มีทั้งคู่รักและคนโสดแล้วต้องช่วยตกลงเรื่องการแบ่งห้องพักให้ทุกคนสบายใจ",
        "en": "I've never gone on an overnight trip with a group of friends that included both couples and singles and had to help agree on room arrangements that everyone felt comfortable with."
      },
      {
        "th": "ฉันไม่เคยถูกเพื่อนขอให้แกล้งเป็นคู่เดตในงานสังคมเพื่อช่วยให้เขาหลุดจากสถานการณ์ชวนอึดอัด",
        "en": "I've never been asked by a friend to pretend to be their date at a social event to help them get out of an awkward situation."
      },
      {
        "th": "ฉันไม่เคยยืนข้างเพื่อนที่ถูกคนในกลุ่มตัดสินเรื่องรูปแบบความสัมพันธ์ที่ผู้ใหญ่ทุกฝ่ายยินยอม",
        "en": "I've never stood by a friend who was judged by the group for a relationship arrangement that all adults involved had agreed to."
      },
      {
        "th": "ฉันไม่เคยต้องปรับตัวเมื่อเพื่อนสนิทพาคนที่ความสัมพันธ์ระหว่างฉันกับเขาจบลงไม่ดีมาร่วมวง",
        "en": "I've never had to adjust when a close friend brought someone to a gathering after my own history with that person had ended on bad terms."
      },
      {
        "th": "ฉันไม่เคยช่วยเพื่อนคิดคำพูดเพื่อบอกคนที่กำลังคบอยู่ว่าอยากเก็บความสัมพันธ์ไว้เป็นส่วนตัวจากกลุ่มเพื่อน",
        "en": "I've never helped a friend find the words to tell someone they were dating that they wanted to keep their relationship private from our friend group."
      },
      {
        "th": "ฉันไม่เคยปฏิเสธเป็นคนช่วยปกปิดให้เพื่อนที่คบซ้อนเพราะไม่อยากเข้าไปอยู่กลางปัญหาของคนอื่น",
        "en": "I've never refused to cover for a friend who was seeing someone behind their partner's back because I didn't want to get caught in someone else's mess."
      },
      {
        "th": "ฉันไม่เคยช่วยวางแผนปาร์ตี้สละโสดให้เพื่อนแล้วต้องตกลงกันว่ากิจกรรมเซอร์ไพรส์แบบไหนที่เจ้าตัวจะสบายใจ",
        "en": "I've never helped plan a friend's bachelor or bachelorette party and had to agree on which surprise activities the guest of honor would feel comfortable with."
      },
      {
        "th": "ฉันไม่เคยขอให้กลุ่มเพื่อนหยุดเปรียบเทียบคู่รักของแต่ละคนจนทำให้ใครบางคนรู้สึกด้อยค่า",
        "en": "I've never asked my friend group to stop comparing each other's partners when it made someone feel inferior."
      },
      {
        "th": "ฉันไม่เคยเห็นบรรยากาศในกลุ่มเพื่อนเปลี่ยนไปหลังจากเพื่อนสนิทสองคนเริ่มคบหากัน",
        "en": "I've never seen the atmosphere in my friend group change after two close friends started dating."
      },
      {
        "th": "ฉันไม่เคยเว้นระยะห่างจากกลุ่มเพื่อนเพราะบทสนทนาเรื่องประสบการณ์เดตเริ่มกลายเป็นการแข่งขันอวดกัน",
        "en": "I've never distanced myself from a friend group because conversations about dating experiences had turned into a competition to outdo one another."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "basic",
    "category": "party-lifestyle",
    "prompts": [
      {
        "th": "ฉันไม่เคยไปร่วมงานปาร์ตี้ธีมชุดดำล้วนแล้วตั้งใจแต่งตัวให้ดูโดดเด่นกว่าปกติ",
        "en": "I've never attended an all-black themed party and made an extra effort to stand out with my outfit."
      },
      {
        "th": "ฉันไม่เคยเข้าคลาสทำเครื่องดื่มแบบค็อกเทลสำหรับผู้ใหญ่ในงานสังสรรค์",
        "en": "I've never joined an adult cocktail-making class at a social gathering."
      },
      {
        "th": "ฉันไม่เคยไปร่วมงานเต้นรำสวมหน้ากากที่ต้องเดาว่าคนใต้หน้ากากเป็นใคร",
        "en": "I've never attended a masquerade dance where I had to guess who was behind each mask."
      },
      {
        "th": "ฉันไม่เคยได้รับบัตรเชิญไปงานเลี้ยงส่วนตัวที่ต้องยืนยันรายชื่อก่อนเข้างาน",
        "en": "I've never received an invitation to a private party that required guest-list confirmation before entry."
      },
      {
        "th": "ฉันไม่เคยสวมเครื่องประดับหรือพร็อพตามธีมที่เจ้าภาพเตรียมไว้ให้แขกในงานกลางคืน",
        "en": "I've never worn themed accessories or props provided by the host at a nighttime party."
      },
      {
        "th": "ฉันไม่เคยไปชมแดร็กโชว์สำหรับผู้ใหญ่แล้วร่วมเชียร์ผู้แสดงอย่างสนุกเต็มที่",
        "en": "I've never attended an adults-only drag show and enthusiastically cheered for the performers."
      },
      {
        "th": "ฉันไม่เคยลองเครื่องดื่มไม่มีแอลกอฮอล์สูตรพิเศษที่บาร์จัดขึ้นเฉพาะในงานปาร์ตี้",
        "en": "I've never tried a special non-alcoholic drink created by a bar specifically for a party."
      },
      {
        "th": "ฉันไม่เคยไปร่วมงานดินเนอร์ธีมสีแดงที่กำหนดให้แขกแต่งตัวตามสีของงาน",
        "en": "I've never attended a red-themed dinner where guests were asked to dress in the event's color."
      },
      {
        "th": "ฉันไม่เคยไปงานอีเวนต์ช่วงกลางคืนในพิพิธภัณฑ์หรือแกลเลอรีที่จัดเฉพาะผู้ใหญ่",
        "en": "I've never attended an adults-only evening event at a museum or art gallery."
      },
      {
        "th": "ฉันไม่เคยร่วมเกมทายกลิ่นน้ำหอมแบบปิดตาในงานปาร์ตี้สำหรับผู้ใหญ่",
        "en": "I've never taken part in a blindfolded perfume-guessing game at an adults-only party."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "medium",
    "category": "party-lifestyle",
    "prompts": [
      {
        "th": "ฉันไม่เคยเป็นคนชวนเพื่อนจองโต๊ะในงานปาร์ตี้ส่วนตัวที่มีจำนวนแขกจำกัด",
        "en": "I've never been the one to book a table for friends at a private party with limited guest capacity."
      },
      {
        "th": "ฉันไม่เคยเปลี่ยนชุดก่อนออกจากบ้านเพราะเพิ่งรู้ว่างานกลางคืนมี Dress Code ที่จริงจังกว่าที่คิด",
        "en": "I've never changed my outfit before leaving home because I had just learned that the nightlife event had a stricter dress code than I expected."
      },
      {
        "th": "ฉันไม่เคยไปงานพบปะคนโสดแล้วพบว่าคนที่คุยถูกคอมีรสนิยมการใช้ชีวิตต่างจากที่คาดไว้มาก",
        "en": "I've never attended a singles mixer and discovered that someone I really clicked with had a very different lifestyle from what I expected."
      },
      {
        "th": "ฉันไม่เคยวางแผนเวลาเดินทางไปงานกับเพื่อนหลายกลุ่มที่มาจากคนละที่จนต้องประสานนัดหมายกันอย่างละเอียด",
        "en": "I've never coordinated arrival times for several groups of friends coming from different places and had to work out a detailed schedule."
      },
      {
        "th": "ฉันไม่เคยช่วยเจ้าภาพจัดมุมพักผ่อนเงียบ ๆ ในงานเลี้ยงเพื่อให้แขกได้คุยกันเป็นส่วนตัว",
        "en": "I've never helped a host set up a quiet lounge area at a party where guests could have private conversations."
      },
      {
        "th": "ฉันไม่เคยตอบรับคำเชิญไปงานเฉพาะสมาชิกที่มีกติกาเรื่องการใช้โทรศัพท์และการรักษาความเป็นส่วนตัวอย่างเคร่งครัด",
        "en": "I've never accepted an invitation to a members-only event with strict rules about phone use and privacy."
      },
      {
        "th": "ฉันไม่เคยขอให้เจ้าภาพช่วยแนะนำตัวกับคนที่สนใจแทนการเดินเข้าไปทักเอง",
        "en": "I've never asked the host to introduce me to someone I was interested in instead of approaching them myself."
      },
      {
        "th": "ฉันไม่เคยเข้าร่วมกิจกรรมถามตอบเรื่องการเดตที่เปิดโอกาสให้ผู้ร่วมงานส่งคำถามแบบไม่เปิดเผยชื่อ",
        "en": "I've never joined a dating Q&A event where attendees could submit questions anonymously."
      },
      {
        "th": "ฉันไม่เคยเป็นคนจัดเพลย์ลิสต์เพลงสำหรับปาร์ตี้ส่วนตัวโดยเลือกเพลงให้เข้ากับช่วงเวลาของงาน",
        "en": "I've never been in charge of a private party playlist and chosen songs to match each part of the event."
      },
      {
        "th": "ฉันไม่เคยทำป้ายชื่อเฉพาะบุคคลให้แขกในงานเลี้ยงที่หลายคนยังไม่รู้จักกัน",
        "en": "I've never made personalized name tags for guests at a party where many people didn't know one another."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "high",
    "category": "party-lifestyle",
    "prompts": [
      {
        "th": "ฉันไม่เคยสั่งหยุดการถ่ายภาพในงานส่วนตัวเพราะมีแขกบางคนไม่ยินยอมให้บันทึกภาพ",
        "en": "I've never asked people to stop taking photos at a private event because some guests had not consented to being photographed."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจยกเลิกกิจกรรมในปาร์ตี้เมื่อพบว่ากติกาบังคับให้แขกเปิดเผยเรื่องส่วนตัวเกินกว่าที่ตกลงไว้",
        "en": "I've never decided to cancel a party activity after discovering that its rules pressured guests to reveal more personal information than they had agreed to share."
      },
      {
        "th": "ฉันไม่เคยต้องขอโทษต่อหน้าผู้ร่วมงานหลังเผลอประกาศเซอร์ไพรส์สำคัญของเจ้าภาพก่อนเวลาที่กำหนด",
        "en": "I've never had to apologize to guests after accidentally revealing the host's big surprise before the planned moment."
      },
      {
        "th": "ฉันไม่เคยปฏิเสธคำเชิญไปงานสำหรับผู้ใหญ่เพราะผู้จัดไม่ยอมชี้แจงว่าจะมีกิจกรรมที่ต้องสัมผัสตัวหรือไม่",
        "en": "I've never declined an invitation to an adults-only event because the organizer wouldn't clarify whether any activities would involve physical contact."
      },
      {
        "th": "ฉันไม่เคยเผชิญหน้ากับเพื่อนที่เพิ่มแขกเข้ามาในงานส่วนตัวโดยไม่ถามเจ้าภาพก่อน",
        "en": "I've never had to confront a friend who invited extra guests to a private event without asking the host first."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจออกจากงานกลางคันเพราะผู้จัดเพิกเฉยต่อคำขอให้เคารพพื้นที่ส่วนตัวของแขก",
        "en": "I've never decided to leave an event early because the organizer ignored a guest's request to respect their personal space."
      },
      {
        "th": "ฉันไม่เคยคืนเงินค่าเข้างานให้แขกหลังพบว่ากิจกรรมสำคัญที่โฆษณาไว้ไม่สามารถจัดขึ้นได้จริง",
        "en": "I've never refunded guests after discovering that a major advertised activity could not actually take place."
      },
      {
        "th": "ฉันไม่เคยขอให้เจ้าหน้าที่สถานที่จัดงานเข้ามาช่วยเมื่อมีแขกฝ่าฝืนกติกาและเข้าไปในพื้นที่หวงห้ามซ้ำ ๆ",
        "en": "I've never asked venue staff to intervene when a guest repeatedly broke the rules by entering restricted areas."
      },
      {
        "th": "ฉันไม่เคยรับผิดชอบค่าเสียหายจากงานเลี้ยงที่ตัวเองจัดเพราะประเมินจำนวนแขกและข้อกำหนดของสถานที่ผิดพลาด",
        "en": "I've never had to cover damages from a party I organized because I misjudged the number of guests and the venue's requirements."
      },
      {
        "th": "ฉันไม่เคยยกเลิกงานที่ตัวเองเป็นเจ้าภาพหลังพบว่าสถานที่ไม่สามารถจัดเงื่อนไขความเป็นส่วนตัวตามที่แจ้งแขกไว้ได้",
        "en": "I've never cancelled an event I was hosting after discovering that the venue could not provide the privacy arrangements promised to guests."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "basic",
    "category": "funny-embarrassing",
    "prompts": [
      {
        "th": "ฉันไม่เคยหยิบถุงยางไปจ่ายเงินแล้วเพิ่งเห็นว่าคนรู้จักยืนต่อคิวอยู่ข้างหลัง",
        "en": "I've never bought condoms at a convenience store only to notice an acquaintance waiting right behind me."
      },
      {
        "th": "ฉันไม่เคยอ่านชื่อสินค้าสำหรับผู้ใหญ่บนชั้นวางออกเสียงผิดจนเพื่อนหลุดขำ",
        "en": "I've never misread the name of an adult product on a shelf out loud and made my friend burst out laughing."
      },
      {
        "th": "ฉันไม่เคยยิ้มกว้างตอนเห็นข้อความหยอดแล้วเพื่อนที่นั่งข้าง ๆ จับสังเกตได้",
        "en": "I've never grinned at a flirty message and had the friend sitting next to me notice."
      },
      {
        "th": "ฉันไม่เคยลองส่งสายตาเจ้าชู้ให้คนที่สนใจแล้วดันขยิบตาผิดจังหวะจนดูเหมือนตากระตุก",
        "en": "I've never tried giving someone I liked a flirty wink and timed it so badly that it looked like an eye twitch."
      },
      {
        "th": "ฉันไม่เคยถูกเพื่อนแซวว่าเปลี่ยนเสียงเป็นโทนหวานทันทีตอนรับสายจากคนที่กำลังเดต",
        "en": "I've never been teased by friends for suddenly switching to a sweet voice when answering a call from someone I was dating."
      },
      {
        "th": "ฉันไม่เคยทำหน้าตกใจตอนเจอฉากเลิฟซีนบนจอระหว่างนั่งดูหนังกับครอบครัว",
        "en": "I've never made a shocked face when an intimate scene appeared on screen while watching a movie with my family."
      },
      {
        "th": "ฉันไม่เคยโพสต์เพลงเนื้อหาแซ่บลงสตอรี่แล้วเพื่อนทักมาถามว่ากำลังส่งสัญญาณให้ใคร",
        "en": "I've never posted a spicy song lyric on my story and had a friend ask who I was trying to send a signal to."
      },
      {
        "th": "ฉันไม่เคยซ่อนถุงช้อปปิ้งจากร้านผู้ใหญ่ไว้ใต้โต๊ะก่อนเพื่อนจะเดินมาถึง",
        "en": "I've never hidden a shopping bag from an adult store under the table just before my friends arrived."
      },
      {
        "th": "ฉันไม่เคยหัวเราะกับชื่อท่าเต้นชวนคิดในคลิปจนคนข้าง ๆ หันมามองหน้าพร้อมกัน",
        "en": "I've never laughed at the suggestive name of a dance move in a video and had everyone nearby turn to look at me."
      },
      {
        "th": "ฉันไม่เคยส่งสติกเกอร์สองแง่สองง่ามให้คนที่กำลังเดตแล้วได้รับคำตอบที่แซ่บกว่าเดิมกลับมา",
        "en": "I've never sent a cheeky double-meaning sticker to someone I was dating and received an even spicier reply."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "medium",
    "category": "funny-embarrassing",
    "prompts": [
      {
        "th": "ฉันไม่เคยซ่อนกล่องของเล่นผู้ใหญ่ไว้ในลิ้นชักแล้วเพื่อนมาเปิดหาอุปกรณ์ชาร์จจนเจอพอดี",
        "en": "I've never hidden a box containing an adult toy in a drawer only for a friend to open it while looking for a charger."
      },
      {
        "th": "ฉันไม่เคยได้รับพัสดุสินค้าสำหรับผู้ใหญ่ต่อหน้าเพื่อนบ้านแล้วรีบพลิกกล่องหนีอย่างมีพิรุธ",
        "en": "I've never received an adult-product package in front of a neighbor and suspiciously turned the box away."
      },
      {
        "th": "ฉันไม่เคยไปเดตแบบเงียบ ๆ แล้วบังเอิญเจอเพื่อนสนิทในร้านเดียวกัน",
        "en": "I've never gone on a low-key date and unexpectedly run into a close friend at the same place."
      },
      {
        "th": "ฉันไม่เคยเปิดแอปเดตให้เพื่อนดูโดยไม่ตั้งใจตอนกำลังยื่นมือถือให้ดูรูปอื่น",
        "en": "I've never accidentally opened a dating app while handing my phone to a friend to show them something else."
      },
      {
        "th": "ฉันไม่เคยตั้งชื่อคนที่กำลังคุยด้วยเป็นชื่อรหัสในมือถือแล้วเผลอเรียกชื่อนั้นต่อหน้าเจ้าตัว",
        "en": "I've never saved someone I was seeing under a code name in my phone and accidentally called them by that name in person."
      },
      {
        "th": "ฉันไม่เคยเปิดประวัติการค้นหาสินค้าสำหรับผู้ใหญ่ให้เพื่อนเห็นตอนยืมมือถือไปค้นหาอย่างอื่น",
        "en": "I've never exposed my adult-product search history when a friend borrowed my phone to look something else up."
      },
      {
        "th": "ฉันไม่เคยสั่งสินค้าสำหรับผู้ใหญ่ผ่านบัญชีช้อปปิ้งที่ใช้ร่วมกับคนในบ้านแล้วลืมซ่อนประวัติการสั่งซื้อ",
        "en": "I've never ordered an adult product through a shopping account shared with my household and forgotten to hide the purchase history."
      },
      {
        "th": "ฉันไม่เคยซ้อมท่าเต้นยั่วยวนตามคลิปแล้วลื่นล้มต่อหน้าเพื่อนที่นั่งดูอยู่",
        "en": "I've never practiced a seductive dance move from a video and slipped in front of friends who were watching."
      },
      {
        "th": "ฉันไม่เคยส่งสติกเกอร์หยอดแรง ๆ ลงกรุ๊ปแชตที่ทำงานแทนที่จะส่งให้คนที่กำลังเดตอยู่",
        "en": "I've never sent a boldly flirty sticker to my work group chat instead of the person I was dating."
      },
      {
        "th": "ฉันไม่เคยจองที่พักสำหรับคู่รักแล้วเผลอเปิดหน้ารายละเอียดการจองให้เพื่อนที่กำลังยืมคอมพิวเตอร์เห็น",
        "en": "I've never booked a couples' stay and accidentally shown the booking details to a friend who was borrowing my computer."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "high",
    "category": "funny-embarrassing",
    "prompts": [
      {
        "th": "ฉันไม่เคยมีเดตลับ ๆ ถูกเพื่อนจับได้เพราะทั้งคู่ลงรูปจากสถานที่เดียวกันในเวลาไล่เลี่ยกัน",
        "en": "I've never had a secret date exposed because we both posted photos from the same location around the same time."
      },
      {
        "th": "ฉันไม่เคยแอบออกจากงานปาร์ตี้ไปกับคนที่แอบเล็งไว้ แล้วเพื่อนในกลุ่มดันเห็นทั้งคู่เดินออกไปด้วยกัน",
        "en": "I've never slipped out of a party with someone I'd had my eye on, only for my friends to spot us leaving together."
      },
      {
        "th": "ฉันไม่เคยถูกเพื่อนเรียกชื่อคนที่แอบเดตด้วยกลางวงจนทุกคนหันมามองพร้อมกัน",
        "en": "I've never had a friend say the name of someone I was secretly dating in front of the group and make everyone turn to look at me."
      },
      {
        "th": "ฉันไม่เคยบอกเพื่อนว่ามีธุระส่วนตัวแล้วถูกเจอขณะกำลังเดตกับใครสักคนแบบสองต่อสอง",
        "en": "I've never told my friends I had personal errands to run and then been spotted on a one-on-one date."
      },
      {
        "th": "ฉันไม่เคยถูกเพื่อนเปิดกระเป๋าหยิบของแล้วเจอถุงยางที่เตรียมไว้สำหรับนัดพิเศษ",
        "en": "I've never had a friend open my bag to grab something and discover condoms I'd packed for a special date."
      },
      {
        "th": "ฉันไม่เคยถูกคนรู้จักเห็นขณะเดินออกจากที่พักพร้อมคนที่กำลังคุยกันแบบไม่เปิดเผย",
        "en": "I've never been spotted by someone I knew while leaving a hotel with someone I was seeing discreetly."
      },
      {
        "th": "ฉันไม่เคยทำความสัมพันธ์ที่ยังไม่เปิดตัวโป๊ะแตกเพราะคนที่เดตด้วยเรียกฉันด้วยชื่อหวาน ๆ ต่อหน้ากลุ่มเพื่อน",
        "en": "I've never had an unannounced relationship exposed because the person I was dating called me by an affectionate nickname in front of my friends."
      },
      {
        "th": "ฉันไม่เคยเชื่อมต่อมือถือเข้ากับเครื่องเสียงรถของเพื่อนแล้วชื่อเพลย์ลิสต์ส่วนตัวแนวผู้ใหญ่ปรากฏขึ้นบนหน้าจอ",
        "en": "I've never connected my phone to a friend's car stereo and had the title of my private adults-only playlist appear on the screen."
      },
      {
        "th": "ฉันไม่เคยถูกคนในครอบครัวถามถึงใบเสร็จจากร้านสินค้าสำหรับผู้ใหญ่ที่เผลอทิ้งไว้ในกระเป๋า",
        "en": "I've never been questioned by a family member about a receipt from an adult store that I'd accidentally left in my bag."
      },
      {
        "th": "ฉันไม่เคยลืมตัดการเชื่อมต่อ Bluetooth กับลำโพง แล้วคลิปผู้ใหญ่ที่เปิดค้างไว้ดันดังลั่นกลางวง",
        "en": "I've never forgotten to disconnect from a Bluetooth speaker and accidentally blasted an adult video that was left open in front of the whole group."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "basic",
    "category": "secrets-personal-stories",
    "prompts": [
      {
        "th": "ฉันไม่เคยทำแบบทดสอบความเข้ากันเรื่องความใกล้ชิดแล้วเก็บผลลัพธ์ไว้ดูคนเดียว",
        "en": "I've never taken an intimacy compatibility quiz and kept the results to myself."
      },
      {
        "th": "ฉันไม่เคยสมัครเว็บบอร์ดคุยเรื่องความสัมพันธ์ผู้ใหญ่โดยใช้ชื่อแฝงที่เพื่อนเดาไม่ออก",
        "en": "I've never joined an adults-only relationship forum using a pseudonym my friends couldn't recognize."
      },
      {
        "th": "ฉันไม่เคยค้นหาความหมายของศัพท์แสลง 18+ เพราะไม่อยากยอมรับว่าฟังเพื่อนไม่รู้เรื่อง",
        "en": "I've never looked up the meaning of an 18+ slang term because I didn't want to admit I couldn't follow my friends' conversation."
      },
      {
        "th": "ฉันไม่เคยส่งคำถามเรื่องสุขภาพทางเพศแบบไม่ระบุชื่อไปถามผู้เชี่ยวชาญ",
        "en": "I've never sent an anonymous question about sexual health to a professional."
      },
      {
        "th": "ฉันไม่เคยเขียนลิสต์ขอบเขตส่วนตัวที่อยากคุยให้ชัดก่อนเริ่มความสัมพันธ์ทางกาย",
        "en": "I've never written a private list of boundaries I wanted to discuss before becoming physically intimate."
      },
      {
        "th": "ฉันไม่เคยบันทึกบทความเรื่องการดูแลตัวเองหลังมีความใกล้ชิดไว้ในรายการอ่านส่วนตัว",
        "en": "I've never saved an article about personal aftercare following intimacy to my private reading list."
      },
      {
        "th": "ฉันไม่เคยอ้างว่าเพื่อนฝากถามเพื่อถามเรื่องบนเตียงที่ตัวเองสงสัยจริง ๆ",
        "en": "I've never pretended a question about sex was for a friend when I was really asking for myself."
      },
      {
        "th": "ฉันไม่เคยตั้งชื่อกิจกรรมเดตส่วนตัวในปฏิทินเป็นรหัสที่คนอื่นอ่านไม่รู้เรื่อง",
        "en": "I've never given a private date-night event a coded calendar title that others wouldn't understand."
      },
      {
        "th": "ฉันไม่เคยใช้รหัสอีโมจิส่งสัญญาณชวนเขินให้คนที่กำลังคุยด้วยแทนการพูดตรง ๆ",
        "en": "I've never used coded emojis to send a teasing hint to someone I was seeing instead of saying it directly."
      },
      {
        "th": "ฉันไม่เคยเซฟข้อความเสียงหยอดจากคนที่กำลังเดตไว้ฟังซ้ำตอนคิดถึง",
        "en": "I've never saved a flirty voice message from someone I was dating to replay when I missed them."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "medium",
    "category": "secrets-personal-stories",
    "prompts": [
      {
        "th": "ฉันไม่เคยพูดเกินจริงเรื่องประสบการณ์บนเตียงเพื่อไม่ให้ตัวเองดูมือใหม่ แล้วต้องกลับมาอธิบายความจริง",
        "en": "I've never exaggerated my bedroom experience to avoid seeming inexperienced and then had to explain the truth later."
      },
      {
        "th": "ฉันไม่เคยเข้าร่วมเวิร์กช็อปให้ความรู้เรื่องความสัมพันธ์หรือสุขภาพทางเพศคนเดียวแล้วเก็บเรื่องนี้เงียบไว้",
        "en": "I've never attended a relationship or sexual-health workshop alone and kept it to myself."
      },
      {
        "th": "ฉันไม่เคยต้องแก้ความเข้าใจผิดของคนที่กำลังเดตหลังเล่าเรื่องความสัมพันธ์ครั้งก่อนแบบไม่ครบถ้วน",
        "en": "I've never had to correct a misunderstanding with someone I was dating after giving an incomplete account of a past relationship."
      },
      {
        "th": "ฉันไม่เคยตกลงเล่นเกมคำถามติดเรตแล้วเพิ่งรู้ว่าตัวเองยังไม่พร้อมตอบบางเรื่อง",
        "en": "I've never agreed to play a spicy question game and then realized I wasn't ready to answer certain things."
      },
      {
        "th": "ฉันไม่เคยบอกคนที่กำลังเดตว่าต้องการเก็บรายละเอียดเรื่องความใกล้ชิดของเราไว้เป็นเรื่องส่วนตัว",
        "en": "I've never told someone I was dating that I wanted to keep the details of our intimacy private."
      },
      {
        "th": "ฉันไม่เคยเก็บข่าวดีเรื่องความสัมพันธ์ไว้เงียบ ๆ เพราะยังไม่อยากรับฟังความคิดเห็นจากคนรอบข้าง",
        "en": "I've never kept good news about my relationship to myself because I wasn't ready to hear other people's opinions."
      },
      {
        "th": "ฉันไม่เคยปฏิเสธตอบคำถามของเพื่อนเกี่ยวกับรสนิยมส่วนตัวของคนรักเพราะคิดว่าเป็นเรื่องของเขา",
        "en": "I've never refused to answer my friends' questions about my partner's personal preferences because I believed it was their private business."
      },
      {
        "th": "ฉันไม่เคยยอมรับกับคนรักว่ามีความอยากรู้อยากลองบางอย่างแต่ยังเขินที่จะพูดออกมาตรง ๆ",
        "en": "I've never admitted to my partner that I was curious about trying something but still felt too shy to say it directly."
      },
      {
        "th": "ฉันไม่เคยสารภาพกับคนที่กำลังเดตว่าตัวเองยังไม่เข้าใจความต้องการของตัวเองดีพอ",
        "en": "I've never admitted to someone I was dating that I didn't fully understand my own needs yet."
      },
      {
        "th": "ฉันไม่เคยขอให้เพื่อนหยุดเอาเรื่องส่วนตัวของฉันไปเล่าเป็นมุกในวงสังสรรค์",
        "en": "I've never asked a friend to stop turning my personal experiences into jokes at social gatherings."
      }
    ]
  },
  {
    "gameId": "g2",
    "mode": "adult",
    "difficulty": "high",
    "category": "secrets-personal-stories",
    "prompts": [
      {
        "th": "ฉันไม่เคยบอกคนรักว่าความสัมพันธ์ครั้งก่อนทำให้มุมมองเรื่องความผูกพันของตัวเองเปลี่ยนไป",
        "en": "I've never told my partner that a previous relationship had changed how I viewed commitment."
      },
      {
        "th": "ฉันไม่เคยขอเปลี่ยนข้อตกลงเรื่องขอบเขตความใกล้ชิดหลังจากพบว่าข้อตกลงเดิมไม่ตรงกับความรู้สึกตัวเอง",
        "en": "I've never asked to renegotiate intimacy boundaries after realizing the original agreement no longer reflected how I felt."
      },
      {
        "th": "ฉันไม่เคยตัดสินใจจบความสัมพันธ์เพราะอีกฝ่ายนำเรื่องส่วนตัวบนเตียงของเราไปเล่าโดยไม่ได้รับอนุญาต",
        "en": "I've never ended a relationship because the other person shared private details about our sex life without permission."
      },
      {
        "th": "ฉันไม่เคยเปิดเผยกับคนรักว่ามีเรื่องสุขภาพทางเพศบางอย่างที่กังวลและไม่กล้าพูดมานาน",
        "en": "I've never opened up to my partner about a sexual-health concern that I had been afraid to discuss for a long time."
      },
      {
        "th": "ฉันไม่เคยบอกเพื่อนสนิทว่าความมั่นใจที่แสดงออกเรื่องชีวิตรักไม่ได้ตรงกับความรู้สึกจริงข้างใน",
        "en": "I've never told a close friend that the confidence I showed about my love life didn't match how I truly felt inside."
      },
      {
        "th": "ฉันไม่เคยยอมรับว่าตัวเองฝืนทำตามความคาดหวังเรื่องความใกล้ชิดจนต้องกลับมาทบทวนขอบเขตของตัวเอง",
        "en": "I've never admitted that I had pushed myself to meet expectations around intimacy and needed to reconsider my own boundaries."
      },
      {
        "th": "ฉันไม่เคยยืนยันกับคนรักว่าความยินยอมสามารถเปลี่ยนใจได้ทุกเมื่อแม้จะตกลงกันไว้ก่อน",
        "en": "I've never had to remind my partner that consent can be withdrawn at any time, even after we had agreed beforehand."
      },
      {
        "th": "ฉันไม่เคยขอโทษอย่างจริงจังที่ตัวเองเปิดเผยเรื่องใกล้ชิดของคนรักให้คนอื่นฟังโดยไม่ได้รับอนุญาต",
        "en": "I've never sincerely apologized for revealing intimate details about my partner to someone else without permission."
      },
      {
        "th": "ฉันไม่เคยบอกคนรักว่าตัวเองต้องการเวลามากกว่าที่เขาคาดไว้ก่อนตัดสินใจเรื่องสำคัญของความสัมพันธ์",
        "en": "I've never told my partner that I needed more time than they expected before making an important relationship decision."
      },
      {
        "th": "ฉันไม่เคยยอมรับกับตัวเองว่าความสัมพันธ์ที่ดูดีในสายตาคนอื่นไม่ได้ทำให้รู้สึกปลอดภัยในชีวิตส่วนตัว",
        "en": "I've never admitted to myself that a relationship that looked perfect to others didn't make me feel safe in private."
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "basic",
    "category": "personality",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทำให้คนทั้งวงหัวเราะได้โดยไม่ต้องพยายาม",
        "en": "Who is most likely to make everyone laugh without even trying?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจำชื่อคนที่เพิ่งรู้จักได้ตั้งแต่ครั้งแรก",
        "en": "Who is most likely to remember the name of someone they have just met?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าลองทำสิ่งใหม่ก่อนเพื่อนคนอื่นในกลุ่ม",
        "en": "Who is most likely to try something new before anyone else in the group?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นฝ่ายยิ้มทักคนอื่นก่อนเสมอ",
        "en": "Who is most likely to be the first to smile and greet someone?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะมีคำพูดติดปากจนเพื่อนเอาไปพูดตาม",
        "en": "Who is most likely to have a catchphrase that their friends start repeating?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกเมนูที่ไม่เคยกินมาก่อนโดยไม่ลังเล",
        "en": "Who is most likely to choose a dish they have never tried before without hesitating?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสังเกตเห็นรายละเอียดเล็ก ๆ ที่คนอื่นมองข้าม",
        "en": "Who is most likely to notice small details that everyone else overlooks?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทำให้สมาชิกใหม่ในกลุ่มรู้สึกเป็นกันเองได้อย่างรวดเร็ว",
        "en": "Who is most likely to make a new member of the group feel welcome quickly?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหาวิธีแก้ปัญหาเฉพาะหน้าได้อย่างสร้างสรรค์",
        "en": "Who is most likely to come up with a creative solution to an unexpected problem?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนที่เพื่อนนึกถึงเมื่อต้องการคำแนะนำเรื่องการแต่งตัว",
        "en": "Who is most likely to be the person their friends turn to for fashion advice?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "medium",
    "category": "personality",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้ายอมรับว่าตัวเองไม่รู้ แทนที่จะทำเป็นเข้าใจ",
        "en": "Who is most likely to admit they do not know something instead of pretending to understand?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะมองเห็นข้อดีของทั้งสองฝ่ายเมื่อคนรอบตัวมีความคิดเห็นไม่ตรงกัน",
        "en": "Who is most likely to see the good points on both sides when people around them disagree?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะวางแผนระยะยาวแล้วลงมือทำตามอย่างต่อเนื่อง",
        "en": "Who is most likely to make a long-term plan and consistently follow through on it?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสังเกตได้ว่ามีบางอย่างไม่สมเหตุสมผลจากคำอธิบายเพียงไม่กี่ประโยค",
        "en": "Who is most likely to notice that something does not add up after hearing just a few sentences?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดเรื่องยากให้คนฟังเข้าใจโดยไม่ทำให้อีกฝ่ายรู้สึกแย่",
        "en": "Who is most likely to explain a difficult issue without making the other person feel bad?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะขอความช่วยเหลือก่อนที่ปัญหาจะบานปลาย",
        "en": "Who is most likely to ask for help before a problem gets out of hand?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปลี่ยนความคิดของตัวเองเมื่อได้รับข้อมูลใหม่ที่มีเหตุผลกว่า",
        "en": "Who is most likely to change their mind when presented with better evidence?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรักษาคำพูดแม้ต้องเสียเวลาและความสะดวกของตัวเอง",
        "en": "Who is most likely to keep their word even when it costs them time and convenience?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับมือกับคนที่มีนิสัยต่างจากตัวเองได้โดยไม่รีบด่วนตัดสิน",
        "en": "Who is most likely to get along with someone whose personality is very different from theirs without judging too quickly?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะมองเห็นความเสี่ยงที่คนอื่นยังไม่ได้คิดถึงก่อนตัดสินใจ",
        "en": "Who is most likely to spot risks that others have not considered before making a decision?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "high",
    "category": "personality",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมรับความผิดพลาดต่อหน้าคนจำนวนมาก แม้รู้ว่าอาจกระทบชื่อเสียงของตัวเอง",
        "en": "Who is most likely to admit a mistake in front of a large audience even if it could damage their reputation?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยืนหยัดในหลักการของตัวเองแม้คนส่วนใหญ่ในกลุ่มจะไม่เห็นด้วย",
        "en": "Who is most likely to stand by their principles even when most people in the group disagree?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะปฏิเสธทางลัดที่ไม่ถูกต้องแม้จะทำให้ตัวเองเสียโอกาส",
        "en": "Who is most likely to reject an unethical shortcut even if it means losing an opportunity?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกพูดความจริงที่ไม่มีใครอยากฟังแทนการตอบให้ทุกคนพอใจ",
        "en": "Who is most likely to tell an uncomfortable truth instead of saying what everyone wants to hear?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้ายอมรับว่าความเชื่อที่ยึดถือมานานของตัวเองอาจผิด",
        "en": "Who is most likely to admit that a belief they have held for years might be wrong?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเข้าไปคัดค้านเมื่อเห็นคนที่มีอำนาจใช้อำนาจอย่างไม่เป็นธรรม",
        "en": "Who is most likely to speak up when someone in a position of power abuses that power unfairly?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรักษาสติได้เมื่อถูกกล่าวหาทั้งที่ยังไม่มีหลักฐานยืนยัน",
        "en": "Who is most likely to stay composed when accused of something without any supporting evidence?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าตัดสินใจในเรื่องที่ไม่มีใครในกลุ่มอยากเป็นคนเลือก",
        "en": "Who is most likely to make a difficult decision that nobody else in the group wants to make?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมรับว่าความสำเร็จของตัวเองเกิดจากความช่วยเหลือของคนอื่นมากกว่าความสามารถเพียงลำพัง",
        "en": "Who is most likely to acknowledge that their success came from other people's help rather than their own abilities alone?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับผิดชอบต่อผลลัพธ์ของทีมแม้ตัวเองจะไม่ได้เป็นคนทำให้เกิดปัญหาทั้งหมด",
        "en": "Who is most likely to take responsibility for the team's outcome even when they were not the only one responsible for the problem?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "basic",
    "category": "everyday-behavior",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกดเลื่อนนาฬิกาปลุกหลายรอบก่อนยอมลุกจากเตียง",
        "en": "Who is most likely to hit the snooze button several times before getting out of bed?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเช็กพยากรณ์อากาศก่อนออกจากบ้านทุกครั้ง",
        "en": "Who is most likely to check the weather forecast before leaving home every time?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะออกจากบ้านก่อนเวลาเพราะกลัวไปสาย",
        "en": "Who is most likely to leave home early because they are afraid of being late?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเขียนรายการของที่ต้องซื้อไว้ แต่พอถึงร้านกลับซื้อของนอกลิสต์เต็มตะกร้า",
        "en": "Who is most likely to write a shopping list but end up filling the basket with things that were not on it?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดแท็บในคอมพิวเตอร์ทิ้งไว้จนจำไม่ได้ว่าเปิดไว้ทำไม",
        "en": "Who is most likely to leave so many browser tabs open that they forget why they opened them?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดกับตัวเองเบา ๆ ระหว่างกำลังหาของที่วางไม่เจอ",
        "en": "Who is most likely to quietly talk to themselves while looking for something they cannot find?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดตู้เย็นหลายรอบทั้งที่ไม่มีอะไรเปลี่ยนไปจากรอบก่อน",
        "en": "Who is most likely to open the fridge several times even though nothing has changed since the last time?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชาร์จโทรศัพท์ก่อนนอนทุกคืนจนกลายเป็นกิจวัตร",
        "en": "Who is most likely to charge their phone before bed every single night as part of their routine?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจัดโต๊ะทำงานให้เรียบร้อยก่อนเริ่มทำงานทุกครั้ง",
        "en": "Who is most likely to tidy their desk before starting work every time?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งเตือนในปฏิทินไว้ทุกเรื่องแม้เป็นนัดหมายเล็กน้อย",
        "en": "Who is most likely to put every little thing into their calendar as a reminder?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "medium",
    "category": "everyday-behavior",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดแอปสั่งอาหารแล้วเปลี่ยนใจหลายรอบก่อนกดยืนยัน",
        "en": "Who is most likely to open a food delivery app and change their mind several times before placing an order?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพิมพ์ข้อความตอบแชตแล้วลบใหม่หลายรอบก่อนส่งจริง",
        "en": "Who is most likely to type a reply, delete it, and rewrite it several times before sending it?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปรียบเทียบราคาสินค้าจากหลายร้านก่อนตัดสินใจซื้อ",
        "en": "Who is most likely to compare prices from several stores before deciding what to buy?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสมัครสมาชิกแอปหลายบริการแล้วลืมยกเลิกบางรายการ",
        "en": "Who is most likely to sign up for several app subscriptions and forget to cancel some of them?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเก็บใบเสร็จทุกใบไว้ตรวจสอบรายจ่ายตอนสิ้นเดือน",
        "en": "Who is most likely to keep every receipt to review their expenses at the end of the month?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะติดตามสถานะพัสดุซ้ำหลายรอบทั้งที่เพิ่งสั่งสินค้าไปไม่นาน",
        "en": "Who is most likely to check a parcel's tracking status repeatedly even though they only placed the order recently?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเตรียมเสื้อผ้าและของใช้สำหรับวันพรุ่งนี้ตั้งแต่คืนก่อน",
        "en": "Who is most likely to prepare their clothes and belongings for the next day the night before?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งใจประหยัดเงินแต่เผลอซื้อของจุกจิกระหว่างวัน",
        "en": "Who is most likely to plan to save money but end up buying little things throughout the day?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเริ่มจัดระเบียบไฟล์ในมือถือแล้วใช้เวลานานกว่าที่วางแผนไว้",
        "en": "Who is most likely to start organizing files on their phone and spend much longer than planned?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหยิบมือถือขึ้นมาเช็กแจ้งเตือนระหว่างทำงานจนเสียสมาธิ",
        "en": "Who is most likely to pick up their phone to check notifications while working and lose focus?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "high",
    "category": "everyday-behavior",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตรวจพบรายจ่ายที่ไม่จำเป็นแล้วปรับแผนการเงินของตัวเองอย่างจริงจัง",
        "en": "Who is most likely to identify unnecessary expenses and seriously revise their personal budget?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทำงานระยะยาวต่อเนื่องแม้ยังไม่เห็นผลลัพธ์ที่ชัดเจน",
        "en": "Who is most likely to keep working toward a long-term goal even without seeing clear results yet?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมรับว่าตัวเองรับภาระมากเกินไปแล้วเจรจาขอปรับกำหนดเวลา",
        "en": "Who is most likely to admit they have taken on too much and negotiate a revised deadline?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเตรียมแผนสำรองไว้ก่อนเมื่อมีภารกิจสำคัญที่ผิดพลาดไม่ได้",
        "en": "Who is most likely to prepare a backup plan before an important task that cannot afford to go wrong?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะปรับกิจวัตรประจำวันใหม่หลังพบว่าวิธีเดิมกระทบการพักผ่อนของตัวเอง",
        "en": "Who is most likely to change their daily routine after realizing the old one is affecting their rest?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจัดลำดับงานและแบ่งหน้าที่ใหม่เมื่อมีเรื่องเร่งด่วนเข้ามาพร้อมกันหลายอย่าง",
        "en": "Who is most likely to reorganize priorities and redistribute tasks when several urgent matters arise at once?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมลดความสะดวกของตัวเองเพื่อปรับวิถีชีวิตให้เข้ากับคนที่อยู่ร่วมกัน",
        "en": "Who is most likely to give up some personal convenience to adapt their lifestyle to the people they live with?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับมือกับเหตุฉุกเฉินในบ้านโดยตั้งสติและแก้ปัญหาเป็นลำดับ",
        "en": "Who is most likely to stay calm and handle a household emergency one step at a time?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกำหนดเวลาเลิกงานให้ชัดเจนแม้จะมีข้อความติดต่อเข้ามานอกเวลางาน",
        "en": "Who is most likely to set a clear end to their working day even when messages come in after hours?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกลับมาเริ่มต้นทำตามเป้าหมายเดิมอีกครั้งหลังจากเคยทำไม่สำเร็จหลายครั้ง",
        "en": "Who is most likely to get back on track with a personal goal after failing to follow through several times?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "basic",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจำได้ว่าเพื่อนแต่ละคนชอบกินขนมหรือเครื่องดื่มอะไร",
        "en": "Who is most likely to remember which snacks or drinks each friend likes?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชวนทุกคนถ่ายรูปหมู่แล้วขอถ่ายใหม่จนกว่าจะได้รูปที่ถูกใจ",
        "en": "Who is most likely to gather everyone for a group photo and ask for retakes until they get one they like?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดเกมถ่ายรูปแปลก ๆ ขึ้นมาระหว่างที่เพื่อนกำลังนั่งรวมกลุ่มกัน",
        "en": "Who is most likely to invent a silly photo challenge while everyone is hanging out?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหาเรื่องที่คนสองคนในกลุ่มมีความสนใจเหมือนกันมาชวนคุย",
        "en": "Who is most likely to find a shared interest between two people in the group and start a conversation about it?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะส่งพิกัดร้านหรือสถานที่นัดหมายให้เพื่อนพร้อมคำอธิบายเส้นทางอย่างละเอียด",
        "en": "Who is most likely to send friends a location pin along with detailed directions?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะอาสาเป็นคนถ่ายรูปให้เพื่อนจนตัวเองแทบไม่มีรูปอยู่ในกลุ่ม",
        "en": "Who is most likely to volunteer to take everyone's photos and end up barely appearing in any of them?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนแรกที่ตอบทุกข้อความในกรุ๊ปแชต",
        "en": "Who is most likely to be the first person to respond to almost every message in the group chat?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพกเกมกระดานหรือเกมการ์ดมาให้เพื่อนเล่นตอนรวมตัวกัน",
        "en": "Who is most likely to bring a board game or card game for everyone to play when they get together?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจำมุกประจำกลุ่มแล้วหยิบกลับมาเล่นได้ถูกจังหวะ",
        "en": "Who is most likely to remember the group's inside jokes and bring them up at just the right moment?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสร้างแบบโหวตในกรุ๊ปแชตเพื่อให้ทุกคนช่วยกันเลือกแผน",
        "en": "Who is most likely to create a poll in the group chat so everyone can vote on a plan?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "medium",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเสนอวิธีแบ่งค่าใช้จ่ายตามสิ่งที่แต่ละคนสั่งเพื่อให้ทุกคนรู้สึกยุติธรรม",
        "en": "Who is most likely to suggest splitting the bill according to what each person ordered so everyone feels it is fair?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทักไปถามเพื่อนที่เงียบหายจากกลุ่มไปนานว่าช่วงนี้เป็นอย่างไรบ้าง",
        "en": "Who is most likely to check in on a friend who has been quiet in the group for a long time?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเตือนเพื่อนเมื่อมุกแซวในกลุ่มเริ่มแรงเกินไปโดยไม่ทำให้บรรยากาศเสีย",
        "en": "Who is most likely to step in when teasing in the group gets too harsh without ruining the atmosphere?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะไปเป็นเพื่อนคนที่อยากลองเข้าร่วมกิจกรรมใหม่แต่ยังไม่กล้าไปคนเดียว",
        "en": "Who is most likely to accompany a friend who wants to try a new activity but is not confident enough to go alone?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะช่วยเพื่อนตรวจประวัติส่วนตัวหรือเรซูเม่ก่อนสมัครงานสำคัญ",
        "en": "Who is most likely to help a friend review their personal profile or résumé before applying for an important job?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสังเกตว่าเพื่อนบางคนยังไม่ได้มีโอกาสพูดแล้วเปิดพื้นที่ให้เขาแสดงความคิดเห็น",
        "en": "Who is most likely to notice that some friends have not had a chance to speak and make room for their opinions?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทักท้วงเมื่อแผนรวมกลุ่มดูแน่นเกินไปแล้วเสนอให้ปรับกำหนดการใหม่",
        "en": "Who is most likely to point out when a group plan is too packed and suggest revising the schedule?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสังเกตเห็นว่าเพื่อนคนหนึ่งไม่ได้รับเครดิตจากผลงานที่ตัวเองมีส่วนช่วย",
        "en": "Who is most likely to notice when a friend is not getting credit for work they contributed to?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชวนเพื่อนต่างกลุ่มมารู้จักกันเพราะคิดว่าพวกเขาน่าจะเข้ากันได้",
        "en": "Who is most likely to introduce friends from different circles because they think they would get along?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะถามให้ชัดเจนก่อนเมื่ออ่านข้อความในกรุ๊ปแล้วรู้สึกว่าอาจเข้าใจผิดกัน",
        "en": "Who is most likely to ask for clarification when a group chat message might have been misunderstood?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "high",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนเข้าไปคุยกับเพื่อนสองคนที่กำลังผิดใจกันเพื่อช่วยให้กลับมาคุยกันได้",
        "en": "Who is most likely to talk to two friends who are having a falling-out and help them reconnect?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะปกป้องเพื่อนที่ไม่ได้อยู่ตรงนั้นเมื่อมีคนอื่นพูดถึงเขาอย่างไม่เป็นธรรม",
        "en": "Who is most likely to stand up for a friend who is not present when others speak unfairly about them?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าบอกเพื่อนสนิทตรง ๆ ว่าพฤติกรรมบางอย่างกำลังทำร้ายคนรอบตัว",
        "en": "Who is most likely to tell a close friend directly that certain behaviors are hurting the people around them?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนเริ่มนัดรวมกลุ่มอีกครั้งหลังจากเพื่อนทุกคนแยกย้ายไปใช้ชีวิตของตัวเอง",
        "en": "Who is most likely to organize another reunion after everyone in the friend group has gone their separate ways?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรักษาความลับของเพื่อนแม้จะถูกคนอื่นพยายามถามจนเสียจังหวะ",
        "en": "Who is most likely to keep a friend's secret even when others keep pressuring them for details?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนพูดความจริงกับเพื่อนเมื่อเห็นว่าเขากำลังตัดสินใจผิดพลาดครั้งสำคัญ",
        "en": "Who is most likely to tell a friend the truth when they see them making a major mistake?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสังเกตเห็นว่ามีเพื่อนคนหนึ่งถูกทิ้งให้รับผิดชอบงานกลุ่มอยู่คนเดียว",
        "en": "Who is most likely to notice when one friend is being left to handle all the group responsibilities alone?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมลดบทบาทของตัวเองเพื่อเปิดโอกาสให้เพื่อนคนอื่นได้เติบโต",
        "en": "Who is most likely to step back from the spotlight to give another friend a chance to grow?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกลับไปสร้างความเข้าใจกับเพื่อนหลังจากต่างฝ่ายต่างปล่อยให้ความเงียบยืดเยื้อมานาน",
        "en": "Who is most likely to rebuild understanding with a friend after both sides have let silence go on for too long?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าถอยออกจากมิตรภาพที่มีแต่ตัวเองเป็นฝ่ายพยายามรักษาไว้",
        "en": "Who is most likely to walk away from a friendship when they are the only one making an effort to keep it alive?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "basic",
    "category": "love-crushes",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยิ้มทันทีเมื่อเห็นคนที่ตัวเองแอบชอบเดินเข้ามา",
        "en": "Who is most likely to smile the moment they see their crush walk into the room?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหาเหตุผลไปนั่งใกล้คนที่ตัวเองสนใจ",
        "en": "Who is most likely to find an excuse to sit near someone they like?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจำรายละเอียดเล็ก ๆ เกี่ยวกับคนที่กำลังแอบชอบได้",
        "en": "Who is most likely to remember small details about someone they have a crush on?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะส่งมีมหรือคลิปตลกให้คนที่สนใจเพื่อหาเรื่องเริ่มคุย",
        "en": "Who is most likely to send a meme or funny video to someone they like as an excuse to start a conversation?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหน้าแดงเมื่อเพื่อนแซวว่ากำลังมีคนในใจ",
        "en": "Who is most likely to blush when friends tease them about having a crush?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชวนคนที่สนใจไปกินร้านอาหารที่ตัวเองชอบ",
        "en": "Who is most likely to invite someone they like to their favorite restaurant?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกเพลงรักมาเปิดตอนอยู่กับคนที่ตัวเองแอบชอบ",
        "en": "Who is most likely to play a love song when spending time with their crush?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจำวันเกิดของคนที่กำลังสนใจได้โดยไม่ต้องเปิดดูปฏิทิน",
        "en": "Who is most likely to remember the birthday of someone they like without checking a calendar?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชวนคนที่แอบชอบถ่ายรูปด้วยกันในงานรวมกลุ่ม",
        "en": "Who is most likely to ask their crush to take a photo together at a group gathering?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นฝ่ายชวนคุยก่อนเมื่อได้นั่งอยู่ข้างคนที่ถูกใจ",
        "en": "Who is most likely to start a conversation when sitting next to someone they are attracted to?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "medium",
    "category": "love-crushes",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะถามให้ชัดเจนว่าทั้งสองคนกำลังคุยกันในสถานะไหน",
        "en": "Who is most likely to ask clearly what kind of relationship the two of them have?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นฝ่ายเปิดประเด็นคุยเมื่อรู้สึกว่าความสัมพันธ์เริ่มห่างเหิน",
        "en": "Who is most likely to bring up the subject when they feel a relationship is becoming distant?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะวางแผนนัดเจอโดยคำนึงถึงความสะดวกของอีกฝ่ายด้วย",
        "en": "Who is most likely to plan a date while taking the other person's convenience into account?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดขอโทษก่อนเมื่อรู้ว่าคำพูดของตัวเองทำให้อีกฝ่ายเสียใจ",
        "en": "Who is most likely to apologize first after realizing their words have hurt the other person?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชวนคนรักคุยเรื่องการแบ่งเวลาระหว่างความสัมพันธ์กับงาน",
        "en": "Who is most likely to talk with their partner about balancing time between the relationship and work?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสนับสนุนให้คนที่กำลังคบกันลองทำตามเป้าหมายของตัวเอง",
        "en": "Who is most likely to encourage the person they are dating to pursue their personal goals?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะไม่ด่วนสรุปเมื่ออีกฝ่ายตอบข้อความช้ากว่าปกติ",
        "en": "Who is most likely to avoid jumping to conclusions when the other person takes longer than usual to reply?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคุยเรื่องการเงินอย่างเปิดเผยก่อนวางแผนเดินทางร่วมกัน",
        "en": "Who is most likely to discuss finances openly before planning a trip together?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหาวิธีปรับความเข้าใจเมื่อทั้งสองคนมีวิธีแสดงความรักต่างกัน",
        "en": "Who is most likely to find a way to understand each other when they have different ways of showing affection?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะถามความเห็นของอีกฝ่ายก่อนตัดสินใจเรื่องที่มีผลกับความสัมพันธ์ทั้งคู่",
        "en": "Who is most likely to ask for the other person's opinion before making a decision that affects their relationship?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "high",
    "category": "love-crushes",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าเปิดประเด็นเรื่องอนาคตเมื่อพบว่าตัวเองกับคนรักมีเป้าหมายชีวิตต่างกัน",
        "en": "Who is most likely to start a conversation about the future when they realize they and their partner have different life goals?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมรับส่วนที่ตัวเองทำให้ความสัมพันธ์มีปัญหาโดยไม่โยนความผิดให้อีกฝ่าย",
        "en": "Who is most likely to acknowledge their own role in relationship problems without blaming the other person?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคุยกับคนรักอย่างตรงไปตรงมาเมื่อความไว้ใจถูกกระทบจากเหตุการณ์สำคัญ",
        "en": "Who is most likely to have an honest conversation with their partner when a major incident has damaged their trust?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะขอเวลาทบทวนก่อนตัดสินใจเรื่องการใช้ชีวิตร่วมกันระยะยาว",
        "en": "Who is most likely to ask for time to reflect before making a long-term decision about living together?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าบอกว่าความสัมพันธ์กำลังทำให้ตัวเองละเลยเป้าหมายชีวิตส่วนตัว",
        "en": "Who is most likely to admit that their relationship is causing them to neglect their personal life goals?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นฝ่ายเริ่มหาทางออกเมื่อคนรักทั้งสองฝ่ายมีความต้องการที่ขัดแย้งกัน",
        "en": "Who is most likely to take the initiative to find a solution when both partners have conflicting needs?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะอดทนรับฟังคนรักในวันที่อีกฝ่ายกำลังเผชิญกับช่วงเวลาที่ยากลำบาก",
        "en": "Who is most likely to listen patiently to their partner when they are going through a difficult time?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะวางขอบเขตกับครอบครัวเพื่อไม่ให้คนอื่นเข้ามาตัดสินใจแทนความสัมพันธ์ของตัวเอง",
        "en": "Who is most likely to set boundaries with family so others do not make decisions for their relationship?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเสนอให้ขอคำปรึกษาจากผู้เชี่ยวชาญเมื่อปัญหาความสัมพันธ์แก้ไขกันเองไม่สำเร็จ",
        "en": "Who is most likely to suggest seeking professional counseling when relationship problems cannot be resolved on their own?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตัดสินใจชะลอการผูกมัดครั้งใหญ่จนกว่าทั้งสองฝ่ายจะพร้อมจริง ๆ",
        "en": "Who is most likely to postpone a major commitment until both people are genuinely ready?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "basic",
    "category": "funny-situations",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเผลอทำท่าทางเลียนแบบตัวละครในซีรีส์หลังดูจบ",
        "en": "Who is most likely to imitate a character's gestures after watching a series?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหมุนฝาขวดผิดทางซ้ำ ๆ ทั้งที่เพื่อนบอกแล้วว่าต้องหมุนทางไหน",
        "en": "Who is most likely to keep turning a bottle cap the wrong way even after a friend tells them which way to turn it?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจับฉลากได้ของขวัญที่ตัวเองเป็นคนเอามาร่วมกิจกรรม",
        "en": "Who is most likely to draw the gift they personally brought for the exchange?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเล่าเรื่องจนเปลี่ยนเสียงตามตัวละครทุกตัวที่กำลังพูดถึง",
        "en": "Who is most likely to change their voice for every character while telling a story?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกดปุ่มลิฟต์ซ้ำหลายครั้งเพราะคิดว่าจะทำให้ลิฟต์มาถึงเร็วขึ้น",
        "en": "Who is most likely to press the elevator button repeatedly because they think it will arrive faster?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทำเสียงเอฟเฟกต์ประกอบเองระหว่างเล่าเรื่องจนเพื่อนขำก่อนถึงตอนสำคัญ",
        "en": "Who is most likely to make their own sound effects while telling a story and make everyone laugh before reaching the main point?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดคำว่าเชิญก่อนพร้อมกับคนอื่นจนไม่มีใครยอมเดินผ่านประตู",
        "en": "Who is most likely to say \"after you\" at the exact same time as someone else and end up with nobody walking through the door?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเผลอหยิบช้อนของตัวเองไปตักขนมจากจานเพื่อนทั้งที่มีช้อนกลางวางอยู่",
        "en": "Who is most likely to use their own spoon to take dessert from a friend's plate even though a serving spoon is right there?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะลองโพสท่าตามภาพตัวอย่างแล้วค้างอยู่ในท่าที่ดูแปลกกว่าต้นฉบับ",
        "en": "Who is most likely to copy a pose from a reference picture and end up looking even more awkward than the original?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยืนหันผิดด้านตอนถ่ายรูปคู่กับป้ายหรือแลนด์มาร์กสำคัญ",
        "en": "Who is most likely to face the wrong direction when taking a photo with a sign or famous landmark?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "medium",
    "category": "funny-situations",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะมั่นใจว่าจำทางไปร้านอาหารได้แล้วพาทุกคนเดินอ้อมไปอีกฝั่งของอาคาร",
        "en": "Who is most likely to be confident they know the way to a restaurant and lead everyone around to the opposite side of the building?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะอาสาช่วยถือแก้วเครื่องดื่มหลายใบแล้วสุดท้ายต้องขอให้เพื่อนช่วยแบ่ง",
        "en": "Who is most likely to volunteer to carry several drinks and eventually need help from friends to divide them up?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเชียร์เมนูอาหารให้เพื่อนสั่งอย่างมั่นใจแล้วเพิ่งนึกได้ว่าตัวเองยังไม่เคยกิน",
        "en": "Who is most likely to confidently recommend a dish to friends and then realize they have never tried it themselves?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเล่นเกมใบ้คำด้วยท่าทางซับซ้อนจนเพื่อนตีความไปคนละเรื่อง",
        "en": "Who is most likely to act out an overly complicated clue in charades and leave everyone guessing completely different things?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกางร่มในพื้นที่แคบแล้วต้องรีบหุบเพราะไปเกี่ยวกับสิ่งของรอบตัว",
        "en": "Who is most likely to open an umbrella in a cramped space and quickly close it after catching it on nearby objects?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะอธิบายกติกาเกมให้ทุกคนฟังอย่างมั่นใจแล้วพบว่าตัวเองอ่านกติกาผิด",
        "en": "Who is most likely to confidently explain a game's rules to everyone and then discover they read them incorrectly?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพยายามถ่ายรูปกับสัตว์เลี้ยงแล้วสัตว์ตัวนั้นหันหนีทุกครั้งที่กดชัตเตอร์",
        "en": "Who is most likely to try taking a picture with a pet that turns away every time the shutter is pressed?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล่าวอวยพรในงานเลี้ยงอย่างยาวเหยียดแล้วลืมประเด็นสำคัญที่ตั้งใจจะพูด",
        "en": "Who is most likely to give a very long toast at a party and forget the main point they intended to make?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะต่อคิวซื้อของอย่างมั่นใจแล้วเพิ่งรู้ว่าตัวเองต่อแถวผิดเมื่อถึงหน้าร้าน",
        "en": "Who is most likely to confidently stand in a checkout line and only realize it is the wrong queue when they reach the front?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพยายามกลั้นหัวเราะในช่วงเวลาจริงจังแล้วเผลอส่งเสียงแปลก ๆ ออกมา",
        "en": "Who is most likely to try holding back laughter during a serious moment and accidentally make a strange sound?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "high",
    "category": "funny-situations",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนจัดขบวนกิจกรรมแล้วพาทุกคนเดินผิดเส้นทางต่อหน้าผู้ร่วมงานทั้งหมด",
        "en": "Who is most likely to organize an event procession and lead everyone down the wrong route in front of all the attendees?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเผลอเปิดเผยของขวัญเซอร์ไพรส์ชิ้นใหญ่เพราะวางแผนซ่อนของได้ไม่แนบเนียน",
        "en": "Who is most likely to accidentally reveal a big surprise gift because they failed to hide it properly?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะถือเค้กวันเกิดเดินเข้าห้องแล้วทำเทียนดับหมดก่อนเจ้าของวันเกิดจะได้อธิษฐาน",
        "en": "Who is most likely to carry a birthday cake into a room and accidentally blow out all the candles before the birthday person can make a wish?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะได้รับหน้าที่เป็นพิธีกรแทนคนที่ขาดกะทันหันแล้วด้นสดจนกลายเป็นช่วงที่คนพูดถึงทั้งงาน",
        "en": "Who is most likely to step in as an unexpected event host and improvise so well that it becomes the most talked-about part of the event?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดขวดเครื่องดื่มมีฟองในห้องเงียบแล้วทำให้ทุกคนหันมามองพร้อมกัน",
        "en": "Who is most likely to open a fizzy drink in a quiet room and make everyone turn around at once?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะให้ของขวัญทำมืออย่างภูมิใจแล้วเพิ่งรู้ว่ายังติดป้ายราคาของวัสดุอยู่",
        "en": "Who is most likely to proudly give a handmade gift and only then notice that the price tag from the materials is still attached?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเข้าไปช่วยยกของตกกลางงานแล้วกลายเป็นคนที่ทุกคนคิดว่าเป็นทีมงาน",
        "en": "Who is most likely to help pick up something dropped during an event and end up being mistaken for a staff member?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะแต่งชุดแฟนซีมาเต็มที่แล้วกลายเป็นคนเดียวที่แต่งตามธีมในงาน",
        "en": "Who is most likely to go all out in a costume and turn out to be the only person dressed according to the party theme?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเริ่มปรบมือให้การแสดงก่อนจบแล้วทำให้คนทั้งแถวปรบมือตาม",
        "en": "Who is most likely to start clapping before a performance ends and accidentally get the whole row to join in?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะมั่นใจว่าตัวเองจำลำดับกิจกรรมได้ทั้งหมดแล้วประกาศชื่อช่วงถัดไปผิดกลางงาน",
        "en": "Who is most likely to be sure they remember the entire event schedule and announce the wrong next segment in front of everyone?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "basic",
    "category": "hypotheticals",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับคำท้าจัดทริปเที่ยวให้ทั้งกลุ่มภายในเวลาเพียงสองชั่วโมง",
        "en": "Who is most likely to accept the challenge of organizing a trip for the whole group in just two hours?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสร้างที่พักชั่วคราวให้เพื่อนถ้าทุกคนต้องติดอยู่บนเกาะหนึ่งคืน",
        "en": "Who is most likely to build a temporary shelter for everyone if the group gets stranded on an island overnight?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งชื่อทีมสุดแปลกถ้าทุกคนต้องลงแข่งเกมในนามกลุ่ม",
        "en": "Who is most likely to come up with the strangest team name if everyone has to compete in a group game?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมสลับบทบาทกับเพื่อนหนึ่งวันเพื่อทดลองใช้ชีวิตแบบอีกคน",
        "en": "Who is most likely to agree to switch roles with a friend for a day to experience their lifestyle?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนแรกที่ลองชิมอาหารหน้าตาประหลาดถ้าทุกคนได้รับกล่องอาหารปริศนา",
        "en": "Who is most likely to be the first to taste a strange-looking dish if everyone receives a mystery food box?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดชื่อเทศกาลใหม่และออกแบบกิจกรรมให้ทั้งกลุ่มภายในหนึ่งวัน",
        "en": "Who is most likely to invent a new festival and design activities for the whole group in a single day?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพาทุกคนเที่ยวในเมืองที่ไม่เคยไปมาก่อนโดยใช้แผนที่กระดาษเพียงใบเดียว",
        "en": "Who is most likely to guide everyone around a city they have never visited using only a paper map?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหาวิธีจัดงานเลี้ยงให้สนุกได้แม้มีงบประมาณเหลือเพียงเล็กน้อย",
        "en": "Who is most likely to find a way to throw a fun party even with only a tiny budget left?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสมัครขึ้นแสดงบนเวทีทันทีถ้าทุกคนได้รับโอกาสโชว์ความสามารถพิเศษ",
        "en": "Who is most likely to sign up for a stage performance right away if everyone gets a chance to show a special talent?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะใช้พลังหยุดเวลาได้ 10 นาทีเพื่อจัดการเรื่องวุ่นวายให้ทุกคนก่อนเวลาจะเดินต่อ",
        "en": "Who is most likely to use the power to stop time for ten minutes to sort out a chaotic situation before time starts moving again?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "medium",
    "category": "hypotheticals",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับหน้าที่กำกับหนังสั้นของกลุ่มถ้าทุกคนต้องสร้างผลงานให้เสร็จภายในหนึ่งวัน",
        "en": "Who is most likely to direct the group's short film if everyone has to finish it within one day?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะปรับตัวได้เร็วถ้าทุกคนต้องสลับอาชีพกันทำเป็นเวลาหนึ่งวัน",
        "en": "Who is most likely to adapt quickly if everyone has to swap jobs for a day?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะออกแบบพื้นที่ชุมชนใหม่ถ้ากลุ่มได้รับโอกาสสร้างเมืองในฝัน",
        "en": "Who is most likely to design a new community if the group gets the chance to build its dream city?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะมองเห็นเบาะแสสำคัญถ้าทุกคนต้องไขปริศนาในห้อง Escape Room ที่มีข้อมูลไม่ครบ",
        "en": "Who is most likely to spot the key clues if everyone has to solve an escape room puzzle with incomplete information?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจัดงานเซอร์ไพรส์ให้สำเร็จถ้ามีเวลาเตรียมตัวเพียง 30 นาที",
        "en": "Who is most likely to pull off a successful surprise party with only 30 minutes to prepare?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะวางแผนใช้ชีวิตได้ดีถ้าทุกคนต้องอยู่หนึ่งสัปดาห์โดยไม่มีเงินสดหรือบัตรชำระเงิน",
        "en": "Who is most likely to plan well if everyone has to live for a week without cash or payment cards?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งคำถามที่น่าสนใจถ้าได้ย้อนเวลาไปพบผู้คนเมื่อหนึ่งร้อยปีก่อน",
        "en": "Who is most likely to ask interesting questions if they could travel back in time to meet people from a hundred years ago?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะบริหารตลาดการกุศลของกลุ่มให้ขายของหมดภายในวันเดียว",
        "en": "Who is most likely to run the group's charity market and sell everything by the end of the day?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสื่อสารกับชาวต่างดาวได้ถ้าทุกคนต้องใช้เพียงท่าทางแทนภาษา",
        "en": "Who is most likely to communicate with aliens if everyone can only use gestures instead of language?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะออกแบบเมนูอาหารสำหรับคนทั้งกลุ่มถ้าทุกคนมีข้อจำกัดด้านอาหารแตกต่างกัน",
        "en": "Who is most likely to design a menu for the whole group if everyone has different dietary restrictions?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "high",
    "category": "hypotheticals",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเจรจาหาข้อตกลงได้ถ้าต้องเป็นตัวแทนกลุ่มที่มีความคิดเห็นขัดแย้งกันอย่างรุนแรง",
        "en": "Who is most likely to negotiate an agreement when representing a group with strongly conflicting opinions?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกอบกู้โครงการที่กำลังล้มเหลวถ้าได้รับเวลาแก้ไขเพียง 24 ชั่วโมง",
        "en": "Who is most likely to rescue a failing project if given only 24 hours to turn it around?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจัดสรรทรัพยากรอย่างเป็นธรรมถ้ากลุ่มต้องสร้างชุมชนใหม่โดยมีงบประมาณจำกัด",
        "en": "Who is most likely to distribute resources fairly if the group has to establish a new community with a limited budget?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะออกแบบแผนใหม่ได้ทันถ้ากิจกรรมระดับใหญ่ถูกยกเลิกก่อนเริ่มเพียงไม่กี่นาที",
        "en": "Who is most likely to create a new plan in time if a major event is cancelled just minutes before it begins?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะออกแบบระบบการทำงานใหม่ถ้าเทคโนโลยีทำให้งานส่วนใหญ่ของมนุษย์เปลี่ยนไป",
        "en": "Who is most likely to redesign the way people work if technology transforms most human jobs?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหาวิธีประนีประนอมได้ถ้าต้องนำสองชุมชนที่มีเป้าหมายต่างกันมาทำงานร่วมกัน",
        "en": "Who is most likely to find a compromise if they have to bring two communities with different goals together?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกปัญหาสำคัญของเมืองมาแก้ก่อนถ้าได้รับงบประมาณสาธารณะก้อนใหญ่เพียงครั้งเดียว",
        "en": "Who is most likely to choose which major city problem to solve first if given a large public budget just once?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเตรียมข้อมูลและนำเสนอข้อเสนอใหม่ต่อคณะกรรมการที่ไม่เห็นด้วยตั้งแต่แรก",
        "en": "Who is most likely to prepare the evidence and present a new proposal to a committee that disagrees from the start?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะออกแบบกติกาสำหรับสังคมใหม่ถ้าทุกคนได้รับโอกาสเริ่มต้นชุมชนขึ้นมาเอง",
        "en": "Who is most likely to design the rules for a new society if everyone gets the chance to build a community from scratch?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตัดสินใจเลือกแนวทางระยะยาวที่ยั่งยืนแม้จะต้องยอมเสียผลประโยชน์ระยะสั้น",
        "en": "Who is most likely to choose a sustainable long-term approach even if it means giving up short-term benefits?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "basic",
    "category": "party",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกเพลงเปิดงานปาร์ตี้ให้ทุกคนรู้สึกอยากลุกขึ้นมาสนุก",
        "en": "Who is most likely to choose the opening song that gets everyone in the mood to party?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนแรกที่เดินลงไปเต้นทันทีที่เพลงโปรดดังขึ้น",
        "en": "Who is most likely to be the first person on the dance floor when their favorite song comes on?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะร้องเพลงตามได้ทุกท่อนแม้ไม่เคยตั้งใจจำเนื้อเพลง",
        "en": "Who is most likely to sing along to every lyric even though they never deliberately memorized the song?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชวนเพื่อนขึ้นไปร้องเพลงคู่ด้วยกันในงานคาราโอเกะ",
        "en": "Who is most likely to invite a friend to sing a duet at a karaoke party?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเดาชื่อเพลงได้ตั้งแต่ได้ยินเสียงดนตรีเพียงไม่กี่วินาที",
        "en": "Who is most likely to guess a song from hearing just a few seconds of its music?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเข้าร่วมประกวดแต่งกายตามธีมของงานโดยไม่ลังเล",
        "en": "Who is most likely to join a party costume contest without hesitation?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเรียนท่าเต้นใหม่ได้หลังจากดูเพื่อนสาธิตเพียงครั้งเดียว",
        "en": "Who is most likely to learn a new dance move after watching a friend demonstrate it just once?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นหัวหน้าทีมเกมตอบคำถามในงานปาร์ตี้",
        "en": "Who is most likely to become the team captain in a party trivia game?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนเริ่มร้องเพลงแฮปปี้เบิร์ธเดย์ให้เจ้าของวันเกิดก่อนคนอื่น",
        "en": "Who is most likely to start singing Happy Birthday to the guest of honor before anyone else?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดคำเชียร์ให้ทั้งกลุ่มพูดพร้อมกันก่อนเริ่มเกมในงานปาร์ตี้",
        "en": "Who is most likely to come up with a team cheer for everyone to shout before a party game begins?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "medium",
    "category": "party",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตรวจสอบจำนวนแขกที่ตอบรับแล้วปรับจำนวนอาหารให้เพียงพอก่อนวันงาน",
        "en": "Who is most likely to check the guest confirmations and adjust the food order to make sure there is enough for everyone before the event?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดกิจกรรมละลายพฤติกรรมเมื่อแขกจากหลายกลุ่มยังไม่รู้จักกัน",
        "en": "Who is most likely to come up with an icebreaker when guests from different groups do not know one another?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะช่วยเจ้าภาพจัดลำดับกิจกรรมใหม่เมื่อกำหนดการเริ่มคลาดเคลื่อน",
        "en": "Who is most likely to help the host rearrange the activities when the schedule starts falling behind?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสังเกตเห็นว่าแขกบางคนยังไม่มีเพื่อนคุยแล้วเข้าไปชวนสนทนา",
        "en": "Who is most likely to notice guests who have no one to talk to and approach them for a conversation?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหาทางเลือกอาหารให้แขกที่มีข้อจำกัดเรื่องอาหารโดยไม่ทำให้เขารู้สึกเกรงใจ",
        "en": "Who is most likely to find food alternatives for guests with dietary restrictions without making them feel like a burden?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเตรียมเกมในร่มสำรองไว้เมื่อกิจกรรมกลางแจ้งต้องหยุดเพราะฝนตก",
        "en": "Who is most likely to prepare backup indoor games when outdoor activities have to stop because of rain?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะประสานงานกับสถานที่จัดงานเมื่อรายละเอียดการจองไม่ตรงกับที่ตกลงไว้",
        "en": "Who is most likely to coordinate with the venue when the reservation details do not match what was agreed upon?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสร้างอัลบั้มรูปออนไลน์ให้แขกทุกคนแบ่งปันภาพจากงานเดียวกัน",
        "en": "Who is most likely to create an online photo album where everyone can share pictures from the event?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสังเกตว่าอาหารหรือเครื่องดื่มบางอย่างกำลังจะหมดแล้วรีบแจ้งผู้ดูแล",
        "en": "Who is most likely to notice that certain food or drinks are running low and quickly inform the person in charge?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคอยดูเวลาและส่งสัญญาณให้เริ่มกิจกรรมถัดไปโดยไม่ทำให้แขกรู้สึกถูกเร่ง",
        "en": "Who is most likely to keep track of time and signal the start of the next activity without making guests feel rushed?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "general",
    "difficulty": "high",
    "category": "party",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตัดสินใจหยุดงานปาร์ตี้ชั่วคราวเมื่อพบว่าสถานที่เริ่มมีคนหนาแน่นจนไม่ปลอดภัย",
        "en": "Who is most likely to temporarily stop a party when the venue becomes too crowded to remain safe?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าทักท้วงแขกคนสำคัญที่ปฏิบัติต่อพนักงานของงานอย่างไม่ให้เกียรติ",
        "en": "Who is most likely to confront an important guest who treats event staff disrespectfully?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะประกาศเปลี่ยนแผนสำคัญต่อหน้าแขกอย่างตรงไปตรงมาแม้อาจทำให้หลายคนผิดหวัง",
        "en": "Who is most likely to openly announce a major change of plans to the guests even if it disappoints many of them?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจัดสรรงบประมาณที่เหลือไปแก้ปัญหาความปลอดภัยก่อนตกแต่งสถานที่ให้สวยงาม",
        "en": "Who is most likely to allocate the remaining budget to safety issues before spending it on decorations?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะปฏิเสธการเผยแพร่ภาพจากงานเมื่อมีผู้ร่วมงานบางคนไม่ยินยอมให้เปิดเผยตัวตน",
        "en": "Who is most likely to refuse to publish event photos when some attendees have not consented to being identified?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเข้าไปไกล่เกลี่ยเมื่อผู้จัดงานสองฝ่ายขัดแย้งกันจนกระทบการดำเนินงาน",
        "en": "Who is most likely to mediate when two groups of organizers have a disagreement that disrupts the event?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเสนอให้ยกเลิกการแสดงสำคัญเมื่อสภาพแวดล้อมไม่ปลอดภัยต่อทั้งผู้แสดงและผู้ชม",
        "en": "Who is most likely to suggest cancelling a major performance when conditions are unsafe for both performers and the audience?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมรับต่อหน้าเจ้าภาพว่าตัวเองคำนวณงบประมาณผิดและเสนอแผนแก้ไขอย่างเป็นรูปธรรม",
        "en": "Who is most likely to admit to the host that they miscalculated the budget and propose a concrete recovery plan?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเข้าไปจัดการเมื่อมีแขกบางกลุ่มพยายามกีดกันคนอื่นออกจากกิจกรรมในงาน",
        "en": "Who is most likely to step in when some guests try to exclude others from an activity at the event?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะประสานความช่วยเหลือเมื่อพบว่ามีแขกพลัดหลงจากกลุ่มและไม่สามารถติดต่อคนที่มาด้วยกันได้",
        "en": "Who is most likely to coordinate assistance when a guest gets separated from their group and cannot contact the people they came with?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "basic",
    "category": "personality",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยิงมุกสองแง่สองง่ามหน้าตายจนคนทั้งวงสำลักขำ",
        "en": "Who is most likely to drop a shameless double entendre with a straight face and make everyone crack up?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสบตาคนที่ถูกใจแล้วทำเป็นไม่รู้ไม่ชี้เมื่อโดนเพื่อนจับได้",
        "en": "Who is most likely to lock eyes with someone they fancy and play innocent when their friends catch them?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหยอดคำหวานแบบแซ่บ ๆ จนคนโดนหยอดไปไม่เป็น",
        "en": "Who is most likely to flirt with such a spicy line that the other person is left speechless?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทำหน้าทะเล้นทันทีเมื่อมีคนเปิดประเด็น 18+ กลางวง",
        "en": "Who is most likely to pull a cheeky face the moment someone brings up an 18+ topic?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชมเสน่ห์ทางกายของคนที่ถูกใจแบบตรง ๆ จนเพื่อนร้องว้าว",
        "en": "Who is most likely to openly compliment the physical appeal of someone they fancy and make their friends go wild?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชอบแซวเพื่อนเรื่องคนคุยแล้วโดนสวนกลับจนหน้าแดงเอง",
        "en": "Who is most likely to tease friends about their crushes and then get roasted back until they blush?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปลี่ยนเสียงเป็นโทนอ้อนทันทีเมื่อคุยกับคนที่กำลังปิ๊ง",
        "en": "Who is most likely to switch to a ridiculously sweet voice the moment they talk to someone they're into?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทำเป็นคุมเกมอยู่หมัดแต่เจอคำถามติดเรตข้อเดียวก็ไปไม่เป็น",
        "en": "Who is most likely to act like they're in total control but get flustered by just one spicy question?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจับมุกหยอดของคนอื่นได้ทันแล้วตบมุกกลับแบบเจ็บแสบ",
        "en": "Who is most likely to catch a flirty hint instantly and fire back with an absolutely savage comeback?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทำหน้าเจ้าเล่ห์ทันทีเมื่อเพลงเซ็กซี่ดังขึ้นกลางวง",
        "en": "Who is most likely to pull a mischievous grin the moment a sexy song comes on?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "medium",
    "category": "personality",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเดินเข้าไปจีบคนที่ถูกใจแบบไม่ต้องให้เพื่อนดันหลัง",
        "en": "Who is most likely to walk straight up and flirt with someone they fancy without needing their friends to push them?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปลี่ยนบทสนทนาธรรมดาให้กลายเป็นบทสนทนาชวนใจเต้นได้ภายในไม่กี่ประโยค",
        "en": "Who is most likely to turn an ordinary conversation into some seriously steamy banter in just a few lines?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะส่งข้อความหยอดแบบตัวท็อปแล้วนั่งยิ้มรออีกฝ่ายตอบ",
        "en": "Who is most likely to send a top-tier flirty text and sit there grinning while waiting for a reply?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดชมคนที่ถูกใจแบบมีนัยจนคนฟังต้องถามว่าหมายความว่ายังไง",
        "en": "Who is most likely to give someone a loaded compliment that makes them ask what exactly they mean by that?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดประเด็นคุยเรื่องความชอบบนเตียงแบบไม่อ้อมค้อมแต่ไม่ทำให้อีกฝ่ายอึดอัด",
        "en": "Who is most likely to bring up bedroom preferences directly without making the other person uncomfortable?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดมุกทะลึ่งสด ๆ ได้ทันทีเมื่อเพื่อนโยนประเด็นมาให้",
        "en": "Who is most likely to come up with a dirty joke on the spot the moment a friend gives them an opening?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะโดนเพื่อนแซวเรื่องความเจ้าชู้แล้วสวนกลับจนทั้งวงเงียบกริบ",
        "en": "Who is most likely to get roasted for being a flirt and fire back so hard that the whole group goes silent?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะบอกตรง ๆ ว่าตัวเองชอบคนแบบไหนโดยไม่ต้องทำเป็นฟอร์มจัด",
        "en": "Who is most likely to openly admit their type without putting on a ridiculous act?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทำให้คนที่กำลังคุยด้วยเขินด้วยคำพูดแค่ประโยคเดียว",
        "en": "Who is most likely to make the person they're seeing blush with just one line?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นตัวเปิดประเด็นเกมคำถามแซ่บ ๆ แล้วตอบเองแบบไม่มีกั๊ก",
        "en": "Who is most likely to kick off a spicy question game and answer every question without holding back?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "high",
    "category": "personality",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดเรื่องความต้องการทางเพศของตัวเองแบบตรงจนเพื่อนทั้งวงร้องเฮ้ย",
        "en": "Who is most likely to talk about their sexual desires so bluntly that the whole group goes, \"Whoa!\"?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับมือกับวงแซวเรื่องบนเตียงด้วยสีหน้ามั่นใจแบบไม่สะทกสะท้าน",
        "en": "Who is most likely to handle bedroom banter with a totally unbothered, confident face?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยืนหนึ่งในการแข่งยิงมุกทะลึ่งแบบไม่มีใครตบกลับทัน",
        "en": "Who is most likely to dominate a dirty-joke showdown with comebacks nobody can beat?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสารภาพต่อหน้าเพื่อนว่าใครคือคนที่ตัวเองคิดว่าเซ็กซี่เกินห้ามใจในงาน",
        "en": "Who is most likely to confess in front of their friends who they find irresistibly sexy at the party?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคุยเรื่องแฟนตาซีผู้ใหญ่แบบเปิดอกโดยไม่กดดันให้ใครต้องเห็นด้วย",
        "en": "Who is most likely to talk openly about adult fantasies without pressuring anyone else to agree?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าพูดว่าไม่เอาเมื่อเพื่อนพยายามลากเข้าเรื่องทะลึ่งที่ตัวเองไม่โอเค",
        "en": "Who is most likely to confidently say no when friends drag them into a dirty topic they're not comfortable with?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะโต้กลับคนที่เอาความลับเรื่องบนเตียงของคนอื่นมาเล่าเป็นเรื่องตลก",
        "en": "Who is most likely to call out someone who turns another person's private bedroom business into a joke?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหยอดคนที่ถูกใจต่อหน้ากลุ่มเพื่อนแบบไม่หลบสายตาและไม่เล่นเกมให้ต้องเดา",
        "en": "Who is most likely to openly flirt with someone they fancy in front of the group without looking away or playing guessing games?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับมือกับคำถาม 18+ แบบจัดเต็มโดยไม่ต้องให้เพื่อนช่วยใบ้",
        "en": "Who is most likely to handle a full-on 18+ question without needing their friends to give them hints?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดตรง ๆ ว่ามุกแซวของเพื่อนเริ่มล้ำเส้นแล้วโดยไม่ต้องเกรงใจใคร",
        "en": "Who is most likely to bluntly tell a friend their teasing has crossed the line without worrying about pleasing anyone?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "basic",
    "category": "everyday-behavior",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดแอปเดตก่อนนอนแล้วไถเพลินจนลืมเวลานอน",
        "en": "Who is most likely to open a dating app before bed and keep scrolling until they completely lose track of time?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปลี่ยนชุดหน้ากระจกหลายรอบก่อนออกไปเจอคนที่แอบเล็งไว้",
        "en": "Who is most likely to change outfits in front of the mirror over and over before meeting someone they've got their eye on?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเช็กหน้าผมและกลิ่นตัวซ้ำหลายรอบก่อนออกเดต",
        "en": "Who is most likely to check their hair, face, and body scent over and over before a date?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเซฟมีมติดเรตไว้ส่งให้เพื่อนในเวลาที่เหมาะสม",
        "en": "Who is most likely to save spicy memes just to send them to friends at the perfect moment?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะมีเพลย์ลิสต์เพลงชวนวาบหวิวเก็บไว้ฟังตอนอยู่คนเดียว",
        "en": "Who is most likely to keep a playlist of steamy songs for when they're home alone?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งรหัสล็อกหน้าจอแน่นหนาเพราะไม่อยากให้ใครเห็นแชตส่วนตัว",
        "en": "Who is most likely to lock down their phone with a strong passcode because they don't want anyone snooping through their private chats?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปลี่ยนผ้าปูที่นอนและจัดห้องให้เนี๊ยบเมื่อรู้ว่าจะมีคนพิเศษมาหา",
        "en": "Who is most likely to change the bedsheets and make their room spotless when someone special is coming over?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกน้ำหอมกลิ่นยั่ว ๆ ไว้ใช้เฉพาะคืนที่มีนัดพิเศษ",
        "en": "Who is most likely to save a seductive perfume for nights when they have a special date?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรีบปิดหน้าจอเมื่อเพื่อนเดินมาใกล้ตอนกำลังอ่านอะไรติดเรต",
        "en": "Who is most likely to quickly lock their screen when a friend approaches while they're reading something spicy?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะซื้อของใช้ส่วนตัวสำหรับผู้ใหญ่แล้วเก็บบิลแยกไว้ไม่ให้ใครเห็น",
        "en": "Who is most likely to buy adult personal products and stash the receipt somewhere nobody can see it?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "medium",
    "category": "everyday-behavior",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งชื่อ Bluetooth หรือ Wi-Fi เป็นมุกทะลึ่งจนคนที่มาเชื่อมต่อต้องอ่านซ้ำ",
        "en": "Who is most likely to give their Bluetooth or Wi-Fi a dirty-joke name that makes people read it twice?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดโหมดไม่ระบุตัวตนเพื่อค้นหาเรื่อง 18+ แล้วรีบปิดแท็บเมื่อมีคนเดินมา",
        "en": "Who is most likely to use incognito mode to search for 18+ stuff and instantly close the tab when someone walks by?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกชุดชั้นในสำหรับเดตอย่างพิถีพิถันทั้งที่ปากบอกว่าไม่ได้คิดอะไร",
        "en": "Who is most likely to carefully pick their underwear for a date while insisting it means absolutely nothing?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพกถุงยางกับเจลหล่อลื่นติดกระเป๋าไว้พร้อมรบเหมือนพกสายชาร์จ",
        "en": "Who is most likely to keep condoms and lube in their bag, ready for action just like a phone charger?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจำศัพท์แสลงเรื่องบนเตียงได้แม่นกว่าสูตรคูณเสียอีก",
        "en": "Who is most likely to remember bedroom slang better than their multiplication tables?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจัดเพลย์ลิสต์เพลงยั่ว ๆ ไว้เปิดตอนอยากสร้างบรรยากาศกับคนพิเศษ",
        "en": "Who is most likely to make a playlist of seductive songs for setting the mood with someone special?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งรหัสลับในแชตกับคนรักเพื่อบอกว่าอยากกลับไปใช้เวลาสองต่อสอง",
        "en": "Who is most likely to create a secret chat code with their partner to say they want some private time together?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรีบสลับหน้าจอเมื่อเพื่อนเดินมาเห็นว่ากำลังดูสินค้าแซ่บ ๆ อยู่",
        "en": "Who is most likely to switch screens in a panic when a friend catches them browsing spicy products?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะอ่านรีวิวของเล่นผู้ใหญ่ละเอียดกว่าตอนเลือกซื้อโทรศัพท์เครื่องใหม่",
        "en": "Who is most likely to read adult-toy reviews more carefully than reviews for a brand-new phone?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะใช้เวลาครึ่งชั่วโมงเลือกชุดนอนสำหรับคืนพิเศษทั้งที่บอกเพื่อนว่าไม่เห็นมีอะไรเลย",
        "en": "Who is most likely to spend half an hour choosing sleepwear for a special night while telling friends it's no big deal?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "high",
    "category": "everyday-behavior",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นฝ่ายเปิดประเด็นถามคู่ตรง ๆ ว่าอยากลองอะไรบนเตียงและมีอะไรที่ไม่เอาเด็ดขาด",
        "en": "Who is most likely to ask their partner straight up what they want to try in bed and what is absolutely off the table?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเตรียมอุปกรณ์ป้องกันให้พร้อมก่อนนัดเดตแบบกะทันหัน",
        "en": "Who is most likely to have protection ready before a spontaneous date?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหยุดทุกอย่างทันทีเมื่อเห็นว่าคู่อีกฝ่ายเมาจนให้ความยินยอมอย่างชัดเจนไม่ได้",
        "en": "Who is most likely to stop everything immediately when their partner is too drunk to give clear consent?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดความต้องการบนเตียงของตัวเองอย่างมั่นใจและยอมรับคำปฏิเสธได้โดยไม่งอแง",
        "en": "Who is most likely to confidently express what they want in bed and accept a no without throwing a tantrum?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชวนคู่คุยเรื่องตรวจโรคติดต่อทางเพศสัมพันธ์แบบตรง ๆ โดยไม่ทำหน้าแปลก",
        "en": "Who is most likely to bring up STI testing directly with their partner without making it weird?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยืนยันว่าไม่ต้องการให้ถ่ายรูปหรือวิดีโอระหว่างช่วงเวลาส่วนตัว",
        "en": "Who is most likely to insist that no photos or videos be taken during an intimate moment?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าพูดเรื่องความต้องการทางเพศที่ไม่ตรงกันโดยไม่กล่าวโทษอีกฝ่าย",
        "en": "Who is most likely to talk openly about mismatched sexual desires without blaming their partner?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสวนเพื่อนทันทีเมื่อมีคนเอาความลับบนเตียงของคนอื่นมาเมาท์สนุกปาก",
        "en": "Who is most likely to call a friend out immediately for gossiping about someone else's private bedroom business?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตัดใจกลับบ้านก่อนเมื่อบรรยากาศเริ่มกดดันให้ต้องทำอะไรที่ตัวเองไม่โอเค",
        "en": "Who is most likely to call it a night and head home when the atmosphere starts pressuring them into something they're not comfortable with?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะใส่ใจเรื่องกอด พูดคุย และดูแลกันหลังจบกิจกรรมบนเตียงแทนที่จะลุกหนีไปเฉย ๆ",
        "en": "Who is most likely to care about cuddling, talking, and looking after each other after sex instead of just getting up and walking away?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "basic",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนเปิดมุกทะลึ่งก่อนเพื่อนทันทีที่เริ่มตั้งวง",
        "en": "Who is most likely to drop the first dirty joke the moment the group gets together?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจับความหมายสองแง่สองง่ามได้ก่อนคนอื่นแล้วหัวเราะอยู่คนเดียว",
        "en": "Who is most likely to catch a double entendre before everyone else and start laughing alone?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งชื่อเล่นสุดแสบให้เพื่อนที่กำลังมีอาการคลั่งรัก",
        "en": "Who is most likely to give a ridiculously cheeky nickname to a friend who is head over heels?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดประโยคธรรมดาให้ฟังกลายเป็นมุกติดเรตได้หน้าตาเฉย",
        "en": "Who is most likely to turn an innocent sentence into an adult joke with a completely straight face?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะร้องโอ้โหดังลั่นเมื่อเพื่อนเล่าเรื่องเดตที่แซ่บเกินคาด",
        "en": "Who is most likely to yell \"No way!\" when a friend tells a much spicier dating story than expected?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพยายามกลั้นขำตอนเพื่อนเล่าเรื่องบนเตียงแล้วหลุดหัวเราะจนแก้วแทบหก",
        "en": "Who is most likely to try holding back laughter during a friend's bedroom story and end up nearly spilling their drink?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดรหัสลับติดเรตไว้แซวกันเองในกรุ๊ปเพื่อน",
        "en": "Who is most likely to invent a dirty secret code just for teasing friends in the group chat?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปลี่ยนบทสนทนาธรรมดาให้กลายเป็นวงเมาท์เรื่องคนหล่อคนสวยได้ในพริบตา",
        "en": "Who is most likely to turn an ordinary conversation into a full-on gossip session about hot people in seconds?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะท้าเพื่อนอ่านประโยคสองแง่สองง่ามออกเสียงโดยห้ามหลุดขำ",
        "en": "Who is most likely to challenge friends to read a dirty double-meaning sentence out loud without laughing?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกเกมปาร์ตี้ติดเรตมาเปิดวงแล้วทำตัวเป็นพิธีกรสุดป่วน",
        "en": "Who is most likely to bring out an adults-only party game and act like the most chaotic host ever?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "medium",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นที่ปรึกษาประจำแก๊งเวลาเพื่อนมีปัญหาเรื่องคนคุยหรือเรื่องบนเตียง",
        "en": "Who is most likely to be the group's go-to advisor whenever friends have dating or bedroom problems?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะด่าเพื่อนทันทีเมื่อเห็นว่ากำลังจะส่งรูปส่วนตัวของคนอื่นไปให้ทั้งวงดู",
        "en": "Who is most likely to call a friend out immediately for trying to share someone else's private photo with the whole group?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรีบห้ามเพื่อนโพสต์คลิปหลุดตอนเมาที่เจ้าตัวอาจต้องมานั่งเสียใจทีหลัง",
        "en": "Who is most likely to stop a friend from posting a drunk video that they might deeply regret later?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะปกป้องเพื่อนเมื่อคนอื่นเอารสนิยมทางเพศที่ทุกฝ่ายยินยอมไปล้อจนเกินพอดี",
        "en": "Who is most likely to stand up for a friend when others take jokes about their consensual sexual preferences too far?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนเบรกวงเมื่อมุก 18+ เริ่มแรงจนบางคนในกลุ่มหน้าเสีย",
        "en": "Who is most likely to shut down the group when 18+ jokes get so harsh that some people look uncomfortable?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งกติกาเกมแซ่บ ๆ ว่าผ่านได้ ไม่บังคับสัมผัสตัว และห้ามเอาคำตอบไปประจาน",
        "en": "Who is most likely to set ground rules for a spicy game: anyone can pass, no forced touching, and no exposing anyone's answers?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นกามเทพประจำวงคอยจับคู่เพื่อนที่โสดและดูมีเคมีเข้ากัน",
        "en": "Who is most likely to play matchmaker and pair up single friends who seem to have chemistry?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะช่วยเพื่อนหาทางออกจากเดตที่เริ่มอึดอัดโดยไม่ทำให้อีกฝ่ายเสียหน้า",
        "en": "Who is most likely to help a friend get out of an uncomfortable date without humiliating the other person?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเตือนเพื่อนว่าเรื่องบนเตียงของคนอื่นไม่ใช่เรื่องที่เอาไปเล่าต่อได้ตามใจ",
        "en": "Who is most likely to remind friends that someone else's bedroom business is not theirs to share?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดกลางวงว่าเรื่องนี้ไม่ฮาแล้วนะ หยุดแซวได้แล้ว เมื่อเพื่อนเริ่มโดนล้อหนักเกินไป",
        "en": "Who is most likely to say, \"This isn't funny anymore, cut it out,\" when a friend is being teased too harshly?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "high",
    "category": "friends-social",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะลากเพื่อนออกมาคุยตรง ๆ เมื่อเห็นว่าเพื่อนกำลังเอาเรื่องบนเตียงของคนอื่นไปเมาท์สนุกปาก",
        "en": "Who is most likely to pull a friend aside and call them out for gossiping about someone else's bedroom business?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเก็บความลับเรื่องความสัมพันธ์แบบไม่ผูกมัดของเพื่อนได้เนียนจนไม่มีใครจับพิรุธ",
        "en": "Who is most likely to keep a friend's casual relationship completely under wraps without giving anything away?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสวนกลับทั้งวงเมื่อเพื่อนถูกล้อเรื่องรสนิยมทางเพศจนเกินขอบเขต",
        "en": "Who is most likely to fire back at the whole group when a friend gets teased beyond their comfort zone about their sexual preferences?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าบอกเพื่อนสนิทว่าความเจ้าชู้ของตัวเองกำลังทำให้คนอื่นเข้าใจผิด",
        "en": "Who is most likely to tell a close friend that their excessive flirting is giving people the wrong impression?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะปฏิเสธช่วยเพื่อนปกปิดเรื่องนอกใจ แม้เพื่อนจะขอร้องแค่ไหนก็ตาม",
        "en": "Who is most likely to refuse to cover up a friend's cheating, no matter how much they beg?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนกลางเมื่อเพื่อนสองคนกำลังแย่งจีบคนเดียวกันจนวงแทบแตก",
        "en": "Who is most likely to play mediator when two friends are competing for the same person's attention and the group is about to fall apart?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยืนกรานให้เพื่อนลบรูปหรือคลิปส่วนตัวของคนอื่นที่เอามาเปิดโชว์กลางวง",
        "en": "Who is most likely to insist that a friend delete someone else's private photos or videos they are showing off to the group?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเตือนเพื่อนตรง ๆ ว่ากำลังทำตัวเป็นเจ้าของคนคุยทั้งที่ยังไม่ได้ตกลงคบกัน",
        "en": "Who is most likely to tell a friend straight up that they're acting possessive over someone they haven't even agreed to date?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพาเพื่อนกลับบ้านอย่างปลอดภัยเมื่อเพื่อนเมาจนดูแลตัวเองไม่ไหว",
        "en": "Who is most likely to make sure a drunk friend gets home safely when they can no longer look after themselves?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะประกาศกลางวงว่าหยุดเอาเรื่องเซ็กซ์ของคนอื่นมาเป็นมุกแซวได้แล้ว",
        "en": "Who is most likely to announce that the group needs to stop turning other people's sex lives into jokes?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "basic",
    "category": "love-crushes",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเห็นคนหน้าตาถูกสเปกแล้วกระซิบกับเพื่อนทันทีว่าเออ คนนี้แหละ",
        "en": "Who is most likely to spot someone who's totally their type and immediately whisper to a friend, \"Damn, that's the one\"?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเล่นหูเล่นตากับคนที่ถูกใจจนเพื่อนในวงต้องแซวว่าออกอาการแล้วนะ",
        "en": "Who is most likely to flirt with their crush using nothing but their eyes until friends tease them for making it way too obvious?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะส่งอีโมจิรูปพริกหรือไฟให้คนที่กำลังคุยด้วยแบบไม่ต้องแปลความหมาย",
        "en": "Who is most likely to send a chili or fire emoji to someone they're chatting with and let the emoji do all the talking?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นฝ่ายชวนคนที่แอบมองมานานไปนั่งดื่มด้วยกัน",
        "en": "Who is most likely to ask someone they've been eyeing for ages to grab a drink together?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชมว่าอีกฝ่ายหุ่นแซ่บแบบตรง ๆ จนเพื่อนข้าง ๆ ต้องหันมามอง",
        "en": "Who is most likely to openly tell someone they have an incredible body and make the friends nearby turn around?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยิ้มกรุ้มกริ่มเมื่อคนที่ถูกใจเดินเข้ามาทักก่อน",
        "en": "Who is most likely to flash a cheeky grin when their crush makes the first move?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกนั่งข้างคนที่แอบชอบแล้วหาเรื่องชวนคุยไม่หยุด",
        "en": "Who is most likely to sit next to their crush and keep finding excuses to chat?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งฉายาสุดแซ่บให้คนที่กำลังแอบปิ๊งแล้วเอาไปเล่าให้เพื่อนฟัง",
        "en": "Who is most likely to give their secret crush a spicy nickname and tell all their friends about it?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมเต้นเพลงเซ็กซี่กับคนที่ถูกใจเมื่ออีกฝ่ายเป็นคนชวน",
        "en": "Who is most likely to dance to a sexy song with someone they fancy when that person makes the first move?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนเริ่มพูดคำว่าคิดถึงก่อนหลังจากแยกย้ายกันกลับบ้าน",
        "en": "Who is most likely to be the first to text \"I miss you\" after everyone has gone home?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "medium",
    "category": "love-crushes",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเขียนโปรไฟล์แอปเดตด้วยประโยคแซ่บ ๆ จนคนปัดขวาเข้ามารัว ๆ",
        "en": "Who is most likely to write such a spicy dating profile that right swipes come pouring in?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชวนคู่เดตเล่นเกมถามตอบติดเรตเพื่อดูว่าเคมีเข้ากันแค่ไหน",
        "en": "Who is most likely to invite a date to play a spicy question game to see how well their chemistry matches?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะบอกคนที่กำลังคุยด้วยตรง ๆ ว่าชอบความสัมพันธ์แบบไหนและไม่เอาแบบไหน",
        "en": "Who is most likely to tell someone they're seeing exactly what kind of relationship they want and what they won't put up with?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นฝ่ายชวนคนรักไปเดตส่วนตัวแบบไม่ต้องมีเพื่อนคนอื่นมานั่งเป็นก้าง",
        "en": "Who is most likely to suggest a private date night without dragging along a bunch of third wheels?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะวางแผนคืนสุดพิเศษโดยถามความชอบของอีกฝ่ายก่อนจัดเต็ม",
        "en": "Who is most likely to plan a special night by asking what their partner likes before going all out?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสังเกตว่าอีกฝ่ายเริ่มไม่สบายใจแล้วถามตรง ๆ ว่าอยากพักก่อนไหม",
        "en": "Who is most likely to notice when their date feels uncomfortable and ask directly whether they want to take a break?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าถามเรื่องความคาดหวังบนเตียงแทนการเดาเอาเอง",
        "en": "Who is most likely to ask about bedroom expectations instead of making wild guesses?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเสนอข้อตกลงเรื่องขอบเขตและความเป็นส่วนตัวก่อนความสัมพันธ์จะไปไกลกว่านี้",
        "en": "Who is most likely to lay down clear boundaries and privacy rules before the relationship gets more serious?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะบอกคนที่กำลังเดตว่าขอช้าลงหน่อยเมื่อความสัมพันธ์เริ่มร้อนแรงเกินไป",
        "en": "Who is most likely to tell someone they're dating to slow things down when the relationship starts getting too hot too fast?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหยอดเก่งจนอีกฝ่ายต้องถามตรง ๆ ว่าจีบอยู่หรือแค่ปากหวาน",
        "en": "Who is most likely to flirt so smoothly that the other person has to ask if they're actually being hit on or just hearing sweet talk?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "high",
    "category": "love-crushes",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าคุยกับคนรักตรง ๆ ว่าเคมีบนเตียงเข้ากันหรือยังมีอะไรที่ต้องปรับ",
        "en": "Who is most likely to ask their partner straight up whether the bedroom chemistry is working or needs some serious tuning?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดเผยแฟนตาซีบนเตียงของตัวเองโดยไม่คาดหวังว่าอีกฝ่ายต้องยอมทำตาม",
        "en": "Who is most likely to reveal their bedroom fantasies without expecting their partner to agree to act them out?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะปฏิเสธการมีเซ็กซ์ทันทีเมื่อรู้ว่าอีกฝ่ายเมาจนตัดสินใจอย่างมีสติไม่ได้",
        "en": "Who is most likely to say no to sex immediately when they realize the other person is too drunk to make a clear decision?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นฝ่ายชวนตรวจโรคติดต่อทางเพศสัมพันธ์ก่อนเลิกใช้ถุงยางกับคนรัก",
        "en": "Who is most likely to bring up STI testing before deciding to stop using condoms with their partner?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยืนยันว่าความสัมพันธ์แบบเปิดต้องมีกติกาชัดเจนและทุกคนยินยอมจริง ๆ",
        "en": "Who is most likely to insist that an open relationship needs clear rules and genuine consent from everyone involved?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะด่าเพื่อนตรง ๆ เมื่อเพื่อนเอารายละเอียดเรื่องบนเตียงของแฟนไปเล่าให้คนอื่นฟัง",
        "en": "Who is most likely to call a friend out for spilling their partner's private bedroom details to other people?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมรับว่าความต้องการทางเพศของตัวเองเปลี่ยนไปและเปิดใจคุยกับคนรัก",
        "en": "Who is most likely to admit that their sexual desires have changed and have an honest conversation with their partner?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยุติความสัมพันธ์เมื่ออีกฝ่ายไม่เคารพคำว่าไม่แม้จะเตือนกันหลายครั้งแล้ว",
        "en": "Who is most likely to end a relationship when the other person keeps ignoring the word no despite repeated warnings?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชวนคนรักไปปรึกษาผู้เชี่ยวชาญเมื่อปัญหาความใกล้ชิดเริ่มกระทบความสัมพันธ์",
        "en": "Who is most likely to suggest professional help when intimacy problems start taking a toll on their relationship?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดตรง ๆ ว่าความหึงหวงไม่ใช่ข้ออ้างในการควบคุมชีวิตหรือร่างกายของคนรัก",
        "en": "Who is most likely to say straight up that jealousy is no excuse for controlling their partner's life or body?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "basic",
    "category": "funny-situations",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะฝึกทำหน้าหล่อหรือหน้าสวยยั่ว ๆ หน้ากระจกแล้วเผลอมีคนเดินมาเห็น",
        "en": "Who is most likely to practice a sexy smoldering look in the mirror and get caught by someone walking in?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหลุดหัวเราะตอนเห็นชื่อเมนูเครื่องดื่มที่ฟังแล้วชวนคิดลึก",
        "en": "Who is most likely to burst out laughing after reading a drink name that sounds ridiculously suggestive?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเต้นท่าเซ็กซี่ตามคลิปแล้วสะโพกไปคนละทางกับเพลง",
        "en": "Who is most likely to copy a sexy dance from a video and have their hips move completely off beat?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพูดคำหยอดหวาน ๆ แล้วเขินเองจนต้องหลบหน้า",
        "en": "Who is most likely to deliver a smooth pickup line and then get so embarrassed they have to look away?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะลองโพสท่ายั่ว ๆ ถ่ายรูปแล้วได้ภาพออกมาเหมือนกำลังปวดหลัง",
        "en": "Who is most likely to try a seductive photo pose and end up looking like they have a backache?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเผลอเรียกเพื่อนด้วยชื่อเล่นลับ ๆ ที่ตั้งให้คนคุยแล้วโป๊ะแตกกลางวง",
        "en": "Who is most likely to accidentally call a friend by a secret nickname they made up for their crush and expose themselves in front of everyone?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะอ่านประโยคสองแง่สองง่ามออกเสียงดัง ๆ แล้วเพิ่งรู้ว่าความหมายมันทะลึ่งกว่าที่คิด",
        "en": "Who is most likely to read a double-entendre sentence out loud and only then realize how dirty it sounds?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเผลอทำท่าจูบลมใส่กล้องตอนถ่ายรูปเล่นแล้วโดนเพื่อนแคปเก็บไว้ล้อ",
        "en": "Who is most likely to blow a kiss at the camera while fooling around and have friends save the picture for endless teasing?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพยายามพูดเสียงเซ็กซี่แล้วเสียงแตกกลางประโยคจนหมดมาด",
        "en": "Who is most likely to try a sexy voice and crack halfway through the sentence, completely ruining the mood?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหลุดพูดมุกใต้สะดือกับพนักงานร้านอาหารแล้วต้องรีบแก้ตัว",
        "en": "Who is most likely to accidentally crack a dirty joke to a restaurant staff member and then desperately try to explain it away?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "medium",
    "category": "funny-situations",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดเพลงหยอดคนคุยผ่านลำโพงรถแล้วเพลงดันดังต่อหน้าคนทั้งบ้าน",
        "en": "Who is most likely to play a flirty song for their date through the car speakers and have it blast out in front of the whole household?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสั่งชุดชั้นในสุดแซ่บมาแล้วพัสดุดันถูกส่งไปผิดบ้าน",
        "en": "Who is most likely to order some seriously spicy lingerie and have the package delivered to the wrong house?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะซ้อมประโยคอ่อยคนที่แอบชอบในห้องน้ำแล้วมีเพื่อนเปิดประตูมาได้ยิน",
        "en": "Who is most likely to rehearse a flirty line for their crush in the bathroom and get overheard by a friend opening the door?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะใช้ชื่อเรียกแฟนแบบหวานเลี่ยนต่อหน้าเพื่อนจนทุกคนพร้อมใจกันทำท่าจะอ้วก",
        "en": "Who is most likely to use an overly cheesy pet name for their partner in front of friends and make everyone pretend to throw up?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเข้าใจคำใบ้ใต้สะดือผิดแล้วตอบกลับไปแบบใสซื่อจนคนทั้งวงขำ",
        "en": "Who is most likely to misunderstand a dirty hint and give such an innocent reply that the whole group cracks up?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทำของขวัญเซอร์ไพรส์แนวผู้ใหญ่ให้คนรักแล้วเพื่อนดันเห็นตอนกำลังห่อ",
        "en": "Who is most likely to prepare an adults-only surprise gift for their partner and have a friend catch them wrapping it?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะพยายามทำตัวลึกลับตอนคุยกับคนที่แอบชอบแต่ดันเผลอพูดชื่อเขาออกมาต่อหน้าทุกคน",
        "en": "Who is most likely to act mysterious around their crush but accidentally blurt out their name in front of everyone?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเผลอใช้คำหยอดติดเรตกับลูกค้าหรือเพื่อนร่วมงานแทนที่จะส่งให้คนคุย",
        "en": "Who is most likely to accidentally use a spicy pickup line on a customer or coworker instead of sending it to their date?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะทำแก้วน้ำหกใส่ตัวเองตอนกำลังพยายามโพสท่าเท่ ๆ ต่อหน้าคนที่ถูกใจ",
        "en": "Who is most likely to spill a drink all over themselves while trying to look cool in front of someone they fancy?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะโดนเพื่อนเปิดเพลงที่ตัวเองใช้ส่งสัญญาณจีบคนอื่นแล้วถูกแซวกลางวง",
        "en": "Who is most likely to have a friend play the song they use to flirt with someone and get roasted in front of everyone?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "high",
    "category": "funny-situations",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเผลอเปิดเผยว่ากำลังคบซ้อนกับคนสองคนในวงเดียวกันเพราะจำเรื่องที่เล่าไว้สลับกัน",
        "en": "Who is most likely to expose that they're secretly dating two people in the same social circle by mixing up the stories they've told them?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะถูกเพื่อนจับได้ว่ากำลังแอบหยอดคนที่เพื่อนอีกคนก็เล็งอยู่เหมือนกัน",
        "en": "Who is most likely to get caught flirting with someone their friend has secretly been eyeing too?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเผลอพูดรายละเอียดเรื่องเดตส่วนตัวระหว่างกล่าวสุนทรพจน์จนแขกทั้งงานหันมามอง",
        "en": "Who is most likely to accidentally reveal details of a private date during a speech and make the entire crowd stare?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะขึ้นเวทีประกวดเต้นเซ็กซี่อย่างมั่นใจแล้วทำท่าที่ซ้อมมาไม่ออกสักท่า",
        "en": "Who is most likely to confidently enter a sexy dance contest and forget every move they practiced?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเผลอเปิดไมค์ค้างระหว่างประชุมแล้วเพื่อนร่วมงานได้ยินมุกหยอดคนคุยของตัวเอง",
        "en": "Who is most likely to leave their microphone on during a meeting and let coworkers hear them flirting with their date?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจัดปาร์ตี้ธีมชุดนอนสุดแซ่บแล้วตัวเองดันใส่ชุดผิดธีมจนกลายเป็นจุดสนใจทั้งงาน",
        "en": "Who is most likely to host a spicy sleepwear party and show up in the wrong outfit, becoming the center of attention all night?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหลุดสารภาพกลางวงว่าคนที่แอบหยอดมาหลายเดือนเป็นคนในกลุ่มเพื่อนนี่เอง",
        "en": "Who is most likely to confess in front of everyone that the person they've been secretly flirting with for months is actually someone in the friend group?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะถูกเพื่อนจับได้ว่ากำลังแอบฝึกเต้นรูดเสาแล้วดันเปิดคลิปสอนค้างไว้บนจอทีวี",
        "en": "Who is most likely to get caught secretly practicing pole dancing with a tutorial video still playing on the living room TV?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเผลอพูดชื่อเล่นสุดหวานของคนรักออกมาบนเวทีต่อหน้าญาติและเพื่อนร่วมงานพร้อมกัน",
        "en": "Who is most likely to accidentally use their partner's overly sweet pet name on stage in front of both relatives and coworkers?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะลืมตัดการเชื่อมต่อ Bluetooth กับลำโพง แล้วคลิปผู้ใหญ่ที่เปิดค้างไว้ดันดังลั่นกลางวง",
        "en": "Who is most likely to forget to disconnect from a Bluetooth speaker and accidentally blast an adult video that was left open in front of the whole group?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "basic",
    "category": "hypotheticals",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกชื่อในวงการสุดแซ่บให้ตัวเองถ้าต้องขึ้นเวทีโชว์ความสามารถในปาร์ตี้ผู้ใหญ่",
        "en": "Who is most likely to pick an outrageously sexy stage name if they have to perform at an adults-only party?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับบทเป็นกูรูเรื่องจีบคนถ้าต้องสอนคลาสหยอดแบบเร่งรัดให้เพื่อนทั้งกลุ่ม",
        "en": "Who is most likely to play the dating guru if they have to teach the whole group a crash course in flirting?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกเพลงเปิดตัวสุดยั่วถ้าต้องเดินเข้าห้องในฐานะดาวเด่นของปาร์ตี้",
        "en": "Who is most likely to choose a ridiculously seductive entrance song if they have to walk into a room as the star of the party?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดชื่อท่าเต้นทะลึ่ง ๆ ให้ทีมถ้าต้องแข่งเต้นในธีมผู้ใหญ่",
        "en": "Who is most likely to invent naughty dance-move names for their team in an adults-only dance competition?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนเลือกชุดธีมสุดแซ่บถ้าทั้งกลุ่มต้องไปงานปาร์ตี้ที่ห้ามแต่งตัวธรรมดา",
        "en": "Who is most likely to pick the sexiest themed outfit if the whole group has to attend a party where ordinary clothes are banned?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดคำถามใต้สะดือสุดป่วนถ้าต้องเป็นพิธีกรเกมถามตอบสำหรับผู้ใหญ่",
        "en": "Who is most likely to come up with the most outrageous dirty questions if they have to host an adults-only quiz game?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งชื่อค็อกเทลแบบสองแง่สองง่ามถ้าต้องออกแบบเมนูเครื่องดื่มให้ปาร์ตี้ธีม 18+",
        "en": "Who is most likely to give cocktails cheeky double-meaning names if they have to design a drinks menu for an 18+ party?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะอาสาเป็นนางแบบหรือพระเอกถ่ายโปสเตอร์แซ่บ ๆ ถ้ากลุ่มต้องทำแคมเปญโฆษณาสุดทะเล้น",
        "en": "Who is most likely to volunteer as the model for a cheeky poster if the group has to create a hilariously spicy advertising campaign?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับคำท้าคิดประโยคจีบคนแปลกหน้าภายในสิบวินาทีถ้าทุกคนยินยอมเล่นเกมนี้",
        "en": "Who is most likely to take on the challenge of inventing a pickup line in ten seconds if everyone agrees to play?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสร้างรายการเรียลลิตี้หาคู่สุดปั่นถ้าได้รับงบให้ทำรายการทีวีของแก๊งตัวเอง",
        "en": "Who is most likely to create a chaotic dating reality show if they get a budget to produce their own group's TV program?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "medium",
    "category": "hypotheticals",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งชื่อรายการพอดแคสต์เรื่องเดตแบบติดเรตแล้วกล้าเป็นคนดำเนินรายการเอง",
        "en": "Who is most likely to come up with a spicy dating podcast name and confidently host it?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดภารกิจหยอดคนแบบแสบ ๆ ถ้าทั้งวงต้องแข่งกันจีบด้วยประโยคเดียว",
        "en": "Who is most likely to come up with a cheeky flirting challenge if the whole group has to compete using just one pickup line?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนออกแบบคำถามในเกม Speed Dating ให้คนเล่นเขินจนหน้าแดงแต่ไม่ล้ำเส้น",
        "en": "Who is most likely to design Speed Dating questions that make everyone blush without crossing personal boundaries?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับบทครูสอนหยอดในคลาสเร่งรัด ถ้าทั้งแก๊งต้องฝึกจีบคนภายในหนึ่งชั่วโมง",
        "en": "Who is most likely to become the flirting coach if the whole crew has to learn how to charm someone in one hour?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกธีมเดตสุดแซ่บให้คู่รัก ถ้าทุกคู่ต้องออกแบบค่ำคืนพิเศษในงบจำกัด",
        "en": "Who is most likely to pick a spicy date theme if every couple has to plan a special night on a tight budget?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดตัวตนลับสุดยั่วให้ตัวเอง ถ้าทุกคนต้องร่วมงานปาร์ตี้หน้ากากผู้ใหญ่",
        "en": "Who is most likely to invent a ridiculously seductive secret persona if everyone has to attend an adults-only masquerade party?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดการ์ดภารกิจสำหรับคู่รักที่ทั้งแซ่บทั้งชวนหัวเราะและต้องผ่านความเห็นชอบของทั้งคู่",
        "en": "Who is most likely to create spicy and hilarious couples' challenge cards that both partners have to approve?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งชื่อเครื่องดื่มม็อกเทลสองแง่สองง่าม ถ้าต้องเป็นคนออกแบบเมนูให้บาร์ผู้ใหญ่",
        "en": "Who is most likely to give mocktails cheeky double-entendre names if they have to design the menu for an adults-only bar?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดประโยคเปิดตัวสุดทะลึ่งให้ผู้เข้าแข่งขันแต่ละคน ถ้าต้องจัดรายการหาคู่ของแก๊ง",
        "en": "Who is most likely to invent outrageous entrance lines for every contestant if they have to host the group's dating show?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเล่นบทคู่รักคลั่งรักในหนังสั้นติดเรต ถ้าต้องแสดงต่อหน้าเพื่อนทั้งแก๊ง",
        "en": "Who is most likely to play an over-the-top love-struck character in an adults-only short film in front of the whole crew?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "high",
    "category": "hypotheticals",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นพิธีกรรายการคุยเรื่องเซ็กซ์แบบเปิดอกโดยไม่หลบคำถามแรง ๆ แต่ยังเคารพแขกรับเชิญ",
        "en": "Who is most likely to host a brutally honest sex-talk show without dodging spicy questions while still respecting every guest?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งคำถามตรง ๆ กับคนรักเมื่อถูกชวนเปิดความสัมพันธ์ ทั้งเรื่องขอบเขต ความหึง และสิ่งที่รับไม่ได้",
        "en": "Who is most likely to ask their partner tough questions about boundaries, jealousy, and deal-breakers when an open relationship is suggested?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับหน้าที่คุมกติกาปาร์ตี้ผู้ใหญ่ให้ชัดทั้งเรื่องความยินยอม การถ่ายรูป และสิทธิที่จะปฏิเสธ",
        "en": "Who is most likely to take charge of clear ground rules at an adults-only party covering consent, photos, and everyone's right to say no?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะหยุดเกมติดเรตกลางวงเมื่อเห็นว่ามีคนฝืนหัวเราะทั้งที่จริง ๆ ไม่โอเค",
        "en": "Who is most likely to stop a spicy party game when they notice someone is forcing a laugh even though they're clearly uncomfortable?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับบทตัวละครสุดยั่วในหนังอีโรติกจำลองโดยแยกการแสดงออกจากความรู้สึกจริงได้ชัดเจน",
        "en": "Who is most likely to play a seductive character in a simulated erotic film while keeping the performance separate from their real feelings?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเจรจาขอบเขตและคำหยุดให้ชัดก่อนลองแฟนตาซีบนเตียงที่ยังไม่เคยทำ",
        "en": "Who is most likely to negotiate boundaries and a safe word before trying a bedroom fantasy they've never explored before?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเข้าไปจัดการทันทีเมื่อแขกในงานผู้ใหญ่เริ่มหยอดหรือสัมผัสคนอื่นทั้งที่อีกฝ่ายไม่ได้ยินยอม",
        "en": "Who is most likely to step in immediately when a guest at an adults-only event starts flirting with or touching someone without their consent?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสั่งยกเลิกกิจกรรมสุดแซ่บเมื่อพบว่าพื้นที่จัดงานไม่สามารถรักษาความเป็นส่วนตัวของแขกได้",
        "en": "Who is most likely to cancel a spicy activity when they discover the venue cannot protect the guests' privacy?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าพาเพื่อนไปพบผู้เชี่ยวชาญเรื่องสุขภาพทางเพศแทนการปล่อยให้เพื่อนอายจนไม่ยอมตรวจ",
        "en": "Who is most likely to help a friend see a sexual-health professional instead of letting embarrassment stop them from getting tested?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดบทสนทนาเรื่องความสัมพันธ์แบบผูกขาดหรือเปิดกว้างอย่างตรงไปตรงมาก่อนที่ใครจะเจ็บทีหลัง",
        "en": "Who is most likely to openly discuss exclusivity versus an open relationship before anyone gets hurt?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "basic",
    "category": "party",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดตัวกลางปาร์ตี้ด้วยท่าเดินสุดยั่วจนเพื่อนร้องแซวกันทั้งวง",
        "en": "Who is most likely to make a seductive grand entrance at a party and get the whole crew cheering and teasing?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเลือกเพลงหยอดติดเรตมาเปิดแล้วทำหน้าภูมิใจเหมือนเป็นดีเจระดับโลก",
        "en": "Who is most likely to play a spicy flirting song and look proud like a world-famous DJ?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะขึ้นร้องคาราโอเกะเพลงรักสุดเร่าร้อนพร้อมส่งสายตาให้คนทั้งวง",
        "en": "Who is most likely to sing a steamy love song at karaoke while giving everyone in the room a seductive look?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเป็นคนแรกที่ลุกมาเต้นแบบยั่ว ๆ เมื่อเพลงจังหวะเซ็กซี่ดังขึ้น",
        "en": "Who is most likely to be the first to jump up and dance provocatively when a sexy beat drops?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะชนะประกวดชุดปาร์ตี้ผู้ใหญ่ด้วยลุคแซ่บจนกรรมการต้องหันมามองสองรอบ",
        "en": "Who is most likely to win an adults-only costume contest with such a hot look that the judges have to look twice?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งชื่อม็อกเทลสุดทะลึ่งให้แขกในงานได้หัวเราะตั้งแต่เห็นเมนู",
        "en": "Who is most likely to give a mocktail a naughty name that makes guests laugh as soon as they see the menu?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะโพสท่ากับพร็อพถ่ายรูปติดเรตแบบจัดเต็มโดยไม่อายกล้อง",
        "en": "Who is most likely to go all out posing with cheeky adult-themed photo booth props without feeling shy in front of the camera?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะตั้งฉายาสุดแสบให้แขกทุกคนจนกลายเป็นชื่อเรียกตลอดทั้งงาน",
        "en": "Who is most likely to give every guest a hilariously cheeky nickname that sticks for the entire party?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะอาสาเป็นพิธีกรเกมปาร์ตี้ติดเรตแล้วสร้างเสียงหัวเราะได้ทุกช่วง",
        "en": "Who is most likely to volunteer as the host of an adults-only party game and keep everyone laughing the whole time?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดศึกเต้นประชันกับเพื่อนเมื่อเพลงโปรดดังขึ้นกลางงาน",
        "en": "Who is most likely to start a dance battle with friends when their favorite song comes on?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "medium",
    "category": "party",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเปิดเกม Red Flag หรือ Green Flag แล้วเถียงกับเพื่อนอย่างเมามันว่าพฤติกรรมแบบไหนควรหนีให้ไกล",
        "en": "Who is most likely to kick off a Red Flag or Green Flag game and passionately argue with friends about which dating behaviors are a hard pass?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเขียนคำสารภาพเรื่องเดตสุดแซ่บลงกล่องนิรนามแล้วนั่งลุ้นว่าใครจะอ่านเจอ",
        "en": "Who is most likely to drop a spicy dating confession into an anonymous box and sit there nervously waiting for someone to read it?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับบทกามเทพประจำงานแล้วช่วยแนะนำคนโสดที่ดูมีเคมีให้รู้จักกันโดยถามความสมัครใจก่อน",
        "en": "Who is most likely to play matchmaker at the party and introduce single guests who seem to have chemistry after checking that they're both interested?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเข้าร่วมศึกชมกันแบบปากหวานกับเพื่อน แล้วคิดคำชมแซ่บ ๆ ออกมาได้ไม่หยุด",
        "en": "Who is most likely to join a compliment battle with friends and keep coming up with ridiculously smooth and spicy compliments?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเสนอให้มอบรางวัลคนหยอดเก่งประจำงาน แล้วตัวเองดันมีชื่อเข้าชิงด้วย",
        "en": "Who is most likely to suggest a Best Flirt award and then end up nominated themselves?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรีบเปลี่ยนเรื่องคุยให้เพื่อนเมื่อเห็นว่าเพื่อนกำลังขายหน้าอยู่ต่อหน้าคนที่แอบชอบ",
        "en": "Who is most likely to change the subject and rescue a friend who's embarrassing themselves in front of their crush?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะคิดสัญญาณลับให้เพื่อนใช้เวลาต้องการให้ช่วยออกจากบทสนทนาหยอดที่ไม่รู้จะปฏิเสธยังไง",
        "en": "Who is most likely to create a secret signal for friends to use when they need rescuing from an unwanted flirting conversation?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะอาสาเป็นกรรมการตัดสินมุกหยอดของเพื่อนแล้วให้คะแนนแบบไม่ไว้หน้าใคร",
        "en": "Who is most likely to judge their friends' pickup lines and hand out brutally honest scores?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าเตือนเพื่อนกลางวงว่าแซวแรงไปแล้วไอ้เพื่อน เว้นจังหวะให้คนอื่นหายใจบ้าง",
        "en": "Who is most likely to tell a friend, \"Mate, you're taking the teasing too far. Give everyone a bloody break\"?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะจำคำสารภาพติดเรตแบบนิรนามของเพื่อนได้แล้วเอามาแซวเป็นมุกประจำแก๊งโดยไม่เปิดเผยว่าเป็นใคร",
        "en": "Who is most likely to remember an anonymous spicy confession and turn it into the group's running joke without exposing who wrote it?"
      }
    ]
  },
  {
    "gameId": "g3",
    "mode": "adult",
    "difficulty": "high",
    "category": "party",
    "prompts": [
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสั่งหยุดเกมติดเรตทันทีเมื่อมีคนถูกกดดันให้เปิดเผยประสบการณ์ทางเพศที่ไม่อยากเล่า",
        "en": "Who is most likely to shut down a spicy game immediately when someone is pressured to reveal sexual experiences they don't want to share?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะเดินเข้าไปจัดการเมื่อแขกจงใจแตะเนื้อต้องตัวคนอื่นทั้งที่ถูกปฏิเสธไปแล้ว",
        "en": "Who is most likely to step in when a guest deliberately touches someone after already being told no?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะปิดไลฟ์กลางงานทันทีเมื่อพบว่ามีกล้องจับภาพแขกที่ไม่เคยอนุญาตให้ถ่ายทอด",
        "en": "Who is most likely to shut down a livestream immediately after discovering that guests are being filmed without their consent?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะกล้าหักหน้าเจ้าภาพเมื่อเจ้าภาพเอาความลับเรื่องเซ็กซ์ของแขกมาแฉให้ทั้งงานฟัง",
        "en": "Who is most likely to call out the host in front of everyone for exposing a guest's private sex life to the whole party?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะสั่งยกเลิกโชว์ผู้ใหญ่เมื่อพบว่าผู้แสดงไม่ได้ตกลงกับรายละเอียดของการแสดงทั้งหมด",
        "en": "Who is most likely to cancel an adults-only show after discovering that the performers never agreed to all the details?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรับผิดชอบแก้ไขกติกางานทันทีเมื่อพบว่ากิจกรรมบางอย่างทำให้แขกรู้สึกไม่ปลอดภัย",
        "en": "Who is most likely to take responsibility and revise the event rules immediately when an activity makes guests feel unsafe?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยืนกรานกลางวงว่าต่อให้ตกลงกันไว้แล้วก็เปลี่ยนใจหยุดกิจกรรมเมื่อไรก็ได้",
        "en": "Who is most likely to insist that anyone can change their mind and stop an activity at any time, even after agreeing to it?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะรีบแจ้งเจ้าภาพและเจ้าหน้าที่เมื่อสงสัยว่ามีคนแอบใส่อะไรลงในแก้วเครื่องดื่มของแขก",
        "en": "Who is most likely to alert the host and venue staff immediately if they suspect someone has secretly put something in a guest's drink?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะยอมเป็นคนประกาศยุติกิจกรรมเมื่อความเห็นของแขกแตกเป็นสองฝ่ายจนไม่มีใครมั่นใจว่าทุกคนยังโอเค",
        "en": "Who is most likely to announce the end of an activity when guests are split into two sides and nobody is sure everyone is still comfortable?"
      },
      {
        "th": "ใครมีโอกาสมากที่สุดที่จะออกหน้าเข้าข้างคนที่ปฏิเสธภารกิจติดเรตแล้วด่าเพื่อนที่พยายามกดดันให้เขายอมทำ",
        "en": "Who is most likely to stand up for someone who refuses a spicy challenge and call out anyone trying to pressure them into doing it?"
      }
    ]
  }
];

export const R3_PROMPTS: R3PromptRecord[] = PROMPT_BANK.flatMap((group) => {
  const gameId = group.gameId === "g2" ? "never-have-i-ever" : "most-likely-to";
  const idPrefix = group.gameId;
  const modeWord = group.mode === "adult" ? "adult" : "general";
  return group.prompts.map((text, index) => ({
    id: `${idPrefix}-${modeWord}-${group.difficulty}-${group.category}-${String(index + 1).padStart(2, "0")}`,
    gameId,
    mode: group.mode,
    difficulty: group.difficulty,
    category: group.category,
    text
  }));
});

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
  const seenThai = new Set<string>();
  const seenEnglish = new Set<string>();
  const expectedCounts = new Map<string, number>();

  const countOccurrences = (value: string, needle: string): number =>
    value.split(needle).length - 1;
  const normalize = (value: string): string =>
    value.normalize("NFKC").replace(/\s+/g, " ").trim().toLocaleLowerCase("en-US");

  for (const item of records) {
    if (seenIds.has(item.id)) errors.push(`Duplicate ID: ${item.id}`);
    seenIds.add(item.id);

    if (!item.text.th.trim() || !item.text.en.trim()) {
      errors.push(`Missing bilingual text: ${item.id}`);
    }

    const categories = item.gameId === "never-have-i-ever" ? G2_CATEGORIES : G3_CATEGORIES;
    if (!categories.some((category) => category.id === item.category)) {
      errors.push(`Unknown category: ${item.id}`);
    }

    const key = `${item.gameId}|${item.mode}|${item.difficulty}|${item.category}`;
    expectedCounts.set(key, (expectedCounts.get(key) ?? 0) + 1);

    const thaiKey = `${item.gameId}|th|${normalize(item.text.th)}`;
    const englishKey = `${item.gameId}|en|${normalize(item.text.en)}`;
    if (seenThai.has(thaiKey)) errors.push(`Duplicate Thai prompt: ${item.id}`);
    if (seenEnglish.has(englishKey)) errors.push(`Duplicate English prompt: ${item.id}`);
    seenThai.add(thaiKey);
    seenEnglish.add(englishKey);

    if (item.gameId === "never-have-i-ever") {
      if (!item.text.th.startsWith("ฉันไม่เคย")) {
        errors.push(`G2 Thai prompt must start with ฉันไม่เคย: ${item.id}`);
      }
      const count = countOccurrences(item.text.th, "เคย");
      if (count !== 1) errors.push(`G2 Thai prompt must contain เคย exactly once (got ${count}): ${item.id}`);
      if (!(item.text.en.startsWith("I've never") || item.text.en.startsWith("I have never"))) {
        errors.push(`G2 English prompt must start with I've never or I have never: ${item.id}`);
      }
    } else {
      if (!item.text.th.startsWith("ใครมีโอกาสมากที่สุดที่จะ")) {
        errors.push(`G3 Thai prompt has an invalid prefix: ${item.id}`);
      }
      const count = countOccurrences(item.text.th, "ที่สุด");
      if (count !== 1) errors.push(`G3 Thai prompt must contain ที่สุด exactly once (got ${count}): ${item.id}`);
      if (item.text.th.trimEnd().endsWith("?")) {
        errors.push(`G3 Thai prompt must not end with ?: ${item.id}`);
      }
      if (!item.text.en.startsWith("Who is most likely to")) {
        errors.push(`G3 English prompt has an invalid prefix: ${item.id}`);
      }
      if (!item.text.en.trimEnd().endsWith("?")) {
        errors.push(`G3 English prompt must end with ?: ${item.id}`);
      }
    }
  }

  for (const gameId of ["never-have-i-ever", "most-likely-to"] as const) {
    const categories = gameId === "never-have-i-ever" ? G2_CATEGORIES : G3_CATEGORIES;
    const expectedTotal = categories.length * 10 * 3 * 2;
    const actualTotal = records.filter((item) => item.gameId === gameId).length;
    if (actualTotal !== expectedTotal) {
      errors.push(`${gameId} expected ${expectedTotal} prompts, got ${actualTotal}`);
    }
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
