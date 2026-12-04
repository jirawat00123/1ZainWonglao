import { useEffect, useMemo, useState } from "react";
import { GAMES } from "./v3/catalog";
import {
  createDefaultGameState,
  type Difficulty,
  type GameId,
  type GameSessionState,
  type Language,
  type PartySessionV3
} from "./v3/model";
import {
  DEFAULT_PREFERENCES,
  loadPreferences,
  savePreferences,
  type AppPreferences,
  type Theme
} from "./v3/preferences";
import { createNewPartySessionAndSave, loadOrCreatePartySession, savePartySession } from "./v3/sessionRepository";
import {
  dispatchFeedback,
  getHapticsSupport,
  playGameSound,
  playUiSoundTest,
  startBackgroundMusic,
  stopBackgroundMusic,
  triggerHaptic,
  unlockAudio
} from "./v3/media";
import { getFullscreenSupport, toggleAppFullscreen } from "./v3/fullscreen";

type StorageState = "loading" | "saved" | "saving" | "error";
type Page = "home" | "game";

const THEME_OPTIONS: { id: Theme; label: { th: string; en: string } }[] = [
  { id: "midnight", label: { th: "Midnight · กรมท่า", en: "Midnight" } },
  { id: "ember", label: { th: "Ember · อำพัน", en: "Ember" } },
  { id: "violet", label: { th: "Violet · ม่วง", en: "Violet" } },
  { id: "paper", label: { th: "Paper · ครีม", en: "Paper" } },
  { id: "ocean", label: { th: "Ocean · ฟ้า", en: "Ocean" } },
  { id: "mint", label: { th: "Mint · เขียว", en: "Mint" } }
];

function makeEventId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : String(Date.now()) + "-" + Math.random().toString(36).slice(2);
}

function getText(language: Language, th: string, en: string): string {
  return language === "th" ? th : en;
}

function difficultyLabel(difficulty: Difficulty, language: Language): string {
  const labels: Record<Difficulty, { th: string; en: string }> = {
    basic: { th: "พื้นฐาน", en: "Basic" },
    medium: { th: "ปานกลาง", en: "Medium" },
    high: { th: "สูง", en: "High" }
  };
  return labels[difficulty][language];
}

function App() {
  const [session, setSession] = useState<PartySessionV3 | null>(null);
  const [preferences, setPreferences] = useState<AppPreferences>(DEFAULT_PREFERENCES);
  const [storageState, setStorageState] = useState<StorageState>("loading");
  const [page, setPage] = useState<Page>("home");
  const [selectedGameId, setSelectedGameId] = useState<GameId | null>(null);
  const [resumeChoice, setResumeChoice] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [newSessionOpen, setNewSessionOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [soundPreviewGameId, setSoundPreviewGameId] = useState<GameId>("random-wheel");
  const [hapticsTestMessage, setHapticsTestMessage] = useState<string | null>(null);
  const [soundTestMessage, setSoundTestMessage] = useState<string | null>(null);

  const language = preferences.language;
  const currentGame = selectedGameId ? GAMES.find((game) => game.id === selectedGameId) ?? null : null;
  const currentGameState = selectedGameId && session ? session.games[selectedGameId] ?? null : null;
  const hapticsSupport = getHapticsSupport();
  const fullscreenSupport = getFullscreenSupport();

  useEffect(() => {
    let cancelled = false;
    setPreferences(loadPreferences());
    loadOrCreatePartySession()
      .then((savedSession) => {
        if (cancelled) return;
        setSession(savedSession);
        setStorageState("saved");
        if (savedSession.activeGameId) {
          const activeState = savedSession.games[savedSession.activeGameId];
          setSelectedGameId(savedSession.activeGameId);
          setPage("game");
          setResumeChoice(false);
          if (activeState?.status === "setup" && !activeState.firstEntryAcknowledged) {
            setRulesOpen(false);
          }
        }
      })
      .catch(() => {
        if (!cancelled) setStorageState("error");
      });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = preferences.theme;
    document.documentElement.lang = language;
  }, [preferences.theme, language]);

  useEffect(() => {
    const updateFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", updateFullscreen);
    updateFullscreen();
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  useEffect(() => {
    const unlockOnInteraction = () => {
      if (preferences.backgroundMusicEnabled) {
        void startBackgroundMusic(preferences.backgroundMusicVolume);
      } else {
        void unlockAudio();
      }
    };
    document.addEventListener("pointerdown", unlockOnInteraction, true);
    document.addEventListener("keydown", unlockOnInteraction, true);
    return () => {
      document.removeEventListener("pointerdown", unlockOnInteraction, true);
      document.removeEventListener("keydown", unlockOnInteraction, true);
    };
  }, [preferences.backgroundMusicEnabled, preferences.backgroundMusicVolume]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function commitSession(next: PartySessionV3): void {
    const updated = { ...next, updatedAt: new Date().toISOString() };
    setSession(updated);
    setStorageState("saving");
    void savePartySession(updated)
      .then(() => setStorageState("saved"))
      .catch(() => setStorageState("error"));
  }

  function commitPreferences(next: AppPreferences): void {
    setPreferences(next);
    savePreferences(next);
  }

  function notify(message: string, kind: "tap" | "confirm" | "warning" | "new-session" = "confirm"): void {
    setToast(message);
    dispatchFeedback(makeEventId(), kind, preferences);
  }

  function openGame(gameId: GameId): void {
    if (!session) return;
    const previous = session.games[gameId];
    const gameState = previous ?? createDefaultGameState(gameId, "basic");
    const next: PartySessionV3 = {
      ...session,
      activeGameId: gameId,
      games: { ...session.games, [gameId]: gameState }
    };
    commitSession(next);
    setSelectedGameId(gameId);
    setPage("game");
    setResumeChoice(gameState.status === "playing");
    setRulesOpen(false);
    void playGameSound(gameId, "enter", preferences);
  }

  function changeGameDifficulty(difficulty: Difficulty): void {
    if (!session || !selectedGameId) return;
    const current = session.games[selectedGameId];
    if (!current || current.status === "playing" || current.difficulty === difficulty) return;
    const nextState: GameSessionState = {
      ...current,
      difficulty,
      firstEntryAcknowledged: false,
      acknowledgedDifficulty: null,
      updatedAt: new Date().toISOString()
    };
    commitSession({
      ...session,
      games: { ...session.games, [selectedGameId]: nextState }
    });
    void playGameSound(selectedGameId, "action", preferences);
  }

  function startGame(): void {
    if (!currentGameState) return;
    setRulesOpen(true);
    void playGameSound(currentGameState.gameId, "reveal", preferences);
  }

  function acknowledgeRules(): void {
    if (!session || !selectedGameId) return;
    const current = session.games[selectedGameId];
    if (!current) return;
    const nextState: GameSessionState = {
      ...current,
      status: "playing",
      firstEntryAcknowledged: true,
      acknowledgedDifficulty: current.difficulty,
      updatedAt: new Date().toISOString()
    };
    commitSession({
      ...session,
      activeGameId: selectedGameId,
      games: { ...session.games, [selectedGameId]: nextState }
    });
    setRulesOpen(false);
    setResumeChoice(false);
    notify(getText(language, "บันทึกการรับทราบกติกาแล้ว", "Rules acknowledgement saved."), "confirm");
  }

  function resumeGame(): void {
    if (!session || !selectedGameId || !session.games[selectedGameId]) return;
    commitSession({ ...session, activeGameId: selectedGameId });
    setResumeChoice(false);
    setPage("game");
    void playGameSound(selectedGameId, "enter", preferences);
  }

  function startFreshGame(): void {
    if (!session || !selectedGameId) return;
    const current = session.games[selectedGameId];
    const freshState = createDefaultGameState(selectedGameId, current?.difficulty ?? "basic");
    commitSession({
      ...session,
      activeGameId: selectedGameId,
      games: { ...session.games, [selectedGameId]: freshState }
    });
    setResumeChoice(false);
    setRulesOpen(false);
    notify(getText(language, "เตรียมเกมใหม่แล้ว เลือกระดับความยากก่อนเริ่ม", "A fresh game is ready. Choose a difficulty before starting."), "confirm");
  }

  async function startNewSession(): Promise<void> {
    try {
      const fresh = await createNewPartySessionAndSave();
      setSession(fresh);
      setSelectedGameId(null);
      setPage("home");
      setResumeChoice(false);
      setRulesOpen(false);
      setNewSessionOpen(false);
      setStorageState("saved");
      notify(getText(language, "เริ่ม Party Session ใหม่แล้ว", "A new Party Session has started."), "new-session");
    } catch {
      setStorageState("error");
      notify(getText(language, "เริ่ม Session ใหม่ไม่สำเร็จ โปรดลองอีกครั้ง", "Could not start a new Session. Please try again."), "warning");
    }
  }

  function updatePreference<K extends keyof AppPreferences>(key: K, value: AppPreferences[K]): void {
    const next = { ...preferences, [key]: value };
    commitPreferences(next);
    if (key === "backgroundMusicEnabled") {
      if (value === true) {
        void startBackgroundMusic(next.backgroundMusicVolume);
        void unlockAudio();
      } else {
        stopBackgroundMusic();
      }
    }
    if (key === "backgroundMusicVolume" && next.backgroundMusicEnabled) {
      void startBackgroundMusic(next.backgroundMusicVolume);
    }
  }

  async function testSound(): Promise<void> {
    const success = await playUiSoundTest(preferences);
    setSoundTestMessage(
      success
        ? getText(language, "ส่งเสียงทดสอบแล้ว", "Sound test played.")
        : getText(language, "ยังเล่นเสียงไม่ได้ กรุณาแตะหน้าจออีกครั้งและตรวจสอบระดับเสียง/โหมดเงียบ", "Audio is still blocked. Tap again and check device volume or silent mode.")
    );
    if (!success) await unlockAudio();
  }

  function testHaptics(): void {
    if (!hapticsSupport.supported) {
      setHapticsTestMessage(getText(language, "เบราว์เซอร์นี้ไม่รองรับคำสั่งสั่น", "This browser does not support the Vibration API."));
      return;
    }
    const sent = triggerHaptic([30, 45, 30]);
    setHapticsTestMessage(
      sent
        ? getText(language, "ส่งคำสั่งสั่นแล้ว หากไม่รู้สึก อุปกรณ์อาจไม่มีมอเตอร์สั่นหรือปิดการสั่นในระบบ", "Vibration command sent. If you felt nothing, the device may lack a vibration motor or have vibration disabled.")
        : getText(language, "อุปกรณ์ไม่ยอมรับคำสั่งสั่น", "The device did not accept the vibration request.")
    );
  }

  async function toggleFullscreen(): Promise<void> {
    const result = await toggleAppFullscreen();
    setIsFullscreen(Boolean(document.fullscreenElement));
    if (result.status === "unsupported" && result.isIPhone) {
      notify(getText(
        language,
        "Safari บน iPhone ไม่รองรับ Full Screen สำหรับหน้าเว็บทั่วไป หากต้องการพื้นที่แสดงผลมากขึ้น ให้ใช้ Share → Add to Home Screen",
        "Full Screen for ordinary web pages is not supported by Safari on iPhone. For a larger app-like view, use Share → Add to Home Screen."
      ), "warning");
    } else if (result.status === "unsupported") {
      notify(getText(language, "เบราว์เซอร์นี้ไม่รองรับ Full Screen", "Fullscreen is not supported by this browser."), "warning");
    } else if (result.status === "failed") {
      notify(getText(language, "เปิด Full Screen ไม่สำเร็จ กรุณาลองกดอีกครั้ง", "Could not enter fullscreen. Please try again."), "warning");
    }
  }

  const savedGameCount = useMemo(
    () => session ? Object.keys(session.games).length : 0,
    [session]
  );

  if (!session) {
    return (
      <div className="app-shell loading-shell">
        <div className="loading-orbit" aria-hidden="true">1Z</div>
        <p>{getText(language, "กำลังเตรียม Party Session...", "Preparing your Party Session...")}</p>
        {storageState === "error" && (
          <div className="storage-error">
            <strong>{getText(language, "เปิดพื้นที่จัดเก็บข้อมูลไม่สำเร็จ", "Could not open local storage")}</strong>
            <p>{getText(language, "โปรดเปิดใช้งาน IndexedDB และลองโหลดหน้าเว็บอีกครั้ง ข้อมูล V2 เดิมจะไม่ถูกลบ", "Enable IndexedDB and reload this page. Existing V2 data is not deleted.")}</p>
            <button className="button primary" onClick={() => window.location.reload()}>{getText(language, "โหลดใหม่", "Reload")}</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand-button" onClick={() => { setPage("home"); setResumeChoice(false); }} aria-label="1ZainWonglao Home">
          <span className="brand-mark">1Z</span>
          <span className="brand-copy">
            <strong>1ZainWonglao</strong>
            <small>ONE DEVICE · ONE PARTY</small>
          </span>
        </button>
        <div className="topbar-actions">
          {page === "game" && (
            <button className="button subtle" onClick={() => { setPage("home"); setResumeChoice(false); }}>
              <span aria-hidden="true">⌂</span> {getText(language, "หน้าแรก", "Home")}
            </button>
          )}
          <button className="icon-button" onClick={() => setSettingsOpen(true)} title={getText(language, "การตั้งค่า", "Settings")} aria-label={getText(language, "การตั้งค่า", "Settings")}>
            ⚙
          </button>
        </div>
      </header>

      <main className="page-content">
        {page === "home" ? (
          <>
            <section className="hero-panel">
              <div className="hero-copy">
                <span className="eyebrow">{getText(language, "วงปาร์ตี้บนอุปกรณ์เดียว", "ONE SHARED DEVICE · PARTY GAMES")}</span>
                <h1>{getText(language, "คืนนี้เล่นเกมอะไรกันดี?", "What are we playing tonight?")}</h1>
                <p>{getText(language, "เลือกเกมที่ใช่ เปิดกติกา แล้วสนุกไปด้วยกัน", "Choose a game, review its rules, and enjoy the moment together.")}</p>
                <div className="hero-actions">
                  <span className="hero-hint">{getText(language, "เลือกจาก 7 เกมที่พร้อมใช้งาน", "Choose from seven active games")}</span>
                </div>
              </div>
              <div className="hero-art" aria-hidden="true">
                <span className="hero-ring ring-one" />
                <span className="hero-ring ring-two" />
                <span className="hero-orb">🎲</span>
                <span className="hero-spark spark-one">✦</span>
                <span className="hero-spark spark-two">✧</span>
              </div>
            </section>

            <section className="catalog-section">
              <div className="catalog-heading">
                <div>
                  <span className="eyebrow">{getText(language, "เลือกเกม", "CHOOSE A GAME")}</span>
                  <h2>{getText(language, "เกมที่พร้อมใช้งาน", "Active games")}</h2>
                  <p>{getText(language, "กดเกมที่ต้องการเพื่อเลือกระดับความยากก่อนเริ่ม", "Open a game to choose its difficulty before starting.")}</p>
                </div>
                <span className="game-count">{GAMES.length} {getText(language, "เกม", "GAMES")}</span>
              </div>

              <div className="game-grid">
                {GAMES.map((game) => {
                  const saved = session.games[game.id];
                  return (
                    <article className={`game-card accent-${game.accent}`} key={game.id}>
                      <div className="game-card-top">
                        <span className="game-emoji">{game.emoji}</span>
                        {saved?.status === "playing" && <span className="saved-indicator"><span />{getText(language, "มีเกมที่เล่นค้างไว้", "Saved game")}</span>}
                      </div>
                      <h3>{game.name[language]}</h3>
                      <p>{game.description[language]}</p>
                      <div className="game-card-meta">
                        <span>{saved?.status === "playing"
                          ? getText(language, "มีสถานะบันทึก", "Progress saved")
                          : getText(language, "พร้อมเริ่มเล่น", "Ready to start")}</span>
                        <button className="button card-button" onClick={() => openGame(game.id)}>
                          {getText(language, "เลือกเกม", "Select")} <span aria-hidden="true">→</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </>
        ) : currentGame && currentGameState ? (
          <section className={`game-page accent-${currentGame.accent}`}>
            <button className="back-link" onClick={() => { setPage("home"); setResumeChoice(false); }}>← {getText(language, "กลับหน้ารวมเกม", "Back to games")}</button>
            <div className="game-hero-card">
              <span className="game-emoji large">{currentGame.emoji}</span>
              <div>
                <span className="eyebrow">{getText(language, "เตรียมเกม", "GAME SETUP")}</span>
                <h1>{currentGame.name[language]}</h1>
                <p>{currentGame.description[language]}</p>
              </div>
            </div>

            {resumeChoice && currentGameState.status === "playing" ? (
              <div className="game-settings-card resume-choice-card">
                <span className="eyebrow">{getText(language, "พบสถานะเกมที่บันทึกไว้", "SAVED GAME FOUND")}</span>
                <h2>{getText(language, "ต้องการเล่นต่อหรือเริ่มเกมใหม่?", "Resume this game or start fresh?")}</h2>
                <p>{getText(language, "เล่นต่อจะกลับไปยังสถานะล่าสุด ส่วนเริ่มเกมใหม่จะล้างเฉพาะสถานะและประวัติของเกมนี้ เกมอื่นใน Party Session จะไม่เปลี่ยนแปลง", "Resume restores this game's saved state. Starting fresh resets only this game's state and history; other games in the Party Session are unchanged.")}</p>
                <div className="resume-choice-actions">
                  <button className="button secondary" onClick={resumeGame}>{getText(language, "เล่นต่อ", "Resume game")} →</button>
                  <button className="button primary" onClick={startFreshGame}>{getText(language, "เริ่มเกมใหม่", "Start a new game")}</button>
                </div>
              </div>
            ) : currentGameState.status === "setup" ? (
              <div className="game-settings-card">
                <div className="section-heading compact-heading">
                  <div>
                    <span className="eyebrow">{getText(language, "ตั้งค่าก่อนเริ่ม", "BEFORE YOU START")}</span>
                    <h2>{getText(language, "เลือกระดับความยาก", "Choose difficulty")}</h2>
                  </div>
                  <span className="session-state-tag">{getText(language, "ตั้งค่าเฉพาะเกมนี้", "This game only")}</span>
                </div>
                <div className="difficulty-options">
                  {([
                    ["basic", getText(language, "พื้นฐาน", "Basic")],
                    ["medium", getText(language, "ปานกลาง", "Medium")],
                    ["high", getText(language, "สูง", "High")]
                  ] as [Difficulty, string][]).map(([value, label]) => (
                    <button key={value} className={`difficulty-option ${currentGameState.difficulty === value ? "selected" : ""}`} onClick={() => changeGameDifficulty(value)}>
                      <span>{label}</span>
                      {currentGameState.difficulty === value && <b>✓</b>}
                    </button>
                  ))}
                </div>
                <p className="difficulty-description">{currentGame.difficultyDescriptions[currentGameState.difficulty][language]}</p>
                <button className="button primary start-game-button" onClick={startGame}>
                  {getText(language, "เริ่มเกม", "Start game")} →
                </button>
              </div>
            ) : (
              <>
                <div className="game-settings-card playing-state-card">
                  <div className="section-heading compact-heading">
                    <div>
                      <span className="eyebrow">{getText(language, "สถานะเกม", "GAME STATUS")}</span>
                      <h2>{getText(language, "กำลังเล่น", "In progress")}</h2>
                    </div>
                    <span className="session-state-tag">{difficultyLabel(currentGameState.difficulty, language)}</span>
                  </div>
                  <p className="difficulty-description">{currentGame.difficultyDescriptions[currentGameState.difficulty][language]}</p>
                </div>

                <div className="foundation-card">
                  <span className="foundation-icon">✦</span>
                  <h2>{getText(language, "บันทึกสถานะเกมเรียบร้อย", "Game state is saved")}</h2>
                  <p>{getText(language, "โครงสร้าง Session ของเกมนี้พร้อมแล้ว หน้าการเล่นและเนื้อหาจริงจะถูกเพิ่มใน Phase เฉพาะของเกม", "This game's Session foundation is ready. Its playable interface and content will arrive in its dedicated implementation phase.")}</p>
                  <div className="state-summary">
                    <div><small>{getText(language, "ระดับความยาก", "Difficulty")}</small><strong>{difficultyLabel(currentGameState.difficulty, language)}</strong></div>
                    <div><small>{getText(language, "รอบเนื้อหา", "Content cycle")}</small><strong>#{currentGameState.cycleNumber}</strong></div>
                    <div><small>{getText(language, "รายการที่ใช้แล้ว", "Used content")}</small><strong>{currentGameState.usedContentIds.length}</strong></div>
                  </div>
                </div>
              </>
            )}

            <div className="game-footer-actions">
              <button className="button secondary fullscreen-control" onClick={() => void toggleFullscreen()} title={fullscreenSupport.available ? getText(language, "เต็มหน้าจอ", "Full Screen") : fullscreenSupport.isIPhone ? getText(language, "Safari บน iPhone ไม่รองรับ Full Screen", "Fullscreen is unavailable in iPhone Safari") : getText(language, "เบราว์เซอร์นี้ไม่รองรับ Full Screen", "Fullscreen is not supported")}>
                {isFullscreen ? "⤢" : "⛶"} {getText(language, "เต็มหน้าจอ", "Full Screen")}
              </button>
              <button className="button subtle" onClick={() => setNewSessionOpen(true)}>
                {getText(language, "เริ่ม Party Session ใหม่", "New Party Session")}
              </button>
            </div>
          </section>
        ) : (
          <div className="storage-error">
            <strong>{getText(language, "ไม่พบเกมที่เลือก", "The selected game is unavailable")}</strong>
            <button className="button primary" onClick={() => setPage("home")}>{getText(language, "กลับหน้าหลัก", "Return home")}</button>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <span>1ZainWonglao · V3.0</span>
        <span>{getText(language, "Party Session บนอุปกรณ์นี้", "Local Party Session on this device")}</span>
        <span>{savedGameCount} / 7 {getText(language, "เกมที่ตั้งค่าแล้ว", "games configured")}</span>
      </footer>

      {settingsOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSettingsOpen(false); }}>
          <section className="modal-card settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title">
            <div className="modal-topline">
              <span className="eyebrow">{getText(language, "ตั้งค่าอุปกรณ์นี้", "THIS DEVICE")}</span>
              <button className="icon-button modal-close" onClick={() => setSettingsOpen(false)} aria-label={getText(language, "ปิด", "Close")}>×</button>
            </div>
            <h2 id="settings-title">{getText(language, "การตั้งค่า", "Settings")}</h2>

            <div className="settings-modal-grid">
              <label className="setting-control">
                <span>{getText(language, "ภาษา", "Language")}</span>
                <select value={language} onChange={(event) => updatePreference("language", event.target.value as Language)}>
                  <option value="th">ไทย</option>
                  <option value="en">English</option>
                </select>
              </label>

              <label className="setting-control">
                <span>{getText(language, "ธีมหน้าจอ", "App theme")}</span>
                <select value={preferences.theme} onChange={(event) => updatePreference("theme", event.target.value as Theme)}>
                  {THEME_OPTIONS.map((theme) => <option key={theme.id} value={theme.id}>{theme.label[language]}</option>)}
                </select>
              </label>

              <div className="setting-control media-setting">
                <span>{getText(language, "เพลงพื้นหลัง", "Background music")}</span>
                <label className="switch-row">
                  <input type="checkbox" checked={preferences.backgroundMusicEnabled} onChange={(event) => updatePreference("backgroundMusicEnabled", event.target.checked)} />
                  <span>{preferences.backgroundMusicEnabled ? getText(language, "เปิด", "On") : getText(language, "ปิด", "Off")}</span>
                </label>
                <input aria-label={getText(language, "ระดับเสียงเพลงพื้นหลัง", "Background music volume")} className="range-control" type="range" min="0" max="1" step="0.05" value={preferences.backgroundMusicVolume} onChange={(event) => updatePreference("backgroundMusicVolume", Number(event.target.value))} />
              </div>

              <div className="setting-control media-setting">
                <span>{getText(language, "เสียงเอฟเฟกต์", "Sound effects")}</span>
                <label className="switch-row">
                  <input type="checkbox" checked={preferences.soundEffectsEnabled} onChange={(event) => updatePreference("soundEffectsEnabled", event.target.checked)} />
                  <span>{preferences.soundEffectsEnabled ? getText(language, "เปิด", "On") : getText(language, "ปิด", "Off")}</span>
                </label>
                <input aria-label={getText(language, "ระดับเสียงเอฟเฟกต์", "Sound effects volume")} className="range-control" type="range" min="0" max="1" step="0.05" value={preferences.soundEffectsVolume} onChange={(event) => updatePreference("soundEffectsVolume", Number(event.target.value))} />
                <button className="button subtle test-button" disabled={!preferences.soundEffectsEnabled} onClick={() => void testSound()}>{getText(language, "ทดลองเสียง", "Test sound")}</button>
                {soundTestMessage && <small role="status">{soundTestMessage}</small>}
              </div>

              <div className="setting-control media-setting">
                <span>{getText(language, "การสั่น", "Haptics")}</span>
                <label className="switch-row">
                  <input type="checkbox" checked={preferences.hapticsEnabled} onChange={(event) => updatePreference("hapticsEnabled", event.target.checked)} />
                  <span>{preferences.hapticsEnabled ? getText(language, "เปิด", "On") : getText(language, "ปิด", "Off")}</span>
                </label>
                <small className={hapticsSupport.supported ? "capability-supported" : "capability-unavailable"}>
                  {hapticsSupport.supported
                    ? getText(language, "เบราว์เซอร์มี Vibration API (ต้องมีฮาร์ดแวร์สั่น)", "Vibration API is available (device hardware is still required).")
                    : getText(language, "เบราว์เซอร์นี้ไม่รองรับ Vibration API", "This browser does not support the Vibration API.")}
                </small>
                <button className="button subtle test-button" disabled={!preferences.hapticsEnabled || !hapticsSupport.supported} onClick={testHaptics}>{getText(language, "ทดลองการสั่น", "Test haptics")}</button>
                {hapticsTestMessage && <small role="status">{hapticsTestMessage}</small>}
              </div>

              <div className="setting-control media-setting game-sound-preview">
                <span>{getText(language, "ทดลองเอกลักษณ์เสียงเกม", "Preview game sound identity")}</span>
                <select value={soundPreviewGameId} onChange={(event) => setSoundPreviewGameId(event.target.value as GameId)}>
                  {GAMES.map((game) => <option key={game.id} value={game.id}>{game.name[language]}</option>)}
                </select>
                <button className="button subtle test-button" disabled={!preferences.soundEffectsEnabled} onClick={() => void playGameSound(soundPreviewGameId, "reveal", preferences)}>
                  {getText(language, "เล่นเสียงตัวอย่าง", "Play sound preview")}
                </button>
              </div>
            </div>
            <p className="settings-note">{getText(language, "เสียงเริ่มเล่นได้หลังจากมีการแตะหรือกดปุ่มบนหน้าเว็บครั้งแรก การรองรับการสั่นขึ้นกับเบราว์เซอร์และฮาร์ดแวร์", "Audio can start after the first user interaction. Haptic support depends on the browser and device hardware.")}</p>
            <button className="button primary modal-confirm" onClick={() => setSettingsOpen(false)}>{getText(language, "เสร็จสิ้น", "Done")}</button>
          </section>
        </div>
      )}

      {rulesOpen && currentGame && currentGameState && (
        <div className="modal-backdrop" role="presentation">
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="rules-title">
            <div className="modal-topline"><span className="eyebrow">{getText(language, "ก่อนเริ่มเกม", "BEFORE YOU START")}</span><span className="modal-game-emoji">{currentGame.emoji}</span></div>
            <h2 id="rules-title">{getText(language, "กติกาเกม", "Game rules")} · {currentGame.name[language]}</h2>
            <p>{currentGame.rules[language]}</p>
            <div className="modal-difficulty">
              <strong>{getText(language, "ระดับความยาก", "Selected difficulty")}: {difficultyLabel(currentGameState.difficulty, language)}</strong>
              <span>{currentGame.difficultyDescriptions[currentGameState.difficulty][language]}</span>
            </div>
            <p className="modal-voluntary">{getText(language, "ทุกกิจกรรมในชีวิตจริงเป็นความสมัครใจ ผู้ร่วมวงสามารถเลือกไม่ทำกิจกรรมใดก็ได้โดยไม่มีการลงโทษจากแอป", "All real-world activities are voluntary. Anyone may decline an activity without an in-app penalty.")}</p>
            <button className="button primary modal-confirm" onClick={acknowledgeRules}>
              {getText(language, "รับทราบ — เข้าสู่เกม", "I understand — Start game")}
            </button>
          </section>
        </div>
      )}

      {newSessionOpen && (
        <div className="modal-backdrop" role="presentation">
          <section className="modal-card compact-modal" role="dialog" aria-modal="true" aria-labelledby="new-session-title">
            <span className="eyebrow">{getText(language, "เริ่มต้นใหม่", "START FRESH")}</span>
            <h2 id="new-session-title">{getText(language, "เริ่ม Party Session ใหม่หรือไม่?", "Start a new Party Session?")}</h2>
            <p>{getText(language, "การเริ่มใหม่จะล้างสถานะและประวัติเนื้อหาของทั้ง 7 เกมใน Session V3 ปัจจุบัน ข้อมูล V2 เดิมจะไม่ถูกลบ", "This clears all seven games and their content history in the current V3 Session. Legacy V2 data is not deleted.")}</p>
            <div className="modal-actions">
              <button className="button subtle" onClick={() => setNewSessionOpen(false)}>{getText(language, "ยกเลิก", "Cancel")}</button>
              <button className="button primary" onClick={() => void startNewSession()}>{getText(language, "ยืนยันเริ่มใหม่", "Start new Session")}</button>
            </div>
          </section>
        </div>
      )}

      {toast && <div className="toast-message" role="status" aria-live="polite">{toast}</div>}
    </div>
  );
}

export default App;
