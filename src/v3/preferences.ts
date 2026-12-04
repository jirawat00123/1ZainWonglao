import type { Language } from "./model";

export type Theme = "midnight" | "ember" | "violet" | "paper" | "ocean" | "mint";

export interface AppPreferences {
  language: Language;
  theme: Theme;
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
  backgroundMusicEnabled: true,
  backgroundMusicVolume: 0.32,
  soundEffectsEnabled: true,
  soundEffectsVolume: 0.72,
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
          backgroundMusicEnabled: data.backgroundMusicEnabled !== false,
          backgroundMusicVolume: clampVolume(data.backgroundMusicVolume, DEFAULT_PREFERENCES.backgroundMusicVolume),
          soundEffectsEnabled: data.soundEffectsEnabled !== false,
          soundEffectsVolume: clampVolume(data.soundEffectsVolume, DEFAULT_PREFERENCES.soundEffectsVolume),
          hapticsEnabled: data.hapticsEnabled !== false
        };
      }
    }

    // Carry forward only language and theme. Session state is migrated separately.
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
    // Preference storage is optional; Party Session persistence remains independent.
  }
}
