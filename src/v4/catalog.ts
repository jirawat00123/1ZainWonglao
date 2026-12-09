import type { PlayMode, V4GameId } from "./contentTypes";

export interface LocalizedText {
  th: string;
  en: string;
}

export interface V4GameDefinition {
  id: V4GameId;
  name: LocalizedText;
  icon: string;
  accent: "orange" | "cyan" | "lime" | "pink" | "gold" | "rose";
  availableModes: readonly PlayMode[];
  descriptions: Record<PlayMode, LocalizedText>;
  variantLabels: Record<PlayMode, LocalizedText>;
  phase: 2 | 3;
}

export const V4_GAMES: readonly V4GameDefinition[] = [
  {
    id: "G1",
    name: { th: "Random Wheel", en: "Random Wheel" },
    icon: "🎡",
    accent: "orange",
    availableModes: ["duo", "group"],
    descriptions: {
      duo: { th: "วงล้อเดียวกัน พร้อมชุดภารกิจที่ออกแบบสำหรับสองคน", en: "The same wheel framework with a task deck designed for two." },
      group: { th: "หมุนวงล้อสุ่มภารกิจสำหรับวงเพื่อน", en: "Spin the wheel for party tasks made for a group." }
    },
    variantLabels: {
      duo: { th: "DUO DECK", en: "DUO DECK" },
      group: { th: "GROUP DECK", en: "GROUP DECK" }
    },
    phase: 2
  },
  {
    id: "G2",
    name: { th: "Never Have I Ever", en: "Never Have I Ever" },
    icon: "🙋",
    accent: "cyan",
    availableModes: ["duo", "group"],
    descriptions: {
      duo: { th: "เปิดข้อความแล้วทั้งสองคนตอบตามจริง ใครเคยทำก็ยอมรับ", en: "Reveal a statement and both answer honestly. Own it if you have done it." },
      group: { th: "เปิดประโยคชวนเล่าอดีตและวีรกรรมลับของคนในวง", en: "Reveal statements about past experiences and party secrets." }
    },
    variantLabels: {
      duo: { th: "ANSWER TOGETHER", en: "ANSWER TOGETHER" },
      group: { th: "PARTY EDITION", en: "PARTY EDITION" }
    },
    phase: 2
  },
  {
    id: "G3",
    name: { th: "Most Likely To", en: "Most Likely To" },
    icon: "👉",
    accent: "lime",
    availableModes: ["group"],
    descriptions: {
      duo: { th: "", en: "" },
      group: { th: "นับถอยหลังแล้วชี้พร้อมกันว่าใครมีโอกาสทำสิ่งนั้นมากที่สุด", en: "Count down, then point together at who is most likely to do it." }
    },
    variantLabels: {
      duo: { th: "", en: "" },
      group: { th: "GROUP VOTE", en: "GROUP VOTE" }
    },
    phase: 2
  },
  {
    id: "G4",
    name: { th: "Truth or Dare", en: "Truth or Dare" },
    icon: "🎤",
    accent: "pink",
    availableModes: ["duo", "group"],
    descriptions: {
      duo: { th: "เลือก Truth หรือ Dare ใช้กติกาหลักเดียวกับโหมดกลุ่ม แต่แยกชุดการ์ด", en: "Choose Truth or Dare. Core rules match Group, with a Duo-specific deck." },
      group: { th: "เลือก Truth หรือ Dare พร้อมชุดการ์ดสำหรับเล่นเป็นกลุ่ม", en: "Choose Truth or Dare with a deck designed for a group." }
    },
    variantLabels: {
      duo: { th: "DUO DECK · ADULT LATER", en: "DUO DECK · ADULT LATER" },
      group: { th: "GROUP DECK · GENERAL", en: "GROUP DECK · GENERAL" }
    },
    phase: 3
  },
  {
    id: "G8",
    name: { th: "King's Cup", en: "King's Cup" },
    icon: "🃏",
    accent: "gold",
    availableModes: ["group"],
    descriptions: {
      duo: { th: "", en: "" },
      group: { th: "จั่วไพ่ 52 ใบและเล่นตามกติกา King's Cup สำหรับวงเพื่อน", en: "Draw from a 52-card deck and play King's Cup with the group." }
    },
    variantLabels: {
      duo: { th: "", en: "" },
      group: { th: "GROUP EDITION", en: "GROUP EDITION" }
    },
    phase: 2
  },
  {
    id: "G9",
    name: { th: "Deep Talk", en: "Deep Talk" },
    icon: "💬",
    accent: "rose",
    availableModes: ["duo", "group"],
    descriptions: {
      duo: { th: "บทสนทนาสำหรับคู่รักหรือคนคุย เลือก Chill, Deep และ 18+", en: "Conversation for couples or dates: Chill, Deep, and 18+." },
      group: { th: "คำถามเปิดใจสำหรับเพื่อนและวงสนทนา มีระดับ Chill และ Deep", en: "Conversation prompts for friends, with Chill and Deep levels." }
    },
    variantLabels: {
      duo: { th: "COUPLES / DUO", en: "COUPLES / DUO" },
      group: { th: "FRIENDS / GROUP", en: "FRIENDS / GROUP" }
    },
    phase: 3
  }
];

export function getAvailableGames(mode: PlayMode): V4GameDefinition[] {
  return V4_GAMES.filter((game) => game.availableModes.includes(mode));
}

export function getGameById(gameId: V4GameId): V4GameDefinition {
  const game = V4_GAMES.find((game) => game.id === gameId);
  if (!game) {
    throw new Error("Unknown V4 game: " + gameId);
  }
  return game;
}

/** Uniform selection over the eligible catalogue; randomSource is injectable for tests. */
export function pickRandomGame(
  mode: PlayMode,
  randomSource: () => number = Math.random
): V4GameDefinition | null {
  const available = getAvailableGames(mode);
  if (available.length === 0) return null;

  const sample = randomSource();
  if (!Number.isFinite(sample)) return available[0] ?? null;
  const bounded = Math.min(Math.max(sample, 0), 0.999999999999);
  const index = Math.floor(bounded * available.length);
  return available[index] ?? available[0] ?? null;
}
