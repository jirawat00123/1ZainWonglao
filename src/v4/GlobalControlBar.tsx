import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Language } from "./contentTypes";
import { extractEmbeddedAudioArtwork } from "./audioArtwork";
import { V4_MESSAGES } from "./i18n";
import { resolvePlaylistUrl, type PlaylistResolution } from "./globalControls";
import {
  loadSpotifyIframeApi,
  loadYouTubeIframeApi,
  type SpotifyEmbedController,
  type YouTubePlayer
} from "./embedPlayers";

type MusicSource = "none" | "local" | "embed" | "external";

interface SpotifyOEmbedMetadata {
  title?: string;
  thumbnail_url?: string;
}

async function fetchSpotifyMetadata(
  spotifyUrl: string,
  signal?: AbortSignal
): Promise<SpotifyOEmbedMetadata> {
  const endpoint = "https://open.spotify.com/oembed?url=" + encodeURIComponent(spotifyUrl);
  const response = await fetch(endpoint, { signal });
  if (!response.ok) throw new Error("Spotify oEmbed metadata unavailable.");
  return response.json() as Promise<SpotifyOEmbedMetadata>;
}

function spotifyUriToUrl(uri: string): string | null {
  const match = uri.match(/^spotify:(playlist|track|album|artist|show|episode):([A-Za-z0-9]+)$/i);
  if (!match) return null;
  return "https://open.spotify.com/" + match[1].toLowerCase() + "/" + match[2];
}

function getYouTubeErrorMessage(code: number, copy: typeof V4_MESSAGES["th"]): string {
  switch (code) {
    case 2: return copy.musicYoutubeErrorInvalid;
    case 5: return copy.musicYoutubeErrorHtml5;
    case 100: return copy.musicYoutubeErrorUnavailable;
    case 101:
    case 150: return copy.musicYoutubeErrorEmbedBlocked;
    case 153: return copy.musicYoutubeErrorReferrer;
    default: return copy.musicProviderError;
  }
}

interface GlobalControlBarProps {
  language: Language;
  appElementId: string;
}

function VinylDisc({
  size,
  coverArtUrl,
  isPlaying
}: {
  size: "small" | "large";
  coverArtUrl: string | null;
  isPlaying: boolean;
}) {
  return (
    <span
      className={"v4-vinyl-disc v4-vinyl-disc--" + size + (isPlaying ? " is-playing" : "")}
      data-playing={isPlaying ? "true" : "false"}
      aria-hidden="true"
    >
      {coverArtUrl
        ? <img className="v4-album-cover-image" src={coverArtUrl} alt="" />
        : (
          <span className="v4-album-cover-placeholder">
            <span className="v4-album-cover-mark">1Z</span>
            <span className="v4-album-cover-note">♫</span>
          </span>
        )}
    </span>
  );
}

export default function GlobalControlBar({ language, appElementId }: GlobalControlBarProps) {
  const copy = V4_MESSAGES[language];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const coverArtObjectUrlRef = useRef<string | null>(null);
  const coverArtRequestRef = useRef(0);
  const spotifyMetadataRequestRef = useRef(0);
  const embedContainerRef = useRef<HTMLDivElement | null>(null);
  const spotifyControllerRef = useRef<SpotifyEmbedController | null>(null);
  const youtubePlayerRef = useRef<YouTubePlayer | null>(null);
  const providerErrorTextRef = useRef(copy.musicProviderError);
  const loopEnabledRef = useRef(true);
  const volumeRef = useRef(1);
  const spotifyLoopRestartedRef = useRef(false);

  const [source, setSource] = useState<MusicSource>("none");
  const [localAudioUrl, setLocalAudioUrl] = useState<string | null>(null);
  const [coverArtUrl, setCoverArtUrl] = useState<string | null>(null);
  const [playlist, setPlaylist] = useState<PlaylistResolution | null>(null);
  const [playlistInput, setPlaylistInput] = useState("");
  const [trackName, setTrackName] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [loopEnabled, setLoopEnabled] = useState(true);
  const [volume, setVolume] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [musicError, setMusicError] = useState("");
  const [embedReady, setEmbedReady] = useState(false);
  const [embedError, setEmbedError] = useState("");
  const [fullscreenState, setFullscreenState] = useState<"normal" | "native" | "fallback">("normal");
  const [fullscreenMessage, setFullscreenMessage] = useState("");

  const embed = playlist?.kind === "embed" ? playlist : null;
  const external = playlist?.kind === "external" ? playlist : null;
  const isLocal = source === "local";
  const isEmbedded = source === "embed" && embed !== null;
  const isSpotifyEmbed = isEmbedded && embed?.provider === "spotify";
  const hasActiveSource = isLocal || (isEmbedded && embedReady);
  const canToggleLoop = isLocal || (isEmbedded && embedReady);

  useEffect(() => {
    providerErrorTextRef.current = copy.musicProviderError;
  }, [copy.musicProviderError]);

  useEffect(() => {
    loopEnabledRef.current = loopEnabled;
  }, [loopEnabled]);

  useEffect(() => {
    volumeRef.current = volume;
    const audio = audioRef.current;
    if (audio && source === "local") audio.volume = volume;

    if (source === "embed" && embed?.provider === "youtube" && youtubePlayerRef.current) {
      youtubePlayerRef.current.setVolume(Math.round(volume * 100));
    }
  }, [volume, source, embed?.provider]);

  function setSpotifyArtworkAndTitle(url: string): void {
    const requestId = ++spotifyMetadataRequestRef.current;
    void fetchSpotifyMetadata(url)
      .then((metadata) => {
        if (requestId !== spotifyMetadataRequestRef.current) return;
        if (typeof metadata.title === "string" && metadata.title.trim()) setTrackName(metadata.title.trim());
        if (typeof metadata.thumbnail_url === "string" && /^https:\/\//i.test(metadata.thumbnail_url)) {
          setCoverArtUrl(metadata.thumbnail_url);
        }
      })
      .catch(() => {
        // Spotify oEmbed is optional; retain the app's cover fallback and safe source label.
      });
  }

  function clearCoverArtwork(): void {
    coverArtRequestRef.current += 1;
    spotifyMetadataRequestRef.current += 1;
    if (coverArtObjectUrlRef.current) {
      URL.revokeObjectURL(coverArtObjectUrlRef.current);
      coverArtObjectUrlRef.current = null;
    }
    setCoverArtUrl(null);
  }

  function releaseCurrentSource(): void {
    clearCoverArtwork();
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.removeAttribute("src");
      audio.load();
    }

    try {
      spotifyControllerRef.current?.pause();
      youtubePlayerRef.current?.pauseVideo();
    } catch {
      // The provider may already have unloaded; the next source still proceeds.
    }

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    setLocalAudioUrl(null);
    setPlaylist(null);
    setEmbedReady(false);
    setEmbedError("");
    setIsPlaying(false);
    setIsMuted(false);
    spotifyLoopRestartedRef.current = false;
  }

  useEffect(() => {
    const syncFullscreen = () => {
      const root = document.getElementById(appElementId);
      if (document.fullscreenElement) {
        setFullscreenState("native");
      } else if (root?.classList.contains("v4-app--immersive")) {
        setFullscreenState("fallback");
      } else {
        setFullscreenState("normal");
      }
    };

    document.addEventListener("fullscreenchange", syncFullscreen);
    document.addEventListener("webkitfullscreenchange", syncFullscreen);
    syncFullscreen();
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
      document.removeEventListener("webkitfullscreenchange", syncFullscreen);
    };
  }, [appElementId]);

  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }
      spotifyControllerRef.current?.destroy();
      youtubePlayerRef.current?.destroy();
      spotifyControllerRef.current = null;
      youtubePlayerRef.current = null;
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
      if (coverArtObjectUrlRef.current) URL.revokeObjectURL(coverArtObjectUrlRef.current);
      coverArtRequestRef.current += 1;
      spotifyMetadataRequestRef.current += 1;
    };
  }, []);

  // Provider iframes are mounted once in a persistent off-screen host. The host
  // stays mounted when the Popover is collapsed, keeping audio playback alive.
  useEffect(() => {
    if (!embed || !embedContainerRef.current) {
      setEmbedReady(false);
      setEmbedError("");
      return;
    }

    let cancelled = false;
    const host = embedContainerRef.current;
    const mountNode = document.createElement("div");
    mountNode.className = "v4-provider-player-mount";
    host.replaceChildren(mountNode);

    setEmbedReady(false);
    setEmbedError("");
    setIsPlaying(false);
    setIsMuted(false);
    spotifyLoopRestartedRef.current = false;

    if (embed.provider === "spotify") {
      setSpotifyArtworkAndTitle(embed.originalUrl);
      void loadSpotifyIframeApi().then((api) => {
        if (cancelled) return;
        try {
          api.createController(
            mountNode,
            { url: embed.originalUrl, width: 320, height: 352 },
            (controller) => {
              if (cancelled) {
                controller.destroy();
                return;
              }
              spotifyControllerRef.current = controller;
              controller.addListener("ready", () => {
                if (!cancelled) {
                  setEmbedReady(true);
                  setEmbedError("");
                }
              });
              controller.addListener("playback_started", (event) => {
                if (cancelled) return;
                spotifyLoopRestartedRef.current = false;
                const playingUri = event.data?.playingURI;
                const resourceUrl = playingUri ? spotifyUriToUrl(playingUri) : null;
                if (resourceUrl) setSpotifyArtworkAndTitle(resourceUrl);
              });
              controller.addListener("playback_update", (event) => {
                if (cancelled) return;
                const data = event.data;
                if (typeof data?.isPaused === "boolean") {
                  setIsPlaying(!data.isPaused);
                  if (!data.isPaused) spotifyLoopRestartedRef.current = false;
                }
                if (
                  data?.isPaused === true &&
                  loopEnabledRef.current &&
                  typeof data.duration === "number" &&
                  typeof data.position === "number" &&
                  data.duration > 0 &&
                  data.position >= data.duration - 750 &&
                  !spotifyLoopRestartedRef.current
                ) {
                  spotifyLoopRestartedRef.current = true;
                  controller.restart();
                }
              });
            }
          );
        } catch {
          if (!cancelled) setEmbedError(providerErrorTextRef.current);
        }
      }).catch(() => {
        if (!cancelled) setEmbedError(providerErrorTextRef.current);
      });
    } else {
      void loadYouTubeIframeApi().then((api) => {
        if (cancelled) return;
        try {
          const player = new api.Player(mountNode, {
            width: Math.max(200, Math.floor(mountNode.clientWidth || 320)),
            height: 200,
            ...(embed.resourceType === "video" ? { videoId: embed.resourceId } : {}),
            playerVars: {
              ...(embed.resourceType === "playlist"
                ? { listType: "playlist" as const, list: embed.resourceId }
                : {}),
              playsinline: 1,
              controls: 0,
              autoplay: 0,
              ...(window.location.protocol === "http:" || window.location.protocol === "https:"
                ? { origin: window.location.origin }
                : {})
            },
            events: {
              onReady: (event) => {
                if (cancelled) {
                  event.target.destroy();
                  return;
                }
                youtubePlayerRef.current = event.target;
                const iframe = event.target.getIframe();
                iframe.referrerPolicy = "strict-origin-when-cross-origin";
                iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
                const currentAllow = iframe.getAttribute("allow") ?? "";
                if (!currentAllow.toLowerCase().includes("autoplay")) {
                  iframe.setAttribute("allow", (currentAllow ? currentAllow + "; " : "") + "autoplay");
                }
                iframe.setAttribute("allowfullscreen", "true");
                if (embed.resourceType === "playlist") event.target.setLoop(loopEnabledRef.current);
                event.target.setVolume(Math.round(volumeRef.current * 100));
                setIsMuted(event.target.isMuted());
                const videoData = event.target.getVideoData();
                if (typeof videoData.title === "string" && videoData.title.trim()) {
                  setTrackName(videoData.title.trim());
                }
                if (typeof videoData.video_id === "string" && /^[A-Za-z0-9_-]{11}$/.test(videoData.video_id)) {
                  setCoverArtUrl("https://i.ytimg.com/vi/" + videoData.video_id + "/hqdefault.jpg");
                }
                setEmbedReady(true);
                setEmbedError("");
              },
              onStateChange: (event) => {
                if (cancelled) return;
                setIsPlaying(event.data === 1);
                if (event.data === 0 && embed.resourceType === "video" && loopEnabledRef.current) {
                  event.target.seekTo(0, true);
                  event.target.playVideo();
                }
                const videoData = event.target.getVideoData();
                if (typeof videoData.title === "string" && videoData.title.trim()) {
                  setTrackName(videoData.title.trim());
                }
                if (typeof videoData.video_id === "string" && /^[A-Za-z0-9_-]{11}$/.test(videoData.video_id)) {
                  setCoverArtUrl("https://i.ytimg.com/vi/" + videoData.video_id + "/hqdefault.jpg");
                }
              },
              onError: (event) => {
                if (!cancelled) {
                  const detail = getYouTubeErrorMessage(event.data, copy);
                  try {
                    event.target.destroy();
                  } catch {
                    // Ignore provider teardown errors.
                  }
                  if (youtubePlayerRef.current === event.target) youtubePlayerRef.current = null;
                  setEmbedError(detail);
                  setEmbedReady(false);
                  setIsPlaying(false);
                }
              },
              onAutoplayBlocked: () => {
                if (!cancelled) {
                  setIsPlaying(false);
                  setMusicError(copy.musicYoutubeAutoplayBlocked);
                }
              }
            }
          });
          youtubePlayerRef.current = player;
        } catch {
          if (!cancelled) setEmbedError(providerErrorTextRef.current);
        }
      }).catch(() => {
        if (!cancelled) setEmbedError(providerErrorTextRef.current);
      });
    }

    return () => {
      cancelled = true;
      try {
        if (embed.provider === "spotify") {
          spotifyControllerRef.current?.destroy();
          spotifyControllerRef.current = null;
        } else {
          youtubePlayerRef.current?.destroy();
          youtubePlayerRef.current = null;
        }
      } catch {
        // Provider teardown must not block source replacement or navigation.
      }
      host.replaceChildren();
    };
  }, [embed?.provider, embed?.resourceType, embed?.resourceId, embed?.originalUrl]);

  useEffect(() => {
    if (!embed || source !== "embed" || embed.provider !== "youtube") return;
    if (embed.resourceType === "video") {
      setCoverArtUrl("https://i.ytimg.com/vi/" + encodeURIComponent(embed.resourceId) + "/hqdefault.jpg");
    }
  }, [source, embed?.provider, embed?.resourceType, embed?.resourceId]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.loop = loopEnabled;
  }, [localAudioUrl, loopEnabled, volume]);

  async function toggleFullscreen(): Promise<void> {
    const root = document.getElementById(appElementId);
    if (!root) return;

    if (document.fullscreenElement) {
      try {
        if (typeof document.exitFullscreen === "function") {
          await document.exitFullscreen();
        }
      } catch {
        setFullscreenMessage(copy.fullscreenExitError);
      }
      return;
    }

    if (fullscreenState === "fallback") {
      root.classList.remove("v4-app--immersive");
      setFullscreenState("normal");
      setFullscreenMessage("");
      return;
    }

    const canUseNative =
      document.fullscreenEnabled !== false &&
      typeof root.requestFullscreen === "function";

    if (canUseNative) {
      try {
        await root.requestFullscreen();
        setFullscreenMessage("");
        return;
      } catch {
        root.classList.add("v4-app--immersive");
        setFullscreenState("fallback");
        setFullscreenMessage(copy.fullscreenFallbackActive);
        return;
      }
    }

    root.classList.add("v4-app--immersive");
    setFullscreenState("fallback");
    setFullscreenMessage(copy.fullscreenFallbackActive);
  }

  function handleLocalFile(file: File | undefined): void {
    if (!file) return;
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    const supportedExtension = ["mp3", "wav", "ogg", "m4a", "aac", "flac"].includes(extension);
    if (file.size <= 0 || (!file.type.startsWith("audio/") && !supportedExtension)) {
      setMusicError(copy.musicUnsupportedFile);
      return;
    }

    releaseCurrentSource();
    const nextUrl = URL.createObjectURL(file);
    objectUrlRef.current = nextUrl;
    setLocalAudioUrl(nextUrl);
    setSource("local");
    setTrackName(file.name || copy.musicLocalTrack);
    setMusicError(copy.musicReadyToPlay);
    setExpanded(true);

    const artworkRequest = coverArtRequestRef.current;
    void extractEmbeddedAudioArtwork(file).then((artwork) => {
      if (artworkRequest !== coverArtRequestRef.current) return;
      if (coverArtObjectUrlRef.current) URL.revokeObjectURL(coverArtObjectUrlRef.current);
      const artworkUrl = artwork ? URL.createObjectURL(artwork) : null;
      coverArtObjectUrlRef.current = artworkUrl;
      setCoverArtUrl(artworkUrl);
    }).catch(() => {
      if (artworkRequest === coverArtRequestRef.current) setCoverArtUrl(null);
    });
  }

  async function togglePlayback(): Promise<void> {
    if (source === "local") {
      const audio = audioRef.current;
      if (!audio || !localAudioUrl) return;
      if (audio.paused) {
        try {
          await audio.play();
          setMusicError("");
        } catch {
          setIsPlaying(false);
          setMusicError(copy.musicPlaybackBlocked);
        }
      } else {
        audio.pause();
      }
      return;
    }

    if (source !== "embed" || !embedReady || !embed) return;
    try {
      if (embed.provider === "spotify" && spotifyControllerRef.current) {
        if (isPlaying) spotifyControllerRef.current.pause();
        else spotifyControllerRef.current.resume();
      } else if (embed.provider === "youtube" && youtubePlayerRef.current) {
        if (isPlaying) youtubePlayerRef.current.pauseVideo();
        else youtubePlayerRef.current.playVideo();
      }
    } catch {
      setMusicError(copy.musicPlaybackBlocked);
    }
  }

  function toggleMute(): void {
    if (source === "local") {
      const audio = audioRef.current;
      if (!audio) return;
      const nextMuted = !audio.muted;
      audio.muted = nextMuted;
      setIsMuted(nextMuted);
      return;
    }

    if (source === "embed" && embed?.provider === "youtube" && youtubePlayerRef.current) {
      const nextMuted = !youtubePlayerRef.current.isMuted();
      if (nextMuted) youtubePlayerRef.current.mute();
      else youtubePlayerRef.current.unMute();
      setIsMuted(nextMuted);
    }
  }

  function toggleLoop(): void {
    const nextLoop = !loopEnabledRef.current;
    loopEnabledRef.current = nextLoop;
    setLoopEnabled(nextLoop);
    spotifyLoopRestartedRef.current = false;

    if (source === "local" && audioRef.current) {
      audioRef.current.loop = nextLoop;
    } else if (source === "embed" && embed?.provider === "youtube" && youtubePlayerRef.current) {
      if (embed.resourceType === "playlist") youtubePlayerRef.current.setLoop(nextLoop);
    }
  }

  function changeVolume(nextValue: number): void {
    const nextVolume = Math.max(0, Math.min(100, nextValue)) / 100;
    volumeRef.current = nextVolume;
    setVolume(nextVolume);

    if (source === "local" && audioRef.current) {
      audioRef.current.volume = nextVolume;
    } else if (source === "embed" && embed?.provider === "youtube" && youtubePlayerRef.current) {
      youtubePlayerRef.current.setVolume(Math.round(nextVolume * 100));
    }
  }

  function handlePlaylistSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = resolvePlaylistUrl(playlistInput);
    if (!result) {
      setMusicError(copy.musicInvalidUrl);
      return;
    }

    releaseCurrentSource();
    setPlaylist(result);
    if (result.kind === "embed") {
      setSource("embed");
      setTrackName(
        result.provider === "spotify"
          ? (result.resourceType === "playlist" ? copy.musicSpotifyPlaylist : copy.musicSpotifyResource)
          : (result.resourceType === "playlist" ? copy.musicYoutubePlaylist : copy.musicYoutubeVideo)
      );
      setMusicError("");
      setExpanded(true);
    } else {
      setSource("external");
      setTrackName(copy.musicExternalPlaylist);
      setMusicError(copy.musicExternalFallback);
      setExpanded(true);
    }
  }

  function clearMusic(): void {
    releaseCurrentSource();
    setSource("none");
    setTrackName("");
    setMusicError("");
    setPlaylistInput("");
  }

  const fullscreenLabel = fullscreenState === "native"
    ? copy.exitFullscreen
    : fullscreenState === "fallback" ? copy.exitImmersive : copy.enterFullscreen;
  const musicButtonLabel = expanded ? copy.collapseMusic : copy.expandMusic;
  const sourceLabel = source === "local"
    ? copy.musicLocalSource
    : source === "embed"
      ? copy.musicEmbeddedSource
      : source === "external"
        ? copy.musicExternalSource
        : copy.musicIdle;

  return (
    <section className="v4-global-controls" aria-label={copy.globalControlsLabel}>
      <div className="v4-global-controls-row">
        <button
          type="button"
          className={"v4-music-icon-button" + (isPlaying ? " is-playing" : "") + (expanded ? " is-expanded" : "")}
          onClick={() => setExpanded((value) => !value)}
          aria-label={musicButtonLabel}
          aria-expanded={expanded}
          aria-pressed={isPlaying}
          title={musicButtonLabel}
        >
          <svg className="v4-music-note-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 18V5l12-2v13" />
            <ellipse cx="6" cy="18" rx="3" ry="2.5" />
            <ellipse cx="18" cy="16" rx="3" ry="2.5" />
          </svg>
        </button>

        <button
          type="button"
          className="v4-fullscreen-icon-button"
          onClick={() => void toggleFullscreen()}
          aria-label={fullscreenLabel}
          title={fullscreenLabel}
        >
          <span aria-hidden="true">{fullscreenState === "native" || fullscreenState === "fallback" ? "⤢" : "⛶"}</span>
        </button>
      </div>

      {fullscreenMessage && <p className="v4-control-feedback" role="status">{fullscreenMessage}</p>}

      <div className={"v4-music-panel" + (expanded ? " is-expanded" : "")} aria-hidden={!expanded} inert={!expanded}>
        <div className="v4-music-panel-heading">
          <div>
            <strong>{copy.musicPanelTitle}</strong>
            <p>{trackName || copy.musicNoTrack} · {sourceLabel}</p>
          </div>
          <button type="button" className="v4-control-icon v4-music-panel-close" onClick={() => setExpanded(false)} aria-label={copy.collapseMusic} title={copy.collapseMusic}>×</button>
        </div>

        <div className="v4-music-feature">
          <VinylDisc size="large" coverArtUrl={coverArtUrl} isPlaying={isPlaying} />
          <div className="v4-music-feature-copy">
            <strong>{trackName || copy.musicNoTrack}</strong>
            <span>{sourceLabel}</span>
          </div>
        </div>

        <div className="v4-music-control-grid">
          <div className="v4-music-transport-row" role="group" aria-label={copy.musicPanelTitle}>
            <button
              type="button"
              className="v4-music-round-control v4-music-play-control"
              onClick={() => void togglePlayback()}
              aria-label={isPlaying ? copy.pauseMusic : copy.playMusic}
              aria-pressed={isPlaying}
              title={isPlaying ? copy.pauseMusic : copy.playMusic}
              disabled={!hasActiveSource}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {isPlaying
                  ? <><path d="M8 5h3v14H8z" /><path d="M14 5h3v14h-3z" /></>
                  : <path d="m8 5 11 7-11 7z" />}
              </svg>
            </button>
            <button
              type="button"
              className={"v4-music-round-control v4-music-loop-control" + (loopEnabled ? " is-active" : "")}
              onClick={toggleLoop}
              aria-label={copy.musicLoop}
              aria-pressed={loopEnabled}
              title={copy.musicLoop}
              disabled={!canToggleLoop}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m17 2 4 4-4 4" />
                <path d="M3 11V9a3 3 0 0 1 3-3h15" />
                <path d="m7 22-4-4 4-4" />
                <path d="M21 13v2a3 3 0 0 1-3 3H3" />
              </svg>
            </button>
            <button
              type="button"
              className="v4-music-round-control v4-music-mute-control"
              onClick={toggleMute}
              aria-label={isMuted ? copy.unmuteMusic : copy.muteMusic}
              aria-pressed={isMuted}
              title={isSpotifyEmbed ? copy.musicSpotifyControlLimit : (isMuted ? copy.unmuteMusic : copy.muteMusic)}
              disabled={!hasActiveSource || isSpotifyEmbed}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 5 6 9H3v6h3l5 4z" />
                {isMuted
                  ? <><path d="m16 9 5 6" /><path d="m21 9-5 6" /></>
                  : <><path d="M15 9a5 5 0 0 1 0 6" /><path d="M18 6a9 9 0 0 1 0 12" /></>}
              </svg>
            </button>
          </div>
          <label className="v4-volume-control">
            <span>{copy.musicVolume}</span>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={Math.round(volume * 100)}
              onChange={(event) => changeVolume(Number(event.currentTarget.value))}
              aria-label={copy.musicVolume}
              disabled={!hasActiveSource || isSpotifyEmbed}
              title={isSpotifyEmbed ? copy.musicSpotifyControlLimit : undefined}
            />
            <output>{Math.round(volume * 100)}%</output>
          </label>
        </div>

        {isSpotifyEmbed && (
          <p className="v4-music-hint v4-music-provider-limit">{copy.musicSpotifyControlLimit}</p>
        )}
        {isEmbedded && !embedReady && !embedError && (
          <p className="v4-music-hint">{copy.musicProviderLoading}</p>
        )}
        {embedError && embed && (
          <div className="v4-external-player">
            <p className="v4-music-feedback" role="status">{embedError}</p>
            <a href={embed.originalUrl} target="_blank" rel="noopener noreferrer">{copy.musicOpenExternal}</a>
          </div>
        )}

        <div className="v4-music-source-grid">
          <label className="v4-file-picker">
            <span>{copy.musicChooseFile}</span>
            <input
              type="file"
              accept=".mp3,.m4a,.wav,.ogg,.aac,.flac,audio/mpeg,audio/mp4,audio/wav,audio/ogg,audio/aac,audio/flac"
              onChange={(event) => {
                handleLocalFile(event.currentTarget.files?.[0]);
                event.currentTarget.value = "";
              }}
            />
          </label>
          <button type="button" className="v4-control-button v4-clear-music" onClick={clearMusic} disabled={source === "none"}>
            {copy.musicClear}
          </button>
        </div>

        <form className="v4-playlist-form" onSubmit={handlePlaylistSubmit}>
          <label htmlFor="v4-playlist-url">{copy.musicPlaylistLabel}</label>
          <div>
            <input
              id="v4-playlist-url"
              type="text"
              inputMode="url"
              autoComplete="url"
              value={playlistInput}
              onChange={(event) => setPlaylistInput(event.currentTarget.value)}
              placeholder={copy.musicPlaylistPlaceholder}
            />
            <button type="submit" className="v4-control-button">{copy.musicLoadPlaylist}</button>
          </div>
        </form>

        {external && (
          <div className="v4-external-player">
            <p>{copy.musicExternalFallback}</p>
            <a href={external.url} target="_blank" rel="noopener noreferrer">{copy.musicOpenExternal}</a>
          </div>
        )}

        {musicError && <p className="v4-music-feedback" role="status">{musicError}</p>}
        {isLocal && <p className="v4-music-hint">{copy.musicLocalPrivacy}</p>}
      </div>

      {embed && (
        <div className="v4-embed-runtime-host" aria-hidden="true">
          <div ref={embedContainerRef} className="v4-embed-runtime-container" />
        </div>
      )}

      <audio
        ref={audioRef}
        className="v4-local-audio-runtime"
        loop={loopEnabled}
        src={localAudioUrl ?? undefined}
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          if (source === "local") {
            setIsPlaying(false);
            setMusicError(copy.musicPlaybackError);
          }
        }}
      />
    </section>
  );
}
