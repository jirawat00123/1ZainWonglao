import { useEffect, useState } from "react";
import type { Difficulty, GameInteractionState, Language, LocalizedText, PromptContentMode } from "../../v3/model";
import { getR3Categories, R3_PROMPTS } from "../../v3/games/r3PromptContent";
import { resolveG3TimedPhase } from "../../v3/games/r3PromptEngine";
import type { AppPreferences } from "../../v3/preferences";
import { playGameSound, triggerHaptic, triggerVisualFeedback } from "../../v3/media";
import "./R3PromptGames.css";

type G3Interaction = Extract<GameInteractionState, { kind: "most-likely-to" }>;

interface Props {
  language: Language;
  difficulty: Difficulty;
  mode: PromptContentMode;
  interaction: G3Interaction;
  currentContentId: string | null;
  currentContentSnapshot: LocalizedText | null;
  soundPreferences: AppPreferences;
  onDrawNext: () => boolean;
  onEntryComplete: () => void;
  onPhaseChange: (
    phase: "reading" | "countdown" | "point",
    countdownValue: 3 | 2 | 1 | null,
    phaseStartedAt: string | null
  ) => void;
  onRestartCycle: () => boolean;
  onExit: () => void;
}

function copy(language: Language, th: string, en: string): string {
  return language === "th" ? th : en;
}

export default function MostLikelyToGame({
  language, difficulty, mode, interaction, currentContentId,
  currentContentSnapshot, soundPreferences, onDrawNext,
  onEntryComplete, onPhaseChange, onRestartCycle, onExit
}: Props) {
  const [exhaustedOpen, setExhaustedOpen] = useState(false);
  const [now, setNow] = useState(Date.now());
  const currentRecord = R3_PROMPTS.find((item) =>
    item.gameId === "most-likely-to" && item.id === currentContentId
  );
  const category = currentRecord
    ? getR3Categories("most-likely-to").find((item) => item.id === currentRecord.category)
    : undefined;

  useEffect(() => {
    if (interaction.phase !== "entering") return;
    const timer = window.setTimeout(onEntryComplete, 520);
    return () => window.clearTimeout(timer);
  }, [interaction.phase, interaction.promptStartedAt, onEntryComplete]);

  useEffect(() => {
    if (interaction.phase !== "reading" && interaction.phase !== "countdown") return;
    const activeTimedPhase = interaction.phase;
    if (!interaction.phaseStartedAt) {
      onPhaseChange(activeTimedPhase, activeTimedPhase === "countdown" ? interaction.countdownValue ?? 3 : null, new Date().toISOString());
      return;
    }
    const sync = () => {
      const snapshot = resolveG3TimedPhase(activeTimedPhase, interaction.phaseStartedAt, Date.now());
      setNow(Date.now());
      if (
        snapshot.phase !== interaction.phase
        || snapshot.countdownValue !== interaction.countdownValue
        || snapshot.phaseStartedAt !== interaction.phaseStartedAt && snapshot.phase === "countdown"
      ) {
        onPhaseChange(snapshot.phase, snapshot.countdownValue, snapshot.phaseStartedAt);
        if (snapshot.phase === "point") {
          void playGameSound("most-likely-to", "success", soundPreferences);
          if (soundPreferences.hapticsEnabled) {
            triggerHaptic([20, 35, 20]);
            triggerVisualFeedback();
          }
        }
      }
    };
    sync();
    const timer = window.setInterval(sync, 100);
    return () => window.clearInterval(timer);
  }, [interaction.phase, interaction.phaseStartedAt, interaction.countdownValue, onPhaseChange, soundPreferences]);

  function advance(): void {
    if (interaction.phase !== "idle" && interaction.phase !== "point") return;
    const started = onDrawNext();
    if (!started) setExhaustedOpen(true);
    else void playGameSound("most-likely-to", "reveal", soundPreferences);
  }

  function restartCycle(): void {
    setExhaustedOpen(false);
    const started = onRestartCycle();
    if (started) void playGameSound("most-likely-to", "reveal", soundPreferences);
    else setExhaustedOpen(true);
  }

  const isPoint = interaction.phase === "point";
  const isReading = interaction.phase === "reading";
  const isCountdown = interaction.phase === "countdown";
  const readingSnapshot = isReading
    ? resolveG3TimedPhase("reading", interaction.phaseStartedAt, now)
    : null;
  const countdownSnapshot = isCountdown
    ? resolveG3TimedPhase("countdown", interaction.phaseStartedAt, now)
    : null;
  const readingProgress = readingSnapshot
    ? Math.max(0, Math.min(100, 100 - (readingSnapshot.remainingMs / 5_000) * 100))
    : isCountdown || isPoint ? 100 : 0;
  const displayCountdown = countdownSnapshot?.countdownValue ?? interaction.countdownValue;

  return (
    <section className="r3-game r3-g3" aria-label={copy(language, "เกมใครมีโอกาสมากที่สุด", "Most Likely To")}>
      <div className="r3-game-meta">
        <span className="r3-mode-pill">{mode === "adult" ? "18+ · 20+" : "GENERAL"}</span>
        <span className="r3-difficulty-pill">{copy(language,
          difficulty === "basic" ? "พื้นฐาน" : difficulty === "medium" ? "ปานกลาง" : "สูง",
          difficulty === "basic" ? "Basic" : difficulty === "medium" ? "Medium" : "High")}</span>
      </div>

      <div className={`r3-g3-prompt-panel ${isPoint ? "is-point" : ""}`}>
        <div className="r3-g3-category">
          <span>{category?.icon ?? "👉"}</span>
          <small>{category?.label[language] ?? copy(language, "ใครมีโอกาสมากที่สุด", "MOST LIKELY TO")}</small>
        </div>
        <h2>{currentContentSnapshot?.[language] ?? copy(language, "พร้อมเริ่มรอบใหม่หรือยัง?", "Ready for the next round?")}</h2>

        {interaction.phase === "idle" && (
          <p className="r3-g3-instruction">{copy(language, "แตะเพื่อสุ่มสถานการณ์แรก", "Tap to draw the first scenario")}</p>
        )}
        {interaction.phase === "entering" && (
          <div className="r3-g3-reading-label">{copy(language, "อ่านคำถามให้พร้อม...", "Get ready to read...")}</div>
        )}
        {isReading && (
          <div className="r3-g3-timer">
            <div className="r3-g3-timer-track"><span style={{ width: `${readingProgress}%` }} /></div>
            <small>{copy(language, "อ่านให้ทัน อีก 5 วินาที", "Read it — 5 seconds")}</small>
          </div>
        )}
        {isCountdown && (
          <div className="r3-g3-countdown" aria-live="assertive" key={displayCountdown ?? "countdown"}>
            {displayCountdown}
          </div>
        )}
        {isPoint && (
          <div className="r3-g3-point-stage">
            <strong>{copy(language, "ชี้เลย!", "POINT!")}</strong>
            <p>{copy(language,
              "ทุกคนชี้พร้อมกัน คนที่ถูกชี้มากที่สุดรับ 1 ช็อตตามข้อตกลงของวง ใครไม่สะดวกปฏิเสธได้",
              "Everyone points at once. The person with the most votes gets one agreed shot under your group's rules. Anyone can pass.")}</p>
          </div>
        )}
      </div>

      {(!currentContentId || interaction.phase === "idle" || isPoint) && (
        <button type="button" className="button primary r3-next-button" onClick={advance}>
          {isPoint ? copy(language, "คำถามถัดไป", "Next prompt") : copy(language, "สุ่มคำถาม", "Draw a prompt")}
        </button>
      )}

      {exhaustedOpen && (
        <div className="r3-exhaustion-backdrop" role="presentation">
          <section className="r3-exhaustion-dialog" role="dialog" aria-modal="true" aria-labelledby="g3-exhausted-title">
            <h2 id="g3-exhausted-title">{copy(language, "คำถามในชุดนี้หมดแล้ว", "You've reached the end of this set")}</h2>
            <p>{copy(language, "เริ่มรอบเนื้อหาใหม่หรือออกจากเกม", "Start a fresh content cycle or leave this game.")}</p>
            <button className="button primary" onClick={restartCycle}>{copy(language, "เริ่มชุดคำถามใหม่", "Start a fresh cycle")}</button>
            <button className="button subtle" onClick={onExit}>{copy(language, "ออกจากเกม", "Exit game")}</button>
          </section>
        </div>
      )}
    </section>
  );
}
