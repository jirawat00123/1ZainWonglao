import { useEffect, useState } from "react";
import type { Difficulty, Language, LocalizedText, PromptContentMode } from "../../v3/model";
import { getR3Categories, R3_PROMPTS } from "../../v3/games/r3PromptContent";
import type { AppPreferences } from "../../v3/preferences";
import type { GameInteractionState } from "../../v3/model";
import { playR3PromptCue, triggerHaptic, triggerVisualFeedback } from "../../v3/media";
import "./R3PromptGames.css";

type G2Interaction = Extract<GameInteractionState, { kind: "never-have-i-ever" }>;

interface Props {
  language: Language;
  difficulty: Difficulty;
  mode: PromptContentMode;
  interaction: G2Interaction;
  currentContentId: string | null;
  currentContentSnapshot: LocalizedText | null;
  soundPreferences: AppPreferences;
  onDrawNext: () => boolean;
  onTransitionComplete: () => void;
  onRestartCycle: () => boolean;
  onExit: () => void;
}

function copy(language: Language, th: string, en: string): string {
  return language === "th" ? th : en;
}

export default function NeverHaveIeverGame({
  language, difficulty, mode, interaction, currentContentId,
  currentContentSnapshot, soundPreferences, onDrawNext,
  onTransitionComplete, onRestartCycle, onExit
}: Props) {
  const [exhaustedOpen, setExhaustedOpen] = useState(false);
  const currentRecord = R3_PROMPTS.find((item) =>
    item.gameId === "never-have-i-ever" && item.id === currentContentId
  );
  const category = currentRecord
    ? getR3Categories("never-have-i-ever", currentRecord.mode).find((item) => item.id === currentRecord.category)
    : undefined;

  useEffect(() => {
    if (interaction.phase !== "transitioning") return;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const timer = window.setTimeout(onTransitionComplete, reducedMotion ? 160 : 1380);
    return () => window.clearTimeout(timer);
  }, [interaction.phase, interaction.transitionStartedAt, onTransitionComplete]);

  function advance(): void {
    if (interaction.phase === "transitioning") return;
    const started = onDrawNext();
    if (!started) setExhaustedOpen(true);
    else {
      void playR3PromptCue("g2-card", soundPreferences);
      if (soundPreferences.hapticsEnabled) {
        triggerHaptic([10, 26, 10, 32, 16]);
        triggerVisualFeedback();
      }
    }
  }

  function restartCycle(): void {
    setExhaustedOpen(false);
    const started = onRestartCycle();
    if (started) {
      void playR3PromptCue("g2-card", soundPreferences);
      if (soundPreferences.hapticsEnabled) {
        triggerHaptic([10, 26, 10, 32, 16]);
        triggerVisualFeedback();
      }
    }
    else setExhaustedOpen(true);
  }

  const ready = !currentContentId || interaction.phase === "ready";
  const transitioning = interaction.phase === "transitioning";

  return (
    <section className="r3-game r3-g2" aria-label={copy(language, "เกมฉันไม่เคย", "Never Have I Ever")}>
      <div className="r3-game-meta">
        <span className="r3-mode-pill">{mode === "adult" ? "18+ · 20+" : "GENERAL"}</span>
        <span className="r3-difficulty-pill">{copy(language,
          difficulty === "basic" ? "พื้นฐาน" : difficulty === "medium" ? "ปานกลาง" : "สูง",
          difficulty === "basic" ? "Basic" : difficulty === "medium" ? "Medium" : "High")}</span>
      </div>

      <button
        type="button"
        className={`r3-g2-card ${ready ? "is-ready" : ""} ${transitioning ? "is-transitioning" : ""}`}
        onClick={advance}
        disabled={transitioning}
        aria-busy={transitioning}
        aria-label={ready
          ? copy(language, "แตะเพื่อเปิดการ์ด", "Tap to reveal")
          : copy(language, "แตะการ์ดเพื่อดูข้อความถัดไป", "Tap for the next statement")}
      >
        {ready ? (
          <span className="r3-card-back">
            <span className="r3-card-icon">🙋</span>
            <strong>{copy(language, "ฉันไม่เคย...", "NEVER HAVE I EVER")}</strong>
            <small>{copy(language, "แตะเพื่อเปิดการ์ด", "Tap to reveal")}</small>
          </span>
        ) : (
          <span className="r3-card-face">
            <span className="r3-card-category">
              <span>{category?.icon ?? "🙋"}</span>
              <small>{category?.label[language] ?? copy(language, "ฉันไม่เคย...", "NEVER HAVE I EVER")}</small>
            </span>
            <strong className="r3-g2-statement">
              {currentContentSnapshot?.[language] ?? copy(language, "กำลังเปิดการ์ด...", "Revealing card...")}
            </strong>
            <span className="r3-card-tap-hint">
              {copy(language, "แตะการ์ดเพื่อไปต่อ", "Tap the card for the next one")}
            </span>
          </span>
        )}
      </button>

      <p className="r3-house-rule">
        {copy(language,
          "ใครที่เคยทำอาจจิบหรือรับ 1 ช็อตตามข้อตกลงของวง ใครไม่สะดวกข้ามได้",
          "If you’ve done it, you may take a sip or one agreed shot. Anyone can pass.")}
      </p>
      {exhaustedOpen && (
        <div className="r3-exhaustion-backdrop" role="presentation">
          <section className="r3-exhaustion-dialog" role="dialog" aria-modal="true" aria-labelledby="g2-exhausted-title">
            <h2 id="g2-exhausted-title">{copy(language, "การ์ดในชุดนี้หมดแล้ว", "You've reached the end of this set")}</h2>
            <p>{copy(language, "เริ่มรอบเนื้อหาใหม่เพื่อสุ่มการ์ดทั้งหมดอีกครั้ง หรือออกจากเกม", "Start a fresh content cycle or leave this game.")}</p>
            <button className="button primary" onClick={restartCycle}>{copy(language, "เริ่มชุดคำถามใหม่", "Start a fresh cycle")}</button>
            <button className="button subtle" onClick={onExit}>{copy(language, "ออกจากเกม", "Exit game")}</button>
          </section>
        </div>
      )}
    </section>
  );
}
