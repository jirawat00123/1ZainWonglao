import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { readMp3CoverArt } from "../utils/mp3CoverArt";
import "./MusicPlayer.css";

type Language = "th" | "en";
type SourceTab = "local" | "link";
type RepeatMode = "off" | "all" | "one";

type LocalTrack = {
  id: string;
  name: string;
  sourceUrl: string;
  coverUrl: string | null;
};

type PlaylistLink = {
  provider: "YouTube" | "Spotify" | "SoundCloud" | "External";
  originalUrl: string;
  embedUrl: string | null;
};

const MUSIC_SETTINGS_KEY = "1zw.v3.music-player.settings";

type MusicSettings = {
  volume: number;
  shuffle: boolean;
  repeatMode: RepeatMode;
};

function readMusicSettings(): MusicSettings {
  const fallback: MusicSettings = { volume: 0.8, shuffle: false, repeatMode: "off" };
  try {
    const raw = window.localStorage.getItem(MUSIC_SETTINGS_KEY);
    if (!raw) return fallback;

    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return fallback;

    const saved = parsed as Record<string, unknown>;
    const savedVolume = typeof saved.volume === "number" && Number.isFinite(saved.volume)
      ? Math.min(1, Math.max(0, saved.volume))
      : fallback.volume;
    const savedRepeat = saved.repeatMode === "all" || saved.repeatMode === "one" || saved.repeatMode === "off"
      ? saved.repeatMode
      : fallback.repeatMode;

    return {
      volume: savedVolume,
      shuffle: typeof saved.shuffle === "boolean" ? saved.shuffle : fallback.shuffle,
      repeatMode: savedRepeat,
    };
  } catch {
    return fallback;
  }
}

const copy = {
  th: {
    title: "เครื่องเล่นเพลง",
    subtitle: "เพลงประกอบวงของคุณ",
    localTab: "ไฟล์ในเครื่อง",
    linkTab: "Playlist URL",
    chooseFiles: "เลือกไฟล์ MP3",
    chooseMore: "เพิ่มเพลง",
    chooseFolder: "เลือกโฟลเดอร์เพลง",
    pickerHelp: "บน iPhone หากมีเมนูระบบ ให้เลือก “เลือกไฟล์” แล้วเลือก MP3 จากแอป Files",
    selectingFile: "กำลังรอรับไฟล์ MP3 จาก Files...",
    noFileReceived: "เบราว์เซอร์ไม่ได้ส่งไฟล์กลับมา กรุณาลองใหม่อีกครั้ง",
    pickerCancelled: "ตัวเลือกไฟล์ปิดลงโดยไม่ได้ส่งไฟล์กลับมา",
    pickerTimeout: "ตัวเลือกไฟล์ไม่ส่งข้อมูลกลับมาภายใน 15 วินาที กรุณาลองใหม่อีกครั้ง",
    folderHelp: "ระบบจะค้นหาไฟล์ MP3 ในโฟลเดอร์และโฟลเดอร์ย่อย",
    folderUnsupported: "เบราว์เซอร์นี้ไม่รองรับการเลือกโฟลเดอร์ กรุณาใช้ Chrome หรือ Edge รุ่นปัจจุบัน",

    localPrivacy: "เล่นจาก Browser เครื่องนี้เท่านั้น ไม่มีการอัปโหลดไฟล์ไปยังเซิร์ฟเวอร์",
    emptyTitle: "ยังไม่มีเพลงในรายการ",
    emptyDescription: "เลือกไฟล์ MP3 จากอุปกรณ์นี้เพื่อเริ่มเล่น",
    nowPlaying: "กำลังเล่น",
    noTrack: "ยังไม่ได้เลือกเพลง",
    play: "เล่น",
    pause: "หยุดชั่วคราว",
    previous: "เพลงก่อนหน้า",
    next: "เพลงถัดไป",
    shuffle: "สุ่มเพลง",
    repeatOff: "ไม่วนซ้ำ",
    repeatAll: "วนทั้งรายการ",
    repeatOne: "วนเพลงนี้",
    volume: "ระดับเสียง",
    progress: "ตำแหน่งเพลง",
    remove: "นำเพลงออก",
    clear: "ล้างรายการ",
    playlistPlaceholder: "วางลิงก์ YouTube / Spotify / SoundCloud",
    addPlaylist: "เพิ่มลิงก์",
    linkHelp: "รองรับ YouTube, Spotify และ SoundCloud เมื่อบริการอนุญาตให้ฝัง Player",
    embedNote: "Player ทำงานผ่านบริการต้นทาง และอาจต้องเชื่อมต่ออินเทอร์เน็ต",
    externalOnly: "ลิงก์นี้ไม่รองรับการฝัง Player ในเว็บ เปิดฟังจากเว็บไซต์ต้นทางได้",
    openExternal: "เปิดเว็บไซต์ต้นทาง",
    invalidUrl: "กรุณาวางลิงก์ HTTPS ที่ถูกต้อง",
    playbackError: "เล่นไฟล์นี้ไม่ได้ โปรดลองเลือกไฟล์ MP3 อื่น",
    unsupportedFiles: "ข้ามไฟล์ที่ไม่ใช่ MP3 แล้ว",
    close: "ปิดเครื่องเล่น",
    open: "เปิดเครื่องเล่นเพลง",
    noPlaylist: "ยังไม่มี Playlist URL",
    clearConfirm: "ล้างเพลงทั้งหมด",
    trackCount: "เพลง",
    fileOnly: "เล่นเฉพาะบนอุปกรณ์นี้",
  },
  en: {
    title: "Music Player",
    subtitle: "Set the soundtrack for your group",
    localTab: "Local files",
    linkTab: "Playlist URL",
    chooseFiles: "Choose MP3 files",
    chooseMore: "Add songs",
    chooseFolder: "Choose music folder",
    pickerHelp: "On iPhone, choose “Choose File” in the system menu, then select the MP3 from Files.",
    selectingFile: "Waiting for an MP3 file from Files...",
    noFileReceived: "The browser did not return a file. Please try again.",
    pickerCancelled: "The file picker closed without returning a file.",
    pickerTimeout: "The file picker did not return a file within 15 seconds. Please try again.",
    folderHelp: "MP3 files in this folder and its subfolders will be added.",
    folderUnsupported: "Folder selection is not supported in this browser. Please use a current version of Chrome or Edge.",

    localPrivacy: "Played in this browser only. Audio files are never uploaded to a server.",
    emptyTitle: "Your playlist is empty",
    emptyDescription: "Choose MP3 files from this device to start listening.",
    nowPlaying: "Now playing",
    noTrack: "No track selected",
    play: "Play",
    pause: "Pause",
    previous: "Previous track",
    next: "Next track",
    shuffle: "Shuffle",
    repeatOff: "Repeat off",
    repeatAll: "Repeat all",
    repeatOne: "Repeat one",
    volume: "Volume",
    progress: "Track position",
    remove: "Remove track",
    clear: "Clear list",
    playlistPlaceholder: "Paste a YouTube / Spotify / SoundCloud link",
    addPlaylist: "Add link",
    linkHelp: "YouTube, Spotify and SoundCloud embeds are supported where permitted by each service.",
    embedNote: "Playback is provided by the source service and may require an internet connection.",
    externalOnly: "This link cannot be embedded here. Open it on the source website instead.",
    openExternal: "Open source website",
    invalidUrl: "Enter a valid HTTPS link.",
    playbackError: "This file could not be played. Try another MP3 file.",
    unsupportedFiles: "Non-MP3 files were skipped.",
    close: "Close player",
    open: "Open music player",
    noPlaylist: "No playlist URL added yet",
    clearConfirm: "Clear all songs",
    trackCount: "tracks",
    fileOnly: "Plays on this device only",
  },
} as const;

function isMp3File(file: File): boolean {
  const filename = file.name.toLowerCase();
  const mimeType = file.type.toLowerCase();

  // iOS may report different valid MP3 MIME aliases. The extension is the
  // primary picker filter so WebKit does not misclassify audio MIME filters.
  return filename.endsWith(".mp3") || [
    "audio/mpeg",
    "audio/mp3",
    "audio/mpeg3",
    "audio/x-mp3",
    "audio/x-mpeg3",
  ].includes(mimeType);
}

let localTrackIdSequence = 0;

function createLocalTrackId(): string {
  // crypto.randomUUID is unavailable in some non-secure LAN contexts
  // (for example, an iPhone opening the Vite Network URL over plain HTTP).
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }

  localTrackIdSequence += 1;
  return [
    "local",
    Date.now().toString(36),
    localTrackIdSequence.toString(36),
    Math.random().toString(36).slice(2, 10),
  ].join("-");
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return minutes + ":" + String(remaining).padStart(2, "0");
}

function resolvePlaylistLink(rawValue: string): PlaylistLink | null {
  let url: URL;
  try {
    url = new URL(rawValue.trim());
  } catch {
    return null;
  }

  if (url.protocol !== "https:") return null;

  const host = url.hostname.toLowerCase().replace(/^www\./, "");

  if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com" || host === "youtu.be") {
    const listId = url.searchParams.get("list");
    if (listId) {
      return {
        provider: "YouTube",
        originalUrl: url.toString(),
        embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(listId),
      };
    }

    const videoId = host === "youtu.be"
      ? url.pathname.split("/").filter(Boolean)[0]
      : url.searchParams.get("v") || url.pathname.match(/^\/(?:embed|shorts)\/([^/?]+)/)?.[1];

    if (videoId && /^[A-Za-z0-9_-]{6,}$/.test(videoId)) {
      return {
        provider: "YouTube",
        originalUrl: url.toString(),
        embedUrl: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId),
      };
    }
  }

  if (host === "open.spotify.com") {
    const parts = url.pathname.split("/").filter(Boolean);
    const contentTypeIndex = parts.findIndex((part) => ["playlist", "album", "track"].includes(part));
    if (contentTypeIndex >= 0) {
      const contentType = parts[contentTypeIndex];
      const contentId = parts[contentTypeIndex + 1];
      if (contentId && /^[A-Za-z0-9]+$/.test(contentId)) {
        return {
          provider: "Spotify",
          originalUrl: url.toString(),
          embedUrl: "https://open.spotify.com/embed/" + contentType + "/" + encodeURIComponent(contentId),
        };
      }
    }
  }

  if (host === "soundcloud.com" && url.pathname.split("/").filter(Boolean).length >= 2) {
    return {
      provider: "SoundCloud",
      originalUrl: url.toString(),
      embedUrl: "https://w.soundcloud.com/player/?url=" + encodeURIComponent(url.toString()) + "&auto_play=false&visual=true",
    };
  }

  return {
    provider: "External",
    originalUrl: url.toString(),
    embedUrl: null,
  };
}

export default function MusicPlayer({ language }: { language: Language }) {
  const t = copy[language];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlsRef = useRef<Map<string, string>>(new Map());
  const coverObjectUrlsRef = useRef<Map<string, string>>(new Map());
  const activeTrackIdsRef = useRef<Set<string>>(new Set());
  const autoplayOnTrackChangeRef = useRef(false);
  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const localFileInputRef = useRef<HTMLInputElement | null>(null);
  const pickerTimeoutRef = useRef<ReturnType<typeof window.setTimeout> | null>(null);
  const lastHandledSelectionRef = useRef<string | null>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [sourceTab, setSourceTab] = useState<SourceTab>("local");
  const [tracks, setTracks] = useState<LocalTrack[]>([]);
  const [currentTrackId, setCurrentTrackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [initialSettings] = useState<MusicSettings>(() => readMusicSettings());
  const [volume, setVolume] = useState(initialSettings.volume);
  const [shuffle, setShuffle] = useState(initialSettings.shuffle);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>(initialSettings.repeatMode);
  const [playlistInput, setPlaylistInput] = useState("");
  const [playlist, setPlaylist] = useState<PlaylistLink | null>(null);
  const [message, setMessage] = useState("");

  const currentTrack = tracks.find((track) => track.id === currentTrackId) ?? null;
  const playbackErrorRef = useRef(t.playbackError);
  playbackErrorRef.current = t.playbackError;

  useEffect(() => {
    try {
      window.localStorage.setItem(MUSIC_SETTINGS_KEY, JSON.stringify({
        volume,
        shuffle,
        repeatMode,
      } satisfies MusicSettings));
    } catch {
      // Keep playback controls usable when browser storage is unavailable.
    }
  }, [volume, shuffle, repeatMode]);

  useEffect(() => {
    folderInputRef.current?.setAttribute("webkitdirectory", "");
    folderInputRef.current?.setAttribute("directory", "");
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      return;
    }

    audio.src = currentTrack.sourceUrl;
    audio.load();
    setCurrentTime(0);
    setDuration(0);

    if (autoplayOnTrackChangeRef.current) {
      autoplayOnTrackChangeRef.current = false;
      void audio.play().catch(() => setMessage(playbackErrorRef.current));
    }
  }, [currentTrack?.id, currentTrack?.sourceUrl]);

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current.clear();
      coverObjectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      coverObjectUrlsRef.current.clear();
      activeTrackIdsRef.current.clear();
    };
  }, []);

  function addSelectedFiles(selectedFiles: File[]) {
    if (selectedFiles.length === 0) {
      setMessage(t.noFileReceived);
      return;
    }

    const acceptedFiles = selectedFiles.filter(isMp3File);
    const rejectedCount = selectedFiles.length - acceptedFiles.length;

    const additions: LocalTrack[] = [];
    const coverReadTasks: Array<{ trackId: string; file: File }> = [];

    for (const file of acceptedFiles) {
      try {
        const id = createLocalTrackId();
        const sourceUrl = URL.createObjectURL(file);
        objectUrlsRef.current.set(id, sourceUrl);
        activeTrackIdsRef.current.add(id);
        const relativePath = (file as File & { webkitRelativePath?: string }).webkitRelativePath;
        additions.push({ id, name: relativePath || file.name, sourceUrl, coverUrl: null });
        coverReadTasks.push({ trackId: id, file });
      } catch {
        setMessage(t.noFileReceived);
      }
    }

    if (additions.length > 0) {
      setTracks((current) => [...current, ...additions]);
      setCurrentTrackId((current) => current ?? additions[0].id);
      setSourceTab("local");
      setMessage("");

      // Read artwork asynchronously so a large ID3 tag never delays adding
      // the track or starting playback.
      coverReadTasks.forEach(({ trackId, file }) => {
        void readMp3CoverArt(file).then((coverArt) => {
          if (!coverArt || !activeTrackIdsRef.current.has(trackId)) return;

          try {
            const coverUrl = URL.createObjectURL(coverArt.blob);
            coverObjectUrlsRef.current.set(trackId, coverUrl);
            setTracks((current) => current.map((track) =>
              track.id === trackId ? { ...track, coverUrl } : track
            ));
          } catch {
            // Album art is optional; playback must continue if image URLs fail.
          }
        });
      });
    }

    if (rejectedCount > 0) setMessage(t.unsupportedFiles);
  }

  function consumeLocalFileInput(input: HTMLInputElement) {
    const selectedFiles = Array.from(input.files ?? []);
    if (selectedFiles.length === 0) {
      if (pickerTimeoutRef.current !== null) {
        window.clearTimeout(pickerTimeoutRef.current);
        pickerTimeoutRef.current = null;
      }
      setMessage(t.noFileReceived);
      return;
    }

    if (pickerTimeoutRef.current !== null) {
      window.clearTimeout(pickerTimeoutRef.current);
      pickerTimeoutRef.current = null;
    }

    const signature = selectedFiles
      .map((file) => [file.name, file.size, file.lastModified].join(":"))
      .join("|");
    if (lastHandledSelectionRef.current === signature) return;
    lastHandledSelectionRef.current = signature;

    addSelectedFiles(selectedFiles);
    window.setTimeout(() => {
      input.value = "";
      if (lastHandledSelectionRef.current === signature) {
        lastHandledSelectionRef.current = null;
      }
    }, 0);
  }

  useEffect(() => {
    const input = localFileInputRef.current;
    if (!input) return;

    // Attach listeners to the actual input node rather than relying only on
    // React's delegated events; this gives iOS WebKit a direct event target.
    const handleSelection = () => consumeLocalFileInput(input);
    const handleCancel = () => {
      if (pickerTimeoutRef.current !== null) {
        window.clearTimeout(pickerTimeoutRef.current);
        pickerTimeoutRef.current = null;
      }
      setMessage(t.pickerCancelled);
    };

    input.addEventListener("input", handleSelection);
    input.addEventListener("change", handleSelection);
    input.addEventListener("cancel", handleCancel);

    return () => {
      input.removeEventListener("input", handleSelection);
      input.removeEventListener("change", handleSelection);
      input.removeEventListener("cancel", handleCancel);
      if (pickerTimeoutRef.current !== null) {
        window.clearTimeout(pickerTimeoutRef.current);
        pickerTimeoutRef.current = null;
      }
    };
  }, [t.noFileReceived, t.pickerCancelled, t.unsupportedFiles]);

  function addFolderFiles(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = "";
    if (selectedFiles.length === 0) return;

    const includesRelativePaths = selectedFiles.some((file) =>
      Boolean((file as File & { webkitRelativePath?: string }).webkitRelativePath)
    );
    if (!includesRelativePaths) {
      setMessage(t.folderUnsupported);
      return;
    }

    addSelectedFiles(selectedFiles);
  }

  function removeTrack(trackId: string) {
    const trackIndex = tracks.findIndex((track) => track.id === trackId);
    const wasCurrent = trackId === currentTrackId;
    const sourceUrl = objectUrlsRef.current.get(trackId);

    if (sourceUrl) {
      URL.revokeObjectURL(sourceUrl);
      objectUrlsRef.current.delete(trackId);
    }
    activeTrackIdsRef.current.delete(trackId);
    const coverUrl = coverObjectUrlsRef.current.get(trackId);
    if (coverUrl) {
      URL.revokeObjectURL(coverUrl);
      coverObjectUrlsRef.current.delete(trackId);
    }

    const remaining = tracks.filter((track) => track.id !== trackId);
    setTracks(remaining);

    if (wasCurrent) {
      audioRef.current?.pause();
      autoplayOnTrackChangeRef.current = false;
      setCurrentTrackId(remaining[Math.min(trackIndex, remaining.length - 1)]?.id ?? null);
    } else if (trackIndex >= 0 && trackIndex < tracks.findIndex((track) => track.id === currentTrackId)) {
      const newCurrentIndex = tracks.findIndex((track) => track.id === currentTrackId) - 1;
      setCurrentTrackId(remaining[newCurrentIndex]?.id ?? null);
    }
  }

  function clearTracks() {
    audioRef.current?.pause();
    autoplayOnTrackChangeRef.current = false;
    objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    objectUrlsRef.current.clear();
    coverObjectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    coverObjectUrlsRef.current.clear();
    activeTrackIdsRef.current.clear();
    setTracks([]);
    setCurrentTrackId(null);
    setIsPlaying(false);
    setMessage("");
  }

  function getNextTrackIndex(): number | null {
    if (tracks.length <= 1) return repeatMode === "all" && tracks.length === 1 ? 0 : null;

    if (shuffle) {
      const choices = tracks
        .map((track, index) => ({ track, index }))
        .filter(({ track }) => track.id !== currentTrackId);
      return choices[Math.floor(Math.random() * choices.length)]?.index ?? null;
    }

    const currentIndex = tracks.findIndex((track) => track.id === currentTrackId);
    if (currentIndex < tracks.length - 1) return currentIndex + 1;
    return repeatMode === "all" ? 0 : null;
  }

  function playNext(autoplay: boolean) {
    const nextIndex = getNextTrackIndex();
    if (nextIndex === null) {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }

    autoplayOnTrackChangeRef.current = autoplay;
    setCurrentTrackId(tracks[nextIndex].id);
  }

  function handleEnded() {
    if (repeatMode === "one" && currentTrack) {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        void audio.play().catch(() => setMessage(playbackErrorRef.current));
      }
      return;
    }
    playNext(true);
  }

  function togglePlayback() {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (audio.paused) {
      if (Number.isFinite(audio.duration) && audio.currentTime >= audio.duration) {
        audio.currentTime = 0;
      }
      void audio.play().catch(() => setMessage(playbackErrorRef.current));
    } else {
      audio.pause();
    }
  }

  function playPrevious() {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }

    const currentIndex = tracks.findIndex((track) => track.id === currentTrackId);
    const previousIndex = currentIndex > 0
      ? currentIndex - 1
      : repeatMode === "all" ? tracks.length - 1 : 0;

    if (previousIndex !== currentIndex) {
      autoplayOnTrackChangeRef.current = isPlaying;
      setCurrentTrackId(tracks[previousIndex].id);
    } else {
      audio.currentTime = 0;
    }
  }

  function addPlaylist(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const resolved = resolvePlaylistLink(playlistInput);
    if (!resolved) {
      setMessage(t.invalidUrl);
      return;
    }

    setPlaylist(resolved);
    setSourceTab("link");
    setMessage("");
    audioRef.current?.pause();
    setIsPlaying(false);
  }

  function changeSourceTab(tab: SourceTab) {
    setSourceTab(tab);
    setMessage("");
    if (tab === "link") {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
  }

  const repeatLabel = repeatMode === "off" ? t.repeatOff : repeatMode === "all" ? t.repeatAll : t.repeatOne;

  return (
    <div className="music-player">
      <button
        type="button"
        className="music-launcher"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? t.close : t.open}
      >
        <span aria-hidden="true">♫</span>
        <span>{t.title}</span>
        {tracks.length > 0 && <small>{tracks.length}</small>}
      </button>

      <section className="music-panel" aria-label={t.title} hidden={!isOpen}>
          <div className="music-panel-heading">
            <div>
              <span className="music-eyebrow">1ZAINWONGLAO AUDIO</span>
              <h2>{t.title}</h2>
              <p>{t.subtitle}</p>
            </div>
            <button type="button" className="music-close" onClick={() => setIsOpen(false)} aria-label={t.close}>×</button>
          </div>

          <div className="music-tabs" role="group" aria-label={t.title}>
            <button type="button" className={sourceTab === "local" ? "active" : ""} onClick={() => changeSourceTab("local")} aria-pressed={sourceTab === "local"}>
              ♫ {t.localTab}
            </button>
            <button type="button" className={sourceTab === "link" ? "active" : ""} onClick={() => changeSourceTab("link")} aria-pressed={sourceTab === "link"}>
              ↗ {t.linkTab}
            </button>
          </div>

          {sourceTab === "local" ? (
            <div className="music-local">
              <div className="music-picker-actions">
                <label className="music-file-picker">
                  <input
                    ref={localFileInputRef}
                    type="file"
                    accept=".mp3"
                    multiple
                    onClick={() => {
                      setMessage(t.selectingFile);
                      if (pickerTimeoutRef.current !== null) {
                        window.clearTimeout(pickerTimeoutRef.current);
                      }
                      pickerTimeoutRef.current = window.setTimeout(() => {
                        pickerTimeoutRef.current = null;
                        setMessage(t.pickerTimeout);
                      }, 15000);
                    }}
                  />
                  <span aria-hidden="true">＋</span>
                  {tracks.length > 0 ? t.chooseMore : t.chooseFiles}
                </label>
                <button
                  type="button"
                  className="music-folder-picker"
                  onClick={() => folderInputRef.current?.click()}
                >
                  <span aria-hidden="true">📁</span>
                  {t.chooseFolder}
                </button>
                <input
                  ref={folderInputRef}
                  className="music-folder-input"
                  type="file"
                  accept=".mp3"
                  multiple
                  onChange={addFolderFiles}
                  tabIndex={-1}
                  aria-hidden="true"
                />
              </div>
              <p className="music-folder-help">{t.pickerHelp}</p>
              <p className="music-folder-help">{t.folderHelp}</p>
              <p className="music-privacy"><span aria-hidden="true">🔒</span> {t.localPrivacy}</p>

              {tracks.length === 0 ? (
                <div className="music-empty">
                  <span aria-hidden="true">🎵</span>
                  <strong>{t.emptyTitle}</strong>
                  <p>{t.emptyDescription}</p>
                </div>
              ) : (
                <>
                  <div className="music-current">
                    <div className="music-disc" aria-hidden="true">
                      {currentTrack?.coverUrl
                        ? <img src={currentTrack.coverUrl} alt="" />
                        : <span>♫</span>}
                    </div>
                    <div className="music-current-copy">
                      <span>{t.nowPlaying}</span>
                      <strong title={currentTrack?.name ?? ""}>{currentTrack?.name ?? t.noTrack}</strong>
                    </div>
                    <span className="music-device-note" title={t.fileOnly}>LOCAL</span>
                  </div>

                  <div className="music-timeline">
                    <input
                      type="range"
                      min="0"
                      max={duration || 0}
                      step="0.1"
                      value={Math.min(currentTime, duration || 0)}
                      disabled={!currentTrack || duration <= 0}
                      onChange={(event) => {
                        if (audioRef.current) audioRef.current.currentTime = Number(event.target.value);
                      }}
                      aria-label={t.progress}
                    />
                    <div><span>{formatTime(currentTime)}</span><span>{formatTime(duration)}</span></div>
                  </div>

                  <div className="music-controls">
                    <button type="button" className={shuffle ? "active" : ""} onClick={() => setShuffle((value) => !value)} aria-pressed={shuffle} aria-label={t.shuffle} title={t.shuffle}>⤨</button>
                    <button type="button" onClick={playPrevious} disabled={!currentTrack} aria-label={t.previous} title={t.previous}>|◀</button>
                    <button type="button" className="music-play" onClick={togglePlayback} disabled={!currentTrack} aria-label={isPlaying ? t.pause : t.play} title={isPlaying ? t.pause : t.play}>{isPlaying ? "Ⅱ" : "▶"}</button>
                    <button type="button" onClick={() => playNext(isPlaying)} disabled={!currentTrack || tracks.length < 2} aria-label={t.next} title={t.next}>▶|</button>
                    <button
                      type="button"
                      className={repeatMode !== "off" ? "active" : ""}
                      onClick={() => setRepeatMode((mode) => mode === "off" ? "all" : mode === "all" ? "one" : "off")}
                      aria-label={repeatLabel}
                      title={repeatLabel}
                    >{repeatMode === "one" ? "↻¹" : "↻"}</button>
                  </div>

                  <div className="music-volume">
                    <label htmlFor="music-volume-control">🔊</label>
                    <input id="music-volume-control" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label={t.volume} />
                    <span>{Math.round(volume * 100)}%</span>
                  </div>

                  <div className="music-track-heading">
                    <strong>{t.localTab} · {tracks.length} {t.trackCount}</strong>
                    <button type="button" onClick={clearTracks}>{t.clear}</button>
                  </div>
                  <ol className="music-track-list">
                    {tracks.map((track, index) => (
                      <li key={track.id} className={track.id === currentTrackId ? "current" : ""}>
                        <button type="button" className="music-track-select" onClick={() => {
                          if (track.id !== currentTrackId) {
                            autoplayOnTrackChangeRef.current = isPlaying;
                            setCurrentTrackId(track.id);
                          } else if (!isPlaying) {
                            togglePlayback();
                          }
                        }}>
                          <span className="music-track-art" aria-hidden="true">
                            {track.coverUrl ? <img src={track.coverUrl} alt="" /> : <span>♫</span>}
                          </span>
                          <span className="music-track-number">{track.id === currentTrackId && isPlaying ? "♫" : String(index + 1).padStart(2, "0")}</span>
                          <span className="music-track-name" title={track.name}>{track.name}</span>
                        </button>
                        <button type="button" className="music-track-remove" onClick={() => removeTrack(track.id)} aria-label={t.remove + ": " + track.name} title={t.remove}>×</button>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </div>
          ) : (
            <div className="music-link">
              <form className="music-link-form" onSubmit={addPlaylist}>
                <label htmlFor="music-playlist-url">{t.linkTab}</label>
                <div>
                  <input
                    id="music-playlist-url"
                    type="url"
                    value={playlistInput}
                    onChange={(event) => setPlaylistInput(event.target.value)}
                    placeholder={t.playlistPlaceholder}
                    required
                  />
                  <button type="submit">{t.addPlaylist}</button>
                </div>
              </form>
              <p className="music-link-help">{t.linkHelp}</p>

              {playlist ? (
                <div className="music-embed-card">
                  <div className="music-embed-heading">
                    <strong>{playlist.provider}</strong>
                    <a href={playlist.originalUrl} target="_blank" rel="noopener noreferrer">{t.openExternal} ↗</a>
                  </div>
                  {playlist.embedUrl ? (
                    <>
                      <iframe
                        key={playlist.embedUrl}
                        src={playlist.embedUrl}
                        title={playlist.provider + " music player"}
                        loading="lazy"
                        height={playlist.provider === "Spotify" ? 352 : playlist.provider === "SoundCloud" ? 250 : 230}
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                      <p>{t.embedNote}</p>
                    </>
                  ) : (
                    <div className="music-external-only">
                      <p>{t.externalOnly}</p>
                      <a href={playlist.originalUrl} target="_blank" rel="noopener noreferrer">{t.openExternal} ↗</a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="music-empty compact">
                  <span aria-hidden="true">🔗</span>
                  <strong>{t.noPlaylist}</strong>
                </div>
              )}
            </div>
          )}

          {message && <p className="music-message" role="status">{message}</p>}
          <audio
            ref={audioRef}
            preload="metadata"
            onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
            onLoadedMetadata={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
            onEnded={handleEnded}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => {
              if (currentTrackId) setMessage(playbackErrorRef.current);
            }}
          />
      </section>
    </div>
  );
}
