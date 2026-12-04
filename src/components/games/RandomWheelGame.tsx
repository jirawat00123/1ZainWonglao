import { useEffect, useMemo, useRef, useState } from "react";
import type { Difficulty, GameInteractionState, Language, LocalizedText } from "../../v3/model";
import type { AppPreferences } from "../../v3/preferences";
import { calculateWheelRotation, getAvailableRandomWheelOutcomes, getRandomIndex } from "../../v3/games/randomWheel";
import type { RandomWheelOutcome } from "../../v3/games/randomWheelContent";
import { playWheelTickSound } from "../../v3/media";

type RandomWheelInteraction = Extract<GameInteractionState, { kind: "random-wheel" }>;

interface RandomWheelGameProps {
  language: Language;
  difficulty: Difficulty;
  interaction: RandomWheelInteraction;
  usedContentIds: string[];
  currentContentId: string | null;
  currentContentSnapshot: LocalizedText | null;
  cycleNumber: number;
  soundPreferences: AppPreferences;
  onSpinStart: () => void;
  onRecordResult: (outcome: RandomWheelOutcome, rotation: number) => void;
  onSpinStop: () => void;
  onResetCycle: () => void;
  onExitGame: () => void;
}

const WHEEL_COLORS = ["one", "two", "three", "four", "five", "six"] as const;
const SPIN_DURATION_MS = 5400;

function polarPoint(angleDegrees: number, radius: number): { x: number; y: number } {
  const angle = (angleDegrees * Math.PI) / 180;
  return {
    x: 200 + Math.cos(angle) * radius,
    y: 200 + Math.sin(angle) * radius
  };
}

function createSegmentPath(index: number, count: number): string {
  const start = -90 + (index * 360) / count;
  const end = -90 + ((index + 1) * 360) / count;
  const first = polarPoint(start, 188);
  const second = polarPoint(end, 188);
  const largeArc = end - start > 180 ? 1 : 0;
  return `M 200 200 L ${first.x} ${first.y} A 188 188 0 ${largeArc} 1 ${second.x} ${second.y} Z`;
}

function shortWheelLabel(label: string): string {
  const maximum = 9;
  return label.length > maximum ? `${label.slice(0, maximum - 1)}…` : label;
}

function currentOutcomeText(
  outcome: RandomWheelOutcome | undefined,
  snapshot: LocalizedText | null,
  language: Language
): string | null {
  if (outcome) return outcome.prompt[language];
  return snapshot?.[language] ?? null;
}

export default function RandomWheelGame(props: RandomWheelGameProps) {
  const {
    language, difficulty, interaction, usedContentIds, currentContentId,
    currentContentSnapshot, cycleNumber, soundPreferences, onSpinStart,
    onRecordResult, onSpinStop, onResetCycle, onExitGame
  } = props;
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinOutcomes, setSpinOutcomes] = useState<RandomWheelOutcome[] | null>(null);
  const finishTimer = useRef<number | null>(null);
  const spinningRef = useRef(false);

  const availableOutcomes = useMemo(
    () => getAvailableRandomWheelOutcomes(difficulty, usedContentIds),
    [difficulty, usedContentIds]
  );
  const displayedOutcomes = isSpinning && spinOutcomes ? spinOutcomes : availableOutcomes;
  const savedOutcome = useMemo(
    () => getAvailableRandomWheelOutcomes(difficulty, []).find((item) => item.id === (currentContentId ?? interaction.currentOutcomeId)),
    [difficulty, currentContentId, interaction.currentOutcomeId]
  );
  const resultText = currentOutcomeText(savedOutcome, currentContentSnapshot, language);
  const exhausted = !isSpinning && availableOutcomes.length === 0 && usedContentIds.length > 0;
  const totalOutcomes = getAvailableRandomWheelOutcomes(difficulty, []).length;
  const usedForDifficulty = totalOutcomes - availableOutcomes.length;

  function finishSpin(): void {
    if (!spinningRef.current) return;
    spinningRef.current = false;
    setIsSpinning(false);
    setSpinOutcomes(null);
    if (finishTimer.current !== null) {
      window.clearTimeout(finishTimer.current);
      finishTimer.current = null;
    }
    onSpinStop();
  }

  useEffect(() => {
    if (!isSpinning) return;
    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    finishTimer.current = window.setTimeout(finishSpin, prefersReducedMotion ? 40 : SPIN_DURATION_MS + 120);
    return () => {
      if (finishTimer.current !== null) {
        window.clearTimeout(finishTimer.current);
        finishTimer.current = null;
      }
    };
  }, [isSpinning]);

  useEffect(() => {
    if (!isSpinning) return;
    const tickTimer = window.setInterval(() => playWheelTickSound(soundPreferences), 145);
    return () => window.clearInterval(tickTimer);
  }, [isSpinning, soundPreferences.soundEffectsEnabled, soundPreferences.soundEffectsVolume]);

  useEffect(() => () => {
    if (finishTimer.current !== null) window.clearTimeout(finishTimer.current);
  }, []);

  function spinWheel(): void {
    if (isSpinning || availableOutcomes.length === 0) return;

    const selectedIndex = getRandomIndex(availableOutcomes.length);
    const selected = availableOutcomes[selectedIndex];
    if (!selected) return;

    const rotation = calculateWheelRotation(
      interaction.rotation,
      selectedIndex,
      availableOutcomes.length,
      5
    );

    setSpinOutcomes(availableOutcomes);
    spinningRef.current = true;
    setIsSpinning(true);
    onSpinStart();
    onRecordResult(selected, rotation);
  }

  const centerLabel = isSpinning
    ? (language === "th" ? "กำลังหมุน" : "SPINNING")
    : (language === "th" ? "หมุนวงล้อ" : "SPIN");

  return (
    <section className="random-wheel-game" aria-label={language === "th" ? "เกมวงล้อสุ่มคำสั่ง" : "Random Wheel game"}>
      <div className="random-wheel-status">
        <span className="wheel-difficulty">{language === "th" ? `ระดับ${difficulty === "basic" ? "พื้นฐาน" : difficulty === "medium" ? "ปานกลาง" : "สูง"}` : difficulty[0].toUpperCase() + difficulty.slice(1)}</span>
        <span>{language === "th" ? `รอบที่ ${cycleNumber}` : `Cycle ${cycleNumber}`}</span>
        <span>{language === "th" ? `เหลือ ${availableOutcomes.length}/${totalOutcomes} ช่อง` : `${availableOutcomes.length}/${totalOutcomes} left`}</span>
      </div>

      <div className="random-wheel-layout">
        <div className="random-wheel-stage">
          <div className="random-wheel-pointer" aria-hidden="true" />
          <div
            className={`random-wheel-rotor${isSpinning ? " is-spinning" : ""}`}
            style={{ transform: `rotate(${interaction.rotation}deg)` }}
            onTransitionEnd={(event) => {
              if (event.target === event.currentTarget && isSpinning) finishSpin();
            }}
          >
            <svg className="random-wheel-svg" viewBox="0 0 400 400" role="img" aria-label={language === "th" ? "วงล้อคำสั่งที่ยังไม่เคยออก" : "Wheel of unused commands"}>
              <circle cx="200" cy="200" r="193" className="wheel-outer-ring" />
              {displayedOutcomes.map((outcome, index) => {
                const count = displayedOutcomes.length;
                const midAngle = -90 + ((index + 0.5) * 360) / count;
                const point = polarPoint(midAngle, count <= 8 ? 128 : 139);
                return (
                  <g key={outcome.id}>
                    <path d={createSegmentPath(index, count)} className={`wheel-segment wheel-segment-${WHEEL_COLORS[index % WHEEL_COLORS.length]}`} />
                    <text
                      x={point.x}
                      y={point.y}
                      className="wheel-segment-label"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {shortWheelLabel(outcome.label[language])}
                    </text>
                  </g>
                );
              })}
              <circle cx="200" cy="200" r="48" className="wheel-center-ring" />
            </svg>
          </div>
          <button
            type="button"
            className="random-wheel-center-button"
            onClick={spinWheel}
            disabled={isSpinning || availableOutcomes.length === 0}
            aria-label={language === "th" ? "แตะเพื่อหมุนวงล้อ" : "Tap to spin the wheel"}
          >
            <span className="wheel-center-icon" aria-hidden="true">✦</span>
            <strong>{centerLabel}</strong>
          </button>
        </div>

        <aside className="random-wheel-side-panel">
          {isSpinning ? (
            <div className="random-wheel-empty-card" role="status" aria-live="polite">
              <span className="eyebrow">{language === "th" ? "กำลังหมุนวงล้อ" : "WHEEL SPINNING"}</span>
              <h2>{language === "th" ? "ลุ้นคำสั่งถัดไป..." : "The next command is coming..."}</h2>
              <p>{language === "th" ? "วงล้อกำลังชะลอความเร็ว" : "The wheel is slowing down."}</p>
            </div>
          ) : resultText ? (
            <div className="random-wheel-result-card" aria-live="polite">
              <span className="eyebrow">{language === "th" ? "ผลลัพธ์ล่าสุด" : "LATEST RESULT"}</span>
              <h2>{language === "th" ? "คำสั่งของคุณ" : "Your command"}</h2>
              <p>{resultText}</p>
              <small>{language === "th" ? "กิจกรรมเป็นความสมัครใจ" : "Participation is always voluntary."}</small>
            </div>
          ) : (
            <div className="random-wheel-empty-card">
              <span className="eyebrow">{language === "th" ? "พร้อมเริ่มแล้ว" : "READY WHEN YOU ARE"}</span>
              <h2>{language === "th" ? "แตะวงล้อเพื่อสุ่มคำสั่ง" : "Tap the wheel to spin"}</h2>
              <p>{language === "th" ? "คำสั่งจะไม่ซ้ำจนกว่าจะใช้ครบทุกช่องในระดับนี้" : "Commands will not repeat until this difficulty pool is exhausted."}</p>
            </div>
          )}
          <div className="random-wheel-progress">
            <div className="wheel-progress-heading">
              <span>{language === "th" ? "ใช้ไปแล้วในระดับนี้" : "Used in this level"}</span>
              <strong>{usedForDifficulty}/{totalOutcomes}</strong>
            </div>
            <div className="wheel-progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={totalOutcomes} aria-valuenow={usedForDifficulty} aria-label={language === "th" ? "ความคืบหน้าคำสั่ง" : "Command progress"}>
              <span style={{ width: `${totalOutcomes === 0 ? 0 : (usedForDifficulty / totalOutcomes) * 100}%` }} />
            </div>
          </div>
          <p className="random-wheel-hint">{language === "th" ? "แตะปุ่มกลางวงล้ออีกครั้งเพื่อสุ่มคำสั่งถัดไป" : "Tap the centre again for the next command."}</p>
        </aside>
      </div>

      {exhausted && (
        <div className="wheel-exhausted-backdrop" role="presentation">
          <section className="wheel-exhausted-dialog" role="dialog" aria-modal="true" aria-labelledby="wheel-exhausted-title">
            <span className="eyebrow">{language === "th" ? "ใช้ครบทุกคำสั่งแล้ว" : "POOL COMPLETE"}</span>
            <h2 id="wheel-exhausted-title">{language === "th" ? "คำสั่งในระดับนี้หมดแล้ว" : "No unused commands remain"}</h2>
            <p>{language === "th" ? "ต้องการเริ่มรอบคำสั่งใหม่ หรือออกจากเกม? ระบบจะไม่สุ่มคำสั่งซ้ำให้เอง" : "Start a new content cycle or exit this game? The app will not repeat commands automatically."}</p>
            <div className="wheel-exhausted-actions">
              <button className="button primary" onClick={onResetCycle}>{language === "th" ? "เริ่มรอบใหม่" : "Start new cycle"}</button>
              <button className="button subtle" onClick={onExitGame}>{language === "th" ? "ออกจากเกม" : "Exit game"}</button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
