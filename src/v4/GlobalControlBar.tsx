import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Language } from "./contentTypes";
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

export default function GlobalControlBar({ language, appElementId }: GlobalControlBarProps) {
  const copy = V4_MESSAGES[language];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const embedContainerRef = useRef<HTMLDivElement | null>(null);
  const spotifyControllerRef = useRef<SpotifyEmbedController | null>(null);
  const youtubePlayerRef = useRef<YouTubePlayer | null>(null);

  const [source, setSource] = useState<MusicSource>("none");
  const [localAudioUrl, setLocalAudioUrl] = useState<string | null>(null);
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
  const canControlEmbeddedPlayback = isEmbedded && embedReady;
  const canControlEmbeddedMute = canControlEmbeddedPlayback && embed?.provider === "youtube";
  const showPlaybackControl = isLocal || canControlEmbeddedPlayback;
  const showMuteControl = isLocal || canControlEmbeddedMute;

  function releaseCurrentSource(): void {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    spotifyControllerRef.current?.pause();
    youtubePlayerRef.current?.pauseVideo();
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
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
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
    };
  }, []);

  // Provider API controllers are created once per selected playlist and kept alive
  // while the panel is collapsed. Screen/mode changes do not affect this component.
  useEffect(() => {
    if (!embed || !embedContainerRef.current) {
      setEmbedReady(false);
      setEmbedError("");
      return;
    }

    let cancelled = false;
    const container = embedContainerRef.current;
    setEmbedReady(false);
    setEmbedError("");
    setIsPlaying(false);
    setIsMuted(false);
    container.replaceChildren();

    if (embed.provider === "spotify") {
      void loadSpotifyIframeApi().then((api) => {
        if (cancelled) return;
        try {
          api.createController(
            container,
            { url: embed.originalUrl, width: 500, height: 152 },
            (controller) => {
              if (cancelled) {
                controller.destroy();
                return;
              }
              spotifyControllerRef.current = controller;
              setEmbedReady(true);
              controller.addListener("playback_update", (event) => {
                if (typeof event.data?.isPaused === "boolean") {
                  setIsPlaying(!event.data.isPaused);
                }
              });
            }
          );
        } catch {
          if (!cancelled) setEmbedError(copy.musicProviderError);
        }
      }).catch(() => {
        if (!cancelled) setEmbedError(copy.musicProviderError);
      });
    } else {
      void loadYouTubeIframeApi().then((api) => {
        if (cancelled) return;
        try {
          const player = new api.Player(container, {
            width: "100%",
            height: "200",
            playerVars: {
              listType: "playlist",
              list: embed.playlistId,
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
              },
              onStateChange: (event) => {
                if (cancelled) return;
                setIsPlaying(event.data === 1);
              },
              onError: () => {
                if (!cancelled) {
                  setEmbedError(copy.musicProviderError);
                  setIsPlaying(false);
                }
              }
            }
          });
          youtubePlayerRef.current = player;
        } catch {
          if (!cancelled) setEmbedError(copy.musicProviderError);
        }
      }).catch(() => {
        if (!cancelled) setEmbedError(copy.musicProviderError);
      });
    }

    return () => {
      cancelled = true;
      if (embed.provider === "spotify") {
        spotifyControllerRef.current?.destroy();
        spotifyControllerRef.current = null;
      } else {
        youtubePlayerRef.current?.destroy();
        youtubePlayerRef.current = null;
      }
      container.replaceChildren();
    };
  }, [embed?.provider, embed?.playlistId, embed?.originalUrl, copy.musicProviderError]);

  async function toggleFullscreen(): Promise<void> {
    const root = document.getElementById(appElementId);
    if (!root) return;

    if (document.fullscreenElement) {
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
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

    const canUseNative = typeof root.requestFullscreen === "function" &&
      document.fullscreenEnabled !== false;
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
      const nextMuted = !isMuted;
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
      setTrackName(result.provider === "spotify" ? copy.musicSpotifyPlaylist : copy.musicYoutubePlaylist);
      setMusicError("");
    } else {
      setSource("external");
      setTrackName(copy.musicExternalPlaylist);
      setMusicError(copy.musicExternalFallback);
    }
  }

  function clearMusic(): void {
    releaseCurrentSource();
    setSource("none");
    setTrackName("");
    setMusicError("");
  }

  const fullscreenLabel = fullscreenState === "native"
    ? copy.exitFullscreen
    : fullscreenState === "fallback" ? copy.exitImmersive : copy.enterFullscreen;

  return (
    <section className="v4-global-controls" aria-label={copy.globalControlsLabel}>
      <div className="v4-global-controls-row">
        <button
          type="button"
          className="v4-control-button v4-fullscreen-button"
          onClick={() => void toggleFullscreen()}
          aria-label={fullscreenLabel}
          title={fullscreenLabel}
        >
          <span aria-hidden="true">{fullscreenState === "native" || fullscreenState === "fallback" ? "⤢" : "⛶"}</span>
          <span>{fullscreenLabel}</span>
        </button>

        <div className="v4-mini-player">
          <div className="v4-mini-player-track">
            <span className="v4-mini-player-icon" aria-hidden="true">♫</span>
            <span className="v4-mini-player-copy">
              <strong>{trackName || copy.musicNoTrack}</strong>
              <small>{source === "local" ? copy.musicLocalSource : source === "embed" ? copy.musicEmbeddedSource : source === "external" ? copy.musicExternalSource : copy.musicIdle}</small>
            </span>
          </div>

          <div className="v4-mini-player-actions">
            {showPlaybackControl && (
              <button type="button" className="v4-control-icon" onClick={() => void togglePlayback()} aria-label={isPlaying ? copy.pauseMusic : copy.playMusic} aria-pressed={isPlaying}>
                {isPlaying ? "Ⅱ" : "▶"}
              </button>
            )}
            {showMuteControl && (
              <button type="button" className="v4-control-icon" onClick={toggleMute} aria-label={isMuted ? copy.unmuteMusic : copy.muteMusic} aria-pressed={isMuted}>
                {isMuted ? "×" : "◖"}
              </button>
            )}
            {isEmbedded && embed?.provider === "spotify" && <small className="v4-mini-player-hint">{copy.musicSpotifyVolumeHint}</small>}
            {isEmbedded && !embedReady && !embedError && <small className="v4-mini-player-hint">{copy.musicProviderLoading}</small>}
            <button type="button" className="v4-control-button v4-expand-player" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>
              {expanded ? copy.collapseMusic : copy.expandMusic}
            </button>
          </div>
        </div>
      </div>

      {fullscreenMessage && <p className="v4-control-feedback" role="status">{fullscreenMessage}</p>}

      <div className={"v4-music-panel" + (expanded ? " is-expanded" : "")} aria-hidden={!expanded} inert={!expanded}>
        <div className="v4-music-panel-heading">
          <div>
            <strong>{copy.musicPanelTitle}</strong>
            <p>{copy.musicPanelDescription}</p>
          </div>
          <button type="button" className="v4-control-icon" onClick={() => setExpanded(false)} aria-label={copy.collapseMusic}>×</button>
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
              type="url"
              inputMode="url"
              value={playlistInput}
              onChange={(event) => setPlaylistInput(event.currentTarget.value)}
              placeholder={copy.musicPlaylistPlaceholder}
            />
            <button type="submit" className="v4-control-button">{copy.musicLoadPlaylist}</button>
          </div>
        </form>

        {embed && (
          <div className={"v4-embedded-player v4-embedded-player--" + embed.provider}>
            <p>{embed.provider === "spotify" ? copy.musicSpotifyVolumeHint : copy.musicUsePlatformControls}</p>
            <div ref={embedContainerRef} className="v4-embedded-player-container" />
            {embedError && <p className="v4-music-feedback" role="status">{embedError}</p>}
            {embedError && <a href={embed.originalUrl} target="_blank" rel="noopener noreferrer">{copy.musicOpenExternal}</a>}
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
        loop
        src={localAudioUrl ?? undefined}
        preload="metadata"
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
