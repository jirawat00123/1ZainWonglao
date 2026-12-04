export async function toggleAppFullscreen(): Promise<boolean> {
  if (typeof document === "undefined") return false;
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return true;
    }
    const root = document.documentElement;
    if (!root.requestFullscreen) return false;
    await root.requestFullscreen();
    return true;
  } catch {
    return false;
  }
}

export function isFullscreenAvailable(): boolean {
  return typeof document !== "undefined" && Boolean(document.documentElement.requestFullscreen);
}
