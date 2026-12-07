import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import type {
  Difficulty,
  GameInteractionState,
  Language,
  RandomWheelCategory,
  RandomWheelTheme
} from "../../v3/model";
import type { AppPreferences } from "../../v3/preferences";
import {
  calculateWheelRotation,
  selectNextRandomWheelOutcome
} from "../../v3/games/randomWheel";
import {
  getRandomWheelPool,
  RANDOM_WHEEL_CATEGORIES,
  type RandomWheelOutcome
} from "../../v3/games/randomWheelContent";
import {
  getHapticsSupport,
  playGameSound,
  playWheelTickSound,
  triggerHaptic
} from "../../v3/media";

type RandomWheelInteraction = Extract<GameInteractionState, { kind: "random-wheel" }>;

interface RandomWheelGameProps {
  language: Language;
  difficulty: Difficulty;
  interaction: RandomWheelInteraction;
  currentContentId: string | null;
  soundPreferences: AppPreferences;
  onSpinStart: () => void;
  onRecordResult: (
    outcome: RandomWheelOutcome,
    category: RandomWheelCategory,
    fromRotation: number,
    targetRotation: number,
    spinStartedAt: string,
    spinDurationMs: number
  ) => void;
  onSpinAcceleration: (
    fromRotation: number,
    targetRotation: number,
    spinStartedAt: string,
    spinDurationMs: number
  ) => void;
  onSpinStop: () => void;
  onRevealResult: () => void;
  onWheelThemeChange: (theme: RandomWheelTheme) => void;
}

const NORMAL_SPIN_MS = 10_000;
const ACCELERATED_STOP_MS = 1_500;
const REVEAL_DELAY_MS = 1_000;
const WHEEL_SLICE_COUNT = 6;

const WHEEL_THEMES: { id: RandomWheelTheme; label: Record<Language, string> }[] = [
  { id: "carnival", label: { th: "Carnival · เกมโชว์", en: "Carnival" } },
  { id: "casino", label: { th: "Casino Premium", en: "Casino Premium" } },
  { id: "party", label: { th: "Mobile Party Game", en: "Mobile Party Game" } }
];

function normalizeAngle(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

function polarPoint(angleDegrees: number, radius: number): { x: number; y: number } {
  const angle = (angleDegrees * Math.PI) / 180;
  return {
    x: 200 + Math.cos(angle) * radius,
    y: 200 + Math.sin(angle) * radius
  };
}

function createSegmentPath(index: number): string {
  const start = -90 + (index * 360) / WHEEL_SLICE_COUNT;
  const end = -90 + ((index + 1) * 360) / WHEEL_SLICE_COUNT;
  const first = polarPoint(start, 181);
  const second = polarPoint(end, 181);
  return `M 200 200 L ${first.x} ${first.y} A 181 181 0 0 1 ${second.x} ${second.y} Z`;
}

function easeOutCubic(progress: number): number {
  return 1 - Math.pow(1 - progress, 3);
}

function categoryLabel(mode: "general" | "adult", language: Language): string {
  return mode === "adult"
    ? (language === "th" ? "ADULT · 20+" : "ADULT · 20+")
    : (language === "th" ? "GENERAL" : "GENERAL");
}

function resultCopy(
  outcome: RandomWheelOutcome | undefined,
  language: Language
): { title: string; prompt: string; penaltyShots: number } | null {
  if (!outcome) return null;
  return {
    title: outcome.label[language],
    prompt: outcome.prompt[language],
    penaltyShots: outcome.penaltyShots
  };
}

export default function RandomWheelGame(props: RandomWheelGameProps) {
  const {
    language,
    difficulty,
    interaction,
    currentContentId,
    soundPreferences,
    onSpinStart,
    onRecordResult,
    onSpinAcceleration,
    onSpinStop,
    onRevealResult,
    onWheelThemeChange
  } = props;

  const wheelTheme = interaction.wheelTheme ?? "carnival";
  const mode = interaction.mode;
  const fullPool = useMemo(
    () => getRandomWheelPool(mode, difficulty),
    [mode, difficulty]
  );
  const selectedOutcome = useMemo(
    () => fullPool.find((item) => item.id === (currentContentId ?? interaction.currentOutcomeId)),
    [fullPool, currentContentId, interaction.currentOutcomeId]
  );
  const selectedCategory = useMemo(
    () => RANDOM_WHEEL_CATEGORIES.find((item) => item.id === interaction.currentCategoryId),
    [interaction.currentCategoryId]
  );
  const result = resultCopy(selectedOutcome, language);

  const rotorRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const spinningRef = useRef(false);
  const acceleratedRef = useRef(false);
  const animationStartTimeRef = useRef(0);
  const animationDurationRef = useRef(NORMAL_SPIN_MS);
  const animationFromRotationRef = useRef(interaction.phase === "spinning"
    ? (interaction.spinFromRotation ?? interaction.rotation)
    : interaction.rotation);
  const animationTargetRotationRef = useRef(interaction.rotation);
  const displayRotationRef = useRef(animationFromRotationRef.current);
  const lastTickRotationRef = useRef(animationFromRotationRef.current);
  const pendingRevealRef = useRef(interaction.phase === "revealing");
  const onSpinStopRef = useRef(onSpinStop);
  const onRevealResultRef = useRef(onRevealResult);
  const didResumeRef = useRef(false);

  onSpinStopRef.current = onSpinStop;
  onRevealResultRef.current = onRevealResult;

  const [isSpinning, setIsSpinning] = useState(interaction.phase === "spinning");
  const [isAccelerating, setIsAccelerating] = useState(false);
  const [isRevealPending, setIsRevealPending] = useState(interaction.phase === "revealing");
  const [isResultVisible, setIsResultVisible] = useState(interaction.phase === "result");
  const [isResultDismissed, setIsResultDismissed] = useState(false);
  const [pointerTick, setPointerTick] = useState(0);
  const [revealSequence, setRevealSequence] = useState(0);

  function clearAnimationFrame(): void {
    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }

  function applyRotation(rotation: number, playTicks: boolean): void {
    const previous = lastTickRotationRef.current;
    const current = Math.max(previous, rotation);
    const crossings = Math.max(
      0,
      Math.floor((current + 0.0001) / 60) - Math.floor((previous + 0.0001) / 60)
    );

    displayRotationRef.current = rotation;
    const rotor = rotorRef.current;
    if (rotor) rotor.style.transform = `rotate(${rotation}deg)`;

    if (playTicks && crossings > 0) {
      for (let index = 0; index < crossings; index += 1) {
        playWheelTickSound(soundPreferences);
        if (soundPreferences.hapticsEnabled && getHapticsSupport().supported) {
          triggerHaptic(7);
        }
      }
      setPointerTick((value) => value + crossings);
    }
    lastTickRotationRef.current = current;
  }

  function scheduleReveal(remainingMs: number): void {
    if (revealTimerRef.current !== null) return;
    pendingRevealRef.current = true;
    setIsRevealPending(true);
    revealTimerRef.current = window.setTimeout(() => {
      revealTimerRef.current = null;
      pendingRevealRef.current = false;
      setIsRevealPending(false);
      setIsResultVisible(true);
      setIsResultDismissed(false);
      setRevealSequence((value) => value + 1);
      onRevealResultRef.current();
      void playGameSound("random-wheel", "reveal", soundPreferences);
    }, Math.max(0, remainingMs));
  }

  function finishSpin(): void {
    if (!spinningRef.current) return;
    spinningRef.current = false;
    clearAnimationFrame();

    const finalRotation = animationTargetRotationRef.current;
    applyRotation(finalRotation, false);
    setIsSpinning(false);
    setIsAccelerating(false);
    setIsRevealPending(true);
    pendingRevealRef.current = true;
    onSpinStopRef.current();
    scheduleReveal(REVEAL_DELAY_MS);
  }

  function runElapsedAnimation(
    fromRotation: number,
    targetRotation: number,
    durationMs: number,
    elapsedMs = 0
  ): void {
    clearAnimationFrame();
    animationFromRotationRef.current = fromRotation;
    animationTargetRotationRef.current = targetRotation;
    animationDurationRef.current = durationMs;
    animationStartTimeRef.current = performance.now() - Math.max(0, elapsedMs);
    spinningRef.current = true;
    setIsSpinning(true);
    setIsAccelerating(durationMs === ACCELERATED_STOP_MS);

    const initialProgress = Math.min(1, Math.max(0, elapsedMs / durationMs));
    const initialRotation = fromRotation
      + (targetRotation - fromRotation) * easeOutCubic(initialProgress);
    displayRotationRef.current = initialRotation;
    lastTickRotationRef.current = initialRotation;
    applyRotation(initialRotation, false);

    const animate = (now: number): void => {
      if (!spinningRef.current) return;
      const elapsed = Math.max(0, now - animationStartTimeRef.current);
      const progress = Math.min(1, elapsed / animationDurationRef.current);
      const eased = easeOutCubic(progress);
      const rotation = animationFromRotationRef.current
        + (animationTargetRotationRef.current - animationFromRotationRef.current) * eased;
      applyRotation(rotation, true);

      if (progress >= 1) {
        finishSpin();
        return;
      }
      animationFrameRef.current = window.requestAnimationFrame(animate);
    };

    if (elapsedMs >= durationMs) {
      finishSpin();
      return;
    }
    animationFrameRef.current = window.requestAnimationFrame(animate);
  }

  function spinWheel(): void {
    if (spinningRef.current || pendingRevealRef.current || interaction.phase === "revealing") return;

    const selection = selectNextRandomWheelOutcome(mode, difficulty);
    if (!selection) return;

    const selectedIndex = RANDOM_WHEEL_CATEGORIES.findIndex((item) => item.id === selection.category);
    if (selectedIndex < 0) return;

    const fromRotation = displayRotationRef.current;
    const targetRotation = calculateWheelRotation(
      fromRotation,
      selectedIndex,
      WHEEL_SLICE_COUNT,
      8
    );
    const spinStartedAt = new Date().toISOString();

    acceleratedRef.current = false;
    setIsResultVisible(false);
    setIsResultDismissed(false);
    setIsRevealPending(false);
    pendingRevealRef.current = false;

    onSpinStart();
    onRecordResult(
      selection.outcome,
      selection.category,
      fromRotation,
      targetRotation,
      spinStartedAt,
      NORMAL_SPIN_MS
    );
    runElapsedAnimation(fromRotation, targetRotation, NORMAL_SPIN_MS);
  }

  function accelerateSpin(): void {
    if (!spinningRef.current || acceleratedRef.current) return;

    acceleratedRef.current = true;
    const fromRotation = displayRotationRef.current;
    const targetRotation = animationTargetRotationRef.current;
    const spinStartedAt = new Date().toISOString();

    onSpinAcceleration(
      fromRotation,
      targetRotation,
      spinStartedAt,
      ACCELERATED_STOP_MS
    );
    runElapsedAnimation(fromRotation, targetRotation, ACCELERATED_STOP_MS);
  }

  function handleWheelSurfaceTap(event: MouseEvent<HTMLDivElement>): void {
    const target = event.target as HTMLElement;
    if (target.closest(".random-wheel-center-button")) return;
    if (spinningRef.current) accelerateSpin();
  }

  function dismissMobileResult(event: MouseEvent<HTMLElement>): void {
    event.stopPropagation();
    setIsResultDismissed(true);
  }

  useEffect(() => {
    if (!spinningRef.current) {
      const baseRotation = interaction.phase === "spinning"
        ? (interaction.spinFromRotation ?? interaction.rotation)
        : interaction.rotation;
      displayRotationRef.current = baseRotation;
      lastTickRotationRef.current = baseRotation;
      const rotor = rotorRef.current;
      if (rotor && interaction.phase !== "spinning") {
        rotor.style.transform = `rotate(${interaction.rotation}deg)`;
      }
    }

    if (interaction.phase === "result") {
      setIsResultVisible(true);
      setIsRevealPending(false);
      pendingRevealRef.current = false;
      return;
    }

    if (interaction.phase === "revealing") {
      const startedAt = interaction.revealStartedAt
        ? Date.parse(interaction.revealStartedAt)
        : Date.now();
      const elapsed = Math.max(0, Date.now() - startedAt);
      scheduleReveal(REVEAL_DELAY_MS - elapsed);
      return;
    }

    if (interaction.phase === "spinning" && !spinningRef.current && !didResumeRef.current) {
      didResumeRef.current = true;
      const startedAt = interaction.spinStartedAt ? Date.parse(interaction.spinStartedAt) : Date.now();
      const elapsed = Math.max(0, Date.now() - startedAt);
      runElapsedAnimation(
        interaction.spinFromRotation ?? interaction.rotation,
        interaction.rotation,
        interaction.spinDurationMs ?? NORMAL_SPIN_MS,
        elapsed
      );
    }
  }, [
    interaction.phase,
    interaction.rotation,
    interaction.spinFromRotation,
    interaction.spinStartedAt,
    interaction.spinDurationMs,
    interaction.revealStartedAt
  ]);

  useEffect(() => () => {
    spinningRef.current = false;
    clearAnimationFrame();
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }, []);

  const centerLabel = isSpinning
    ? isAccelerating
      ? (language === "th" ? "กำลังหยุด..." : "STOPPING...")
      : (language === "th" ? "แตะเพื่อเร่งหยุด" : "TAP TO STOP")
    : isRevealPending
      ? (language === "th" ? "กำลังเปิดผล..." : "REVEALING...")
      : (language === "th" ? "หมุนวงล้อ" : "SPIN");

  const resultCategory = selectedCategory
    ? selectedCategory.label[language]
    : (language === "th" ? "ผลลัพธ์" : "RESULT");

  return (
    <section
      className={`random-wheel-game wheel-theme-${wheelTheme}`}
      aria-label={language === "th" ? "เกมวงล้อสุ่มคำสั่ง" : "Random Wheel game"}
    >
      <div className="random-wheel-status">
        <span className="wheel-difficulty">
          {language === "th"
            ? `ระดับ${difficulty === "basic" ? "พื้นฐาน" : difficulty === "medium" ? "ปานกลาง" : "สูง"}`
            : difficulty[0].toUpperCase() + difficulty.slice(1)}
        </span>
        <span className={`wheel-mode-badge ${mode === "adult" ? "adult" : "general"}`}>
          {categoryLabel(mode, language)}
        </span>
        <label className="wheel-theme-control">
          <span>{language === "th" ? "รูปแบบวงล้อ" : "Wheel style"}</span>
          <select
            value={wheelTheme}
            aria-label={language === "th" ? "เลือกรูปแบบวงล้อ" : "Choose wheel style"}
            onChange={(event) => onWheelThemeChange(event.target.value as RandomWheelTheme)}
          >
            {WHEEL_THEMES.map((theme) => (
              <option key={theme.id} value={theme.id}>{theme.label[language]}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="random-wheel-layout">
        <div
          className="random-wheel-stage"
          onClick={handleWheelSurfaceTap}
          aria-label={language === "th" ? "พื้นที่วงล้อ 6 หมวด" : "Six-category wheel"}
        >
          <div className="random-wheel-pointer-wrap" aria-hidden="true">
            <div key={pointerTick} className="random-wheel-pointer wheel-pointer-tick" />
          </div>
          <div ref={rotorRef} className="random-wheel-rotor">
            <svg
              className="random-wheel-svg"
              viewBox="0 0 400 400"
              role="img"
              aria-label={language === "th" ? "วงล้อ 6 หมวด" : "Six fixed category slices"}
            >
              <circle cx="200" cy="200" r="191" className="wheel-outer-ring" />
              {RANDOM_WHEEL_CATEGORIES.map((category, index) => {
                const midAngle = -90 + ((index + 0.5) * 360) / WHEEL_SLICE_COUNT;
                const iconPoint = polarPoint(midAngle, 124);
                const labelPoint = polarPoint(midAngle, 160);
                let labelRotation = midAngle + 90;
                if (labelRotation > 90 && labelRotation < 270) labelRotation += 180;
                const isWinner = !isSpinning
                  && (isRevealPending || isResultVisible)
                  && category.id === interaction.currentCategoryId;
                return (
                  <g key={category.id}>
                    <path
                      d={createSegmentPath(index)}
                      className={`wheel-segment wheel-segment-${category.id}${isWinner ? " is-winner" : ""}`}
                      style={{ fill: category.color }}
                    />
                    <text
                      x={iconPoint.x}
                      y={iconPoint.y}
                      className="wheel-segment-icon"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {category.symbol}
                    </text>
                    <text
                      x={labelPoint.x}
                      y={labelPoint.y}
                      transform={`rotate(${labelRotation} ${labelPoint.x} ${labelPoint.y})`}
                      className="wheel-segment-label"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {category.shortLabel[language]}
                    </text>
                  </g>
                );
              })}
              <circle cx="200" cy="200" r="49" className="wheel-center-ring" />
            </svg>
          </div>
          <button
            type="button"
            className="random-wheel-center-button"
            onClick={() => {
              if (isSpinning) accelerateSpin();
              else spinWheel();
            }}
            disabled={isAccelerating || isRevealPending}
            aria-label={
              language === "th"
                ? isSpinning ? "แตะหนึ่งครั้งเพื่อเร่งหยุดหมวดเดิม" : "แตะเพื่อหมุนวงล้อ"
                : isSpinning ? "Tap once to accelerate the same category" : "Tap to spin the wheel"
            }
          >
            <span className="wheel-center-icon" aria-hidden="true">✦</span>
            <strong>{centerLabel}</strong>
          </button>
        </div>

        <aside className="random-wheel-side-panel">
          {isSpinning ? (
            <div className="random-wheel-empty-card" role="status" aria-live="polite">
              <span className="eyebrow">{language === "th" ? "กำลังหมุนวงล้อ" : "WHEEL SPINNING"}</span>
              <h2>{language === "th" ? "ลุ้นหมวดถัดไป..." : "The next category is coming..."}</h2>
              <p>{language === "th" ? "วงล้อมี 6 หมวด แตะหนึ่งครั้งเพื่อเร่งหยุด" : "Six fixed categories. Tap once to accelerate the stop."}</p>
            </div>
          ) : isResultVisible && result && selectedCategory ? (
            <div className="random-wheel-result-card" aria-live="polite">
              <div className="wheel-confetti" key={revealSequence} aria-hidden="true">
                {Array.from({ length: 12 }, (_, index) => <span key={index} />)}
              </div>
              <span className="eyebrow">{resultCategory}</span>
              <span className="wheel-result-category-symbol" aria-hidden="true">{selectedCategory.symbol}</span>
              {mode === "adult" && <span className="wheel-result-adult-tag">ADULT · 20+</span>}
              <h2>{result.title}</h2>
              <p>{result.prompt}</p>
              {result.penaltyShots > 0 && (
                <span className="wheel-penalty-label">
                  {language === "th"
                    ? `โทษตามการ์ด: สูงสุด ${result.penaltyShots} ช็อตต่อคน`
                    : `Card penalty: up to ${result.penaltyShots} shot(s) per person`}
                </span>
              )}
            </div>
          ) : (
            <div className="random-wheel-empty-card">
              <span className="eyebrow">{language === "th" ? "พร้อมเริ่มแล้ว" : "READY WHEN YOU ARE"}</span>
              <h2>{language === "th" ? "แตะปุ่มกลางวงล้อเพื่อเริ่ม" : "Tap the centre to spin"}</h2>
              <p>{language === "th" ? "ระบบสุ่มหมวดก่อน แล้วจึงสุ่มภารกิจในหมวดนั้น" : "The game draws a category first, then a task from that category."}</p>
            </div>
          )}
        </aside>
      </div>

      {isResultVisible && result && selectedCategory && !isResultDismissed && (
        <div className="wheel-result-overlay" role="presentation">
          <section
            className="wheel-mobile-result-card"
            role="button"
            tabIndex={0}
            aria-label={language === "th" ? "แตะเพื่อปิดผลลัพธ์และกลับสู่วงล้อ" : "Tap to close the result and return to the wheel"}
            onClick={dismissMobileResult}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                event.stopPropagation();
                setIsResultDismissed(true);
              }
            }}
          >
            <span className="eyebrow">{resultCategory}</span>
            <span className="wheel-result-category-symbol" aria-hidden="true">{selectedCategory.symbol}</span>
            {mode === "adult" && <span className="wheel-result-adult-tag">ADULT · 20+</span>}
            <h2>{result.title}</h2>
            <p>{result.prompt}</p>
            {result.penaltyShots > 0 && (
              <span className="wheel-penalty-label">
                {language === "th" ? `โทษตามการ์ด: ${result.penaltyShots} ช็อต` : `Card penalty: ${result.penaltyShots} shot(s)`}
              </span>
            )}
            <small>{language === "th" ? "แตะการ์ดนี้เพื่อกลับสู่วงล้อ" : "Tap this card to return to the wheel."}</small>
          </section>
        </div>
      )}
    </section>
  );
}
