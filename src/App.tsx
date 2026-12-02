import { useEffect, useState } from "react";

type Language = "th" | "en";
type Theme = "midnight" | "ember" | "violet" | "paper" | "ocean" | "mint";

const LANGUAGE_KEY = "1zw.v2.language";
const THEME_KEY = "1zw.v2.theme";

const themes: Theme[] = ["midnight", "ember", "violet", "paper", "ocean", "mint"];

const labels: Record<Language, {
  theme: string;
  welcome: string;
  message: string;
  phase: string;
  next: string;
  language: string;
  footer: string;
  themeNames: Record<Theme, string>;
}> = {
  th: {
    theme: "ธีม",
    welcome: "คืนนี้เล่นเกมอะไรกันดี?",
    message: "พื้นที่รวมเกมปาร์ตี้ที่ทุกคนเล่นร่วมกันบนอุปกรณ์เครื่องเดียว",
    phase: "กำลังเตรียมประสบการณ์เล่นเกม",
    next: "คลังเกมและการจัดการผู้เล่นจะเริ่มใน Phase 1",
    language: "เปลี่ยนภาษา",
    footer: "เล่นด้วยกัน สนุกด้วยกัน",
    themeNames: {
      midnight: "Midnight · กรมท่า",
      ember: "Ember · อำพัน",
      violet: "Violet · ม่วง",
      paper: "Paper · ครีม",
      ocean: "Ocean · ฟ้า",
      mint: "Mint · เขียว"
    }
  },
  en: {
    theme: "Theme",
    welcome: "What shall we play tonight?",
    message: "A collection of party games made to be played together on one shared device.",
    phase: "Preparing your party-game experience",
    next: "The game catalogue and player setup will be built in Phase 1.",
    language: "Change language",
    footer: "Play together. Have fun together.",
    themeNames: {
      midnight: "Midnight · Navy",
      ember: "Ember · Amber",
      violet: "Violet · Purple",
      paper: "Paper · Cream",
      ocean: "Ocean · Blue",
      mint: "Mint · Green"
    }
  }
};

function readPreference<T extends string>(
  key: string,
  allowed: readonly T[],
  fallback: T
): T {
  try {
    const value = window.localStorage.getItem(key);
    if (value && allowed.includes(value as T)) return value as T;
  } catch {
    // Preferences fall back to their defaults when storage is unavailable.
  }
  return fallback;
}

export default function App() {
  const [language, setLanguage] = useState<Language>(
    () => readPreference(LANGUAGE_KEY, ["th", "en"] as const, "th")
  );
  const [theme, setTheme] = useState<Theme>(
    () => readPreference(THEME_KEY, themes, "midnight")
  );

  const t = labels[language];

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
      // Keep the current in-memory preference for this visit.
    }
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Keep the current in-memory preference for this visit.
    }
  }, [theme]);

  return (
    <div className="app-shell" data-theme={theme}>
      <header className="topbar">
        <a className="brand" href="/" aria-label="1ZainWonglao home">
          <span className="brand-mark">1Z</span>
          <span className="brand-copy">
            <strong>1ZainWonglao</strong>
            <small>Your Party Games</small>
          </span>
        </a>

        <nav className="topbar-actions" aria-label="Site preferences">
          <label className="preference-control">
            <span>{t.theme}</span>
            <select
              value={theme}
              onChange={(event) => setTheme(event.target.value as Theme)}
              aria-label={t.theme}
            >
              {themes.map((item) => (
                <option key={item} value={item}>{t.themeNames[item]}</option>
              ))}
            </select>
          </label>
          <button
            className="language-button"
            type="button"
            onClick={() => setLanguage((current) => current === "th" ? "en" : "th")}
            aria-label={t.language}
          >
            {language.toUpperCase()}
          </button>
        </nav>
      </header>

      <main className="main-content">
        <section className="welcome-panel" aria-labelledby="welcome-title">
          <div className="eyebrow">✦ &nbsp; 1ZAINWONGLAO</div>
          <h1 id="welcome-title">{t.welcome}</h1>
          <p className="welcome-copy">{t.message}</p>
          <div className="foundation-status">
            <span className="status-indicator" aria-hidden="true" />
            <span>{t.phase}</span>
          </div>
          <p className="next-phase-note">{t.next}</p>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 1ZainWonglao</span>
        <span>{t.footer}</span>
      </footer>
    </div>
  );
}
