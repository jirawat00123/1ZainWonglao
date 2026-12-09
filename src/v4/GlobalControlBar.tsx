import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Language } from "./contentTypes";
import { V4_MESSAGES } from "./i18n";
import { resolvePlaylistUrl, type PlaylistResolution } from "./globalControls";

type MusicSource = "none" | "local" | "embed" | "external";

interface GlobalControlBarProps {
  language: Language;
  appElementId: string;
}

export default function GlobalControlBar({ language, appElementId }: GlobalControlBarProps) {
  const copy = V4_MESSAGES[language];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const [source, setSource] = useState<MusicSource>("none");
  const [localAudioUrl, setLocalAudioUrl] = useState<string | null>(null);
  const [playlist, setPlaylist] = useState<PlaylistResolution | null>(null);
  const [playlistInput, setPlaylistInput] = useState("");
  const [trackName, setTrackName] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [musicError, setMusicError] = useState("");
  const [fullscreenState, setFullscreenState] = useState<"normal" | "native" | "fallback">("normal");
  const [fullscreenMessage, setFullscreenMessage] = useState("");

  function releaseCurrentSource(): void {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setLocalAudioUrl(null);
    setPlaylist(null);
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
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, []);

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
    const audio = audioRef.current;
    if (source !== "local" || !audio || !localAudioUrl) return;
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
  }

  function toggleMute(): void {
    const audio = audioRef.current;
    if (source !== "local" || !audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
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
      setMusicError("");
    }
  }

  function clearMusic(): void {
    releaseCurrentSource();
    setSource("none");
    setTrackName("");
    setMusicError("");
  }

  const isLocal = source === "local";
  const embed = playlist?.kind === "embed" ? playlist : null;
  const external = playlist?.kind === "external" ? playlist : null;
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
            {isLocal && (
              <>
                <button type="button" className="v4-control-icon" onClick={() => void togglePlayback()} aria-label={isPlaying ? copy.pauseMusic : copy.playMusic} aria-pressed={isPlaying}>
                  {isPlaying ? "Ⅱ" : "▶"}
                </button>
                <button type="button" className="v4-control-icon" onClick={toggleMute} aria-label={isMuted ? copy.unmuteMusic : copy.muteMusic} aria-pressed={isMuted}>
                  {isMuted ? "×" : "◖"}
                </button>
              </>
            )}
            {source === "embed" && <small className="v4-mini-player-hint">{copy.musicUsePlatformControls}</small>}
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
            <p>{copy.musicUsePlatformControls}</p>
            <iframe
              title={trackName}
              src={embed.embedUrl}
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
            />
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
