import type { AppPreferences } from "./preferences";
import type { GameId } from "./model";

export type FeedbackKind = "tap" | "confirm" | "warning" | "new-session";
export type GameSoundEvent = "enter" | "reveal" | "action" | "success" | "warning";

interface SoundProfile {
  baseFrequency: number;
  waveform: OscillatorType;
  intervalRatio: number;
  duration: number;
}

const GAME_SOUND_PROFILES: Record<GameId, SoundProfile> = {
  "random-wheel": { baseFrequency: 430, waveform: "triangle", intervalRatio: 1.31, duration: 0.26 },
  "never-have-i-ever": { baseFrequency: 590, waveform: "sine", intervalRatio: 1.5, duration: 0.34 },
  "most-likely-to": { baseFrequency: 520, waveform: "square", intervalRatio: 1.25, duration: 0.16 },
  "truth-or-dare": { baseFrequency: 350, waveform: "sawtooth", intervalRatio: 1.42, duration: 0.3 },
  "reaction-test": { baseFrequency: 760, waveform: "square", intervalRatio: 1.08, duration: 0.12 },
  "kings-cup": { baseFrequency: 490, waveform: "triangle", intervalRatio: 1.78, duration: 0.38 },
  "deep-talk-couples": { baseFrequency: 290, waveform: "sine", intervalRatio: 1.5, duration: 0.5 }
};

const UI_SOUND_PROFILES: Record<FeedbackKind, { frequency: number; duration: number; waveform: OscillatorType }> = {
  tap: { frequency: 520, duration: 0.075, waveform: "sine" },
  confirm: { frequency: 740, duration: 0.16, waveform: "sine" },
  warning: { frequency: 260, duration: 0.2, waveform: "triangle" },
  "new-session": { frequency: 620, duration: 0.22, waveform: "sine" }
};

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioContextConstructor = window.AudioContext;
  if (!AudioContextConstructor) return null;

  if (audioContext && audioContext.state !== "closed") return audioContext;

  try {
    audioContext = new AudioContextConstructor({ latencyHint: "interactive" });
    return audioContext;
  } catch {
    audioContext = null;
    return null;
  }
}

/** Call from a real user interaction to satisfy browser autoplay policies. */
export async function unlockAudio(): Promise<boolean> {
  const context = getAudioContext();
  if (!context) return false;

  try {
    if (context.state === "suspended") await context.resume();
    return context.state === "running";
  } catch {
    return false;
  }
}

function scheduleTone(
  context: AudioContext,
  frequency: number,
  waveform: OscillatorType,
  startAt: number,
  duration: number,
  peak: number,
  endFrequency?: number
): void {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency, startAt);
  if (endFrequency && endFrequency !== frequency) {
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startAt + duration);
  }

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), startAt + Math.min(0.018, duration / 4));
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.025);
  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };
}

async function playUiTone(kind: FeedbackKind, volume: number): Promise<boolean> {
  const context = getAudioContext();
  if (!context || volume <= 0) return false;

  try {
    if (context.state === "suspended") await context.resume();
    if (context.state !== "running") return false;

    const profile = UI_SOUND_PROFILES[kind];
    const now = context.currentTime + 0.012;
    const peak = Math.max(0.002, Math.min(0.22, volume * 0.15));
    scheduleTone(context, profile.frequency, profile.waveform, now, profile.duration, peak);

    if (kind === "confirm" || kind === "new-session") {
      scheduleTone(context, profile.frequency * 1.25, "sine", now + profile.duration * 0.62, profile.duration * 0.72, peak * 0.55);
    }
    return true;
  } catch {
    return false;
  }
}

/** Short mechanical tick used while the Random Wheel is rotating. */
export function playWheelTickSound(preferences: AppPreferences): boolean {
  if (!preferences.soundEffectsEnabled || preferences.soundEffectsVolume <= 0) return false;
  const context = getAudioContext();
  if (!context) return false;

  if (context.state === "suspended") {
    void context.resume().catch(() => undefined);
    return false;
  }
  if (context.state !== "running") return false;

  const frequency = 760 + Math.random() * 220;
  const peak = Math.max(0.001, Math.min(0.095, preferences.soundEffectsVolume * 0.052));
  scheduleTone(context, frequency, "square", context.currentTime + 0.002, 0.032, peak);
  return true;
}

export async function playGameSound(
  gameId: GameId,
  event: GameSoundEvent,
  preferences: AppPreferences
): Promise<boolean> {
  if (!preferences.soundEffectsEnabled || preferences.soundEffectsVolume <= 0) return false;

  const context = getAudioContext();
  if (!context) return false;

  try {
    if (context.state === "suspended") await context.resume();
    if (context.state !== "running") return false;

    const profile = GAME_SOUND_PROFILES[gameId];
    const eventScale: Record<GameSoundEvent, number> = {
      enter: 1,
      reveal: 1.18,
      action: 0.92,
      success: 1.48,
      warning: 0.72
    };
    const eventDuration: Record<GameSoundEvent, number> = {
      enter: 0.72,
      reveal: 1,
      action: 0.48,
      success: 1.22,
      warning: 0.62
    };

    const first = profile.baseFrequency * eventScale[event];
    const now = context.currentTime + 0.015;
    const duration = profile.duration * eventDuration[event];
    const peak = Math.max(0.002, Math.min(0.2, preferences.soundEffectsVolume * 0.105));

    scheduleTone(context, first, profile.waveform, now, duration, peak);
    scheduleTone(
      context,
      first * profile.intervalRatio,
      profile.waveform === "square" ? "triangle" : profile.waveform,
      now + duration * 0.55,
      duration * 0.86,
      peak * 0.7
    );

    if (event === "success" || event === "reveal") {
      scheduleTone(context, first * profile.intervalRatio * 1.25, "sine", now + duration * 1.06, duration * 0.72, peak * 0.46);
    }
    return true;
  } catch {
    return false;
  }
}

export async function playUiSoundTest(preferences: AppPreferences): Promise<boolean> {
  if (!preferences.soundEffectsEnabled) return false;
  return playUiTone("confirm", preferences.soundEffectsVolume);
}

export function getHapticsSupport(): { supported: boolean; reason: "supported" | "unsupported" } {
  const supported = typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
  return { supported, reason: supported ? "supported" : "unsupported" };
}

export function triggerHaptic(pattern: number | number[] = 24): boolean {
  if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return false;
  try {
    return navigator.vibrate(pattern);
  } catch {
    return false;
  }
}

/** Subtle visual pulse used when this browser cannot provide physical vibration. */
export function triggerVisualFeedback(): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("visual-feedback-active");
  void root.offsetWidth;
  root.classList.add("visual-feedback-active");
  window.setTimeout(() => root.classList.remove("visual-feedback-active"), 240);
}

const dispatchedEvents = new Set<string>();

function dispatchFeedbackOnce(eventId: string): boolean {
  if (dispatchedEvents.has(eventId)) return false;
  dispatchedEvents.add(eventId);

  if (dispatchedEvents.size > 250) {
    const oldest = dispatchedEvents.values().next().value;
    if (oldest) dispatchedEvents.delete(oldest);
  }
  return true;
}

export function dispatchFeedback(
  eventId: string,
  kind: FeedbackKind,
  preferences: AppPreferences
): boolean {
  if (!dispatchFeedbackOnce(eventId)) return false;

  if (preferences.soundEffectsEnabled && preferences.soundEffectsVolume > 0) {
    void playUiTone(kind, preferences.soundEffectsVolume);
  }
  if (preferences.hapticsEnabled) {
    if (getHapticsSupport().supported) {
      // Vibration API has no reliable way to confirm that hardware actually vibrated.
      triggerHaptic(kind === "warning" ? [35, 45, 35] : kind === "confirm" ? [18, 30, 24] : 16);
    }
    // Keep a visual companion on every device, including Windows browsers whose
    // vibration API can return true even when no vibration actuator is present.
    triggerVisualFeedback();
  }
  return true;
}


export type R3PromptSoundCue =
  | "g2-card"
  | "g3-reading-tick"
  | "g3-countdown-3"
  | "g3-countdown-2"
  | "g3-countdown-1"
  | "g3-point";

/** Dedicated R3 cues use shared SFX controls and never affect Music Player volume. */
export async function playR3PromptCue(cue: R3PromptSoundCue, preferences: AppPreferences): Promise<boolean> {
  if (!preferences.soundEffectsEnabled || preferences.soundEffectsVolume <= 0) return false;
  const context = getAudioContext();
  if (!context) return false;
  try {
    if (context.state === "suspended") await context.resume();
    if (context.state !== "running") return false;
    const now = context.currentTime + 0.012;
    const peak = Math.max(0.001, Math.min(0.18, preferences.soundEffectsVolume * 0.095));
    switch (cue) {
      case "g2-card":
        scheduleTone(context, 430, "square", now, 0.035, peak * 0.28);
        scheduleTone(context, 490, "square", now + 0.12, 0.035, peak * 0.32);
        scheduleTone(context, 455, "square", now + 0.24, 0.035, peak * 0.28);
        scheduleTone(context, 530, "square", now + 0.36, 0.04, peak * 0.34);
        scheduleTone(context, 620, "triangle", now + 0.78, 0.13, peak * 0.62, 760);
        scheduleTone(context, 880, "sine", now + 1.02, 0.2, peak * 0.72);
        break;
      case "g3-reading-tick":
        scheduleTone(context, 1_020, "sine", now, 0.035, peak * 0.3, 760);
        break;
      case "g3-countdown-3":
        scheduleTone(context, 560, "triangle", now, 0.12, peak * 0.68);
        break;
      case "g3-countdown-2":
        scheduleTone(context, 690, "triangle", now, 0.13, peak * 0.76);
        break;
      case "g3-countdown-1":
        scheduleTone(context, 900, "square", now, 0.2, peak * 1.05, 1_080);
        break;
      case "g3-point":
        scheduleTone(context, 620, "triangle", now, 0.2, peak * 0.92, 780);
        scheduleTone(context, 930, "sine", now + 0.045, 0.27, peak * 0.72, 1_180);
        scheduleTone(context, 1_240, "sine", now + 0.12, 0.18, peak * 0.42);
        break;
    }
    return true;
  } catch {
    return false;
  }
}
