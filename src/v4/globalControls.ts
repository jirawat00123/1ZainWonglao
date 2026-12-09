import type { PlayMode } from "./contentTypes";

export type SpotifyResourceType = "playlist" | "track" | "album" | "artist" | "show" | "episode";

export type PlaylistResolution =
  | {
      kind: "embed";
      provider: "spotify";
      resourceType: SpotifyResourceType;
      resourceId: string;
      embedUrl: string;
      originalUrl: string;
    }
  | {
      kind: "embed";
      provider: "youtube";
      resourceType: "playlist" | "video";
      resourceId: string;
      embedUrl: string;
      originalUrl: string;
    }
  | { kind: "external"; url: string };

export function getOppositeMode(mode: PlayMode): PlayMode {
  return mode === "duo" ? "group" : "duo";
}

function spotifyResource(type: SpotifyResourceType, id: string, originalUrl?: string): PlaylistResolution {
  const normalizedUrl = "https://open.spotify.com/" + type + "/" + id;
  return {
    kind: "embed",
    provider: "spotify",
    resourceType: type,
    resourceId: id,
    embedUrl: "https://open.spotify.com/embed/" + type + "/" + id + "?utm_source=generator&theme=0",
    originalUrl: originalUrl ?? normalizedUrl
  };
}

function youtubePlaylist(id: string): PlaylistResolution {
  const encodedId = encodeURIComponent(id);
  const originalUrl = "https://www.youtube.com/playlist?list=" + encodedId;
  return {
    kind: "embed",
    provider: "youtube",
    resourceType: "playlist",
    resourceId: id,
    embedUrl: "https://www.youtube.com/embed/videoseries?list=" + encodedId + "&playsinline=1",
    originalUrl
  };
}

function youtubeVideo(id: string): PlaylistResolution {
  const encodedId = encodeURIComponent(id);
  const originalUrl = "https://www.youtube.com/watch?v=" + encodedId;
  return {
    kind: "embed",
    provider: "youtube",
    resourceType: "video",
    resourceId: id,
    embedUrl: "https://www.youtube.com/embed/" + encodedId + "?playsinline=1&loop=1&playlist=" + encodedId,
    originalUrl
  };
}

/**
 * Resolves Spotify playlists/tracks/albums/artists/shows/episodes and common
 * YouTube playlist/video URLs. Unknown safe HTTP(S) URLs remain external.
 */
export function resolvePlaylistUrl(raw: string): PlaylistResolution | null {
  const input = raw.trim();
  if (!input) return null;

  const spotifyUriMatch = input.match(/^spotify:(playlist|track|album|artist|show|episode):([A-Za-z0-9]+)$/i);
  if (spotifyUriMatch) {
    return spotifyResource(spotifyUriMatch[1].toLowerCase() as SpotifyResourceType, spotifyUriMatch[2]);
  }
  const legacySpotifyPlaylist = input.match(/^spotify:user:[^:]+:playlist:([A-Za-z0-9]+)$/i);
  if (legacySpotifyPlaylist) return spotifyResource("playlist", legacySpotifyPlaylist[1]);

  let parsed: URL;
  try {
    parsed = new URL(input);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  if (parsed.username || parsed.password) return null;

  const hostname = parsed.hostname.toLowerCase().replace(/^www\./, "");

  if (hostname === "open.spotify.com" || hostname === "play.spotify.com") {
    const segments = parsed.pathname
      .replace(/^\/intl-[a-z]{2}(?:-[a-z]{2})?\//i, "/")
      .split("/")
      .filter(Boolean);
    if (segments[0]?.toLowerCase() === "embed") segments.shift();
    if (segments[0]?.toLowerCase() === "user" && segments[2]?.toLowerCase() === "playlist") {
      const legacyId = segments[3];
      if (legacyId && /^[A-Za-z0-9]+$/.test(legacyId)) return spotifyResource("playlist", legacyId);
    }
    const type = segments[0]?.toLowerCase();
    const id = segments[1];
    if (
      type &&
      ["playlist", "track", "album", "artist", "show", "episode"].includes(type) &&
      id &&
      /^[A-Za-z0-9]+$/.test(id) &&
      segments.length === 2
    ) {
      return spotifyResource(type as SpotifyResourceType, id);
    }
  }

  const isYouTubeHost =
    hostname === "youtube.com" ||
    hostname === "m.youtube.com" ||
    hostname === "music.youtube.com" ||
    hostname === "youtube-nocookie.com" ||
    hostname === "youtu.be";

  if (isYouTubeHost) {
    const listId = parsed.searchParams.get("list");
    if (listId && /^[A-Za-z0-9_-]{8,}$/.test(listId)) return youtubePlaylist(listId);

    const parts = parsed.pathname.split("/").filter(Boolean);
    let videoId: string | null = null;

    if (hostname === "youtu.be") {
      videoId = parts[0] ?? null;
    } else if (parsed.pathname === "/watch") {
      videoId = parsed.searchParams.get("v");
    } else if (["shorts", "embed", "live", "v"].includes((parts[0] ?? "").toLowerCase())) {
      if (parts[0]?.toLowerCase() === "embed" && parts[1]?.toLowerCase() === "videoseries") {
        videoId = null;
      } else {
        videoId = parts[1] ?? null;
      }
    }

    if (videoId && /^[A-Za-z0-9_-]{11}$/.test(videoId)) return youtubeVideo(videoId);
  }

  return { kind: "external", url: parsed.href };
}
