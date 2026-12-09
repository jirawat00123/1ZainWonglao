import { useEffect, useMemo, useState } from "react";
import { getAvailableGames, getGameById, pickRandomGame } from "./catalog";
import type { PlayMode, V4GameId } from "./contentTypes";
import { V4_MESSAGES, readV4Language, writeV4Language } from "./i18n";
import GlobalControlBar from "./GlobalControlBar";
import { getOppositeMode } from "./globalControls";
import type { Language } from "./contentTypes";

type Screen = "mode" | "lobby" | "game";

function V4Brand({ subtitle }: { subtitle: string }) {
  return (
    <div className="v4-brand">
      <div className="v4-brand-mark" aria-hidden="true">1Z</div>
      <div className="v4-brand-copy">
        <strong>1ZainWonglao</strong>
        <span>{subtitle}</span>
      </div>
    </div>
  );
}

function V4LanguageSwitch({
  language,
  onChange,
  label
}: {
  language: Language;
  onChange: (nextLanguage: Language) => void;
  label: string;
}) {
  return (
    <div className="v4-language-switch" role="group" aria-label={label}>
      <button
        type="button"
        className={language === "th" ? "is-active" : ""}
        aria-pressed={language === "th"}
        onClick={() => onChange("th")}
      >
        TH
      </button>
      <button
        type="button"
        className={language === "en" ? "is-active" : ""}
        aria-pressed={language === "en"}
        onClick={() => onChange("en")}
      >
        EN
      </button>
    </div>
  );
}

export default function V4App() {
  const [language, setLanguage] = useState<Language>(() => readV4Language());
  const [screen, setScreen] = useState<Screen>("mode");
  const [mode, setMode] = useState<PlayMode | null>(null);
  const [selectedGameId, setSelectedGameId] = useState<V4GameId | null>(null);
  const [changeModeOpen, setChangeModeOpen] = useState(false);
  const [pendingMode, setPendingMode] = useState<PlayMode | null>(null);

  const copy = V4_MESSAGES[language];
  const availableGames = useMemo(
    () => mode ? getAvailableGames(mode) : [],
    [mode]
  );
  const selectedGame = selectedGameId ? getGameById(selectedGameId) : null;

  useEffect(() => {
    writeV4Language(language);
    document.documentElement.lang = language;
    document.title = language === "th"
      ? "1ZainWonglao — เกมปาร์ตี้"
      : "1ZainWonglao — Party Games";
  }, [language]);

  function chooseMode(nextMode: PlayMode): void {
    setMode(nextMode);
    setSelectedGameId(null);
    setPendingMode(null);
    setChangeModeOpen(false);
    setScreen("lobby");
  }

  function openGame(gameId: V4GameId): void {
    if (!mode || !getAvailableGames(mode).some((game) => game.id === gameId)) return;
    setSelectedGameId(gameId);
    setScreen("game");
  }

  function openRandomGame(): void {
    if (!mode) return;
    const game = pickRandomGame(mode);
    if (game) openGame(game.id);
  }

  function requestModeChange(): void {
    if (!mode) return;
    const nextMode = getOppositeMode(mode);
    if (screen === "lobby") {
      chooseMode(nextMode);
      return;
    }
    if (screen === "game") {
      setPendingMode(nextMode);
      setChangeModeOpen(true);
    }
  }

  function cancelModeChange(): void {
    setChangeModeOpen(false);
    setPendingMode(null);
  }

  useEffect(() => {
    if (!changeModeOpen) return;
    function handleEscape(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        event.preventDefault();
        cancelModeChange();
      }
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [changeModeOpen]);

  function confirmModeChange(): void {
    if (!mode) return;
    chooseMode(getOppositeMode(mode));
  }

  const modeName = mode === "duo" ? copy.modeDuo : copy.modeGroup;

  return (
    <div className="v4-app" id="v4-app-root">
      <header className="v4-topbar">
        <V4Brand subtitle={copy.brandSubtitle} />
        <div className="v4-topbar-actions">
          {mode && screen !== "mode" && <span className="v4-mode-pill">{modeName}</span>}
          <V4LanguageSwitch
            language={language}
            onChange={setLanguage}
            label={copy.languageLabel}
          />
          <GlobalControlBar language={language} appElementId="v4-app-root" />
        </div>
      </header>

      <main className="v4-main">
        {screen === "mode" && (
          <section className="v4-mode-page" aria-labelledby="v4-mode-title">
            <div className="v4-hero-copy">
              <span className="v4-eyebrow">{copy.modeEyebrow}</span>
              <h1 id="v4-mode-title">{copy.modeTitle}</h1>
              <p>{copy.modeDescription}</p>
            </div>

            <div className="v4-mode-grid">
              <button
                type="button"
                className="v4-mode-card v4-mode-card--duo"
                onClick={() => chooseMode("duo")}
              >
                <span className="v4-mode-icon" aria-hidden="true">♡</span>
                <span className="v4-mode-count">02</span>
                <strong>{copy.duoTitle}</strong>
                <span className="v4-mode-card-description">{copy.duoDescription}</span>
                <span className="v4-mode-card-action">{language === "th" ? "เลือกโหมดนี้" : "Choose Duo"}</span>
              </button>
              <button
                type="button"
                className="v4-mode-card v4-mode-card--group"
                onClick={() => chooseMode("group")}
              >
                <span className="v4-mode-icon" aria-hidden="true">✦</span>
                <span className="v4-mode-count">03+</span>
                <strong>{copy.groupTitle}</strong>
                <span className="v4-mode-card-description">{copy.groupDescription}</span>
                <span className="v4-mode-card-action">{language === "th" ? "เลือกโหมดนี้" : "Choose Group"}</span>
              </button>
            </div>

            <p className="v4-mode-footnote">{copy.passAndPlayNote}</p>
          </section>
        )}

        {screen === "lobby" && mode && (
          <section className="v4-lobby-page" aria-labelledby="v4-lobby-title">
            <div className="v4-page-heading">
              <div>
                <span className="v4-eyebrow">{copy.lobbyEyebrow} · {modeName}</span>
                <h1 id="v4-lobby-title">{copy.lobbyTitle}</h1>
                <p>{copy.lobbyDescription}</p>
              </div>
              <button type="button" className="v4-button v4-button--quiet" onClick={requestModeChange}>
                <span aria-hidden="true">⇄</span>
                {copy.changeMode}
              </button>
            </div>

            <div className="v4-lobby-toolbar">
              <div className="v4-game-count">
                <strong>{availableGames.length}</strong>
                <span>{copy.gamesAvailable}</span>
              </div>
              <button type="button" className="v4-button v4-button--secondary" onClick={openRandomGame} disabled={availableGames.length === 0}>
                <span aria-hidden="true">✧</span>
                {copy.randomGame}
              </button>
            </div>

            {availableGames.length > 0 ? (
              <div className="v4-game-grid">
                {availableGames.map((game, index) => (
                  <button
                    type="button"
                    key={game.id}
                    className={"v4-game-card v4-game-card--" + game.accent}
                    onClick={() => openGame(game.id)}
                    style={{ animationDelay: (index * 55) + "ms" }}
                  >
                    <span className="v4-game-card-top">
                      <span className="v4-game-icon" aria-hidden="true">{game.icon}</span>
                      <span className="v4-game-id">{game.id}</span>
                    </span>
                    <span className="v4-game-name">{game.name[language]}</span>
                    <span className="v4-game-description">{game.descriptions[mode][language]}</span>
                    <span className="v4-game-card-bottom">
                      <span className="v4-game-variant">{game.variantLabels[mode][language]}</span>
                      <span className="v4-game-arrow" aria-hidden="true">↗</span>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="v4-empty-state">
                <span className="v4-empty-icon" aria-hidden="true">◇</span>
                <h2>{copy.emptyTitle}</h2>
                <p>{copy.emptyDescription}</p>
              </div>
            )}
          </section>
        )}

        {screen === "game" && mode && selectedGame && (
          <section className={"v4-game-preview v4-game-preview--" + selectedGame.accent}>
            <button type="button" className="v4-button v4-button--quiet v4-back-button" onClick={() => setScreen("lobby")}>
              <span aria-hidden="true">←</span>
              {copy.backToLobby}
            </button>
            <div className="v4-game-preview-panel">
              <span className="v4-game-preview-icon" aria-hidden="true">{selectedGame.icon}</span>
              <span className="v4-eyebrow">{copy.gameShellEyebrow} · {selectedGame.id}</span>
              <h1>{selectedGame.name[language]}</h1>
              <span className="v4-game-variant">{selectedGame.variantLabels[mode][language]}</span>
              <h2>{copy.gameShellTitle}</h2>
              <p>{copy.gameShellDescription}</p>
              <span className="v4-phase-note">Phase {selectedGame.phase}</span>
              <button type="button" className="v4-button v4-button--random" onClick={() => setScreen("lobby")}>
                {copy.backToLobby}
              </button>
            </div>
            <button type="button" className="v4-button v4-button--quiet v4-game-mode-change" onClick={requestModeChange}>
              <span aria-hidden="true">⇄</span>
              {copy.chooseOtherMode}
            </button>
          </section>
        )}
      </main>

      <footer className="v4-footer">
        <span>1ZAINWONGLAO V4</span>
        <span>PLAY TOGETHER · PASS & PLAY</span>
      </footer>

      {changeModeOpen && mode && (
        <div className="v4-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) cancelModeChange();
        }}>
          <section className="v4-modal" role="dialog" aria-modal="true" aria-labelledby="v4-switch-title">
            <span className="v4-modal-icon" aria-hidden="true">⇄</span>
            <h2 id="v4-switch-title">{copy.switchModeTitle}</h2>
            <p>{copy.switchModeDescription}</p>
            <div className="v4-confirm-destination" aria-live="polite">
              {pendingMode === "duo" ? copy.modeDuo : copy.modeGroup}
            </div>
            <div className="v4-modal-actions">
              <button type="button" className="v4-button v4-button--quiet" onClick={cancelModeChange}>
                {copy.cancel}
              </button>
              <button type="button" className="v4-button v4-button--random" onClick={confirmModeChange} disabled={!pendingMode}>
                {copy.switchModeConfirm}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
