export interface SpotifyPlaybackUpdate {
  data?: {
    isPaused?: boolean;
    duration?: number;
    position?: number;
    playingURI?: string;
  };
}

export interface SpotifyPlaybackStarted {
  data?: {
    playingURI?: string;
  };
}

export interface SpotifyEmbedController {
  play(): void;
  pause(): void;
  resume(): void;
  restart(): void;
  destroy(): void;
  addListener(event: "ready", listener: () => void): void;
  addListener(event: "playback_update", listener: (event: SpotifyPlaybackUpdate) => void): void;
  addListener(event: "playback_started", listener: (event: SpotifyPlaybackStarted) => void): void;
}

export interface SpotifyIFrameApi {
  createController(
    element: HTMLElement,
    options: { url: string; width: string | number; height: string | number },
    callback: (controller: SpotifyEmbedController) => void
  ): void;
}

export interface YouTubeVideoData {
  video_id?: string;
  title?: string;
  author?: string;
}

export interface YouTubePlayer {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  setVolume(volume: number): void;
  getVolume(): number;
  setLoop(loop: boolean): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getVideoData(): YouTubeVideoData;
  getIframe(): HTMLIFrameElement;
  destroy(): void;
}

export interface YouTubePlayerEvent {
  data: number;
  target: YouTubePlayer;
}

export interface YouTubePlayerOptions {
  width: number;
  height: number;
  videoId?: string;
  playerVars: {
    listType?: "playlist";
    list?: string;
    playlist?: string;
    playsinline: 1;
    controls: 0;
    autoplay: 0;
    origin?: string;
  };
  events: {
    onReady: (event: { target: YouTubePlayer }) => void;
    onStateChange: (event: YouTubePlayerEvent) => void;
    onError: (event: { data: number; target: YouTubePlayer }) => void;
    onAutoplayBlocked?: () => void;
  };
}

export interface YouTubeNamespace {
  Player: new (element: HTMLElement, options: YouTubePlayerOptions) => YouTubePlayer;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameApi) => void;
    onYouTubeIframeAPIReady?: () => void;
    YT?: YouTubeNamespace;
  }
}

let spotifyApi: SpotifyIFrameApi | null = null;
let spotifyPromise: Promise<SpotifyIFrameApi> | null = null;
let youtubePromise: Promise<YouTubeNamespace> | null = null;

export function loadSpotifyIframeApi(): Promise<SpotifyIFrameApi> {
  if (spotifyApi) return Promise.resolve(spotifyApi);
  if (spotifyPromise) return spotifyPromise;
  if (typeof window === "undefined" || typeof document === "undefined") {
    return Promise.reject(new Error("Spotify Embed API requires a browser."));
  }

  spotifyPromise = new Promise((resolve, reject) => {
    let settled = false;
    const previous = window.onSpotifyIframeApiReady;
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => finish(new Error("Spotify Embed API timed out.")), 15000);

    function finish(error?: Error, api?: SpotifyIFrameApi): void {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      script.removeEventListener("error", handleError);
      if (window.onSpotifyIframeApiReady === handleReady) {
        window.onSpotifyIframeApiReady = previous;
      }
      if (error || !api) {
        spotifyPromise = null;
        reject(error ?? new Error("Spotify Embed API did not initialize."));
        return;
      }
      spotifyApi = api;
      resolve(api);
    }

    function handleReady(api: SpotifyIFrameApi): void {
      previous?.(api);
      finish(undefined, api);
    }

    function handleError(): void {
      finish(new Error("Could not load Spotify Embed API."));
    }

    window.onSpotifyIframeApiReady = handleReady;
    script.async = true;
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.addEventListener("error", handleError);
    document.head.appendChild(script);
  });
  return spotifyPromise;
}

export function loadYouTubeIframeApi(): Promise<YouTubeNamespace> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return Promise.reject(new Error("YouTube IFrame API requires a browser."));
  }
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youtubePromise) return youtubePromise;

  youtubePromise = new Promise((resolve, reject) => {
    let settled = false;
    const previous = window.onYouTubeIframeAPIReady;
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => finish(new Error("YouTube IFrame API timed out.")), 15000);

    function finish(error?: Error, api?: YouTubeNamespace): void {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      script.removeEventListener("error", handleError);
      if (window.onYouTubeIframeAPIReady === handleReady) {
        window.onYouTubeIframeAPIReady = previous;
      }
      if (error || !api?.Player) {
        youtubePromise = null;
        reject(error ?? new Error("YouTube IFrame API did not initialize."));
        return;
      }
      resolve(api);
    }

    function handleReady(): void {
      previous?.();
      finish(undefined, window.YT);
    }

    function handleError(): void {
      finish(new Error("Could not load YouTube IFrame API."));
    }

    window.onYouTubeIframeAPIReady = handleReady;
    script.async = true;
    script.referrerPolicy = "strict-origin-when-cross-origin";
    script.src = "https://www.youtube.com/iframe_api";
    script.addEventListener("error", handleError);
    document.head.appendChild(script);
  });
  return youtubePromise;
}
