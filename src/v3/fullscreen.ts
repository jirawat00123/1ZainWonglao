export interface FullscreenSupport {
  available: boolean;
  isIOS: boolean;
  isStandalone: boolean;
}

export type FullscreenResult =
  | { status: "entered" }
  | { status: "exited" }
  | { status: "standalone" }
  | { status: "unsupported"; isIOS: boolean; isStandalone: false }
  | { status: "failed"; isIOS: boolean; isStandalone: false };

function detectIOS(): boolean {
  if (typeof navigator === "undefined") return false;
  const userAgentMatch = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const iPadDesktopMode = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return userAgentMatch || iPadDesktopMode;
}

function detectStandalone(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const displayModeStandalone = typeof window.matchMedia === "function"
    && window.matchMedia("(display-mode: standalone)").matches;
  return iosStandalone || displayModeStandalone;
}

export function getFullscreenSupport(): FullscreenSupport {
  if (typeof document === "undefined" || typeof navigator === "undefined") {
    return { available: false, isIOS: false, isStandalone: false };
  }

  const root = document.documentElement as HTMLElement & { requestFullscreen?: () => Promise<void> };
  const available = document.fullscreenEnabled === true && typeof root.requestFullscreen === "function";
  return {
    available,
    isIOS: detectIOS(),
    isStandalone: detectStandalone()
  };
}

/** Standard Fullscreen API and installed standalone display are detected separately. */
export async function toggleAppFullscreen(): Promise<FullscreenResult> {
  if (typeof document === "undefined") {
    return { status: "unsupported", isIOS: false, isStandalone: false };
  }

  const support = getFullscreenSupport();
  if (support.isStandalone) {
    return { status: "standalone" };
  }
  if (!support.available) {
    return { status: "unsupported", isIOS: support.isIOS, isStandalone: false };
  }

  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return { status: "exited" };
    }

    const root = document.documentElement as HTMLElement & { requestFullscreen?: () => Promise<void> };
    if (!root.requestFullscreen) {
      return { status: "unsupported", isIOS: support.isIOS, isStandalone: false };
    }

    await root.requestFullscreen();
    return { status: "entered" };
  } catch {
    return { status: "failed", isIOS: support.isIOS, isStandalone: false };
  }
}
