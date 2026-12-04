import type { Language } from "./model";

export type Theme = "midnight" | "ember" | "violet" | "paper" | "ocean" | "mint";
export type MusicGenre = "chill-lounge" | "upbeat-party" | "rnb-couples";
export type MusicPlaylist = "thai" | "international";
export type MusicPlaylistLinks = Record<MusicGenre, Record<MusicPlaylist, string>>;

export interface AppPreferences {
  language: Language;
  theme: Theme;
  backgroundMusicEnabled: boolean;
  backgroundMusicVolume: number;
  backgroundMusicGenre: MusicGenre;
  backgroundMusicPlaylist: MusicPlaylist;
  musicPlaylistLinks: MusicPlaylistLinks;
  soundEffectsEnabled: boolean;
  soundEffectsVolume: number;
  hapticsEnabled: boolean;
}

const STORAGE_KEY = "1zw.v3.preferences.v2";
const PREVIOUS_V3_STORAGE_KEY = "1zw.v3.preferences";
const THEMES: Theme[] = ["midnight", "ember", "violet", "paper", "ocean", "mint"];
const MUSIC_GENRES: MusicGenre[] = ["chill-lounge", "upbeat-party", "rnb-couples"];
const MUSIC_PLAYLISTS: MusicPlaylist[] = ["thai", "international"];

const EMPTY_PLAYLIST_LINKS: MusicPlaylistLinks = {
  "chill-lounge": { thai: "", international: "" },
  "upbeat-party": { thai: "", international: "" },
  "rnb-couples": { thai: "", international: "" }
};

function normalizePlaylistLink(value: unknown): string {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}

function normalizePlaylistLinks(value: unknown): MusicPlaylistLinks {
  const record = isRecord(value) ? value : {};
  const result: MusicPlaylistLinks = {
    "chill-lounge": { ...EMPTY_PLAYLIST_LINKS["chill-lounge"] },
    "upbeat-party": { ...EMPTY_PLAYLIST_LINKS["upbeat-party"] },
    "rnb-couples": { ...EMPTY_PLAYLIST_LINKS["rnb-couples"] }
  };
  for (const genre of MUSIC_GENRES) {
    const group = isRecord(record[genre]) ? record[genre] as Record<string, unknown> : {};
    for (const playlist of MUSIC_PLAYLISTS) {
      result[genre][playlist] = normalizePlaylistLink(group[playlist]);
    }
  }
  return result;
}

export const DEFAULT_PREFERENCES: AppPreferences = {
  language: "th",
  theme: "midnight",
  backgroundMusicEnabled: true,
  backgroundMusicVolume: 0.32,
  backgroundMusicGenre: "chill-lounge",
  backgroundMusicPlaylist: "thai",
  musicPlaylistLinks: EMPTY_PLAYLIST_LINKS,
  soundEffectsEnabled: true,
  soundEffectsVolume: 0.72,
  hapticsEnabled: true
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function clampVolume(value: unknown, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.min(1, value));
}

function normalizePreferences(value: unknown): AppPreferences | null {
  if (!isRecord(value)) return null;
  return {
    language: value.language === "en" ? "en" : "th",
    theme: typeof value.theme === "string" && THEMES.includes(value.theme as Theme)
      ? value.theme as Theme
      : "midnight",
    backgroundMusicEnabled: value.backgroundMusicEnabled !== false,
    backgroundMusicVolume: clampVolume(value.backgroundMusicVolume, DEFAULT_PREFERENCES.backgroundMusicVolume),
    backgroundMusicGenre: typeof value.backgroundMusicGenre === "string" && MUSIC_GENRES.includes(value.backgroundMusicGenre as MusicGenre)
      ? value.backgroundMusicGenre as MusicGenre
      : DEFAULT_PREFERENCES.backgroundMusicGenre,
    backgroundMusicPlaylist: typeof value.backgroundMusicPlaylist === "string" && MUSIC_PLAYLISTS.includes(value.backgroundMusicPlaylist as MusicPlaylist)
      ? value.backgroundMusicPlaylist as MusicPlaylist
      : DEFAULT_PREFERENCES.backgroundMusicPlaylist,
    musicPlaylistLinks: normalizePlaylistLinks(value.musicPlaylistLinks),
    soundEffectsEnabled: value.soundEffectsEnabled !== false,
    soundEffectsVolume: clampVolume(value.soundEffectsVolume, DEFAULT_PREFERENCES.soundEffectsVolume),
    hapticsEnabled: value.hapticsEnabled !== false
  };
}

export function loadPreferences(): AppPreferences {
  if (typeof localStorage === "undefined") return DEFAULT_PREFERENCES;

  try {
    const current = localStorage.getItem(STORAGE_KEY);
    if (current) {
      const normalized = normalizePreferences(JSON.parse(current) as unknown);
      if (normalized) return normalized;
    }

    // Keep legacy language/theme and audio preferences while adding the
    // newly selectable, locally generated music collection defaults.
    const previousV3 = localStorage.getItem(PREVIOUS_V3_STORAGE_KEY);
    const previous = previousV3 ? normalizePreferences(JSON.parse(previousV3) as unknown) : null;

    const oldLanguage = localStorage.getItem("1zw.v2.language");
    const oldTheme = localStorage.getItem("1zw.v2.theme");
    return {
      ...DEFAULT_PREFERENCES,
      language: previous?.language ?? (oldLanguage === "en" ? "en" : "th"),
      theme: previous?.theme ?? (oldTheme && THEMES.includes(oldTheme as Theme) ? oldTheme as Theme : "midnight"),
      backgroundMusicEnabled: true,
      backgroundMusicVolume: previous?.backgroundMusicVolume ?? DEFAULT_PREFERENCES.backgroundMusicVolume,
      backgroundMusicGenre: previous?.backgroundMusicGenre ?? DEFAULT_PREFERENCES.backgroundMusicGenre,
      backgroundMusicPlaylist: previous?.backgroundMusicPlaylist ?? DEFAULT_PREFERENCES.backgroundMusicPlaylist,
      musicPlaylistLinks: previous?.musicPlaylistLinks ?? DEFAULT_PREFERENCES.musicPlaylistLinks,
      soundEffectsEnabled: previous?.soundEffectsEnabled ?? true,
      soundEffectsVolume: previous?.soundEffectsVolume ?? DEFAULT_PREFERENCES.soundEffectsVolume,
      hapticsEnabled: previous?.hapticsEnabled ?? true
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
