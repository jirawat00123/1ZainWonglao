import type { PlayMode } from "./contentTypes";

export type PlaylistResolution =
  | { kind: "embed"; provider: "spotify" | "youtube"; playlistId: string; embedUrl: string; originalUrl: string }
  | { kind: "external"; url: string };

export function getOppositeMode(mode: PlayMode): PlayMode {
  return mode === "duo" ? "group" : "duo";
}

/**
 * Resolve only HTTPS/HTTP URLs to official, supported playlist embed patterns.
 * Other safe web URLs remain external links; executable schemes are rejected.
 */
export function resolvePlaylistUrl(raw: string): PlaylistResolution | null {
  let parsed: URL;
  try {
    parsed = new URL(raw.trim());
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  if (parsed.username || parsed.password) return null;

  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  if (host === "open.spotify.com") {
    const match = parsed.pathname.match(/^\/playlist\/([A-Za-z0-9]+)\/?$/);
    if (match) {
      const embedUrl = "https://open.spotify.com/embed/playlist/" + match[1] + "?utm_source=generator&theme=0";
      return { kind: "embed", provider: "spotify", playlistId: match[1], embedUrl, originalUrl: parsed.href };
    }
  }

  if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
    const isPlaylistPage = parsed.pathname === "/playlist" || parsed.pathname === "/watch";
    const playlistId = isPlaylistPage ? parsed.searchParams.get("list") : null;
    if (playlistId && /^[A-Za-z0-9_-]{8,}$/.test(playlistId)) {
      const embedUrl = "https://www.youtube.com/embed?listType=playlist&list=" +
        encodeURIComponent(playlistId) + "&playsinline=1";
      return { kind: "embed", provider: "youtube", playlistId, embedUrl, originalUrl: parsed.href };
    }
  }

  return { kind: "external", url: parsed.href };
}
