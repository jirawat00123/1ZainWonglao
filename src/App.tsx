import { useEffect, useMemo, useState } from "react";
import { GAMES } from "./v3/catalog";
import MusicPlayer from "./components/MusicPlayer";
import RandomWheelGame from "./components/games/RandomWheelGame";
import NeverHaveIeverGame from "./components/games/NeverHaveIeverGame";
import MostLikelyToGame from "./components/games/MostLikelyToGame";
import TruthOrDareGame from "./components/games/TruthOrDareGame";
import KingsCupGame from "./components/games/KingsCupGame";
import DeepTalkGame from "./components/games/DeepTalkGame";
import { drawNextR4Card as selectNextR4Card } from "./v3/games/r4TruthDareEngine";
import type { R4Mode, TruthOrDareInteraction } from "./v3/games/r4TruthDareTypes";
import { shuffleR6Deck, drawR6NextCard } from "./v3/games/r6KingsCupEngine";
import { R6_CONTENT_PACK_VERSION } from "./v3/games/r6KingsCupContent";
import type { KingsCupInteraction, R6FinalRoute, R6Mode } from "./v3/games/r6KingsCupTypes";
import { R7_CATEGORY_CATALOG, R7_CONTENT_PACK_VERSION, R7_CONTEXTS, R7_DEPTHS, R7_DIFFICULTY_DESCRIPTIONS } from "./v3/games/r7DeepTalkTypes";
import type { DeepTalkInteraction, R7Mode } from "./v3/games/r7DeepTalkTypes";
import { drawR7NextRecord, getR7EligibleRecords } from "./v3/games/r7DeepTalkEngine";
import { getR3Categories } from "./v3/games/r3PromptContent";
import { drawNextR3Prompt as selectNextR3Prompt } from "./v3/games/r3PromptEngine";
import type { RandomWheelOutcome } from "./v3/games/randomWheelContent";
import {
  createDefaultGameState,
  type Difficulty,
  type GameId,
  type GameSessionState,
  type Language,
  type PartySessionV3,
  type RandomWheelCategory,
  type RandomWheelMode,
  type RandomWheelTheme,
  type PromptContentMode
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
  triggerHaptic,
  triggerVisualFeedback,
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

function isAdultR3Mode(state: GameSessionState): boolean {
  const interaction = state.interaction;
  return (
    (interaction.kind === "never-have-i-ever" || interaction.kind === "most-likely-to")
    && interaction.mode === "adult"
  );
}

function getText(language: Language, th: string, en: string): string {
  return language === "th" ? th : en;
}

function isAdultTruthOrDareMode(state: GameSessionState): boolean {
  return state.interaction.kind === "truth-or-dare" && state.interaction.mode === "adult";
}

function isAdultKingsCupMode(state: GameSessionState): boolean {
  return state.interaction.kind === "kings-cup" && state.interaction.mode === "adult";
}

function isAdultR7Mode(state: GameSessionState): boolean {
  return state.interaction.kind === "deep-talk-couples" && state.interaction.mode === "adult";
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
  const [adultConsentOpen, setAdultConsentOpen] = useState(false);
  const [adultConsentTarget, setAdultConsentTarget] = useState<GameId | null>(null);
  const [exitConfirmationOpen, setExitConfirmationOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(() => getFullscreenSupport().isStandalone);
  const [isStandalone, setIsStandalone] = useState(() => getFullscreenSupport().isStandalone);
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
        // Always land on Home after opening or refreshing. The saved Session
        // remains intact; the user chooses a game card to Resume or Start fresh.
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
    };
    document.addEventListener("pointerdown", unlockOnInteraction, true);
    document.addEventListener("keydown", unlockOnInteraction, true);
    return () => {
      document.removeEventListener("pointerdown", unlockOnInteraction, true);
      document.removeEventListener("keydown", unlockOnInteraction, true);
    };
  }, []);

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
    const nextInteraction = current.interaction.kind === "random-wheel"
      ? {
          ...current.interaction,
          phase: "idle" as const,
          currentOutcomeId: null,
          currentCategoryId: null,
          rotation: 0,
          spinFromRotation: null,
          spinStartedAt: null,
          spinDurationMs: null,
          revealStartedAt: null
        }
      : current.interaction.kind === "deep-talk-couples"
        ? { ...current.interaction, revealState: "hidden" as const }
        : current.interaction.kind === "kings-cup"
        ? {
            ...current.interaction,
            contentPackVersion: R6_CONTENT_PACK_VERSION,
            phase: "deck-ready" as const,
            deckOrder: [],
            drawnCardIds: [],
            currentCardId: null,
            currentCardSnapshot: null,
            kingCount: 0,
            questionMasterActive: false,
            finalKingPending: false,
            finalRoute: null,
            deckCycle: current.interaction.deckCycle + (current.interaction.deckOrder.length > 0 ? 1 : 0),
            transitionStartedAt: null
          }
        : current.interaction;
    const nextState: GameSessionState = {
      ...current,
      difficulty,
      currentContentId: current.gameId === "random-wheel" || current.gameId === "kings-cup" || current.gameId === "deep-talk-couples" ? null : current.currentContentId,
      currentContentSnapshot: current.gameId === "random-wheel" || current.gameId === "kings-cup" || current.gameId === "deep-talk-couples" ? null : current.currentContentSnapshot,
      usedContentIds: current.gameId === "random-wheel" || current.gameId === "kings-cup" || current.gameId === "deep-talk-couples" ? [] : current.usedContentIds,
      cycleNumber: current.gameId === "random-wheel" || current.gameId === "kings-cup" || current.gameId === "deep-talk-couples"
        ? current.interaction.kind === "kings-cup" ? current.interaction.deckCycle : 1
        : current.cycleNumber,
      contentPackVersion: current.gameId === "deep-talk-couples" ? R7_CONTENT_PACK_VERSION : current.contentPackVersion,
      interaction: nextInteraction,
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

  function hasValidCategorySelection(): boolean {
    if (selectedGameId === "deep-talk-couples") {
      const state = session?.games["deep-talk-couples"];
      if (!state || state.interaction.kind !== "deep-talk-couples" || state.selectedCategories.length === 0) return false;
      const interaction = state.interaction;
      const has18Plus = interaction.mode === "adult" && state.selectedCategories.includes("g9-adult-18-plus");
      if (interaction.mode === "adult" && !state.adultModeAcknowledged) return false;
      if (has18Plus && !interaction.adult18PlusAcknowledged) return false;
      return getR7EligibleRecords({
        mode: interaction.mode, context: interaction.context, difficulty: state.difficulty, depth: interaction.depth,
        selectedCategories: state.selectedCategories, adultModeAcknowledged: state.adultModeAcknowledged,
        adult18PlusAcknowledged: interaction.adult18PlusAcknowledged
      }).length > 0;
    }
    if (selectedGameId === "truth-or-dare") {
      const state = session?.games[selectedGameId];
      if (!state || state.interaction.kind !== "truth-or-dare" || state.interaction.mode === "adult") return true;
      const style = state.interaction.playStyle;
      const requiredPools = style === "truth-only" ? ["truth"] : style === "dare-only" ? ["dare"] : ["truth", "dare"];
      return requiredPools.every((pool) => state.interaction.kind === "truth-or-dare"
        && state.interaction.selectedCategoriesByPool[pool as "truth" | "dare"].length > 0);
    }
    if (selectedGameId !== "never-have-i-ever" && selectedGameId !== "most-likely-to") return true;
    const state = session?.games[selectedGameId];
    if (!state) return true;
    const interaction = state.interaction;
    return !(
      (interaction.kind === "never-have-i-ever" || interaction.kind === "most-likely-to")
      && interaction.mode === "general"
      && state.selectedCategories.length === 0
    );
  }

  function startGame(): void {
    if (!currentGameState) return;
    if (!hasValidCategorySelection()) {
      notify(getText(language, "กรุณาเลือกอย่างน้อย 1 หมวดหมู่ก่อนเริ่มเกม", "Choose at least one category before starting."), "warning");
      return;
    }
    if (
      ((currentGameState.gameId === "never-have-i-ever" || currentGameState.gameId === "most-likely-to")
        && (currentGameState.interaction.kind === "never-have-i-ever" || currentGameState.interaction.kind === "most-likely-to")
        && isAdultR3Mode(currentGameState)
        || currentGameState.gameId === "truth-or-dare" && isAdultTruthOrDareMode(currentGameState)
        || currentGameState.gameId === "kings-cup" && isAdultKingsCupMode(currentGameState)
        || currentGameState.gameId === "deep-talk-couples" && isAdultR7Mode(currentGameState))
      && !currentGameState.adultModeAcknowledged
    ) {
      setAdultConsentTarget(currentGameState.gameId);
      setAdultConsentOpen(true);
      return;
    }
    setRulesOpen(true);
    void playGameSound(currentGameState.gameId, "reveal", preferences);
  }

  function acknowledgeRules(): void {
    if (!session || !selectedGameId) return;
    const current = session.games[selectedGameId];
    if (!current) return;
    const nextInteraction = current.interaction.kind === "kings-cup"
      ? {
          ...current.interaction,
          contentPackVersion: R6_CONTENT_PACK_VERSION,
          phase: "deck-ready" as const,
          deckOrder: shuffleR6Deck(current.interaction.mode, current.difficulty),
          drawnCardIds: [],
          currentCardId: null,
          currentCardSnapshot: null,
          kingCount: 0,
          questionMasterActive: false,
          finalKingPending: false,
          finalRoute: null,
          transitionStartedAt: null
        }
      : current.interaction.kind === "random-wheel"
        ? current.interaction
        : current.interaction;
    const nextState: GameSessionState = {
      ...current,
      contentPackVersion: current.gameId === "kings-cup" ? R6_CONTENT_PACK_VERSION : current.contentPackVersion,
      status: "playing",
      currentContentId: current.gameId === "kings-cup" ? null : current.currentContentId,
      currentContentSnapshot: current.gameId === "kings-cup" ? null : current.currentContentSnapshot,
      usedContentIds: current.gameId === "kings-cup" ? [] : current.usedContentIds,
      cycleNumber: current.interaction.kind === "kings-cup" ? nextInteraction.kind === "kings-cup" ? nextInteraction.deckCycle : 1 : current.cycleNumber,
      interaction: nextInteraction,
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
    const saved = session.games[selectedGameId];
    if (
      ((selectedGameId === "never-have-i-ever" || selectedGameId === "most-likely-to")
        && (saved.interaction.kind === "never-have-i-ever" || saved.interaction.kind === "most-likely-to")
        && saved.interaction.mode === "adult"
        || selectedGameId === "truth-or-dare" && isAdultTruthOrDareMode(saved)
        || selectedGameId === "kings-cup" && isAdultKingsCupMode(saved)
        || selectedGameId === "deep-talk-couples" && isAdultR7Mode(saved))
      && !saved.adultModeAcknowledged
    ) {
      setAdultConsentTarget(selectedGameId);
      setAdultConsentOpen(true);
      return;
    }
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

  function handleRandomWheelSpinStart(): void {
    void playGameSound("random-wheel", "enter", preferences);
  }

  function recordRandomWheelResult(
    outcome: RandomWheelOutcome,
    category: RandomWheelCategory,
    fromRotation: number,
    targetRotation: number,
    spinStartedAt: string,
    spinDurationMs: number
  ): void {
    if (!session || selectedGameId !== "random-wheel") return;
    const current = session.games["random-wheel"];
    if (!current || current.interaction.kind !== "random-wheel") return;

    const nextState: GameSessionState = {
      ...current,
      currentContentId: outcome.id,
      currentContentSnapshot: outcome.prompt,
      usedContentIds: [],
      cycleNumber: 1,
      interaction: {
        ...current.interaction,
        phase: "spinning",
        currentOutcomeId: outcome.id,
        currentCategoryId: category,
        spinFromRotation: fromRotation,
        rotation: targetRotation,
        spinStartedAt,
        spinDurationMs,
        revealStartedAt: null
      },
      updatedAt: new Date().toISOString()
    };
    commitSession({
      ...session,
      activeGameId: "random-wheel",
      games: { ...session.games, "random-wheel": nextState }
    });
  }

  function recordRandomWheelAcceleration(
    fromRotation: number,
    targetRotation: number,
    spinStartedAt: string,
    spinDurationMs: number
  ): void {
    if (!session || selectedGameId !== "random-wheel") return;
    const current = session.games["random-wheel"];
    if (!current || current.interaction.kind !== "random-wheel" || current.interaction.phase !== "spinning") return;
    const nextState: GameSessionState = {
      ...current,
      interaction: {
        ...current.interaction,
        spinFromRotation: fromRotation,
        rotation: targetRotation,
        spinStartedAt,
        spinDurationMs
      },
      updatedAt: new Date().toISOString()
    };
    commitSession({
      ...session,
      activeGameId: "random-wheel",
      games: { ...session.games, "random-wheel": nextState }
    });
  }

  function handleRandomWheelSpinStop(): void {
    if (session && selectedGameId === "random-wheel") {
      const current = session.games["random-wheel"];
      if (current?.interaction.kind === "random-wheel") {
        const nextState: GameSessionState = {
          ...current,
          interaction: {
            ...current.interaction,
            phase: "revealing",
            revealStartedAt: new Date().toISOString()
          },
          updatedAt: new Date().toISOString()
        };
        commitSession({
          ...session,
          activeGameId: "random-wheel",
          games: { ...session.games, "random-wheel": nextState }
        });
      }
    }
    void playGameSound("random-wheel", "success", preferences);
    if (preferences.hapticsEnabled) {
      if (hapticsSupport.supported) triggerHaptic([24, 40, 32]);
      triggerVisualFeedback();
    }
  }

  function handleRandomWheelReveal(): void {
    if (!session || selectedGameId !== "random-wheel") return;
    const current = session.games["random-wheel"];
    if (!current || current.interaction.kind !== "random-wheel") return;
    const nextState: GameSessionState = {
      ...current,
      interaction: { ...current.interaction, phase: "result" },
      updatedAt: new Date().toISOString()
    };
    commitSession({
      ...session,
      activeGameId: "random-wheel",
      games: { ...session.games, "random-wheel": nextState }
    });
  }

  function updateRandomWheelSetup(
    patch: Partial<Pick<Extract<GameSessionState["interaction"], { kind: "random-wheel" }>, "mode" | "wheelTheme">>
  ): void {
    if (!session || selectedGameId !== "random-wheel") return;
    const current = session.games["random-wheel"];
    if (!current || current.interaction.kind !== "random-wheel") return;
    const nextState: GameSessionState = {
      ...current,
      interaction: { ...current.interaction, ...patch },
      updatedAt: new Date().toISOString()
    };
    commitSession({
      ...session,
      games: { ...session.games, "random-wheel": nextState }
    });
  }

  function requestRandomWheelMode(mode: RandomWheelMode): void {
    if (mode === "adult") {
      const current = session?.games["random-wheel"];
      if (current?.interaction.kind === "random-wheel" && current.interaction.mode === "adult") return;
      setAdultConsentTarget("random-wheel");
      setAdultConsentOpen(true);
      return;
    }
    updateRandomWheelSetup({ mode: "general" });
  }

  function updateR3Setup(patch: {
    mode?: PromptContentMode;
    selectedCategories?: string[];
    adultModeAcknowledged?: boolean;
  }): void {
    if (!session || !selectedGameId) return;
    if (selectedGameId !== "never-have-i-ever" && selectedGameId !== "most-likely-to") return;
    const current = session.games[selectedGameId];
    if (!current || (current.interaction.kind !== "never-have-i-ever" && current.interaction.kind !== "most-likely-to")) return;
    const nextInteraction = patch.mode
      ? { ...current.interaction, mode: patch.mode }
      : current.interaction;
    const nextState: GameSessionState = {
      ...current,
      selectedCategories: patch.selectedCategories ?? current.selectedCategories,
      adultModeAcknowledged: patch.adultModeAcknowledged ?? current.adultModeAcknowledged,
      interaction: nextInteraction,
      updatedAt: new Date().toISOString()
    };
    commitSession({
      ...session,
      games: { ...session.games, [selectedGameId]: nextState }
    });
  }

  function requestR3PromptMode(mode: PromptContentMode): void {
    if (!selectedGameId || (selectedGameId !== "never-have-i-ever" && selectedGameId !== "most-likely-to")) return;
    const current = session?.games[selectedGameId];
    if (!current || (current.interaction.kind !== "never-have-i-ever" && current.interaction.kind !== "most-likely-to")) return;
    if (mode === "adult" && !current.adultModeAcknowledged) {
      setAdultConsentTarget(selectedGameId);
      setAdultConsentOpen(true);
      return;
    }
    updateR3Setup({ mode });
  }

  function confirmAdultRandomWheelMode(): void {
    if (adultConsentTarget === "random-wheel") {
      updateRandomWheelSetup({ mode: "adult" });
    } else if (adultConsentTarget === "never-have-i-ever" || adultConsentTarget === "most-likely-to") {
      updateR3Setup({ mode: "adult", adultModeAcknowledged: true });
    } else if (adultConsentTarget === "truth-or-dare") {
      updateR4Setup({ mode: "adult", adultModeAcknowledged: true });
    } else if (adultConsentTarget === "kings-cup") {
      updateR6Setup({ mode: "adult", adultModeAcknowledged: true });
    } else if (adultConsentTarget === "deep-talk-couples") {
      updateR7Setup({ mode: "adult", adultModeAcknowledged: true, selectedCategories: R7_CATEGORY_CATALOG.adult.filter((item) => item.id !== "g9-adult-18-plus").map((item) => item.id) });
    }
    setAdultConsentOpen(false);
    setAdultConsentTarget(null);
  }

  function updateR4Setup(patch: Partial<TruthOrDareInteraction> & { adultModeAcknowledged?: boolean }): void {
    if (!session || selectedGameId !== "truth-or-dare") return;
    const current = session.games["truth-or-dare"];
    if (!current || current.interaction.kind !== "truth-or-dare") return;
    const { adultModeAcknowledged, ...interactionPatch } = patch;
    const patchKeys = Object.keys(interactionPatch);
    const isSafetyAcknowledgementOnly = adultModeAcknowledged === true
      && (patchKeys.length === 0 || patchKeys.length === 1 && interactionPatch.mode === current.interaction.mode);
    if (current.status === "playing" && !isSafetyAcknowledgementOnly) return;
    const nextState: GameSessionState = {
      ...current,
      adultModeAcknowledged: patch.mode === "general"
        ? false
        : adultModeAcknowledged ?? current.adultModeAcknowledged,
      interaction: { ...current.interaction, ...interactionPatch },
      updatedAt: new Date().toISOString()
    };
    commitSession({ ...session, games: { ...session.games, "truth-or-dare": nextState } });
  }

  function requestR4Mode(mode: R4Mode): void {
    if (mode === "adult") {
      const current = session?.games["truth-or-dare"];
      if (current?.interaction.kind === "truth-or-dare" && current.interaction.mode === "adult") return;
      if (current?.adultModeAcknowledged) {
        updateR4Setup({ mode: "adult" });
        return;
      }
      setAdultConsentTarget("truth-or-dare");
      setAdultConsentOpen(true);
      return;
    }
    updateR4Setup({ mode: "general" });
  }

  function updateR6Setup(patch: Partial<KingsCupInteraction> & { adultModeAcknowledged?: boolean }): void {
    if (!session || selectedGameId !== "kings-cup") return;
    const current = session.games["kings-cup"];
    if (!current || current.interaction.kind !== "kings-cup") return;
    const { adultModeAcknowledged, ...interactionPatch } = patch;
    if (current.status === "playing" && adultModeAcknowledged !== true) return;
    const modeChanged = interactionPatch.mode !== undefined && interactionPatch.mode !== current.interaction.mode;
    const nextInteraction: KingsCupInteraction = {
      ...current.interaction,
      ...interactionPatch,
      contentPackVersion: R6_CONTENT_PACK_VERSION,
      ...(modeChanged ? {
        phase: "deck-ready",
        deckOrder: [],
        drawnCardIds: [],
        currentCardId: null,
        currentCardSnapshot: null,
        kingCount: 0,
        questionMasterActive: false,
        finalKingPending: false,
        finalRoute: null,
        transitionStartedAt: null
      } : {})
    };
    const nextState: GameSessionState = {
      ...current,
      contentPackVersion: R6_CONTENT_PACK_VERSION,
      adultModeAcknowledged: interactionPatch.mode === "general"
        ? false
        : adultModeAcknowledged ?? current.adultModeAcknowledged,
      currentContentId: modeChanged ? null : current.currentContentId,
      currentContentSnapshot: modeChanged ? null : current.currentContentSnapshot,
      usedContentIds: modeChanged ? [] : current.usedContentIds,
      interaction: nextInteraction,
      updatedAt: new Date().toISOString()
    };
    commitSession({ ...session, games: { ...session.games, "kings-cup": nextState } });
  }

  function requestR6Mode(mode: R6Mode): void {
    const current = session?.games["kings-cup"];
    if (!current || current.interaction.kind !== "kings-cup") return;
    if (mode === "adult") {
      if (current.interaction.mode === "adult" && current.adultModeAcknowledged) return;
      if (current.adultModeAcknowledged) {
        updateR6Setup({ mode: "adult" });
        return;
      }
      setAdultConsentTarget("kings-cup");
      setAdultConsentOpen(true);
      return;
    }
    updateR6Setup({ mode: "general" });
  }


  function updateR7Setup(patch: Partial<DeepTalkInteraction> & { selectedCategories?: string[]; adultModeAcknowledged?: boolean }): void {
    if (!session || selectedGameId !== "deep-talk-couples") return;
    const current = session.games["deep-talk-couples"];
    if (!current || current.interaction.kind !== "deep-talk-couples") return;
    const { selectedCategories, adultModeAcknowledged, ...interactionPatch } = patch;
    if (current.status === "playing" && adultModeAcknowledged !== true) return;
    const modeChanged = interactionPatch.mode !== undefined && interactionPatch.mode !== current.interaction.mode;
    const nextCategories = selectedCategories ?? (modeChanged
      ? R7_CATEGORY_CATALOG[interactionPatch.mode as R7Mode]
          .filter((item) => interactionPatch.mode !== "adult" || item.id !== "g9-adult-18-plus")
          .map((item) => item.id)
      : current.selectedCategories);
    const nextInteraction: DeepTalkInteraction = {
      ...current.interaction,
      ...interactionPatch,
      revealState: modeChanged ? "hidden" : current.interaction.revealState,
      adult18PlusAcknowledged: modeChanged || selectedCategories?.includes("g9-adult-18-plus") === false
        ? false
        : interactionPatch.adult18PlusAcknowledged ?? current.interaction.adult18PlusAcknowledged
    };
    const nextState: GameSessionState = {
      ...current,
      contentPackVersion: R7_CONTENT_PACK_VERSION,
      selectedCategories: nextCategories,
      adultModeAcknowledged: interactionPatch.mode === "general" ? false : adultModeAcknowledged ?? current.adultModeAcknowledged,
      interaction: nextInteraction,
      updatedAt: new Date().toISOString()
    };
    commitSession({ ...session, games: { ...session.games, "deep-talk-couples": nextState } });
  }

  function requestR7Mode(mode: R7Mode): void {
    const current = session?.games["deep-talk-couples"];
    if (!current || current.interaction.kind !== "deep-talk-couples") return;
    if (mode === "adult") {
      if (current.interaction.mode === "adult" && current.adultModeAcknowledged) return;
      if (current.adultModeAcknowledged) {
        updateR7Setup({ mode: "adult" });
        return;
      }
      setAdultConsentTarget("deep-talk-couples");
      setAdultConsentOpen(true);
      return;
    }
    updateR7Setup({
      mode: "general",
      selectedCategories: R7_CATEGORY_CATALOG.general.map((item) => item.id),
      adult18PlusAcknowledged: false
    });
  }

  function drawNextG9Prompt(): void {
    if (!session || selectedGameId !== "deep-talk-couples") return;
    const current = session.games["deep-talk-couples"];
    if (!current || current.interaction.kind !== "deep-talk-couples" || current.status !== "playing") return;
    if (current.interaction.mode === "adult" && !current.adultModeAcknowledged) {
      setAdultConsentTarget("deep-talk-couples");
      setAdultConsentOpen(true);
      return;
    }
    const result = drawR7NextRecord({
      mode: current.interaction.mode,
      context: current.interaction.context,
      difficulty: current.difficulty,
      depth: current.interaction.depth,
      selectedCategories: current.selectedCategories,
      adultModeAcknowledged: current.adultModeAcknowledged,
      adult18PlusAcknowledged: current.interaction.adult18PlusAcknowledged
    }, current.usedContentIds);
    const now = new Date().toISOString();
    if (result.kind === "exhausted") {
      const nextState: GameSessionState = {
        ...current,
        interaction: { ...current.interaction, revealState: "pool-exhausted" },
        updatedAt: now
      };
      commitSession({ ...session, games: { ...session.games, "deep-talk-couples": nextState } });
      void playGameSound("deep-talk-couples", "warning", preferences);
      return;
    }
    const nextState: GameSessionState = {
      ...current,
      contentPackVersion: R7_CONTENT_PACK_VERSION,
      currentContentId: result.record.id,
      currentContentSnapshot: result.record.text,
      usedContentIds: [...current.usedContentIds, result.record.id],
      interaction: { ...current.interaction, revealState: "revealed" },
      updatedAt: now
    };
    commitSession({ ...session, activeGameId: "deep-talk-couples", games: { ...session.games, "deep-talk-couples": nextState } });
    void playGameSound("deep-talk-couples", "reveal", preferences);
    if (preferences.hapticsEnabled) {
      if (hapticsSupport.supported) triggerHaptic(18);
      triggerVisualFeedback();
    }
  }

  function restartG9Cycle(): void {
    if (!session || selectedGameId !== "deep-talk-couples") return;
    const current = session.games["deep-talk-couples"];
    if (!current || current.interaction.kind !== "deep-talk-couples" || current.status !== "playing") return;
    const nextState: GameSessionState = {
      ...current,
      currentContentId: null,
      currentContentSnapshot: null,
      usedContentIds: [],
      cycleNumber: current.cycleNumber + 1,
      interaction: { ...current.interaction, revealState: "hidden" },
      updatedAt: new Date().toISOString()
    };
    commitSession({ ...session, games: { ...session.games, "deep-talk-couples": nextState } });
  }

  function drawNextG8Card(): void {
    if (!session || selectedGameId !== "kings-cup") return;
    const current = session.games["kings-cup"];
    if (!current || current.interaction.kind !== "kings-cup" || current.status !== "playing") return;
    if (current.interaction.mode === "adult" && !current.adultModeAcknowledged) {
      setAdultConsentTarget("kings-cup");
      setAdultConsentOpen(true);
      return;
    }
    if (current.interaction.phase !== "deck-ready" && current.interaction.phase !== "card-revealed") return;

    const result = drawR6NextCard(current.interaction.deckOrder, current.interaction.drawnCardIds);
    if (!result) {
      notify(getText(language, "สำรับนี้ไม่อยู่ในสถานะที่ถูกต้อง กรุณาเริ่มเกมใหม่", "This deck is in an invalid state. Please start a new game."), "warning");
      return;
    }
    const now = new Date().toISOString();
    const nextInteraction: KingsCupInteraction = {
      ...current.interaction,
      phase: "revealing",
      drawnCardIds: result.drawnCardIds,
      currentCardId: result.card.cardId,
      currentCardSnapshot: result.card,
      kingCount: result.kingCount,
      questionMasterActive: result.questionMasterActive,
      finalKingPending: result.finalKing,
      finalRoute: null,
      transitionStartedAt: now
    };
    const nextState: GameSessionState = {
      ...current,
      contentPackVersion: R6_CONTENT_PACK_VERSION,
      currentContentId: result.card.cardId,
      currentContentSnapshot: result.card.instruction,
      usedContentIds: [...current.usedContentIds, result.card.cardId],
      cycleNumber: current.interaction.deckCycle,
      interaction: nextInteraction,
      updatedAt: now
    };
    // Persist the consumed card and current snapshot before allowing another draw.
    commitSession({ ...session, activeGameId: "kings-cup", games: { ...session.games, "kings-cup": nextState } });
    void playGameSound("kings-cup", "reveal", preferences);
    if (preferences.hapticsEnabled) {
      if (hapticsSupport.supported) triggerHaptic(24);
      triggerVisualFeedback();
    }
  }

  function completeG8Reveal(): void {
    if (!session || selectedGameId !== "kings-cup") return;
    const current = session.games["kings-cup"];
    if (!current || current.interaction.kind !== "kings-cup" || current.interaction.phase !== "revealing") return;
    const phase = current.interaction.finalKingPending ? "final-king" : "card-revealed";
    const nextState: GameSessionState = {
      ...current,
      interaction: { ...current.interaction, phase, transitionStartedAt: null },
      updatedAt: new Date().toISOString()
    };
    commitSession({ ...session, games: { ...session.games, "kings-cup": nextState } });
    void playGameSound("kings-cup", current.interaction.finalKingPending ? "success" : "action", preferences);
  }

  function selectG8FinalRoute(route: R6FinalRoute): void {
    if (!session || selectedGameId !== "kings-cup") return;
    const current = session.games["kings-cup"];
    if (!current || current.interaction.kind !== "kings-cup" || current.interaction.phase !== "final-king") return;
    const nextState: GameSessionState = {
      ...current,
      interaction: { ...current.interaction, phase: "deck-complete", finalKingPending: false, finalRoute: route },
      updatedAt: new Date().toISOString()
    };
    commitSession({ ...session, games: { ...session.games, "kings-cup": nextState } });
    void playGameSound("kings-cup", "success", preferences);
  }

  function drawNextG4Card(): void {
    if (!session || selectedGameId !== "truth-or-dare") return;
    const current = session.games["truth-or-dare"];
    if (!current || current.interaction.kind !== "truth-or-dare" || current.status !== "playing") return;
    if (current.interaction.mode === "adult" && !current.adultModeAcknowledged) {
      setAdultConsentTarget("truth-or-dare");
      setAdultConsentOpen(true);
      return;
    }

    const result = selectNextR4Card({
      mode: current.interaction.mode,
      difficulty: current.difficulty,
      playStyle: current.interaction.playStyle,
      selectedCategoriesByPool: current.interaction.selectedCategoriesByPool,
      usedContentByPool: current.usedContentByPool,
      mixContinuation: current.interaction.mixContinuation
    });
    const now = new Date().toISOString();

    if (result.kind === "exhausted") {
      const nextState: GameSessionState = {
        ...current,
        interaction: {
          ...current.interaction,
          phase: "pool-exhausted",
          activePool: null,
          exhaustedPools: result.exhaustedPools,
          remainingPool: result.remainingPool,
          revealStartedAt: null
        },
        updatedAt: now
      };
      commitSession({ ...session, games: { ...session.games, "truth-or-dare": nextState } });
      void playGameSound("truth-or-dare", "warning", preferences);
      return;
    }

    const nextState: GameSessionState = {
      ...current,
      currentContentId: result.card.id,
      currentContentSnapshot: result.card.prompt,
      usedContentByPool: {
        ...current.usedContentByPool,
        [result.pool]: [...current.usedContentByPool[result.pool], result.card.id]
      },
      interaction: {
        ...current.interaction,
        phase: "revealing",
        activePool: result.pool,
        exhaustedPools: [],
        remainingPool: null,
        currentCardSnapshot: result.card,
        revealStartedAt: now
      },
      updatedAt: now
    };
    commitSession({ ...session, activeGameId: "truth-or-dare", games: { ...session.games, "truth-or-dare": nextState } });
    void playGameSound("truth-or-dare", "reveal", preferences);
    if (preferences.hapticsEnabled) {
      if (hapticsSupport.supported) triggerHaptic(22);
      triggerVisualFeedback();
    }
  }

  function completeG4CardFlip(): void {
    if (!session || selectedGameId !== "truth-or-dare") return;
    const current = session.games["truth-or-dare"];
    if (!current || current.interaction.kind !== "truth-or-dare" || current.interaction.phase !== "revealing") return;
    const nextState: GameSessionState = {
      ...current,
      interaction: { ...current.interaction, phase: "displayed", revealStartedAt: null },
      updatedAt: new Date().toISOString()
    };
    commitSession({ ...session, games: { ...session.games, "truth-or-dare": nextState } });
  }

  function handleG4ExhaustionAction(action: "restart-truth" | "restart-dare" | "continue-truth" | "continue-dare" | "exit"): void {
    if (action === "exit") {
      exitCurrentGame();
      return;
    }
    if (!session || selectedGameId !== "truth-or-dare") return;
    const current = session.games["truth-or-dare"];
    if (!current || current.interaction.kind !== "truth-or-dare" || current.interaction.phase !== "pool-exhausted") return;

    const restartPool = action === "restart-truth" ? "truth" : action === "restart-dare" ? "dare" : null;
    const continuation = action === "continue-truth" ? "truth-only" : action === "continue-dare" ? "dare-only" : null;
    const nextUsed = restartPool
      ? { ...current.usedContentByPool, [restartPool]: [] }
      : current.usedContentByPool;
    const nextInteraction: TruthOrDareInteraction = {
      ...current.interaction,
      phase: "ready",
      activePool: null,
      exhaustedPools: [],
      remainingPool: null,
      mixContinuation: current.interaction.playStyle === "random-mix"
        ? continuation ?? "balanced"
        : null,
      truthCycle: restartPool === "truth" ? current.interaction.truthCycle + 1 : current.interaction.truthCycle,
      dareCycle: restartPool === "dare" ? current.interaction.dareCycle + 1 : current.interaction.dareCycle,
      currentCardSnapshot: null,
      revealStartedAt: null
    };
    const nextState: GameSessionState = {
      ...current,
      currentContentId: null,
      currentContentSnapshot: null,
      usedContentByPool: nextUsed,
      interaction: nextInteraction,
      updatedAt: new Date().toISOString()
    };
    commitSession({ ...session, games: { ...session.games, "truth-or-dare": nextState } });
  }

  function toggleR3Category(categoryId: string): void {
    if (!selectedGameId || (selectedGameId !== "never-have-i-ever" && selectedGameId !== "most-likely-to")) return;
    const current = session?.games[selectedGameId];
    if (!current) return;
    if (
      (current.interaction.kind !== "never-have-i-ever" && current.interaction.kind !== "most-likely-to")
      || current.interaction.mode === "adult"
    ) return;
    const next = current.selectedCategories.includes(categoryId)
      ? current.selectedCategories.filter((value) => value !== categoryId)
      : [...current.selectedCategories, categoryId];
    if (next.length === 0) {
      notify(getText(language, "ต้องเลือกอย่างน้อย 1 หมวด", "Choose at least one category."), "warning");
      return;
    }
    updateR3Setup({ selectedCategories: next });
  }

  function selectAllR3Categories(): void {
    if (!selectedGameId || (selectedGameId !== "never-have-i-ever" && selectedGameId !== "most-likely-to")) return;
    const current = session?.games[selectedGameId];
    if (!current || (current.interaction.kind !== "never-have-i-ever" && current.interaction.kind !== "most-likely-to")) return;
    if (current.interaction.mode === "adult") return;
    const categoryIds = getR3Categories(selectedGameId, "general").map((category) => category.id);
    const allSelected = categoryIds.every((categoryId) => current.selectedCategories.includes(categoryId));
    updateR3Setup({ selectedCategories: allSelected ? [] : categoryIds });
  }

  function buildNextR3Session(
    baseSession: PartySessionV3,
    gameId: "never-have-i-ever" | "most-likely-to",
    resetCycle = false
  ): PartySessionV3 | null {
    const current = baseSession.games[gameId];
    if (!current || (current.interaction.kind !== "never-have-i-ever" && current.interaction.kind !== "most-likely-to")) return null;
    const usedIds = resetCycle ? [] : current.usedContentIds;
    const selected = selectNextR3Prompt(
      gameId,
      current.interaction.mode,
      current.difficulty,
      current.selectedCategories,
      usedIds
    );
    if (!selected) return null;
    const now = new Date().toISOString();
    const interaction = current.interaction.kind === "never-have-i-ever"
      ? { ...current.interaction, phase: "transitioning" as const, transitionStartedAt: now }
      : { ...current.interaction, phase: "entering" as const, countdownValue: null, promptStartedAt: now, phaseStartedAt: now };
    const nextState: GameSessionState = {
      ...current,
      currentContentId: selected.id,
      currentContentSnapshot: selected.text,
      usedContentIds: [...usedIds, selected.id],
      cycleNumber: resetCycle ? current.cycleNumber + 1 : current.cycleNumber,
      interaction,
      updatedAt: now
    };
    return {
      ...baseSession,
      activeGameId: gameId,
      games: { ...baseSession.games, [gameId]: nextState }
    };
  }

  function drawNextR3Prompt(): boolean {
    if (!session || (selectedGameId !== "never-have-i-ever" && selectedGameId !== "most-likely-to")) return false;
    const next = buildNextR3Session(session, selectedGameId);
    if (!next) return false;
    commitSession(next);
    return true;
  }

  function restartR3CycleAndDraw(): boolean {
    if (!session || (selectedGameId !== "never-have-i-ever" && selectedGameId !== "most-likely-to")) return false;
    const next = buildNextR3Session(session, selectedGameId, true);
    if (!next) return false;
    commitSession(next);
    return true;
  }

  function completeG2CardTransition(): void {
    if (!session || selectedGameId !== "never-have-i-ever") return;
    const current = session.games["never-have-i-ever"];
    if (!current || current.interaction.kind !== "never-have-i-ever" || current.interaction.phase !== "transitioning") return;
    const nextState: GameSessionState = {
      ...current,
      interaction: { ...current.interaction, phase: "displayed", transitionStartedAt: null },
      updatedAt: new Date().toISOString()
    };
    commitSession({ ...session, games: { ...session.games, "never-have-i-ever": nextState } });
  }

  function completeG3Entry(): void {
    if (!session || selectedGameId !== "most-likely-to") return;
    const current = session.games["most-likely-to"];
    if (!current || current.interaction.kind !== "most-likely-to" || current.interaction.phase !== "entering") return;
    const now = new Date().toISOString();
    const nextState: GameSessionState = {
      ...current,
      interaction: { ...current.interaction, phase: "reading", countdownValue: null, phaseStartedAt: now },
      updatedAt: now
    };
    commitSession({ ...session, games: { ...session.games, "most-likely-to": nextState } });
  }

  function updateG3TimedPhase(
    phase: "reading" | "countdown" | "point",
    countdownValue: 3 | 2 | 1 | null,
    phaseStartedAt: string | null
  ): void {
    if (!session || selectedGameId !== "most-likely-to") return;
    const current = session.games["most-likely-to"];
    if (!current || current.interaction.kind !== "most-likely-to") return;
    const nextState: GameSessionState = {
      ...current,
      interaction: { ...current.interaction, phase, countdownValue, phaseStartedAt },
      updatedAt: new Date().toISOString()
    };
    commitSession({ ...session, games: { ...session.games, "most-likely-to": nextState } });
  }

  function changeRandomWheelTheme(theme: RandomWheelTheme): void {
    updateRandomWheelSetup({ wheelTheme: theme });
  }

  function exitCurrentGame(): void {
    setExitConfirmationOpen(false);
    setPage("home");
    setSelectedGameId(null);
    setResumeChoice(false);
    setRulesOpen(false);
  }

  function requestExitCurrentGame(): void {
    if (selectedGameId === "random-wheel" && currentGameState?.status === "playing") {
      setExitConfirmationOpen(true);
      return;
    }
    exitCurrentGame();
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
      setAdultConsentOpen(false);
      setAdultConsentTarget(null);
      setExitConfirmationOpen(false);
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
    () => session ? GAMES.filter((game) => Boolean(session.games[game.id])).length : 0,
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
        <button className="brand-button" onClick={() => { if (page === "game") requestExitCurrentGame(); else setResumeChoice(false); }} aria-label="1ZainWonglao Home">
          <span className="brand-mark">1Z</span>
          <span className="brand-copy">
            <strong>1ZainWonglao</strong>
            <small>ONE DEVICE · ONE PARTY</small>
          </span>
        </button>
        <div className="topbar-actions">
          {page === "game" && (
            <button className="button subtle" onClick={requestExitCurrentGame}>
              <span aria-hidden="true">⌂</span> {getText(language, "หน้าแรก", "Home")}
            </button>
          )}
          {page === "home" && (
            <>
              <button
                className="button secondary fullscreen-control topbar-fullscreen-control"
                onClick={() => void toggleFullscreen()}
                disabled={isStandalone}
                title={isStandalone ? getText(language, "เปิดอยู่ใน Standalone Mode แล้ว", "Already running in Standalone Mode") : fullscreenSupport.available ? getText(language, "เต็มหน้าจอ", "Full Screen") : fullscreenSupport.isIOS ? getText(language, "บน iPhone ใช้ Add to Home Screen เพื่อเปิดแบบ Standalone", "Use Add to Home Screen on iPhone for Standalone display") : getText(language, "เบราว์เซอร์นี้ไม่รองรับ Full Screen", "Fullscreen is not supported")}
              >
                {isStandalone ? "✓" : isFullscreen ? "⤢" : "⛶"} {getText(language, isStandalone ? "Standalone Mode" : "เต็มหน้าจอ", isStandalone ? "Standalone Mode" : "Full Screen")}
              </button>
              <button className="icon-button" onClick={() => setSettingsOpen(true)} title={getText(language, "การตั้งค่า", "Settings")} aria-label={getText(language, "การตั้งค่า", "Settings")}>
                ⚙
              </button>
            </>
          )}
        </div>
      </header>

      <MusicPlayer language={language} />

      {fullscreenSupport.isIOS && !fullscreenSupport.isStandalone && (
        <aside className="install-notice" role="note">
          <strong>{getText(language, "ต้องการเปิดเต็มพื้นที่หน้าจอบน iPhone?", "Want an app-like full-screen view on iPhone?")}</strong>
          <p>{getText(language, "กด Share → Add to Home Screen แล้วเปิด 1ZainWonglao จากไอคอนบนหน้าจอหลัก", "Tap Share → Add to Home Screen, then launch 1ZainWonglao from its Home Screen icon.")}</p>
          <small>{getText(language, "ข้อควรระวัง: ข้อมูล Party Session ใน Safari อาจไม่ปรากฏในแอปที่ติดตั้ง เพราะพื้นที่จัดเก็บอาจแยกจากกัน ส่วนไฟล์เพลงใน Music Player เป็นข้อมูลชั่วคราว ต้องเลือกใหม่หลังรีเฟรชหน้าเว็บ", "Note: Safari and the installed app may use separate local storage, so a Party Session saved in Safari may not appear in the installed app. Music Player files are temporary and must be selected again after a page refresh.")}</small>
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
            <button className="back-link" onClick={requestExitCurrentGame}>← {getText(language, "กลับหน้ารวมเกม", "Back to games")}</button>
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
            ) : currentGame.id === "truth-or-dare" && currentGameState.interaction.kind === "truth-or-dare" ? (
              <TruthOrDareGame
                language={language}
                difficulty={currentGameState.difficulty}
                interaction={currentGameState.interaction}
                adultModeAcknowledged={currentGameState.adultModeAcknowledged}
                isPlaying={currentGameState.status === "playing"}
                onModeRequest={requestR4Mode}
                onDifficultyChange={changeGameDifficulty}
                onInteractionChange={(patch) => updateR4Setup(patch)}
                onStart={startGame}
                onDrawNext={drawNextG4Card}
                onFlipComplete={completeG4CardFlip}
                onExhaustionAction={handleG4ExhaustionAction}
              />
            ) : currentGame.id === "deep-talk-couples" && currentGameState.interaction.kind === "deep-talk-couples" && currentGameState.status === "setup" ? (
              <DeepTalkGame
                language={language}
                difficulty={currentGameState.difficulty}
                interaction={currentGameState.interaction}
                selectedCategories={currentGameState.selectedCategories}
                adultModeAcknowledged={currentGameState.adultModeAcknowledged}
                currentContentId={currentGameState.currentContentId}
                currentContentSnapshot={currentGameState.currentContentSnapshot}
                usedContentIds={currentGameState.usedContentIds}
                cycleNumber={currentGameState.cycleNumber}
                isPlaying={false}
                onModeRequest={requestR7Mode}
                onContextChange={(context) => updateR7Setup({ context })}
                onDifficultyChange={changeGameDifficulty}
                onDepthChange={(depth) => updateR7Setup({ depth })}
                onCategoriesChange={(selectedCategories) => updateR7Setup({ selectedCategories, adult18PlusAcknowledged: selectedCategories.includes("g9-adult-18-plus") })}
                onStart={startGame}
                onDrawNext={drawNextG9Prompt}
                onRestartCycle={restartG9Cycle}
                onExit={requestExitCurrentGame}
              />
            ) : currentGameState.status === "setup" ? (
              <div className="game-settings-card">
                {currentGame.id !== "kings-cup" && (
                  <>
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
                  </>
                )}
                {currentGame.id === "kings-cup" && currentGameState.interaction.kind === "kings-cup" && (
                  <KingsCupGame
                    language={language}
                    difficulty={currentGameState.difficulty}
                    interaction={currentGameState.interaction}
                    adultModeAcknowledged={currentGameState.adultModeAcknowledged}
                    isPlaying={false}
                    onModeRequest={requestR6Mode}
                    onDifficultyChange={changeGameDifficulty}
                    onStart={startGame}
                    onDrawNext={drawNextG8Card}
                    onRevealComplete={completeG8Reveal}
                    onFinalRoute={selectG8FinalRoute}
                    onExit={requestExitCurrentGame}
                  />
                )}
                {currentGame.id === "random-wheel" && currentGameState.interaction.kind === "random-wheel" && (
                  <div className="random-wheel-setup-controls">
                    <div className="wheel-mode-picker" role="group" aria-label={getText(language, "เลือกโหมดเนื้อหา", "Choose content mode")}>
                      <button
                        type="button"
                        className={`wheel-mode-option ${currentGameState.interaction.mode === "general" ? "selected" : ""}`}
                        aria-pressed={currentGameState.interaction.mode === "general"}
                        onClick={() => requestRandomWheelMode("general")}
                      >
                        <strong>{getText(language, "General", "General")}</strong>
                        <small>{getText(language, "เนื้อหาทั่วไป", "General content")}</small>
                      </button>
                      <button
                        type="button"
                        className={`wheel-mode-option ${isAdultR3Mode(currentGameState) ? "selected" : ""}`}
                        aria-pressed={isAdultR3Mode(currentGameState)}
                        onClick={() => requestRandomWheelMode("adult")}
                      >
                        <strong>Adult · 20+</strong>
                        <small>{getText(language, "เนื้อหาสำหรับผู้ใหญ่ แยกจาก General", "Separate adult content pool")}</small>
                      </button>
                    </div>
                    <div className="wheel-theme-picker">
                      <strong>{getText(language, "เลือกรูปแบบวงล้อ", "Choose a wheel style")}</strong>
                      <div className="wheel-theme-options" role="group" aria-label={getText(language, "ตัวอย่างรูปแบบวงล้อ", "Wheel style previews")}>
                        {([
                          ["carnival", getText(language, "คาร์นิวัล / เกมโชว์", "Carnival / Game Show"), getText(language, "สีสดและไฟงานเกม", "Bright colours and game-show lights")],
                          ["casino", getText(language, "คาสิโนพรีเมียม", "Casino Premium"), getText(language, "โทนเข้มและประกายทอง", "Dark tones with refined gold")],
                          ["party", getText(language, "ปาร์ตี้เกมมือถือ", "Mobile Party Game"), getText(language, "นีออนและสีไล่ระดับ", "Neon accents and gradients")]
                        ] as [RandomWheelTheme, string, string][]).map(([theme, label, description]) => (
                          <button
                            key={theme}
                            type="button"
                            className={`wheel-theme-option wheel-theme-option-${theme}${(currentGameState.interaction.kind === "random-wheel" ? (currentGameState.interaction.wheelTheme ?? "carnival") === theme : false) ? " selected" : ""}`}
                            aria-pressed={currentGameState.interaction.kind === "random-wheel" && (currentGameState.interaction.wheelTheme ?? "carnival") === theme}
                            onClick={() => changeRandomWheelTheme(theme)}
                          >
                            <span className={`wheel-theme-preview wheel-theme-preview-${theme}`} aria-hidden="true">
                              <i />
                              <i />
                              <i />
                              <b>✦</b>
                            </span>
                            <span className="wheel-theme-option-copy">
                              <strong>{label}</strong>
                              <small>{description}</small>
                            </span>
                            <span className="wheel-theme-selected" aria-hidden="true">
                              {currentGameState.interaction.kind === "random-wheel" && (currentGameState.interaction.wheelTheme ?? "carnival") === theme ? "✓" : ""}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {(currentGame.id === "never-have-i-ever" || currentGame.id === "most-likely-to")
                  && (currentGameState.interaction.kind === "never-have-i-ever" || currentGameState.interaction.kind === "most-likely-to") && (
                  <div className="r3-setup-controls">
                    <div className="r3-setup-section">
                      <strong>{getText(language, "เลือกโหมดเนื้อหา", "Choose content mode")}</strong>
                      <div className="wheel-mode-picker" role="group" aria-label={getText(language, "เลือกโหมดเนื้อหา", "Choose content mode")}>
                        <button type="button" className={`wheel-mode-option ${currentGameState.interaction.mode === "general" ? "selected" : ""}`}
                          aria-pressed={currentGameState.interaction.mode === "general"}
                          onClick={() => requestR3PromptMode("general")}>
                          <strong>General</strong>
                          <small>{getText(language, "เนื้อหาทั่วไป", "General content")}</small>
                        </button>
                        <button type="button" className={`wheel-mode-option ${isAdultR3Mode(currentGameState) ? "selected" : ""}`}
                          aria-pressed={isAdultR3Mode(currentGameState)}
                          onClick={() => requestR3PromptMode("adult")}>
                          <strong>Exclusive 18+ · 20+</strong>
                          <small>{getText(language, "ชุดเนื้อหาแยกสำหรับผู้ใหญ่", "Separate adult-only content pool")}</small>
                        </button>
                      </div>
                    </div>
                    {isAdultR3Mode(currentGameState) ? (
                      <div className="r3-setup-section r3-category-selection-note" role="status">
                        <p>{getText(language, "โหมด 18+ สุ่มรวมทุกหมวดสุดแซ่บ", "18+ shuffles prompts from every spicy category.")}</p>
                      </div>
                    ) : (
                      <div className="r3-setup-section r3-category-selection">
                        <div className="section-heading compact-heading">
                          <strong>{getText(language, "เลือกหมวดหมู่ (เลือกได้หลายหมวด)", "Choose categories (multi-select)")}</strong>
                          <button type="button" className="button subtle test-button" onClick={selectAllR3Categories}>
                            {getR3Categories(currentGame.id, "general").every((category) => currentGameState.selectedCategories.includes(category.id))
                              ? getText(language, "ยกเลิกทั้งหมด", "Deselect all")
                              : getText(language, "เลือกทั้งหมด", "Select all")}
                          </button>
                        </div>
                        <div className="r3-category-grid">
                          {getR3Categories(currentGame.id, "general").map((category) => {
                            const selected = currentGameState.selectedCategories.includes(category.id);
                            return (
                              <button key={category.id} type="button"
                                className={"r3-category-option " + (selected ? "selected" : "")}
                                aria-pressed={selected}
                                onClick={() => toggleR3Category(category.id)}>
                                <span>{category.icon}</span>
                                <strong>{category.label[language]}</strong>
                                <small>{selected ? "✓" : "+"}</small>
                              </button>
                            );
                          })}
                        </div>
                        {currentGameState.selectedCategories.length === 0 && (
                          <p className="r3-category-selection-note is-warning" role="status">
                            {getText(language, "กรุณาเลือกอย่างน้อย 1 หมวดหมู่เพื่อเริ่มเกม", "Select at least one category to start the game.")}
                          </p>
                        )}
                      </div>
                    )}
                    <p className="difficulty-description">
                      {isAdultR3Mode(currentGameState)
                        ? getText(language, "โหมด 18+ แยกจาก General ต้องยืนยันว่าผู้ร่วมเล่นทุกคนอายุ 20 ปีขึ้นไปก่อนเริ่ม", "Exclusive 18+ is separate from General. Everyone must confirm they are 20+ before play.")
                        : getText(language, "เลือกหนึ่งหมวดหรือหลายหมวดเพื่อรวมเป็นชุดสุ่มเดียว", "Choose one or more categories to combine them into one prompt pool.")}
                    </p>
                  </div>
                )}
                {currentGame.id !== "kings-cup" && (
                  <button className="button primary start-game-button" onClick={startGame} disabled={!hasValidCategorySelection()}>
                    {getText(language, hasValidCategorySelection() ? "เริ่มเกม" : "เลือกอย่างน้อย 1 หมวด", hasValidCategorySelection() ? "Start game" : "Select at least one category")} →
                  </button>
                )}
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

                {currentGame.id === "random-wheel" && currentGameState.interaction.kind === "random-wheel" ? (
                  <RandomWheelGame
                    language={language}
                    difficulty={currentGameState.difficulty}
                    interaction={currentGameState.interaction}
                    currentContentId={currentGameState.currentContentId}
                    soundPreferences={preferences}
                    onSpinStart={handleRandomWheelSpinStart}
                    onRecordResult={recordRandomWheelResult}
                    onSpinAcceleration={recordRandomWheelAcceleration}
                    onSpinStop={handleRandomWheelSpinStop}
                    onRevealResult={handleRandomWheelReveal}
                    onWheelThemeChange={changeRandomWheelTheme}
                  />
                ) : currentGame.id === "never-have-i-ever" && currentGameState.interaction.kind === "never-have-i-ever" ? (
                  <NeverHaveIeverGame
                    language={language}
                    difficulty={currentGameState.difficulty}
                    mode={currentGameState.interaction.mode}
                    interaction={currentGameState.interaction}
                    currentContentId={currentGameState.currentContentId}
                    currentContentSnapshot={currentGameState.currentContentSnapshot}
                    soundPreferences={preferences}
                    onDrawNext={drawNextR3Prompt}
                    onTransitionComplete={completeG2CardTransition}
                    onRestartCycle={restartR3CycleAndDraw}
                    onExit={requestExitCurrentGame}
                  />
                ) : currentGame.id === "most-likely-to" && currentGameState.interaction.kind === "most-likely-to" ? (
                  <MostLikelyToGame
                    language={language}
                    difficulty={currentGameState.difficulty}
                    mode={currentGameState.interaction.mode}
                    interaction={currentGameState.interaction}
                    currentContentId={currentGameState.currentContentId}
                    currentContentSnapshot={currentGameState.currentContentSnapshot}
                    soundPreferences={preferences}
                    onDrawNext={drawNextR3Prompt}
                    onEntryComplete={completeG3Entry}
                    onPhaseChange={updateG3TimedPhase}
                    onRestartCycle={restartR3CycleAndDraw}
                    onExit={requestExitCurrentGame}
                  />
                ) : currentGame.id === "kings-cup" && currentGameState.interaction.kind === "kings-cup" ? (
                  <KingsCupGame
                    language={language}
                    difficulty={currentGameState.difficulty}
                    interaction={currentGameState.interaction}
                    adultModeAcknowledged={currentGameState.adultModeAcknowledged}
                    isPlaying={true}
                    onModeRequest={requestR6Mode}
                    onDifficultyChange={changeGameDifficulty}
                    onStart={startGame}
                    onDrawNext={drawNextG8Card}
                    onRevealComplete={completeG8Reveal}
                    onFinalRoute={selectG8FinalRoute}
                    onExit={requestExitCurrentGame}
                  />
                ) : currentGame.id === "deep-talk-couples" && currentGameState.interaction.kind === "deep-talk-couples" ? (
                  <DeepTalkGame
                    language={language}
                    difficulty={currentGameState.difficulty}
                    interaction={currentGameState.interaction}
                    selectedCategories={currentGameState.selectedCategories}
                    adultModeAcknowledged={currentGameState.adultModeAcknowledged}
                    currentContentId={currentGameState.currentContentId}
                    currentContentSnapshot={currentGameState.currentContentSnapshot}
                    usedContentIds={currentGameState.usedContentIds}
                    cycleNumber={currentGameState.cycleNumber}
                    isPlaying={true}
                    onModeRequest={requestR7Mode}
                    onContextChange={(context) => updateR7Setup({ context })}
                    onDifficultyChange={changeGameDifficulty}
                    onDepthChange={(depth) => updateR7Setup({ depth })}
                    onCategoriesChange={(selectedCategories) => updateR7Setup({ selectedCategories })}
                    onStart={startGame}
                    onDrawNext={drawNextG9Prompt}
                    onRestartCycle={restartG9Cycle}
                    onExit={requestExitCurrentGame}
                  />
                ) : (
                  <div className="foundation-card">
                    <span className="foundation-icon">✦</span>
                    <h2>{getText(language, "บันทึกสถานะเกมเรียบร้อย", "Game state is saved")}</h2>
                    <p>{getText(language, "โครงสร้าง Session ของเกมนี้พร้อมแล้ว หน้าการเล่นและเนื้อหาจริงจะถูกเพิ่มใน Phase เฉพาะของเกม", "This game's playable interface and content will arrive in its dedicated implementation phase.")}</p>
                    <div className="state-summary">
                      <div><small>{getText(language, "ระดับความยาก", "Difficulty")}</small><strong>{difficultyLabel(currentGameState.difficulty, language)}</strong></div>
                      <div><small>{getText(language, "รอบเนื้อหา", "Content cycle")}</small><strong>#{currentGameState.cycleNumber}</strong></div>
                      <div><small>{getText(language, "รายการที่ใช้แล้ว", "Used content")}</small><strong>{currentGameState.usedContentIds.length}</strong></div>
                    </div>
                  </div>
                )}
              </>
            )}

            <div className="game-footer-actions">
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
        <span>1ZainWonglao · V3.1</span>
        <span>{getText(language, "Party Session บนอุปกรณ์นี้", "Local Party Session on this device")}</span>
        <span>{savedGameCount} / {GAMES.length} {getText(language, "เกมที่ตั้งค่าแล้ว", "games configured")}</span>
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
            <p className="settings-note">{getText(language, "เครื่องเล่นเพลงทำงานแยกจากระดับเสียงเอฟเฟกต์ของเกม สามารถปรับ Volume เพลงได้จากตัวเครื่องเล่นโดยตรง ไฟล์เพลงที่เลือกอยู่ในหน่วยความจำของหน้าเว็บและต้องเลือกใหม่หลังรีเฟรช", "The Music Player has its own independent volume, separate from game sound effects. Adjust music volume in the player. Selected local files stay in page memory and must be selected again after refresh.")}</p>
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
              <span>{currentGameState.interaction.kind === "deep-talk-couples"
                ? R7_DIFFICULTY_DESCRIPTIONS[currentGameState.interaction.mode][currentGameState.difficulty][language]
                : currentGameState.interaction.kind === "kings-cup" && currentGameState.interaction.mode === "adult"
                  ? currentGameState.difficulty === "basic"
                    ? getText(language, "เนื้อหาผู้ใหญ่ตั้งแต่ใบแรก: สเปก จูบแรก การจีบ และความใกล้ชิด", "Adult themes from card one: attraction, first kisses, flirting and intimacy.")
                    : currentGameState.difficulty === "medium"
                      ? getText(language, "เจาะเรื่องบนเตียง Sexting ของเล่นผู้ใหญ่ และความใกล้ชิดมากขึ้น", "Direct bedroom topics, sexting, adult toys and closer intimacy.")
                      : getText(language, "เข้มข้นและตรงประเด็นที่สุด: Lap Dance, French Kiss สัมผัสใกล้ชิด และคำถามเรื่องรสนิยมบนเตียง โดยไม่บรรยายโจ่งแจ้ง", "The strongest direct mature level: lap dances, French kisses, close intimacy and frank bedroom preferences, without graphic description.")
                  : currentGameState.interaction.kind === "truth-or-dare" && currentGameState.interaction.mode === "adult"
                    ? currentGameState.difficulty === "basic"
                      ? getText(language, "เนื้อหา Adult ชัดเจนตั้งแต่ข้อแรก ทั้งเรื่องจูบ ความใกล้ชิด ความชอบ และประสบการณ์ผู้ใหญ่", "Adult subject matter from the very first card: kissing, intimacy, preferences and adult relationship experiences.")
                      : currentGameState.difficulty === "medium"
                        ? getText(language, "เจาะเรื่องบนเตียง การสัมผัส จูบ นวด ความต้องการทางเพศ และความชอบส่วนตัวมากขึ้น", "More direct bedroom topics, intimate touch, kissing, massage, sexual desires and personal preferences.")
                        : getText(language, "ระดับเข้มข้นที่สุด ถามตรงเรื่องความชอบ จินตนาการ sexting และกิจกรรมใกล้ชิดแบบสมัครใจ โดยไม่ใช้คำบรรยายโจ่งแจ้ง", "The most direct level: preferences, fantasies, sexting and consensual intimate dares, while remaining non-graphic.")
                    : currentGame.difficultyDescriptions[currentGameState.difficulty][language]}</span>
            </div>
            {currentGameState.gameId === "deep-talk-couples" && currentGameState.interaction.kind === "deep-talk-couples" && (
              <>
                <p className="modal-voluntary">{getText(language, "บริบท: ", "Context: ")}{R7_CONTEXTS.find((item) => item.id === (currentGameState.interaction as DeepTalkInteraction).context)?.label[language]} · {R7_DEPTHS.find((item) => item.id === (currentGameState.interaction as DeepTalkInteraction).depth)?.label[language]}</p>
                <p className="modal-voluntary">{R7_DEPTHS.find((item) => item.id === (currentGameState.interaction as DeepTalkInteraction).depth)?.description[language]}</p>
                <p className="modal-voluntary">{getText(language, "คำถามเป็นเรื่องชวนสนทนา ทุกคนเลือกตอบหรือเงียบได้ ไม่มีการเก็บคำตอบ ชื่อ คะแนน หรือผลประเมินความสัมพันธ์", "Prompts are conversation starters. Anyone may answer or stay quiet. No answers, names, scores or relationship evaluations are collected.")}</p>
                {currentGameState.interaction.mode === "adult" && <p className="modal-voluntary adult-mode-warning">{getText(language, "ผู้ร่วมเล่นทุกคนต้องยืนยันอายุ 20 ปีขึ้นไป หมวด 18+ ต้องยืนยันแยกต่างหาก การยืนยันไม่ใช่ข้อผูกมัดให้ตอบ", "Everyone must confirm they are at least 20. The 18+ category requires separate acknowledgement. Neither confirmation obligates anyone to answer.")}</p>}
              </>
            )}
            {currentGameState.gameId === "random-wheel" && currentGameState.interaction.kind === "random-wheel" && (
              <>
                <p className="modal-voluntary">{getText(language, "ตกลงขนาดช็อตมาตรฐานร่วมกันก่อนเริ่ม และสามารถปฏิเสธหรือหยุดพักได้ทุกเมื่อ", "Agree on a standard shot size before starting. Anyone may decline or take a break at any time.")}</p>
                {isAdultR3Mode(currentGameState) && (
                  <p className="modal-voluntary adult-mode-warning">{getText(language, "โหมด Adult สำหรับผู้เล่นอายุ 20 ปีขึ้นไป เนื้อหา General และ Adult แยกจากกัน ทุกภารกิจใกล้ชิดต้องยินยอมเป็นรายครั้ง", "Adult Mode is for participants aged 20 and above. General and Adult content pools are separate. Consent is required for each intimate activity.")}</p>
                )}
              </>
            )}
            {currentGameState.gameId === "truth-or-dare" && currentGameState.interaction.kind === "truth-or-dare" && (
              <>
                <p className="modal-voluntary">{getText(language,
                  "สุ่มจริงและกล้าจากคนละชุด ประวัติไม่ซ้ำแยกกัน หากเลือกสุ่มผสม ระบบเลือกประเภทจริงหรือกล้าด้วยโอกาส 50:50 ขณะทั้งสองชุดยังมีรายการเหลือ แอปไม่เลือกคนตอบหรือคนทำ ทุกคนปฏิเสธได้โดยไม่มีโทษในแอป",
                  "Truth and Dare use separate pools and independent no-repeat histories. Random Mix chooses each type with equal 50:50 probability while both pools have unused cards. The app does not pick a person; anyone may decline without an in-app penalty.")}</p>
                <p className="modal-voluntary">{getText(language,
                  "คำท้าที่มีการสัมผัสใกล้ชิดหรือถอดเสื้อผ้าต้องได้รับความยินยอมอย่างชัดเจนเป็นรายกิจกรรมจากทุกฝ่าย และหยุดได้ทันที เครื่องดื่มเป็นทางเลือกเสมอ เลือกน้ำหรือเครื่องดื่มไม่มีแอลกอฮอล์ พัก หรือเปลี่ยนคำท้าได้",
                  "Dares involving intimate contact or clothing removal require specific, ongoing agreement from everyone involved; anyone may stop at any time. Drinking is always optional, with water, non-alcoholic drinks, a pause or another prompt accepted.")}</p>
                <p className="modal-voluntary">{getText(language,
                  "ภารกิจบนมือถือให้เจ้าของอุปกรณ์เป็นผู้เลือก ตรวจดู และยืนยันการเปิดเผยหรือส่งด้วยตัวเอง ห้ามเปิดแชต รูป หรือข้อมูลส่วนตัวของผู้อื่นโดยไม่ได้รับอนุญาต",
                  "For device-based tasks, the device owner selects, reviews and personally confirms any reveal or send action. Never expose another person's private chats, photos or data without permission.")}</p>
                {currentGameState.interaction.mode === "adult" && (
                  <p className="modal-voluntary adult-mode-warning">{getText(language,
                    "โหมด Adult แสดงป้าย 18+ แต่ผู้ร่วมเล่นทุกคนต้องยืนยันว่าอายุ 20 ปีขึ้นไป เนื้อหา Adult แยกจาก General และการยืนยันอายุไม่ใช่การยินยอมให้ทำกิจกรรมใด",
                    "Adult is labelled 18+, but every participant must confirm they are at least 20. Adult content is isolated from General, and age confirmation is not consent to any activity.")}</p>
                )}
              </>
            )}
            {currentGameState.gameId === "kings-cup" && currentGameState.interaction.kind === "kings-cup" && (
              <>
                <p className="modal-voluntary">{getText(language,
                  "สำรับมี 52 ใบ สับหนึ่งครั้ง จั่วทีละใบโดยไม่ซ้ำ ไพ่ A, 4, 7, 8, J, Q และ K ใช้กติกาหลัก ส่วน 2, 3, 5, 6, 9 และ 10 เป็นโจทย์แยกตามดอก ไพ่ King ใบที่ 4 เปิดหน้าจอปิดสำรับ",
                  "The deck has 52 cards, shuffled once and drawn without repeats. A, 4, 7, 8, J and Q use core rules; 2, 3, 5, 6, 9 and 10 have suit-specific prompts. The fourth King opens the deck finale.")}</p>
                <p className="modal-voluntary">{getText(language,
                  "การดื่มเป็นทางเลือกเสมอ จิบเล็กน้อย น้ำ เครื่องดื่มไม่มีแอลกอฮอล์ หรือไม่ดื่มเลยก็ได้ ไม่มีการบังคับหรือบันทึกว่าใครดื่ม",
                  "Drinking is always optional. A small sip, water, a non-alcoholic drink or no drink are all acceptable. The app never records who drinks.")}</p>
                <p className="modal-voluntary">{getText(language,
                  "ภารกิจสัมผัสตัวหรือใกล้ชิดต้องตกลงเป็นรายกิจกรรมจากทุกฝ่าย และหยุดได้ทันที เสื้อผ้าถอดได้เฉพาะชั้นนอกหนึ่งชิ้น ไม่รวมชุดชั้นใน",
                  "Every physical or intimate activity requires specific agreement from everyone involved and may be stopped at any time. Clothing removal is limited to one outer layer, never underwear.")}</p>
                {currentGameState.interaction.mode === "adult" && (
                  <p className="modal-voluntary adult-mode-warning">{getText(language,
                    "ป้าย Adult / 18+ แต่ผู้ร่วมเล่นทุกคนต้องยืนยันอายุ 20 ปีขึ้นไปก่อนเปิดเนื้อหา การยืนยันอายุไม่ใช่การยินยอมให้ทำภารกิจ",
                    "Adult is labelled 18+, but everyone must confirm they are at least 20 before content is revealed. Age confirmation is not consent to any activity.")}</p>
                )}
              </>
            )}
            {(currentGameState.gameId === "never-have-i-ever" || currentGameState.gameId === "most-likely-to")
              && (currentGameState.interaction.kind === "never-have-i-ever" || currentGameState.interaction.kind === "most-likely-to") && (
              <>
                {currentGameState.gameId === "never-have-i-ever" ? (
                  <p className="modal-voluntary">{getText(language,
                    "ใครที่เคยทำอาจจิบหรือรับ 1 ช็อตตามข้อตกลงของวง ไม่มีการบันทึกคำตอบ และทุกคนปฏิเสธได้",
                    "Anyone who has done it may take a sip or one agreed shot under the group's rules. No answers are recorded; anyone can pass.")}</p>
                ) : (
                  <p className="modal-voluntary">{getText(language,
                    "ทุกคนชี้พร้อมกัน คนที่ถูกชี้มากที่สุดอาจรับ 1 ช็อตตามข้อตกลงของวง หากเสมอให้กลุ่มตัดสินกันเอง แอปไม่เก็บผลโหวต",
                    "Everyone points at once. The person with the most votes may take one agreed shot under your group's rules. The group settles ties; the app records no votes.")}</p>
                )}
              </>
            )}
            <p className="modal-voluntary">{getText(language, "ทุกกิจกรรมในชีวิตจริงเป็นความสมัครใจ ผู้ร่วมวงสามารถเลือกไม่ทำกิจกรรมใดก็ได้โดยไม่มีการลงโทษจากแอป", "All real-world activities are voluntary. Anyone may decline an activity without an in-app penalty.")}</p>
            <button className="button primary modal-confirm" onClick={acknowledgeRules}>
              {getText(language, "รับทราบ — เข้าสู่เกม", "I understand — Start game")}
            </button>
          </section>
        </div>
      )}

      {adultConsentOpen && (
        <div className="modal-backdrop" role="presentation">
          <section className="modal-card compact-modal" role="dialog" aria-modal="true" aria-labelledby="adult-consent-title">
            <span className="eyebrow">{getText(language, "ยืนยันเนื้อหาสำหรับผู้ใหญ่", "ADULT CONTENT CONFIRMATION")}</span>
            <h2 id="adult-consent-title">{getText(language, "ยืนยันโหมด Adult (20+)", "Confirm Adult Mode (20+)")}</h2>
            <p>{getText(language, "โปรดยืนยันว่าผู้ร่วมเล่นทุกคนอายุ 20 ปีขึ้นไป เนื้อหา Adult แยกจาก General การยืนยันนี้ไม่ได้บังคับให้ใครต้องตอบคำถามหรือทำภารกิจ ทุกคนข้ามหรือปฏิเสธได้", "Confirm that everyone playing is at least 20 years old. Adult content is separate from General. This confirmation does not require anyone to answer a question or perform a challenge; anyone may pass or decline.")}</p>
            <div className="modal-actions">
              <button className="button subtle" onClick={() => { setAdultConsentOpen(false); setAdultConsentTarget(null); }}>{getText(language, "ไม่เปิด / ยกเลิก", "Keep off / Cancel")}</button>
              <button className="button primary" onClick={confirmAdultRandomWheelMode}>{getText(language, "ยืนยันอายุ 20+ และเลือกโหมด", "Confirm 20+ and select mode")}</button>
            </div>
          </section>
        </div>
      )}

      {exitConfirmationOpen && (
        <div className="modal-backdrop" role="presentation">
          <section className="modal-card compact-modal" role="dialog" aria-modal="true" aria-labelledby="exit-g1-title">
            <span className="eyebrow">{getText(language, "ออกจากเกม", "LEAVE GAME")}</span>
            <h2 id="exit-g1-title">{getText(language, "ออกจากวงล้อสุ่มคำสั่งหรือไม่?", "Leave Random Wheel?")}</h2>
            <p>{getText(language, "สถานะเกม ผลลัพธ์ล่าสุด และประวัติคำสั่งจะถูกบันทึกไว้ คุณสามารถกลับมาเลือกเล่นต่อหรือเริ่มเกมใหม่ได้จากหน้าแรก", "Your game state, latest result and command history will be saved. You can resume this game or start fresh from Home.")}</p>
            <div className="modal-actions">
              <button className="button subtle" onClick={() => setExitConfirmationOpen(false)}>{getText(language, "เล่นต่อ", "Stay in game")}</button>
              <button className="button primary" onClick={exitCurrentGame}>{getText(language, "ออกไปหน้าแรก", "Leave for Home")}</button>
            </div>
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
