import type { AppPreferences, MusicGenre, MusicPlaylist } from "./preferences";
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
let backgroundGain: GainNode | null = null;
let backgroundTimer: number | null = null;
let backgroundStepIndex = 0;
let backgroundConfigKey: string | null = null;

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

function midiFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function scheduleMusicNote(
  context: AudioContext,
  destination: AudioNode,
  midi: number,
  startAt: number,
  duration: number,
  peak: number,
  waveform: OscillatorType = "sine",
  brightness = 0.72
): void {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  const filter = context.createBiquadFilter();

  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(midiFrequency(midi), startAt);
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(900 + brightness * 5200, startAt);
  filter.Q.value = 0.55;

  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), startAt + Math.min(0.025, duration / 3));
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

  oscillator.connect(filter);
  filter.connect(envelope);
  envelope.connect(destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.03);
  oscillator.onended = () => {
    oscillator.disconnect();
    filter.disconnect();
    envelope.disconnect();
  };
}

function scheduleKick(context: AudioContext, destination: AudioNode, startAt: number, peak: number): void {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(112, startAt);
  oscillator.frequency.exponentialRampToValueAtTime(48, startAt + 0.13);
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(peak, startAt + 0.008);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.17);
  oscillator.connect(envelope);
  envelope.connect(destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + 0.19);
  oscillator.onended = () => {
    oscillator.disconnect();
    envelope.disconnect();
  };
}

function scheduleClick(context: AudioContext, destination: AudioNode, startAt: number, peak: number): void {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(1450, startAt);
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(peak, startAt + 0.003);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.045);
  oscillator.connect(envelope);
  envelope.connect(destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + 0.06);
  oscillator.onended = () => {
    oscillator.disconnect();
    envelope.disconnect();
  };
}

function renderMusicStep(
  context: AudioContext,
  destination: AudioNode,
  genre: MusicGenre,
  playlist: MusicPlaylist,
  step: number
): void {
  const thai = playlist === "thai";
  const isUpbeat = genre === "upbeat-party";
  const isRnb = genre === "rnb-couples";
  const progression = thai
    ? [0, 5, 7, 5]
    : isRnb ? [0, 8, 5, 7] : isUpbeat ? [0, 5, 3, 7] : [0, 7, 9, 5];
  const chordIntervals = isRnb ? [0, 3, 7, 10] : [0, 4, 7, ...(isUpbeat ? [] : [11])];
  const scale = thai ? [0, 2, 4, 7, 9] : [0, 2, 4, 5, 7, 9, 11];
  const motifs: Record<MusicGenre, number[]> = {
    "chill-lounge": [0, -1, 2, -1, 4, 2, -1, 1, -1, 3, 4, -1, 2, -1, 1, -1],
    "upbeat-party": [0, 2, 4, 2, 5, 4, 2, 4, 3, 5, 4, 2, 1, 3, 2, 4],
    "rnb-couples": [-1, 0, -1, 2, -1, 4, 2, -1, 1, -1, 3, -1, 4, 2, -1, 0]
  };
  const motif = motifs[genre];
  const bar = Math.floor(step / 16);
  const stepInBar = step % 16;
  const chordRoot = 48 + progression[bar % progression.length];
  const now = context.currentTime + 0.018;

  if (stepInBar === 0 || stepInBar === 8) {
    const chordStart = now + (stepInBar === 8 ? 0.015 : 0);
    const chordLength = isUpbeat ? 0.34 : isRnb ? 0.68 : 0.58;
    chordIntervals.forEach((interval, index) => {
      scheduleMusicNote(
        context,
        destination,
        chordRoot + interval + (index === 3 && !isRnb ? 12 : 0),
        chordStart,
        chordLength,
        isUpbeat ? 0.028 : 0.034,
        index === 1 ? "triangle" : "sine",
        isUpbeat ? 0.82 : 0.56
      );
    });
  }

  const bassSteps = isUpbeat ? [0, 4, 8, 12] : isRnb ? [0, 6, 10] : [0, 8];
  if (bassSteps.includes(stepInBar)) {
    scheduleMusicNote(context, destination, chordRoot - 12, now, isUpbeat ? 0.16 : 0.28, isUpbeat ? 0.065 : 0.045, "sine", 0.34);
  }

  const melodyIndex = motif[stepInBar];
  if (melodyIndex >= 0 && (stepInBar % 2 === 0 || isUpbeat)) {
    const scaleIndex = (melodyIndex + bar + (thai ? 0 : 1)) % scale.length;
    const octave = isUpbeat && stepInBar % 4 === 0 ? 12 : 0;
    const melodyRoot = 69 + (thai ? 0 : 2);
    scheduleMusicNote(
      context,
      destination,
      melodyRoot + scale[scaleIndex] + octave,
      now,
      isUpbeat ? 0.13 : isRnb ? 0.28 : 0.22,
      isUpbeat ? 0.048 : 0.036,
      isRnb ? "sine" : "triangle",
      isUpbeat ? 0.95 : 0.72
    );
  }

  if (isUpbeat) {
    if (stepInBar === 0 || stepInBar === 8) scheduleKick(context, destination, now, 0.13);
    if (stepInBar === 4 || stepInBar === 12) scheduleClick(context, destination, now, 0.035);
  } else if (isRnb && (stepInBar === 4 || stepInBar === 12)) {
    scheduleClick(context, destination, now, 0.018);
  }
}

export async function startBackgroundMusic(
  volume: number,
  genre: MusicGenre = "chill-lounge",
  playlist: MusicPlaylist = "thai"
): Promise<boolean> {
  if (typeof window === "undefined") return false;
  const context = getAudioContext();
  if (!context) return false;

  try {
    if (context.state === "suspended") await context.resume();
    if (context.state !== "running") return false;

    const safeVolume = Math.max(0, Math.min(1, volume));
    const nextKey = genre + ":" + playlist;

    if (backgroundGain && backgroundConfigKey === nextKey) {
      backgroundGain.gain.setTargetAtTime(safeVolume * 0.42, context.currentTime, 0.3);
      return true;
    }

    stopBackgroundMusic();
    const master = context.createGain();
    master.gain.setValueAtTime(0.0001, context.currentTime);
    master.gain.setTargetAtTime(safeVolume * 0.42, context.currentTime, 0.45);
    master.connect(context.destination);

    backgroundGain = master;
    backgroundConfigKey = nextKey;
    backgroundStepIndex = 0;
    const interval = genre === "upbeat-party" ? 250 : genre === "rnb-couples" ? 375 : 430;

    backgroundTimer = window.setInterval(() => {
      if (context.state !== "running" || backgroundGain !== master) return;
      renderMusicStep(context, master, genre, playlist, backgroundStepIndex);
      backgroundStepIndex += 1;
    }, interval);

    renderMusicStep(context, master, genre, playlist, backgroundStepIndex);
    backgroundStepIndex += 1;
    return true;
  } catch {
    return false;
  }
}

export function stopBackgroundMusic(): void {
  if (backgroundTimer !== null) window.clearInterval(backgroundTimer);
  backgroundTimer = null;

  const previousGain = backgroundGain;
  const context = audioContext;
  backgroundGain = null;
  backgroundConfigKey = null;

  if (!previousGain || !context) return;
  previousGain.gain.cancelScheduledValues(context.currentTime);
  previousGain.gain.setTargetAtTime(0.0001, context.currentTime, 0.08);

  window.setTimeout(() => {
    try { previousGain.disconnect(); } catch { /* already disconnected */ }
  }, 650);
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
