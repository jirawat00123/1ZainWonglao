import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import type {
  Difficulty,
  GameInteractionState,
  Language,
  LocalizedText,
  RandomWheelTheme
} from "../../v3/model";
import type { AppPreferences } from "../../v3/preferences";
import {
  calculateWheelRotation,
  selectNextRandomWheelOutcome
} from "../../v3/games/randomWheel";
import {
  getRandomWheelPool,
  type RandomWheelFamily,
  type RandomWheelOutcome
} from "../../v3/games/randomWheelContent";
import {
  getHapticsSupport,
  playGameSound,
  playWheelTickSound,
  triggerHaptic,
  triggerVisualFeedback
} from "../../v3/media";

type RandomWheelInteraction = Extract<GameInteractionState, { kind: "random-wheel" }>;

interface RandomWheelGameProps {
  language: Language;
  difficulty: Difficulty;
  interaction: RandomWheelInteraction;
  usedContentIds: string[];
  currentContentId: string | null;
  currentContentSnapshot: LocalizedText | null;
  soundPreferences: AppPreferences;
  onSpinStart: () => void;
  onRecordResult: (outcome: RandomWheelOutcome, rotation: number, cycleReset: boolean) => void;
  onSpinStop: () => void;
  onWheelThemeChange: (theme: RandomWheelTheme) => void;
}

const NORMAL_SPIN_MS = 10_000;
const ACCELERATED_STOP_MS = 1_500;
const REVEAL_DELAY_MS = 1_000;
const SPIN_EASING = "cubic-bezier(0.08, 0.78, 0.13, 1)";

const FAMILY_VISUALS: Record<RandomWheelFamily, { symbol: string; className: string }> = {
  A: { symbol: "⚡", className: "family-a" },
  B: { symbol: "⭐", className: "family-b" },
  C: { symbol: "💬", className: "family-c" },
  D: { symbol: "😂", className: "family-d" },
  E: { symbol: "❤️", className: "family-e" },
  F: { symbol: "🎲", className: "family-f" }
};

const WHEEL_THEMES: { id: RandomWheelTheme; label: Record<Language, string> }[] = [
  { id: "carnival", label: { th: "คาร์นิวัล", en: "Carnival" } },
  { id: "casino", label: { th: "คาสิโนพรีเมียม", en: "Casino Premium" } },
  { id: "party", label: { th: "ปาร์ตี้เกม", en: "Party Game" } }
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

function createSegmentPath(index: number, count: number): string {
  const start = -90 + (index * 360) / count;
  const end = -90 + ((index + 1) * 360) / count;
  const first = polarPoint(start, 188);
  const second = polarPoint(end, 188);
  const largeArc = end - start > 180 ? 1 : 0;
  return `M 200 200 L ${first.x} ${first.y} A 188 188 0 ${largeArc} 1 ${second.x} ${second.y} Z`;
}

function readRenderedAngle(element: HTMLElement): number {
  const transform = window.getComputedStyle(element).transform;
  if (!transform || transform === "none") return 0;

  const values = transform.slice(transform.indexOf("(") + 1, -1).split(",").map(Number);
  if (values.length < 2 || !Number.isFinite(values[0]) || !Number.isFinite(values[1])) return 0;
  return normalizeAngle((Math.atan2(values[1], values[0]) * 180) / Math.PI);
}

function resultCopy(
  outcome: RandomWheelOutcome | undefined,
  snapshot: LocalizedText | null,
  language: Language
): { title: string; prompt: string; isAdult: boolean } | null {
  if (outcome) {
    return {
      title: outcome.label[language],
      prompt: outcome.prompt[language],
      isAdult: outcome.isAdult
    };
  }
  if (snapshot) {
    return {
      title: language === "th" ? "คำสั่งของคุณ" : "Your command",
      prompt: snapshot[language],
      isAdult: false
    };
  }
  return null;
}

export default function RandomWheelGame(props: RandomWheelGameProps) {
  const {
    language,
    difficulty,
    interaction,
    usedContentIds,
    currentContentId,
    currentContentSnapshot,
    soundPreferences,
    onSpinStart,
    onRecordResult,
    onSpinStop,
    onWheelThemeChange
  } = props;

  const wheelTheme = interaction.wheelTheme ?? "carnival";
  const include18Plus = interaction.include18Plus ?? false;
  const fullPool = useMemo(
    () => getRandomWheelPool(difficulty, include18Plus),
    [difficulty, include18Plus]
  );
  const selectedOutcome = useMemo(
    () => fullPool.find((item) => item.id === (currentContentId ?? interaction.currentOutcomeId)),
    [fullPool, currentContentId, interaction.currentOutcomeId]
  );
  const result = resultCopy(selectedOutcome, currentContentSnapshot, language);

  const rotorRef = useRef<HTMLDivElement>(null);
  const finishTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const spinningRef = useRef(false);
  const acceleratedRef = useRef(false);
  const targetRotationRef = useRef(interaction.rotation);
  const absoluteRotationRef = useRef(interaction.rotation);
  const lastNormalizedRotationRef = useRef(normalizeAngle(interaction.rotation));
  const pendingRevealRef = useRef(false);
  const displayRotationRef = useRef(interaction.rotation);

  const [isSpinning, setIsSpinning] = useState(false);
  const [isAccelerating, setIsAccelerating] = useState(false);
  const [isRevealPending, setIsRevealPending] = useState(false);
  const [isResultVisible, setIsResultVisible] = useState(
    () => Boolean(currentContentId) && interaction.phase !== "idle"
  );
  const [isResultDismissed, setIsResultDismissed] = useState(false);
  const [pointerTick, setPointerTick] = useState(0);
  const [revealSequence, setRevealSequence] = useState(0);

  useEffect(() => {
    if (spinningRef.current) return;
    displayRotationRef.current = interaction.rotation;
    absoluteRotationRef.current = interaction.rotation;
    lastNormalizedRotationRef.current = normalizeAngle(interaction.rotation);
    const rotor = rotorRef.current;
    if (rotor) {
      rotor.style.transition = "none";
      rotor.style.transform = `rotate(${interaction.rotation}deg)`;
    }
  }, [interaction.rotation]);

  function clearSpinTimers(): void {
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }

  function trackPointerPassages(): void {
    if (!spinningRef.current) return;
    const rotor = rotorRef.current;
    if (!rotor) return;

    const currentNormalized = readRenderedAngle(rotor);
    let delta = (currentNormalized - lastNormalizedRotationRef.current + 360) % 360;
    if (delta > 180) delta -= 360;

    if (delta > 0) {
      const previousAbsolute = absoluteRotationRef.current;
      const currentAbsolute = previousAbsolute + delta;
      const segmentAngle = 360 / Math.max(1, fullPool.length);
      const previousBoundary = Math.floor((previousAbsolute + 0.0001) / segmentAngle);
      const currentBoundary = Math.floor((currentAbsolute + 0.0001) / segmentAngle);
      const crossings = Math.max(0, currentBoundary - previousBoundary);

      if (crossings > 0) {
        for (let index = 0; index < crossings; index += 1) {
          playWheelTickSound(soundPreferences);
          if (soundPreferences.hapticsEnabled && getHapticsSupport().supported) {
            triggerHaptic(7);
          }
        }
        setPointerTick((value) => value + crossings);
      }
      absoluteRotationRef.current = currentAbsolute;
    }

    lastNormalizedRotationRef.current = currentNormalized;
    animationFrameRef.current = window.requestAnimationFrame(trackPointerPassages);
  }

  function finishSpin(): void {
    if (!spinningRef.current) return;
    spinningRef.current = false;
    clearSpinTimers();

    const finalRotation = targetRotationRef.current;
    const rotor = rotorRef.current;
    if (rotor) {
      rotor.style.transition = "none";
      rotor.style.transform = `rotate(${finalRotation}deg)`;
    }

    displayRotationRef.current = finalRotation;
    absoluteRotationRef.current = finalRotation;
    lastNormalizedRotationRef.current = normalizeAngle(finalRotation);
    setIsSpinning(false);
    setIsAccelerating(false);
    setIsRevealPending(true);
    pendingRevealRef.current = true;
    onSpinStop();

    revealTimerRef.current = window.setTimeout(() => {
      pendingRevealRef.current = false;
      setIsRevealPending(false);
      setIsResultVisible(true);
      setIsResultDismissed(false);
      setRevealSequence((value) => value + 1);
      void playGameSound("random-wheel", "reveal", soundPreferences);
    }, REVEAL_DELAY_MS);
  }

  useEffect(() => () => {
    clearSpinTimers();
    spinningRef.current = false;
  }, []);

  function accelerateSpin(): void {
    if (!spinningRef.current || acceleratedRef.current) return;
    const rotor = rotorRef.current;
    if (!rotor) return;

    acceleratedRef.current = true;
    setIsAccelerating(true);
    const currentRotation = absoluteRotationRef.current;
    const targetRotation = targetRotationRef.current;

    rotor.style.transition = "none";
    rotor.style.transform = `rotate(${currentRotation}deg)`;
    void rotor.offsetWidth;
    rotor.style.transition = `transform ${ACCELERATED_STOP_MS}ms ${SPIN_EASING}`;

    window.requestAnimationFrame(() => {
      if (!spinningRef.current) return;
      rotor.style.transform = `rotate(${targetRotation}deg)`;
    });

    if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
    finishTimerRef.current = window.setTimeout(finishSpin, ACCELERATED_STOP_MS + 220);
  }

  function spinWheel(): void {
    if (spinningRef.current || pendingRevealRef.current || fullPool.length === 0) return;

    const selection = selectNextRandomWheelOutcome(
      difficulty,
      include18Plus,
      usedContentIds,
      currentContentId ?? interaction.currentOutcomeId
    );
    if (!selection) return;

    const selectedIndex = fullPool.findIndex((item) => item.id === selection.outcome.id);
    if (selectedIndex < 0) return;

    const startRotation = displayRotationRef.current;
    const targetRotation = calculateWheelRotation(
      startRotation,
      selectedIndex,
      fullPool.length,
      8
    );

    spinningRef.current = true;
    acceleratedRef.current = false;
    pendingRevealRef.current = false;
    targetRotationRef.current = targetRotation;
    absoluteRotationRef.current = startRotation;
    lastNormalizedRotationRef.current = normalizeAngle(startRotation);
    setIsSpinning(true);
    setIsAccelerating(false);
    setIsRevealPending(false);
    setIsResultVisible(false);
    setIsResultDismissed(false);

    onSpinStart();
    onRecordResult(selection.outcome, targetRotation, selection.cycleReset);

    window.requestAnimationFrame(() => {
      const rotor = rotorRef.current;
      if (!rotor || !spinningRef.current) return;
      rotor.style.transition = `transform ${NORMAL_SPIN_MS}ms ${SPIN_EASING}`;
      void rotor.offsetWidth;
      rotor.style.transform = `rotate(${targetRotation}deg)`;
      finishTimerRef.current = window.setTimeout(finishSpin, NORMAL_SPIN_MS + 260);
      animationFrameRef.current = window.requestAnimationFrame(trackPointerPassages);
    });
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

  const themeLabel = WHEEL_THEMES.find((item) => item.id === wheelTheme)?.label[language]
    ?? WHEEL_THEMES[0].label[language];
  const centerLabel = isSpinning
    ? isAccelerating
      ? (language === "th" ? "กำลังหยุด..." : "SLOWING...")
      : (language === "th" ? "แตะเพื่อเร่งหยุด" : "TAP TO SLOW")
    : isRevealPending
      ? (language === "th" ? "กำลังเปิดผล..." : "REVEALING...")
      : (language === "th" ? "หมุนวงล้อ" : "SPIN");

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
        {include18Plus && <span className="wheel-adult-enabled">🔞 18+</span>}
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
          aria-label={language === "th" ? "พื้นที่วงล้อ" : "Wheel interaction area"}
        >
          <div className="random-wheel-pointer-wrap" aria-hidden="true">
            <div key={pointerTick} className="random-wheel-pointer wheel-pointer-tick" />
          </div>
          <div
            ref={rotorRef}
            className="random-wheel-rotor"
            onTransitionEnd={(event) => {
              if (
                event.target === event.currentTarget
                && event.propertyName === "transform"
                && spinningRef.current
              ) {
                finishSpin();
              }
            }}
          >
            <svg
              className="random-wheel-svg"
              viewBox="0 0 400 400"
              role="img"
              aria-label={language === "th" ? "วงล้อคำสั่งทั้งหมดที่เข้าเงื่อนไข" : "All eligible command segments"}
            >
              <circle cx="200" cy="200" r="193" className="wheel-outer-ring" />
              {fullPool.map((outcome, index) => {
                const count = fullPool.length;
                const midAngle = -90 + ((index + 0.5) * 360) / count;
                const iconPoint = polarPoint(midAngle, 145);
                const adultPoint = polarPoint(midAngle, 168);
                const family = FAMILY_VISUALS[outcome.family];
                const isWinner = !isSpinning && isResultVisible && outcome.id === currentContentId;
                return (
                  <g key={outcome.id}>
                    <path
                      d={createSegmentPath(index, count)}
                      className={`wheel-segment wheel-segment-${family.className}${isWinner ? " is-winner" : ""}`}
                    />
                    <text
                      x={iconPoint.x}
                      y={iconPoint.y}
                      className="wheel-segment-icon"
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {family.symbol}
                    </text>
                    {outcome.isAdult && (
                      <text
                        x={adultPoint.x}
                        y={adultPoint.y}
                        className="wheel-segment-adult-icon"
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        🔞
                      </text>
                    )}
                  </g>
                );
              })}
              <circle cx="200" cy="200" r="48" className="wheel-center-ring" />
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
                ? isSpinning ? "แตะเพื่อเร่งให้วงล้อหยุด" : "แตะเพื่อหมุนวงล้อ"
                : isSpinning ? "Tap once to accelerate the stop" : "Tap to spin the wheel"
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
              <h2>{language === "th" ? "ลุ้นคำสั่งถัดไป..." : "The next command is coming..."}</h2>
              <p>{language === "th" ? "แตะวงล้อหนึ่งครั้งเพื่อเร่งให้หยุด" : "Tap the wheel once to accelerate the stop."}</p>
            </div>
          ) : isResultVisible && result ? (
            <div className="random-wheel-result-card" aria-live="polite">
              <div className="wheel-confetti" key={revealSequence} aria-hidden="true">
                {Array.from({ length: 12 }, (_, index) => <span key={index} />)}
              </div>
              <span className="eyebrow">{language === "th" ? "ผลลัพธ์ของคุณ" : "YOUR RESULT"}</span>
              {result.isAdult && <span className="wheel-result-adult-tag">🔞 18+</span>}
              <h2>{result.title}</h2>
              <p>{result.prompt}</p>
              <small>{language === "th" ? "กิจกรรมเป็นความสมัครใจ และเคารพขอบเขตของทุกคน" : "Participation is voluntary and everyone's boundaries matter."}</small>
            </div>
          ) : (
            <div className="random-wheel-empty-card">
              <span className="eyebrow">{language === "th" ? "พร้อมเริ่มแล้ว" : "READY WHEN YOU ARE"}</span>
              <h2>{language === "th" ? "แตะปุ่มกลางวงล้อเพื่อเริ่ม" : "Tap the centre to spin"}</h2>
              <p>{language === "th" ? "ทุกคำสั่งจะมีโอกาสออกก่อนเริ่มรอบสุ่มใหม่" : "Every eligible command gets a turn before a new cycle begins."}</p>
            </div>
          )}
        </aside>
      </div>

      {isResultVisible && result && !isResultDismissed && (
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
            <div className="wheel-confetti" key={revealSequence} aria-hidden="true">
              {Array.from({ length: 12 }, (_, index) => <span key={index} />)}
            </div>
            <span className="eyebrow">{language === "th" ? "ผลลัพธ์ของคุณ" : "YOUR RESULT"}</span>
            {result.isAdult && <span className="wheel-result-adult-tag">🔞 18+</span>}
            <h2>{result.title}</h2>
            <p>{result.prompt}</p>
            <small>{language === "th" ? "แตะการ์ดนี้เพื่อกลับสู่วงล้อ" : "Tap this card to return to the wheel."}</small>
          </section>
        </div>
      )}
    </section>
  );
}
