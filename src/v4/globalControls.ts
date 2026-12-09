import type { PlayMode } from "./contentTypes";

export type PlaylistResolution =
  | {
      kind: "embed";
      provider: "spotify" | "youtube";
      playlistId: string;
      embedUrl: string;
      originalUrl: string;
    }
  | { kind: "external"; url: string };

export function getOppositeMode(mode: PlayMode): PlayMode {
  return mode === "duo" ? "group" : "duo";
}

function spotifyPlaylist(id: string, originalUrl?: string): PlaylistResolution {
  const normalizedUrl = "https://open.spotify.com/playlist/" + id;
  return {
    kind: "embed",
    provider: "spotify",
    playlistId: id,
    embedUrl: "https://open.spotify.com/embed/playlist/" + id + "?utm_source=generator&theme=0",
    originalUrl: originalUrl ?? normalizedUrl
  };
}

function youtubePlaylist(id: string, originalUrl: string): PlaylistResolution {
  const encodedId = encodeURIComponent(id);
  return {
    kind: "embed",
    provider: "youtube",
    playlistId: id,
    embedUrl: "https://www.youtube.com/embed/videoseries?list=" + encodedId + "&playsinline=1",
    originalUrl
  };
}

/**
 * Recognizes common shared, embedded, localized and watch-page playlist URLs.
 * Unknown safe HTTP(S) URLs are preserved as external links. Unsafe URL schemes
 * and credential-bearing URLs are rejected.
 */
export function resolvePlaylistUrl(raw: string): PlaylistResolution | null {
  const input = raw.trim();
  if (!input) return null;

  // Spotify's URI form is a safe, explicit content identifier, not an executable URL.
  const spotifyUriMatch = input.match(/^spotify:playlist:([A-Za-z0-9]+)$/i);
  if (spotifyUriMatch) return spotifyPlaylist(spotifyUriMatch[1]);

  let parsed: URL;
  try {
    parsed = new URL(input);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  if (parsed.username || parsed.password) return null;

  const hostname = parsed.hostname.toLowerCase().replace(/^www\./, "");

  if (hostname === "open.spotify.com") {
    // Spotify share links can include /intl-xx/ and/or /embed/ prefixes.
    const normalizedPath = parsed.pathname
      .replace(/^\/intl-[a-z]{2}(?:-[a-z]{2})?\//i, "/");
    const match = normalizedPath.match(/^\/(?:embed\/)?playlist\/([A-Za-z0-9]+)\/?$/i);
    if (match) return spotifyPlaylist(match[1], "https://open.spotify.com/playlist/" + match[1]);
  }

  const isYouTubeHost =
    hostname === "youtube.com" ||
    hostname === "m.youtube.com" ||
    hostname === "music.youtube.com" ||
    hostname === "youtube-nocookie.com" ||
    hostname === "youtu.be";

  if (isYouTubeHost) {
    const supportedPath =
      parsed.pathname === "/playlist" ||
      parsed.pathname === "/watch" ||
      parsed.pathname === "/embed/videoseries" ||
      (hostname === "youtu.be" && parsed.pathname.length > 1);
    const playlistId = supportedPath ? parsed.searchParams.get("list") : null;
    if (playlistId && /^[A-Za-z0-9_-]{8,}$/.test(playlistId)) {
      return youtubePlaylist(playlistId, parsed.href);
    }
  }

  return { kind: "external", url: parsed.href };
}
