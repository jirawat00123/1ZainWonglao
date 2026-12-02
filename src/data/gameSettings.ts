export type DifficultyLevel = "basic" | "medium" | "high";
export type PlayMode = "individual" | "team";
export type TeamSetupMode = "random" | "manual";
export type GameCountUnit = "rounds" | "prompts" | "questions" | "words" | "cards";

export interface GameSettingDefinition {
  defaultAmount: Record<DifficultyLevel, number>;
  unit: GameCountUnit;
  supportsTeams: boolean;
  minPlayers: number;
  maxPlayers?: number;
}

export const DIFFICULTY_LEVELS: DifficultyLevel[] = ["basic", "medium", "high"];

export const GAME_SETTINGS: Record<string, GameSettingDefinition> = {
  "random-wheel": {
    defaultAmount: { basic: 5, medium: 10, high: 15 },
    unit: "rounds",
    supportsTeams: true,
    minPlayers: 1
  },
  "never-have-i-ever": {
    defaultAmount: { basic: 10, medium: 15, high: 20 },
    unit: "prompts",
    supportsTeams: false,
    minPlayers: 1
  },
  "most-likely-to": {
    defaultAmount: { basic: 10, medium: 15, high: 20 },
    unit: "prompts",
    supportsTeams: false,
    minPlayers: 2
  },
  "truth-or-dare": {
    defaultAmount: { basic: 5, medium: 10, high: 15 },
    unit: "rounds",
    supportsTeams: false,
    minPlayers: 1
  },
  quiz: {
    defaultAmount: { basic: 10, medium: 15, high: 20 },
    unit: "questions",
    supportsTeams: true,
    minPlayers: 1
  },
  charades: {
    defaultAmount: { basic: 10, medium: 15, high: 20 },
    unit: "words",
    supportsTeams: true,
    minPlayers: 2
  },
  "reaction-test": {
    defaultAmount: { basic: 5, medium: 7, high: 10 },
    unit: "rounds",
    supportsTeams: false,
    minPlayers: 1
  },
  "kings-cup": {
    defaultAmount: { basic: 13, medium: 26, high: 52 },
    unit: "cards",
    supportsTeams: false,
    minPlayers: 2
  },
  "deep-talk-couples": {
    defaultAmount: { basic: 8, medium: 12, high: 16 },
    unit: "questions",
    supportsTeams: false,
    minPlayers: 2,
    maxPlayers: 2
  }
};

export function getGameSetting(gameId: string): GameSettingDefinition {
  const setting = GAME_SETTINGS[gameId];
  if (!setting) throw new Error(`No game settings are defined for "${gameId}".`);
  return setting;
}

export function getDefaultAmount(gameId: string, difficulty: DifficultyLevel): number {
  return getGameSetting(gameId).defaultAmount[difficulty];
}

export function getCountUnitLabel(unit: GameCountUnit, language: "th" | "en"): string {
  const labels = {
    rounds: { th: "รอบ", en: "rounds" },
    prompts: { th: "คำถาม/ข้อความ", en: "prompts" },
    questions: { th: "ข้อ", en: "questions" },
    words: { th: "คำ", en: "words" },
    cards: { th: "ใบ", en: "cards" }
  } satisfies Record<GameCountUnit, Record<"th" | "en", string>>;
  return labels[unit][language];
}
