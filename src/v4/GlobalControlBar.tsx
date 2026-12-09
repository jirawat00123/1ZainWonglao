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
      aria-hidden="true"
    >
      <span className="v4-vinyl-label">
        {coverArtUrl
          ? <img src={coverArtUrl} alt="" />
          : <span className="v4-vinyl-label-fallback">♫</span>}
      </span>
    </span>
  );
}

export default function GlobalControlBar({ language, appElementId }: GlobalControlBarProps) {
  const copy = V4_MESSAGES[language];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const coverArtObjectUrlRef = useRef<string | null>(null);
  const coverArtRequestRef = useRef(0);
  const embedContainerRef = useRef<HTMLDivElement | null>(null);
  const spotifyControllerRef = useRef<SpotifyEmbedController | null>(null);
  const youtubePlayerRef = useRef<YouTubePlayer | null>(null);
  const providerErrorTextRef = useRef(copy.musicProviderError);

  const [source, setSource] = useState<MusicSource>("none");
  const [localAudioUrl, setLocalAudioUrl] = useState<string | null>(null);
  const [coverArtUrl, setCoverArtUrl] = useState<string | null>(null);
  const [playlist, setPlaylist] = useState<PlaylistResolution | null>(null);
  const [playlistInput, setPlaylistInput] = useState("");
  const [trackName, setTrackName] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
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
  const showPlaybackControl = isLocal || (isEmbedded && embedReady);
  const showMuteControl = isLocal || (isEmbedded && embedReady && embed?.provider === "youtube");

  useEffect(() => {
    providerErrorTextRef.current = copy.musicProviderError;
  }, [copy.musicProviderError]);

  function clearCoverArtwork(): void {
    coverArtRequestRef.current += 1;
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
    };
  }, []);

  // Give the provider a child mount node. Spotify/YouTube replace that node with
  // an iframe; the outer host remains React-owned and stable for future updates.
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

    if (embed.provider === "spotify") {
      void loadSpotifyIframeApi().then((api) => {
        if (cancelled) return;
        try {
          api.createController(
            mountNode,
            { url: embed.originalUrl, width: "100%", height: 352 },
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
              controller.addListener("playback_update", (event) => {
                if (!cancelled && typeof event.data?.isPaused === "boolean") {
                  setIsPlaying(!event.data.isPaused);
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
                : { loop: 1 as const, playlist: embed.resourceId }),
              playsinline: 1,
              controls: 1,
              autoplay: 0,
              origin: window.location.origin
            },
            events: {
              onReady: (event) => {
                if (cancelled) {
                  event.target.destroy();
                  return;
                }
                youtubePlayerRef.current = event.target;
                event.target.setLoop(true);
                setEmbedReady(true);
                setIsMuted(event.target.isMuted());
                setEmbedError("");
              },
              onStateChange: (event) => {
                if (!cancelled) setIsPlaying(event.data === 1);
              },
              onError: (event) => {
                if (!cancelled) {
                  try {
                    event.target.destroy();
                  } catch {
                    // Ignore provider teardown errors and render the official iframe fallback.
                  }
                  if (youtubePlayerRef.current === event.target) youtubePlayerRef.current = null;
                  setEmbedError(providerErrorTextRef.current);
                  setEmbedReady(false);
                  setIsPlaying(false);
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
    if (!embed || source !== "embed") return;

    let cancelled = false;
    setCoverArtUrl(null);

    if (embed.provider === "youtube") {
      if (embed.resourceType === "video") {
        setCoverArtUrl("https://i.ytimg.com/vi/" + encodeURIComponent(embed.resourceId) + "/hqdefault.jpg");
      }
      return () => {
        cancelled = true;
      };
    }

    const controller = new AbortController();
    const endpoint = "https://open.spotify.com/oembed?url=" + encodeURIComponent(embed.originalUrl);
    void fetch(endpoint, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Spotify artwork request failed.");
        return response.json() as Promise<{ thumbnail_url?: unknown }>;
      })
      .then((data) => {
        if (!cancelled && typeof data.thumbnail_url === "string" && /^https:\/\//i.test(data.thumbnail_url)) {
          setCoverArtUrl(data.thumbnail_url);
        }
      })
      .catch(() => {
        // Artwork is optional; the vinyl uses the application's music mark as fallback.
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [source, embed?.provider, embed?.resourceType, embed?.resourceId, embed?.originalUrl]);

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
          className={"v4-music-icon-button v4-vinyl-trigger" + (isPlaying ? " is-playing" : "") + (expanded ? " is-expanded" : "")}
          onClick={() => setExpanded((value) => !value)}
          aria-label={musicButtonLabel}
          aria-expanded={expanded}
          aria-pressed={isPlaying}
          title={musicButtonLabel}
        >
          <VinylDisc size="small" coverArtUrl={coverArtUrl} isPlaying={isPlaying} />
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

        <div className="v4-music-panel-controls">
          {showPlaybackControl && (
            <button
              type="button"
              className="v4-control-button"
              onClick={() => void togglePlayback()}
              aria-label={isPlaying ? copy.pauseMusic : copy.playMusic}
              aria-pressed={isPlaying}
            >
              <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
              {isPlaying ? copy.pauseMusic : copy.playMusic}
            </button>
          )}
          {showMuteControl && (
            <button
              type="button"
              className="v4-control-button"
              onClick={toggleMute}
              aria-label={isMuted ? copy.unmuteMusic : copy.muteMusic}
              aria-pressed={isMuted}
            >
              <span aria-hidden="true">{isMuted ? "×" : "◖"}</span>
              {isMuted ? copy.unmuteMusic : copy.muteMusic}
            </button>
          )}
          {isEmbedded && embed?.provider === "spotify" && (
            <p className="v4-music-hint">{copy.musicSpotifyVolumeHint}</p>
          )}
          {isEmbedded && embed?.provider === "youtube" && !embedReady && !embedError && (
            <p className="v4-music-hint">{copy.musicProviderLoading}</p>
          )}
        </div>

        <div className="v4-music-source-grid">
          <label className="v4-file-picker">
            <span>{copy.musicChooseFile}</span>
            <input
              type="file"
              accept="audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac"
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

        {embed && (
          <div className={"v4-embedded-player v4-embedded-player--" + embed.provider}>
            <p>
              {embed.provider === "spotify"
                ? copy.musicSpotifyVolumeHint
                : copy.musicUsePlatformControls}
            </p>
            {embedError ? (
              <>
                <iframe
                  title={trackName}
                  src={embed.embedUrl}
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <p className="v4-music-feedback" role="status">{embedError}</p>
                <a href={embed.originalUrl} target="_blank" rel="noopener noreferrer">{copy.musicOpenExternal}</a>
              </>
            ) : (
              <div ref={embedContainerRef} className="v4-embedded-player-container" />
            )}
          </div>
        )}

        {external && (
          <div className="v4-external-player">
            <p>{copy.musicExternalFallback}</p>
            <a href={external.url} target="_blank" rel="noopener noreferrer">{copy.musicOpenExternal}</a>
          </div>
        )}

        {musicError && <p className="v4-music-feedback" role="status">{musicError}</p>}
        {isLocal && <p className="v4-music-hint">{copy.musicLocalPrivacy}</p>}
      </div>

      <audio
        ref={audioRef}
        className="v4-local-audio-runtime"
        loop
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
