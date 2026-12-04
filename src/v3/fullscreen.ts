export interface FullscreenSupport {
  available: boolean;
  isIPhone: boolean;
}

export type FullscreenResult =
  | { status: "entered" }
  | { status: "exited" }
  | { status: "unsupported"; isIPhone: boolean }
  | { status: "failed"; isIPhone: boolean };

export function getFullscreenSupport(): FullscreenSupport {
  if (typeof document === "undefined" || typeof navigator === "undefined") {
    return { available: false, isIPhone: false };
  }

  const isIPhone = /iPhone|iPod/i.test(navigator.userAgent);
  const root = document.documentElement as HTMLElement & { requestFullscreen?: () => Promise<void> };
  const available = document.fullscreenEnabled === true && typeof root.requestFullscreen === "function";

  return { available, isIPhone };
}

/**
 * Standard Fullscreen API is not available for arbitrary page elements in
 * iPhone Safari. Return an explicit unsupported result rather than a false
 * success; other browsers are also feature-detected before calling.
 */
export async function toggleAppFullscreen(): Promise<FullscreenResult> {
  if (typeof document === "undefined") {
    return { status: "unsupported", isIPhone: false };
  }

  const support = getFullscreenSupport();
  if (!support.available) {
    return { status: "unsupported", isIPhone: support.isIPhone };
  }

  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return { status: "exited" };
    }

    const root = document.documentElement as HTMLElement & { requestFullscreen?: () => Promise<void> };
    if (!root.requestFullscreen) {
      return { status: "unsupported", isIPhone: support.isIPhone };
    }

    await root.requestFullscreen();
    return { status: "entered" };
  } catch {
    return { status: "failed", isIPhone: support.isIPhone };
  }
}
