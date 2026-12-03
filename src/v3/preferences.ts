import type { Difficulty, Language } from "./model";

export type Theme = "midnight" | "ember" | "violet" | "paper" | "ocean" | "mint";

export interface AppPreferences {
  language: Language;
  theme: Theme;
  defaultDifficulty: Difficulty;
  backgroundMusicEnabled: boolean;
  backgroundMusicVolume: number;
  soundEffectsEnabled: boolean;
  soundEffectsVolume: number;
  hapticsEnabled: boolean;
}

const STORAGE_KEY = "1zw.v3.preferences";
const THEMES: Theme[] = ["midnight", "ember", "violet", "paper", "ocean", "mint"];

export const DEFAULT_PREFERENCES: AppPreferences = {
  language: "th",
  theme: "midnight",
  defaultDifficulty: "basic",
  backgroundMusicEnabled: false,
  backgroundMusicVolume: 0.2,
  soundEffectsEnabled: true,
  soundEffectsVolume: 0.65,
  hapticsEnabled: true
};

function clampVolume(value: unknown, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.min(1, value));
}

export function loadPreferences(): AppPreferences {
  if (typeof localStorage === "undefined") return DEFAULT_PREFERENCES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const value: unknown = JSON.parse(raw);
      if (typeof value === "object" && value !== null) {
        const data = value as Record<string, unknown>;
        return {
          language: data.language === "en" ? "en" : "th",
          theme: typeof data.theme === "string" && THEMES.includes(data.theme as Theme) ? data.theme as Theme : "midnight",
          defaultDifficulty: data.defaultDifficulty === "medium" || data.defaultDifficulty === "high" ? data.defaultDifficulty : "basic",
          backgroundMusicEnabled: data.backgroundMusicEnabled === true,
          backgroundMusicVolume: clampVolume(data.backgroundMusicVolume, DEFAULT_PREFERENCES.backgroundMusicVolume),
          soundEffectsEnabled: data.soundEffectsEnabled !== false,
          soundEffectsVolume: clampVolume(data.soundEffectsVolume, DEFAULT_PREFERENCES.soundEffectsVolume),
          hapticsEnabled: data.hapticsEnabled !== false
        };
      }
    }

    // Carry forward only language and theme. Game/session state is migrated separately.
    const oldLanguage = localStorage.getItem("1zw.v2.language");
    const oldTheme = localStorage.getItem("1zw.v2.theme");
    return {
      ...DEFAULT_PREFERENCES,
      language: oldLanguage === "en" ? "en" : "th",
      theme: oldTheme && THEMES.includes(oldTheme as Theme) ? oldTheme as Theme : "midnight"
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(preferences: AppPreferences): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // Preferences are optional; session persistence remains independent.
  }
}
