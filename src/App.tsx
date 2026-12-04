import { useEffect, useMemo, useRef, useState } from "react";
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
  type MusicGenre,
  type MusicPlaylist,
  type Theme
} from "./v3/preferences";
import { createNewPartySessionAndSave, loadOrCreatePartySession, savePartySession } from "./v3/sessionRepository";
import {
  dispatchFeedback,
  getHapticsSupport,
  playGameSound,
  playUiSoundTest,
  triggerHaptic,
  triggerVisualFeedback,
  unlockAudio
} from "./v3/media";
import { getFullscreenSupport, toggleAppFullscreen } from "./v3/fullscreen";
import { deleteLocalAudioTrack, listLocalAudioTracks, saveLocalAudioFiles, type StoredLocalAudioTrack } from "./v3/localAudioLibrary";

type StorageState = "loading" | "saved" | "saving" | "error";
type Page = "home" | "game";
type LocalAudioEntry = Omit<StoredLocalAudioTrack, "blob"> & { objectUrl: string };

function formatFileSize(size: number): string {
  if (size < 1024 * 1024) return Math.max(1, Math.round(size / 1024)) + " KB";
  return (size / (1024 * 1024)).toFixed(1) + " MB";
}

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
  const [isFullscreen, setIsFullscreen] = useState(() => getFullscreenSupport().isStandalone);
  const [isStandalone, setIsStandalone] = useState(() => getFullscreenSupport().isStandalone);
  const [soundPreviewGameId, setSoundPreviewGameId] = useState<GameId>("random-wheel");
  const [hapticsTestMessage, setHapticsTestMessage] = useState<string | null>(null);
  const [soundTestMessage, setSoundTestMessage] = useState<string | null>(null);
  const [localAudioTracks, setLocalAudioTracks] = useState<LocalAudioEntry[]>([]);
  const [localAudioCurrentTrackId, setLocalAudioCurrentTrackId] = useState<string | null>(null);
  const [localAudioPlaying, setLocalAudioPlaying] = useState(false);
  const [localAudioMessage, setLocalAudioMessage] = useState<string | null>(null);
  const localAudioElementRef = useRef<HTMLAudioElement | null>(null);
  const localAudioInputRef = useRef<HTMLInputElement | null>(null);
  const localAudioObjectUrlsRef = useRef<string[]>([]);
  const localAudioAutoStartAttemptedRef = useRef(false);

  const language = preferences.language;
  const currentGame = selectedGameId ? GAMES.find((game) => game.id === selectedGameId) ?? null : null;
  const currentGameState = selectedGameId && session ? session.games[selectedGameId] ?? null : null;
  const hapticsSupport = getHapticsSupport();
  const fullscreenSupport = getFullscreenSupport();
  const currentLocalAudioTracks = useMemo(
    () => localAudioTracks.filter((track) => track.genre === preferences.backgroundMusicGenre && track.playlist === preferences.backgroundMusicPlaylist),
    [localAudioTracks, preferences.backgroundMusicGenre, preferences.backgroundMusicPlaylist]
  );
  const currentExternalPlaylistUrl = preferences.musicPlaylistLinks[preferences.backgroundMusicGenre][preferences.backgroundMusicPlaylist];
  const safeExternalPlaylistUrl = (() => {
    try {
      const url = new URL(currentExternalPlaylistUrl);
      return url.protocol === "https:" ? url.toString() : "";
    } catch {
      return "";
    }
  })();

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
    const updateFullscreen = () => {
      const support = getFullscreenSupport();
      setIsStandalone(support.isStandalone);
      setIsFullscreen(Boolean(document.fullscreenElement) || support.isStandalone);
    };
    document.addEventListener("fullscreenchange", updateFullscreen);
    const displayMode = window.matchMedia?.("(display-mode: standalone)");
    displayMode?.addEventListener?.("change", updateFullscreen);
    updateFullscreen();
    return () => {
      document.removeEventListener("fullscreenchange", updateFullscreen);
      displayMode?.removeEventListener?.("change", updateFullscreen);
    };
  }, []);

  useEffect(() => {
    const unlockOnInteraction = () => {
      void unlockAudio();
      if (
        preferences.backgroundMusicEnabled
        && !localAudioAutoStartAttemptedRef.current
        && currentLocalAudioTracks.length > 0
      ) {
        localAudioAutoStartAttemptedRef.current = true;
        playLocalAudioAt(0);
      }
    };
    document.addEventListener("pointerdown", unlockOnInteraction, true);
    document.addEventListener("keydown", unlockOnInteraction, true);
    return () => {
      document.removeEventListener("pointerdown", unlockOnInteraction, true);
      document.removeEventListener("keydown", unlockOnInteraction, true);
    };
  }, [preferences.backgroundMusicEnabled, currentLocalAudioTracks]);

  useEffect(() => {
    let cancelled = false;
    listLocalAudioTracks()
      .then((storedTracks) => {
        if (cancelled) return;
        const entries = storedTracks.map(({ blob, ...track }) => ({ ...track, objectUrl: URL.createObjectURL(blob) }));
        localAudioObjectUrlsRef.current = entries.map((track) => track.objectUrl);
        setLocalAudioTracks(entries);
      })
      .catch(() => setLocalAudioMessage(getText(language, "เปิดคลังไฟล์เพลงในเครื่องไม่ได้", "Could not open the local audio library.")));
    return () => {
      cancelled = true;
      localAudioObjectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      localAudioObjectUrlsRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (localAudioElementRef.current) localAudioElementRef.current.volume = preferences.backgroundMusicVolume;
  }, [preferences.backgroundMusicVolume]);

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

  function playLocalAudioAt(
    index: number,
    genre: MusicGenre = preferences.backgroundMusicGenre,
    playlist: MusicPlaylist = preferences.backgroundMusicPlaylist
  ): void {
    const playlistTracks = localAudioTracks.filter((track) => track.genre === genre && track.playlist === playlist);
    const audio = localAudioElementRef.current;
    if (!audio) return;
    if (playlistTracks.length === 0) {
      audio.pause();
      setLocalAudioPlaying(false);
      setLocalAudioCurrentTrackId(null);
      setLocalAudioMessage(getText(language, "ยังไม่มีไฟล์เพลงในรายการนี้ กรุณาเพิ่มไฟล์ MP3 หรือ M4A", "No local tracks in this collection yet. Add MP3 or M4A files first."));
      return;
    }

    const safeIndex = ((index % playlistTracks.length) + playlistTracks.length) % playlistTracks.length;
    const selectedTrack = playlistTracks[safeIndex];
    audio.pause();
    audio.src = selectedTrack.objectUrl;
    audio.volume = preferences.backgroundMusicVolume;
    audio.loop = false;
    setLocalAudioCurrentTrackId(selectedTrack.id);
    setLocalAudioMessage(getText(language, "กำลังเตรียมเพลง: " + selectedTrack.name, "Loading: " + selectedTrack.name));

    void audio.play()
      .then(() => {
        setLocalAudioPlaying(true);
        setLocalAudioMessage(getText(language, "กำลังเล่น: " + selectedTrack.name, "Now playing: " + selectedTrack.name));
      })
      .catch(() => {
        setLocalAudioPlaying(false);
        setLocalAudioMessage(getText(language, "เบราว์เซอร์ยังไม่อนุญาตให้เล่นเสียง กรุณากดปุ่มเล่นเพลงอีกครั้ง", "The browser blocked playback. Tap Play again to start the local track."));
      });
  }

  function handleLocalAudioEnded(): void {
    if (!preferences.backgroundMusicEnabled || currentLocalAudioTracks.length === 0) return;
    const currentIndex = currentLocalAudioTracks.findIndex((track) => track.id === localAudioCurrentTrackId);
    playLocalAudioAt((currentIndex + 1) % currentLocalAudioTracks.length);
  }

  function toggleLocalAudioPlayback(): void {
    const audio = localAudioElementRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      localAudioAutoStartAttemptedRef.current = true;
      setLocalAudioPlaying(false);
      setLocalAudioMessage(getText(language, "หยุดเพลงชั่วคราวแล้ว", "Music paused."));
      return;
    }
    localAudioAutoStartAttemptedRef.current = true;
    const currentIndex = currentLocalAudioTracks.findIndex((track) => track.id === localAudioCurrentTrackId);
    if (currentIndex >= 0 && audio.getAttribute("src")) {
      void audio.play()
        .then(() => {
          setLocalAudioPlaying(true);
          setLocalAudioMessage(getText(language, "เล่นเพลงต่อแล้ว", "Playback resumed."));
        })
        .catch(() => setLocalAudioMessage(getText(language, "กดเล่นอีกครั้งเพื่ออนุญาตเสียง", "Tap Play again to allow audio playback.")));
    } else {
      playLocalAudioAt(0);
    }
  }

  async function refreshLocalAudioLibrary(): Promise<void> {
    const audio = localAudioElementRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    setLocalAudioPlaying(false);
    setLocalAudioCurrentTrackId(null);
    localAudioObjectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    localAudioObjectUrlsRef.current = [];
    const storedTracks = await listLocalAudioTracks();
    const entries = storedTracks.map(({ blob, ...track }) => ({ ...track, objectUrl: URL.createObjectURL(blob) }));
    localAudioObjectUrlsRef.current = entries.map((track) => track.objectUrl);
    setLocalAudioTracks(entries);
  }

  async function addLocalAudioFiles(files: File[]): Promise<void> {
    if (files.length === 0) return;
    try {
      const count = await saveLocalAudioFiles(files, preferences.backgroundMusicGenre, preferences.backgroundMusicPlaylist);
      await refreshLocalAudioLibrary();
      localAudioAutoStartAttemptedRef.current = true;
      setLocalAudioMessage(getText(language, "เพิ่มไฟล์เพลง " + count + " ไฟล์แล้ว กดเล่นเพื่อเริ่มเพลง", count + " audio file(s) added. Press Play to start."));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not save local audio.";
      setLocalAudioMessage(message);
    }
  }

  async function removeLocalAudioFile(trackId: string): Promise<void> {
    try {
      await deleteLocalAudioTrack(trackId);
      await refreshLocalAudioLibrary();
      setLocalAudioMessage(getText(language, "ลบไฟล์เพลงออกจากคลังในเครื่องแล้ว", "Local audio file removed."));
    } catch {
      setLocalAudioMessage(getText(language, "ลบไฟล์เพลงไม่สำเร็จ", "Could not remove the local audio file."));
    }
  }

  function savePlaylistLink(value: string): void {
    const nextLinks = {
      ...preferences.musicPlaylistLinks,
      [preferences.backgroundMusicGenre]: {
        ...preferences.musicPlaylistLinks[preferences.backgroundMusicGenre],
        [preferences.backgroundMusicPlaylist]: value
      }
    };
    updatePreference("musicPlaylistLinks", nextLinks);
  }

  function updatePreference<K extends keyof AppPreferences>(key: K, value: AppPreferences[K]): void {
    const next = { ...preferences, [key]: value };
    commitPreferences(next);

    if (key === "backgroundMusicEnabled") {
      if (value === true) {
        localAudioAutoStartAttemptedRef.current = true;
        playLocalAudioAt(0);
      } else {
        localAudioElementRef.current?.pause();
        setLocalAudioPlaying(false);
        setLocalAudioMessage(getText(language, "ปิดเพลงพื้นหลังแล้ว", "Background music is off."));
      }
    }
    if (key === "backgroundMusicVolume" && localAudioElementRef.current) {
      localAudioElementRef.current.volume = next.backgroundMusicVolume;
    }
    if ((key === "backgroundMusicGenre" || key === "backgroundMusicPlaylist") && next.backgroundMusicEnabled && localAudioPlaying) {
      playLocalAudioAt(0, next.backgroundMusicGenre, next.backgroundMusicPlaylist);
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
      triggerVisualFeedback();
      setHapticsTestMessage(getText(language, "อุปกรณ์นี้สั่นไม่ได้ จึงทดลองเอฟเฟกต์ภาพทดแทนให้แล้ว", "Vibration is unavailable here, so the visual feedback fallback was tested instead."));
      return;
    }
    const sent = triggerHaptic([30, 45, 30]);
    // The browser can accept the API call even when no physical vibration motor exists.
    // Always show a subtle visual cue so desktop devices are not left without feedback.
    triggerVisualFeedback();
    setHapticsTestMessage(
      sent
        ? getText(language, "เบราว์เซอร์รับคำสั่งสั่นแล้ว แต่เว็บตรวจสอบแรงสั่นจริงไม่ได้ จึงแสดงเอฟเฟกต์ภาพประกอบด้วย", "The browser accepted the vibration request, but this app cannot verify physical vibration. A visual cue is shown as well.")
        : getText(language, "คำสั่งสั่นไม่สำเร็จ จึงแสดงเอฟเฟกต์ภาพทดแทน", "The vibration request was not accepted, so visual feedback was shown instead.")
    );
  }

  async function toggleFullscreen(): Promise<void> {
    const result = await toggleAppFullscreen();
    const support = getFullscreenSupport();
    setIsStandalone(support.isStandalone);
    setIsFullscreen(Boolean(document.fullscreenElement) || support.isStandalone);
    if (result.status === "standalone") {
      return;
    }
    if (result.status === "unsupported" && result.isIOS) {
      notify(getText(
        language,
        "บน iPhone ให้กด Share → Add to Home Screen แล้วเปิดจากไอคอนบนหน้าจอหลัก เพื่อใช้ Standalone Mode",
        "On iPhone, use Share → Add to Home Screen, then launch from its Home Screen icon to use Standalone Mode."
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

      {fullscreenSupport.isIOS && !fullscreenSupport.isStandalone && (
        <aside className="install-notice" role="note">
          <strong>{getText(language, "ต้องการเปิดเต็มพื้นที่หน้าจอบน iPhone?", "Want an app-like full-screen view on iPhone?")}</strong>
          <p>{getText(language, "กด Share → Add to Home Screen แล้วเปิด 1ZainWonglao จากไอคอนบนหน้าจอหลัก", "Tap Share → Add to Home Screen, then launch 1ZainWonglao from its Home Screen icon.")}</p>
          <small>{getText(language, "ข้อควรระวัง: ข้อมูล Party Session และไฟล์เพลงที่เลือกใน Safari อาจไม่ปรากฏในแอปที่ติดตั้ง เพราะพื้นที่จัดเก็บอาจแยกจากกัน หากต้องการใช้ข้อมูลเดิม ให้เปิดต่อใน Safari", "Note: Safari and the installed app may use separate local storage. Your Party Session and imported local music files may not appear in the installed app; keep using Safari to continue with the existing data.")}</small>
        </aside>
      )}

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
              <button className="button secondary fullscreen-control" onClick={() => void toggleFullscreen()} disabled={isStandalone} title={isStandalone ? getText(language, "เปิดอยู่ใน Standalone Mode แล้ว", "Already running in Standalone Mode") : fullscreenSupport.available ? getText(language, "เต็มหน้าจอ", "Full Screen") : fullscreenSupport.isIOS ? getText(language, "บน iPhone ใช้ Add to Home Screen เพื่อเปิดแบบ Standalone", "Use Add to Home Screen on iPhone for Standalone display") : getText(language, "เบราว์เซอร์นี้ไม่รองรับ Full Screen", "Fullscreen is not supported")}>
                {isStandalone ? "✓" : isFullscreen ? "⤢" : "⛶"} {getText(language, isStandalone ? "Standalone Mode" : "เต็มหน้าจอ", isStandalone ? "Standalone Mode" : "Full Screen")}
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

      <audio ref={localAudioElementRef} preload="metadata" onPlay={() => setLocalAudioPlaying(true)} onPause={() => setLocalAudioPlaying(false)} onEnded={handleLocalAudioEnded} onError={() => setLocalAudioMessage(getText(language, "อ่านไฟล์นี้ไม่ได้ กรุณาลอง MP3 หรือ M4A", "This audio file could not be played. Try MP3 or M4A."))} />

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
                <small>{getText(language, "เลือกแนวเพลงและรายการภาษาได้ด้านล่าง เพลงจะเล่นวนเองโดยไม่ต้องเลือกเพลงรายเพลง", "Choose a genre and music collection below. Music plays automatically; individual tracks are not selectable.")}</small>
              </div>

              <label className="setting-control">
                <span>{getText(language, "แนวเพลงพื้นหลัง", "Background music genre")}</span>
                <select value={preferences.backgroundMusicGenre} onChange={(event) => updatePreference("backgroundMusicGenre", event.target.value as MusicGenre)}>
                  <option value="chill-lounge">Chill Lounge / Party Café</option>
                  <option value="upbeat-party">Upbeat Party</option>
                  <option value="rnb-couples">R&B · Couples</option>
                </select>
              </label>

              <label className="setting-control">
                <span>{getText(language, "รายการเพลง", "Music collection")}</span>
                <select value={preferences.backgroundMusicPlaylist} onChange={(event) => updatePreference("backgroundMusicPlaylist", event.target.value as MusicPlaylist)}>
                  <option value="thai">{getText(language, "ไทย", "Thai")}</option>
                  <option value="international">{getText(language, "สากล", "International")}</option>
                </select>
                <small>{getText(language, "เลือกคลังเพลงที่ต้องการจัดการ หรือเล่นเพลงจากไฟล์ของคุณเอง", "Choose the collection to manage or play your own audio files.")}</small>
              </label>

              <section className="setting-control local-audio-library">
                <span>{getText(language, "ไฟล์เพลงจากเครื่อง", "Local audio files")}</span>
                <p>{getText(language, "เลือก MP3, M4A, AAC, WAV, OGG หรือ OPUS ได้หลายไฟล์ (ไม่เกิน 100 MB ต่อไฟล์) เพลงจะเล่นต่อกันและวนกลับเพลงแรกเมื่อจบรายการ", "Add multiple MP3, M4A, AAC, WAV, OGG or OPUS files (up to 100 MB each). Tracks play in sequence and loop back to the first when the list ends.")}</p>
                <small>{getText(language, "รายการปัจจุบัน: ", "Current collection: ") + currentLocalAudioTracks.length + getText(language, " เพลง", " tracks")}</small>
                <input
                  ref={localAudioInputRef}
                  className="visually-hidden-file-input"
                  type="file"
                  accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.opus"
                  multiple
                  onChange={(event) => {
                    const files = Array.from(event.currentTarget.files ?? []);
                    event.currentTarget.value = "";
                    void addLocalAudioFiles(files);
                  }}
                />
                <button className="button subtle test-button" onClick={() => localAudioInputRef.current?.click()}>
                  {getText(language, "เลือกไฟล์เพลงจากเครื่อง", "Choose local audio files")}
                </button>
                {currentLocalAudioTracks.length > 0 && (
                  <div className="local-audio-track-list">
                    {currentLocalAudioTracks.map((track, index) => (
                      <div className="local-audio-track" key={track.id}>
                        <span className="local-audio-track-number">{index + 1}</span>
                        <div className="local-audio-track-copy">
                          <strong>{track.name}</strong>
                          <small>{formatFileSize(track.size)}</small>
                        </div>
                        <button className="icon-button local-audio-remove" aria-label={getText(language, "ลบ " + track.name, "Remove " + track.name)} title={getText(language, "ลบไฟล์", "Remove file")} onClick={() => void removeLocalAudioFile(track.id)}>×</button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="local-audio-actions">
                  <button className="button primary test-button" disabled={currentLocalAudioTracks.length === 0 || !preferences.backgroundMusicEnabled} onClick={toggleLocalAudioPlayback}>
                    {getText(language, localAudioPlaying ? "หยุดชั่วคราว" : "เล่นเพลง", localAudioPlaying ? "Pause" : "Play music")}
                  </button>
                  <small>{localAudioMessage ?? getText(language, "ไฟล์เพลงเก็บเฉพาะในเบราว์เซอร์/อุปกรณ์นี้ ไม่ถูกอัปโหลดเข้า GitHub หรือเซิร์ฟเวอร์ และไม่ซิงก์ข้ามเครื่อง", "Audio files stay in this browser/device only. They are not uploaded to GitHub or a server, and do not sync across devices.")}</small>
                </div>
                {currentLocalAudioTracks.find((track) => track.id === localAudioCurrentTrackId) && (
                  <small>{getText(language, "กำลังเลือก: ", "Selected: ") + (currentLocalAudioTracks.find((track) => track.id === localAudioCurrentTrackId)?.name ?? "")}</small>
                )}
              </section>

              <section className="setting-control playlist-link-control">
                <span>{getText(language, "ลิงก์ Playlist ภายนอก", "External playlist link")}</span>
                <input
                  type="url"
                  inputMode="url"
                  placeholder="https://..."
                  value={currentExternalPlaylistUrl}
                  onChange={(event) => savePlaylistLink(event.target.value)}
                />
                <small>{getText(language, "ลิงก์จะเปิดไปยังบริการต้นทางเท่านั้น แอปจะไม่ดึงเสียงจาก Playlist อัตโนมัติ หากต้องการเล่นในแอปให้เลือกไฟล์เสียงจากเครื่อง", "This link opens the original music service. The app does not extract or autoplay playlist audio; upload local audio files to play inside the app.")}</small>
                {safeExternalPlaylistUrl && (
                  <a className="button subtle test-button external-playlist-link" href={safeExternalPlaylistUrl} target="_blank" rel="noopener noreferrer">
                    {getText(language, "เปิด Playlist", "Open playlist")} ↗
                  </a>
                )}
              </section>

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
                    ? getText(language, "เบราว์เซอร์มี Vibration API (ยังต้องมีฮาร์ดแวร์สั่น)", "Vibration API is available (physical vibration hardware is still required).")
                    : getText(language, "อุปกรณ์นี้ไม่รองรับ Vibration API — ระบบจะใช้เอฟเฟกต์ภาพทดแทน", "Vibration API is unavailable here — subtle visual feedback is used instead.")}
                </small>
                <button className="button subtle test-button" disabled={!preferences.hapticsEnabled} onClick={testHaptics}>
                  {getText(language, hapticsSupport.supported ? "ทดลองการสั่น" : "ทดลองเอฟเฟกต์ภาพ", hapticsSupport.supported ? "Test haptics" : "Test visual feedback")}
                </button>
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
            <p className="settings-note">{getText(language, "ไฟล์เพลงที่เลือกจะเก็บใน IndexedDB ของเบราว์เซอร์นี้และเล่นวนได้โดยไม่ส่งขึ้นเซิร์ฟเวอร์หรือ GitHub ส่วนลิงก์ Playlist จะเปิดในบริการต้นทาง", "Selected audio files are stored in this browser's IndexedDB and loop locally without being uploaded. Playlist links open in their original service.")}</p>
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
