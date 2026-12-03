import type { AppPreferences } from "./preferences";

export type FeedbackKind = "tap" | "confirm" | "warning" | "new-session";

const dispatchedEvents = new Set<string>();
let backgroundContext: AudioContext | null = null;
let backgroundGain: GainNode | null = null;
let backgroundOscillators: OscillatorNode[] = [];

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined" || typeof AudioContext === "undefined") return null;
  try {
    return new AudioContext();
  } catch {
    return null;
  }
}

export async function startBackgroundMusic(volume: number): Promise<void> {
  if (typeof window === "undefined") return;
  if (backgroundContext) {
    if (backgroundGain) backgroundGain.gain.setTargetAtTime(Math.max(0, volume) * 0.018, backgroundContext.currentTime, 0.25);
    return;
  }

  const context = getAudioContext();
  if (!context) return;
  try {
    if (context.state === "suspended") await context.resume();
    const master = context.createGain();
    master.gain.setValueAtTime(0.0001, context.currentTime);
    master.gain.setTargetAtTime(Math.max(0, volume) * 0.018, context.currentTime, 0.8);
    master.connect(context.destination);

    const oscillators = [110, 164.81, 220].map((frequency, index) => {
      const oscillator = context.createOscillator();
      const voiceGain = context.createGain();
      oscillator.type = index === 1 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      voiceGain.gain.value = index === 0 ? 0.5 : 0.22;
      oscillator.connect(voiceGain);
      voiceGain.connect(master);
      oscillator.start();
      return oscillator;
    });

    backgroundContext = context;
    backgroundGain = master;
    backgroundOscillators = oscillators;
  } catch {
    await context.close().catch(() => undefined);
  }
}

export function stopBackgroundMusic(): void {
  if (!backgroundContext) return;
  const context = backgroundContext;
  const gain = backgroundGain;
  const oscillators = backgroundOscillators;
  if (gain) {
    gain.gain.cancelScheduledValues(context.currentTime);
    gain.gain.setTargetAtTime(0.0001, context.currentTime, 0.12);
  }
  window.setTimeout(() => {
    oscillators.forEach((oscillator) => {
      try { oscillator.stop(); } catch { /* already stopped */ }
    });
    void context.close().catch(() => undefined);
    if (backgroundContext === context) {
      backgroundContext = null;
      backgroundGain = null;
      backgroundOscillators = [];
    }
  }, 500);
}

function playSoundEffect(kind: FeedbackKind, volume: number): void {
  const context = getAudioContext();
  if (!context) return;
  const frequencies: Record<FeedbackKind, number> = {
    tap: 520,
    confirm: 740,
    warning: 260,
    "new-session": 620
  };
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequencies[kind], now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(Math.max(0.001, volume * 0.055), now + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.2);
  oscillator.onended = () => { void context.close().catch(() => undefined); };
}

export function dispatchFeedback(
  eventId: string,
  kind: FeedbackKind,
  preferences: AppPreferences
): boolean {
  if (dispatchedEvents.has(eventId)) return false;
  dispatchedEvents.add(eventId);
  if (dispatchedEvents.size > 250) {
    const oldest = dispatchedEvents.values().next().value;
    if (oldest) dispatchedEvents.delete(oldest);
  }

  if (preferences.soundEffectsEnabled && preferences.soundEffectsVolume > 0) {
    playSoundEffect(kind, preferences.soundEffectsVolume);
  }
  if (preferences.hapticsEnabled && typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(kind === "warning" ? [35, 35, 35] : 20);
  }
  return true;
}
