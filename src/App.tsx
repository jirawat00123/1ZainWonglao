import { useEffect, useMemo, useState } from "react";
import { GAMES, getGame } from "./v3/catalog";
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
import { dispatchFeedback, startBackgroundMusic, stopBackgroundMusic } from "./v3/media";
import { isFullscreenAvailable, toggleAppFullscreen } from "./v3/fullscreen";

type StorageState = "loading" | "saved" | "saving" | "error";
type Page = "home" | "game";

const THEME_OPTIONS: { id: Theme; label: { th: string; en: string } }[] = [
  { id: "midnight", label: { th: "Midnight", en: "Midnight" } },
  { id: "ember", label: { th: "Ember", en: "Ember" } },
  { id: "violet", label: { th: "Violet", en: "Violet" } },
  { id: "paper", label: { th: "Paper", en: "Paper" } },
  { id: "ocean", label: { th: "Ocean", en: "Ocean" } },
  { id: "mint", label: { th: "Mint", en: "Mint" } }
];

function makeEventId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : String(Date.now()) + "-" + Math.random().toString(36).slice(2);
}

function getText(language: Language, th: string, en: string): string {
  return language === "th" ? th : en;
}

function App() {
  const [session, setSession] = useState<PartySessionV3 | null>(null);
  const [preferences, setPreferences] = useState<AppPreferences>(DEFAULT_PREFERENCES);
  const [storageState, setStorageState] = useState<StorageState>("loading");
  const [page, setPage] = useState<Page>("home");
  const [selectedGameId, setSelectedGameId] = useState<GameId | null>(null);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [newSessionOpen, setNewSessionOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const language = preferences.language;
  const currentGame = selectedGameId ? GAMES.find((game) => game.id === selectedGameId) ?? null : null;
  const currentGameState = selectedGameId && session ? session.games[selectedGameId] ?? null : null;

  useEffect(() => {
    let cancelled = false;
    setPreferences(loadPreferences());
    loadOrCreatePartySession()
      .then((savedSession) => {
        if (cancelled) return;
        setSession(savedSession);
        setStorageState("saved");
        if (savedSession.activeGameId) {
          setSelectedGameId(savedSession.activeGameId);
          setPage("game");
          const state = savedSession.games[savedSession.activeGameId];
          if (!state || !state.firstEntryAcknowledged || state.acknowledgedDifficulty !== state.difficulty) {
            setRulesOpen(true);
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
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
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
    const gameState = previous ?? createDefaultGameState(gameId, preferences.defaultDifficulty);
    const next: PartySessionV3 = {
      ...session,
      activeGameId: gameId,
      games: { ...session.games, [gameId]: gameState }
    };
    commitSession(next);
    setSelectedGameId(gameId);
    setPage("game");
    setRulesOpen(
      !gameState.firstEntryAcknowledged
      || gameState.acknowledgedDifficulty !== gameState.difficulty
    );
    notify(getText(language, "เปิดเกมแล้ว", "Game opened."), "tap");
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
    setRulesOpen(true);
    notify(getText(language, "เปลี่ยนระดับความยากแล้ว กรุณาอ่านกติกาอีกครั้ง", "Difficulty changed. Please review the rules again."), "confirm");
  }

  function acknowledgeRules(): void {
    if (!session || !selectedGameId) return;
    const current = session.games[selectedGameId];
    if (!current) return;
    const nextState: GameSessionState = {
      ...current,
      firstEntryAcknowledged: true,
      acknowledgedDifficulty: current.difficulty,
      updatedAt: new Date().toISOString()
    };
    commitSession({
      ...session,
      games: { ...session.games, [selectedGameId]: nextState }
    });
    setRulesOpen(false);
    notify(getText(language, "บันทึกการรับทราบกติกาแล้ว", "Rules acknowledgement saved."), "confirm");
  }

  async function startNewSession(): Promise<void> {
    try {
      const fresh = await createNewPartySessionAndSave();
      setSession(fresh);
      setSelectedGameId(null);
      setPage("home");
      setRulesOpen(false);
      setNewSessionOpen(false);
      setStorageState("saved");
      stopBackgroundMusic();
      notify(getText(language, "เริ่ม Party Session ใหม่แล้ว", "A new Party Session has started."), "new-session");
    } catch {
      setStorageState("error");
      notify(getText(language, "เริ่ม Session ใหม่ไม่สำเร็จ โปรดลองอีกครั้ง", "Could not start a new Session. Please try again."), "warning");
    }
  }

  async function toggleFullscreen(): Promise<void> {
    const succeeded = await toggleAppFullscreen();
    setIsFullscreen(Boolean(document.fullscreenElement));
    if (!succeeded) {
      notify(getText(language, "เบราว์เซอร์นี้ไม่รองรับ Full Screen หรือไม่อนุญาตให้ใช้งาน", "Fullscreen is unavailable or was not permitted by this browser."), "warning");
    }
  }

  function updatePreference<K extends keyof AppPreferences>(key: K, value: AppPreferences[K]): void {
    const next = { ...preferences, [key]: value };
    commitPreferences(next);
    if (key === "backgroundMusicEnabled") {
      if (value === true) void startBackgroundMusic(next.backgroundMusicVolume);
      else stopBackgroundMusic();
    }
    if (key === "backgroundMusicVolume" && next.backgroundMusicEnabled) {
      void startBackgroundMusic(next.backgroundMusicVolume);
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
        <button className="brand-button" onClick={() => setPage("home")} aria-label="1ZainWonglao Home">
          <span className="brand-mark">1Z</span>
          <span className="brand-copy">
            <strong>1ZainWonglao</strong>
            <small>ONE DEVICE · ONE PARTY</small>
          </span>
        </button>
        <div className="topbar-actions">
          {page === "game" && (
            <button className="button subtle" onClick={() => setPage("home")}>
              <span aria-hidden="true">⌂</span> {getText(language, "หน้าเกม", "Home")}
            </button>
          )}
          <button className="language-button" onClick={() => updatePreference("language", language === "th" ? "en" : "th")}>
            {language === "th" ? "EN" : "TH"}
          </button>
          <button className="icon-button fullscreen-button" onClick={() => void toggleFullscreen()} title={getText(language, "เต็มหน้าจอ", "Fullscreen")} aria-label={getText(language, "เต็มหน้าจอ", "Fullscreen")}>
            {isFullscreen ? "⤢" : "⛶"}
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
                <p>{getText(language, "เลือกเกม เปิดกติกา แล้วให้แอปช่วยสร้างจังหวะสนุก ๆ ในวง", "Choose a game, review its rules, and let the app set the pace for your group.")}</p>
                <div className="hero-actions">
                  <button className="button primary" onClick={() => setNewSessionOpen(true)}>
                    <span aria-hidden="true">＋</span> {getText(language, "เริ่ม Session ใหม่", "New Party Session")}
                  </button>
                  {session.activeGameId && session.games[session.activeGameId] && (
                    <button className="button secondary" onClick={() => openGame(session.activeGameId!)}>
                      {getText(language, "กลับเข้าเกมล่าสุด", "Resume last game")} <span aria-hidden="true">→</span>
                    </button>
                  )}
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

            <section className="settings-panel">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">{getText(language, "การตั้งค่าอุปกรณ์นี้", "THIS DEVICE")}</span>
                  <h2>{getText(language, "ตั้งค่าปาร์ตี้", "Party preferences")}</h2>
                </div>
                <span className={`storage-pill ${storageState}`}>
                  <span className="storage-dot" />
                  {storageState === "saving"
                    ? getText(language, "กำลังบันทึก", "Saving")
                    : storageState === "error"
                      ? getText(language, "บันทึกไม่สำเร็จ", "Storage error")
                      : getText(language, "บันทึกในอุปกรณ์นี้", "Saved on this device")}
                </span>
              </div>

              <div className="settings-grid">
                <label className="setting-control">
                  <span>{getText(language, "ระดับเริ่มต้นของเกมใหม่", "Default difficulty for new games")}</span>
                  <select value={preferences.defaultDifficulty} onChange={(event) => updatePreference("defaultDifficulty", event.target.value as Difficulty)}>
                    <option value="basic">{getText(language, "พื้นฐาน", "Basic")}</option>
                    <option value="medium">{getText(language, "ปานกลาง", "Medium")}</option>
                    <option value="high">{getText(language, "สูง", "High")}</option>
                  </select>
                  <small>{getText(language, "ใช้เฉพาะตอนเปิดเกมครั้งแรก เกมที่มีการตั้งค่าแล้วจะไม่เปลี่ยนตาม", "Used only when a game is first opened. Saved game settings stay independent.")}</small>
                </label>

                <label className="setting-control">
                  <span>{getText(language, "ธีมหน้าจอ", "App theme")}</span>
                  <select value={preferences.theme} onChange={(event) => updatePreference("theme", event.target.value as Theme)}>
                    {THEME_OPTIONS.map((theme) => <option key={theme.id} value={theme.id}>{theme.label[language]}</option>)}
                  </select>
                  <small>{getText(language, "เปลี่ยนรูปลักษณ์ของหน้าจอหลัก", "Changes the shared app-shell appearance.")}</small>
                </label>

                <div className="setting-control">
                  <span>{getText(language, "เพลงพื้นหลัง", "Background ambience")}</span>
                  <label className="switch-row">
                    <input type="checkbox" checked={preferences.backgroundMusicEnabled} onChange={(event) => updatePreference("backgroundMusicEnabled", event.target.checked)} />
                    <span>{preferences.backgroundMusicEnabled ? getText(language, "เปิด", "On") : getText(language, "ปิด", "Off")}</span>
                  </label>
                  <input aria-label={getText(language, "ระดับเสียงพื้นหลัง", "Background volume")} className="range-control" type="range" min="0" max="1" step="0.05" value={preferences.backgroundMusicVolume} onChange={(event) => updatePreference("backgroundMusicVolume", Number(event.target.value))} />
                </div>

                <div className="setting-control">
                  <span>{getText(language, "เสียงเอฟเฟกต์", "Sound effects")}</span>
                  <label className="switch-row">
                    <input type="checkbox" checked={preferences.soundEffectsEnabled} onChange={(event) => updatePreference("soundEffectsEnabled", event.target.checked)} />
                    <span>{preferences.soundEffectsEnabled ? getText(language, "เปิด", "On") : getText(language, "ปิด", "Off")}</span>
                  </label>
                  <input aria-label={getText(language, "ระดับเสียงเอฟเฟกต์", "Effects volume")} className="range-control" type="range" min="0" max="1" step="0.05" value={preferences.soundEffectsVolume} onChange={(event) => updatePreference("soundEffectsVolume", Number(event.target.value))} />
                </div>

                <label className="setting-control">
                  <span>{getText(language, "การสั่นตอบสนอง", "Haptic feedback")}</span>
                  <span className="switch-row">
                    <input type="checkbox" checked={preferences.hapticsEnabled} onChange={(event) => updatePreference("hapticsEnabled", event.target.checked)} />
                    <span>{preferences.hapticsEnabled ? getText(language, "เปิด", "On") : getText(language, "ปิด", "Off")}</span>
                  </span>
                  <small>{getText(language, "ใช้งานได้เมื่ออุปกรณ์และเบราว์เซอร์รองรับ", "Available when the device and browser support vibration.")}</small>
                </label>
              </div>
            </section>

            <section className="catalog-section">
              <div className="catalog-heading">
                <div>
                  <span className="eyebrow">{getText(language, "เลือกเกม", "CHOOSE A GAME")}</span>
                  <h2>{getText(language, "เกมที่พร้อมใช้งาน", "Active games")}</h2>
                  <p>{getText(language, "แต่ละเกมเก็บระดับความยากและสถานะของตัวเองแยกกัน", "Each game keeps its own difficulty and saved state.")}</p>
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
                        {saved && <span className="saved-indicator"><span />{getText(language, "บันทึกแล้ว", "Saved")}</span>}
                      </div>
                      <h3>{game.name[language]}</h3>
                      <p>{game.description[language]}</p>
                      <div className="game-card-meta">
                        <span>{getText(language, "ความยาก", "Difficulty")}: {saved ? difficultyLabel(saved.difficulty, language) : getText(language, "ค่าเริ่มต้น", "Default")}</span>
                        <button className="button card-button" onClick={() => openGame(game.id)}>
                          {getText(language, saved ? "เข้าเกมต่อ" : "เปิดเกม", saved ? "Continue" : "Open game")} <span aria-hidden="true">→</span>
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
            <button className="back-link" onClick={() => setPage("home")}>← {getText(language, "กลับหน้ารวมเกม", "Back to games")}</button>
            <div className="game-hero-card">
              <span className="game-emoji large">{currentGame.emoji}</span>
              <div>
                <span className="eyebrow">{getText(language, "สถานะเกมใน Party Session", "PARTY SESSION GAME STATE")}</span>
                <h1>{currentGame.name[language]}</h1>
                <p>{currentGame.description[language]}</p>
              </div>
            </div>

            <div className="game-settings-card">
              <div className="section-heading compact-heading">
                <div>
                  <span className="eyebrow">{getText(language, "ตั้งค่ารายเกม", "PER-GAME SETTINGS")}</span>
                  <h2>{getText(language, "ระดับความยาก", "Difficulty")}</h2>
                </div>
                <span className="session-state-tag">{getText(language, "สถานะ", "State")}: {getText(language, "กำหนดค่าแล้ว", "Configured")}</span>
              </div>
              <div className="difficulty-options">
                {([
                  ["basic", getText(language, "พื้นฐาน", "Basic")],
                  ["medium", getText(language, "ปานกลาง", "Medium")],
                  ["high", getText(language, "สูง", "High")]
                ] as [Difficulty, string][]).map(([value, label]) => (
                  <button key={value} className={`difficulty-option ${currentGameState.difficulty === value ? "selected" : ""}`} disabled={currentGameState.status === "playing"} onClick={() => changeGameDifficulty(value)}>
                    <span>{label}</span>
                    {currentGameState.difficulty === value && <b>✓</b>}
                  </button>
                ))}
              </div>
              <p className="difficulty-description">{currentGame.difficultyDescriptions[currentGameState.difficulty][language]}</p>
              {currentGameState.status === "playing" && (
                <p className="notice warning">{getText(language, "เกมเริ่มแล้ว จึงไม่สามารถเปลี่ยนระดับความยากได้", "The game has started, so its difficulty can no longer be changed.")}</p>
              )}
              <div className="rules-status-row">
                <span className={currentGameState.firstEntryAcknowledged && currentGameState.acknowledgedDifficulty === currentGameState.difficulty ? "status-ok" : "status-pending"}>
                  {currentGameState.firstEntryAcknowledged && currentGameState.acknowledgedDifficulty === currentGameState.difficulty
                    ? getText(language, "รับทราบกติกาแล้ว", "Rules acknowledged")
                    : getText(language, "ต้องอ่านกติกาก่อนเริ่ม", "Rules acknowledgement required")}
                </span>
                <button className="button subtle" onClick={() => setRulesOpen(true)}>{getText(language, "ดูกติกา", "Review rules")}</button>
              </div>
            </div>

            <div className="foundation-card">
              <span className="foundation-icon">✦</span>
              <h2>{getText(language, "บันทึกสถานะเกมเรียบร้อย", "Game state is ready")}</h2>
              <p>{getText(language, "Phase R1 วางระบบ Session และการบันทึกแยกรายเกมแล้ว หน้าการเล่นและชุดเนื้อหาของเกมนี้จะถูกเพิ่มใน Phase เฉพาะของเกมต่อไป", "Phase R1 establishes the multi-game Session and independent persistence. This game's playable interface and content pack will be added in its dedicated upcoming phase.")}</p>
              <div className="state-summary">
                <div><small>{getText(language, "ระดับความยาก", "Difficulty")}</small><strong>{difficultyLabel(currentGameState.difficulty, language)}</strong></div>
                <div><small>{getText(language, "รอบเนื้อหา", "Content cycle")}</small><strong>#{currentGameState.cycleNumber}</strong></div>
                <div><small>{getText(language, "รายการที่ใช้แล้ว", "Used content")}</small><strong>{currentGameState.usedContentIds.length}</strong></div>
              </div>
              <p className="state-note">{getText(language, "เมื่อสลับไปเกมอื่นหรือรีเฟรชหน้า สถานะของเกมนี้จะยังคงอยู่ในอุปกรณ์เครื่องเดิม", "Switching games or refreshing the page keeps this game's state on the same device.")}</p>
            </div>
            <div className="game-footer-actions">
              <button className="button secondary" onClick={() => void toggleFullscreen()}>{getText(language, "เต็มหน้าจอ", "Full Screen")}</button>
              <button className="button primary" onClick={() => setPage("home")}>{getText(language, "เลือกเกมอื่น", "Choose another game")} →</button>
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
        <span>{getText(language, "Session ส่วนตัวบนอุปกรณ์นี้", "Local Party Session on this device")}</span>
        <span>{savedGameCount} / 7 {getText(language, "เกมที่ตั้งค่าแล้ว", "games configured")}</span>
      </footer>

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

function difficultyLabel(difficulty: Difficulty, language: Language): string {
  const labels: Record<Difficulty, { th: string; en: string }> = {
    basic: { th: "พื้นฐาน", en: "Basic" },
    medium: { th: "ปานกลาง", en: "Medium" },
    high: { th: "สูง", en: "High" }
  };
  return labels[difficulty][language];
}

export default App;
