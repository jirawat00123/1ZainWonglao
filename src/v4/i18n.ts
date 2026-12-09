import type { Language } from "./contentTypes";

export interface V4Messages {
  brandSubtitle: string;
  languageLabel: string;
  modeEyebrow: string;
  modeTitle: string;
  modeDescription: string;
  duoTitle: string;
  duoDescription: string;
  groupTitle: string;
  groupDescription: string;
  lobbyEyebrow: string;
  lobbyTitle: string;
  lobbyDescription: string;
  modeDuo: string;
  modeGroup: string;
  changeMode: string;
  randomGame: string;
  randomHint: string;
  gamesAvailable: string;
  emptyTitle: string;
  emptyDescription: string;
  gameShellEyebrow: string;
  gameShellTitle: string;
  gameShellDescription: string;
  backToLobby: string;
  switchModeTitle: string;
  switchModeDescription: string;
  switchModeConfirm: string;
  cancel: string;
  chooseOtherMode: string;
  passAndPlayNote: string;
  globalControlsLabel: string;
  enterFullscreen: string;
  exitFullscreen: string;
  exitImmersive: string;
  fullscreenFallbackActive: string;
  fullscreenExitError: string;
  musicNoTrack: string;
  musicLocalTrack: string;
  musicLocalSource: string;
  musicEmbeddedSource: string;
  musicExternalSource: string;
  musicIdle: string;
  pauseMusic: string;
  playMusic: string;
  muteMusic: string;
  unmuteMusic: string;
  expandMusic: string;
  collapseMusic: string;
  musicPanelTitle: string;
  musicPanelDescription: string;
  musicChooseFile: string;
  musicClear: string;
  musicPlaylistLabel: string;
  musicPlaylistPlaceholder: string;
  musicLoadPlaylist: string;
  musicUnsupportedFile: string;
  musicReadyToPlay: string;
  musicPlaybackBlocked: string;
  musicInvalidUrl: string;
  musicSpotifyPlaylist: string;
  musicSpotifyResource: string;
  musicYoutubePlaylist: string;
  musicYoutubeVideo: string;
  musicUsePlatformControls: string;
  musicExternalPlaylist: string;
  musicExternalFallback: string;
  musicOpenExternal: string;
  musicLocalPrivacy: string;
  musicPlaybackError: string;
  musicSpotifyVolumeHint: string;
  musicSpotifyControlLimit: string;
  musicLoop: string;
  musicVolume: string;
  musicProviderLoading: string;
  musicProviderError: string;
  musicYoutubeErrorInvalid: string;
  musicYoutubeErrorHtml5: string;
  musicYoutubeErrorUnavailable: string;
  musicYoutubeErrorEmbedBlocked: string;
  musicYoutubeErrorReferrer: string;
  musicYoutubeAutoplayBlocked: string;
}

export const V4_MESSAGES: Record<Language, V4Messages> = {
  th: {
    brandSubtitle: "SINGLE-DEVICE PARTY GAMES",
    languageLabel: "เปลี่ยนภาษา",
    modeEyebrow: "เลือกวิธีเล่น",
    modeTitle: "วันนี้เล่นกันกี่คน?",
    modeDescription: "เลือกโหมดให้ตรงกับคนที่อยู่ด้วยกัน แล้วไปเลือกเกมได้เลย",
    duoTitle: "2 คน",
    duoDescription: "สำหรับคู่รัก คนคุย หรือเพื่อนสองคน",
    groupTitle: "3+ คน",
    groupDescription: "สำหรับวงเพื่อนและปาร์ตี้",
    lobbyEyebrow: "GAME LOBBY",
    lobbyTitle: "เลือกเกมที่อยากเล่น",
    lobbyDescription: "เกมและรูปแบบการเล่นจะแสดงตามโหมดที่คุณเลือก",
    modeDuo: "DUO MODE",
    modeGroup: "GROUP MODE",
    changeMode: "เปลี่ยนโหมด",
    randomGame: "สุ่มเกม",
    randomHint: "สุ่มจากเกมที่รองรับโหมดนี้เท่านั้น",
    gamesAvailable: "เกมที่เล่นได้",
    emptyTitle: "ยังไม่มีเกมในโหมดนี้",
    emptyDescription: "กลับไปเลือกโหมดอื่น",
    gameShellEyebrow: "GAME PREVIEW",
    gameShellTitle: "เกมนี้จะเปิดให้เล่นใน Phase ถัดไป",
    gameShellDescription: "Phase 1 เตรียมระบบเลือกโหมดและ Lobby ก่อน ยังไม่มี Gameplay จริงในหน้านี้",
    backToLobby: "กลับ Lobby",
    switchModeTitle: "ออกจากเกมและเปลี่ยนโหมด?",
    switchModeDescription: "การเปลี่ยนโหมดจะออกจากเกมที่เลือกอยู่ และเริ่มที่ Lobby ของโหมดใหม่",
    switchModeConfirm: "ยืนยันเปลี่ยนโหมด",
    cancel: "ยกเลิก",
    chooseOtherMode: "เลือกโหมดใหม่",
    passAndPlayNote: "เล่นบนอุปกรณ์เครื่องเดียว แล้วส่งต่อกันเล่นได้เลย",
    globalControlsLabel: "แถบควบคุมส่วนกลาง",
    enterFullscreen: "เต็มหน้าจอ",
    exitFullscreen: "ออกจากเต็มหน้าจอ",
    exitImmersive: "ออกจากโหมดเต็มพื้นที่",
    fullscreenFallbackActive: "เบราว์เซอร์ไม่รองรับ Fullscreen — กำลังใช้โหมดเต็มพื้นที่ภายในเว็บ",
    fullscreenExitError: "ไม่สามารถออกจาก Fullscreen ได้ โปรดลองอีกครั้ง",
    musicNoTrack: "ยังไม่ได้เลือกเพลง",
    musicLocalTrack: "ไฟล์เสียงจากเครื่อง",
    musicLocalSource: "เล่นไฟล์จากอุปกรณ์นี้",
    musicEmbeddedSource: "เครื่องเล่น Playlist ภายนอก",
    musicExternalSource: "ลิงก์ Playlist ภายนอก",
    musicIdle: "พร้อมเล่นเพลง",
    pauseMusic: "หยุดเพลงชั่วคราว",
    playMusic: "เล่นเพลง",
    muteMusic: "ปิดเสียงเพลง",
    unmuteMusic: "เปิดเสียงเพลง",
    expandMusic: "เปิดเครื่องเล่น",
    collapseMusic: "ย่อเครื่องเล่น",
    musicPanelTitle: "เครื่องเล่นเพลง",
    musicPanelDescription: "เล่นเพลงคลอระหว่างใช้งานเว็บ เพลงจากไฟล์จะเล่นเฉพาะอุปกรณ์นี้",
    musicChooseFile: "เลือกไฟล์เพลงจากเครื่อง",
    musicClear: "นำเพลงออก",
    musicPlaylistLabel: "ลิงก์ Playlist",
    musicPlaylistPlaceholder: "วางลิงก์ Spotify หรือ YouTube Video / Playlist",
    musicLoadPlaylist: "เปิด Playlist",
    musicUnsupportedFile: "ไฟล์นี้ไม่ใช่รูปแบบเสียงที่รองรับ",
    musicReadyToPlay: "เลือกเพลงแล้ว กดเล่นเพื่อเริ่ม",
    musicPlaybackBlocked: "เบราว์เซอร์ยังไม่อนุญาตให้เล่น กดเล่นอีกครั้ง",
    musicInvalidUrl: "ลิงก์ไม่ถูกต้อง หรือใช้รูปแบบ URL ที่ไม่รองรับ",
    musicSpotifyPlaylist: "Spotify Playlist",
    musicSpotifyResource: "Spotify Player",
    musicYoutubePlaylist: "YouTube Playlist",
    musicYoutubeVideo: "YouTube Video",
    musicUsePlatformControls: "ใช้ปุ่มควบคุมภายในเครื่องเล่นของแพลตฟอร์ม",
    musicExternalPlaylist: "Playlist ภายนอก",
    musicExternalFallback: "แพลตฟอร์มนี้ยังไม่รองรับการฝังเครื่องเล่น เปิดลิงก์ภายนอกแทนได้",
    musicOpenExternal: "เปิด Playlist ภายนอก",
    musicLocalPrivacy: "ไฟล์เสียงไม่ถูกอัปโหลด และเล่นได้เฉพาะอุปกรณ์ที่เลือกไฟล์",
    musicPlaybackError: "เกิดข้อผิดพลาดในการเล่นไฟล์เสียง",
    musicSpotifyVolumeHint: "Spotify: ปรับระดับเสียงและปิดเสียงจากแอปไม่ได้ เนื่องจาก API ของ Embed ไม่เปิดคำสั่งดังกล่าว",
    musicSpotifyControlLimit: "ข้อจำกัด Spotify: ควบคุม Play/Pause และ Loop ได้ แต่ Mute/Volume ต้องปรับจากอุปกรณ์หรือแอป Spotify",
    musicLoop: "เล่นซ้ำ",
    musicVolume: "ระดับเสียง",
    musicProviderLoading: "กำลังเชื่อมต่อเครื่องเล่นเพลง...",
    musicProviderError: "เชื่อมต่อเครื่องเล่นไม่สำเร็จ คุณสามารถเปิด Playlist ภายนอกได้",
    musicYoutubeErrorInvalid: "ลิงก์ YouTube หรือรหัสวิดีโอไม่ถูกต้อง (Error 2)",
    musicYoutubeErrorHtml5: "เบราว์เซอร์ไม่สามารถเล่นวิดีโอนี้ผ่านเครื่องเล่น HTML5 ได้ (Error 5)",
    musicYoutubeErrorUnavailable: "ไม่พบวิดีโอ หรือวิดีโอถูกตั้งเป็นส่วนตัว (Error 100)",
    musicYoutubeErrorEmbedBlocked: "เจ้าของวิดีโอไม่อนุญาตให้เล่นผ่านเครื่องเล่นแบบฝัง (Error 101/150)",
    musicYoutubeErrorReferrer: "เบราว์เซอร์ไม่ได้ส่งข้อมูลอ้างอิงเว็บไซต์ไปยัง YouTube (Error 153) โปรดลองเปิดเว็บผ่าน Chrome หรือ Safari โดยตรง",
    musicYoutubeAutoplayBlocked: "เบราว์เซอร์บล็อกการเริ่มเล่นเพลง โปรดแตะปุ่ม Play อีกครั้งหรือเปิดลิงก์ใน YouTube"
  },
  en: {
    brandSubtitle: "SINGLE-DEVICE PARTY GAMES",
    languageLabel: "Change language",
    modeEyebrow: "CHOOSE YOUR PLAY STYLE",
    modeTitle: "How many people are playing?",
    modeDescription: "Choose the mode that matches your group, then pick a game.",
    duoTitle: "2 Players",
    duoDescription: "For couples, dates, or two friends.",
    groupTitle: "3+ Players",
    groupDescription: "For a friend group or party.",
    lobbyEyebrow: "GAME LOBBY",
    lobbyTitle: "Pick a game to play",
    lobbyDescription: "Available games and their descriptions follow your selected mode.",
    modeDuo: "DUO MODE",
    modeGroup: "GROUP MODE",
    changeMode: "Change mode",
    randomGame: "Random game",
    randomHint: "Only games supported by this mode are included.",
    gamesAvailable: "Available games",
    emptyTitle: "No games available in this mode",
    emptyDescription: "Go back and choose another mode.",
    gameShellEyebrow: "GAME PREVIEW",
    gameShellTitle: "This game will be playable in a later phase",
    gameShellDescription: "Phase 1 establishes mode selection and the lobby. Real gameplay is not included on this screen.",
    backToLobby: "Back to lobby",
    switchModeTitle: "Leave this game and change mode?",
    switchModeDescription: "Changing mode will leave the selected game and open the lobby for the new mode.",
    switchModeConfirm: "Confirm mode change",
    cancel: "Cancel",
    chooseOtherMode: "Choose another mode",
    passAndPlayNote: "Play on one shared device and pass it between players.",
    globalControlsLabel: "Global controls",
    enterFullscreen: "Enter fullscreen",
    exitFullscreen: "Exit fullscreen",
    exitImmersive: "Exit immersive mode",
    fullscreenFallbackActive: "Native fullscreen is unavailable — using the in-app immersive layout",
    fullscreenExitError: "Could not exit fullscreen. Please try again.",
    musicNoTrack: "No track selected",
    musicLocalTrack: "Local audio file",
    musicLocalSource: "Playing a file on this device",
    musicEmbeddedSource: "Embedded playlist player",
    musicExternalSource: "External playlist link",
    musicIdle: "Ready to play",
    pauseMusic: "Pause music",
    playMusic: "Play music",
    muteMusic: "Mute music",
    unmuteMusic: "Unmute music",
    expandMusic: "Expand player",
    collapseMusic: "Collapse player",
    musicPanelTitle: "Music player",
    musicPanelDescription: "Play music while using the app. Local files play only on this device.",
    musicChooseFile: "Choose an audio file",
    musicClear: "Clear track",
    musicPlaylistLabel: "Playlist URL",
    musicPlaylistPlaceholder: "Paste a Spotify link or YouTube video / playlist URL",
    musicLoadPlaylist: "Load playlist",
    musicUnsupportedFile: "This file is not a supported audio format",
    musicReadyToPlay: "Track selected. Press Play to start.",
    musicPlaybackBlocked: "The browser blocked playback. Press Play to try again.",
    musicInvalidUrl: "The URL is invalid or uses an unsupported URL scheme",
    musicSpotifyPlaylist: "Spotify playlist",
    musicSpotifyResource: "Spotify player",
    musicYoutubePlaylist: "YouTube playlist",
    musicYoutubeVideo: "YouTube video",
    musicUsePlatformControls: "Use the playback controls inside the provider's player",
    musicExternalPlaylist: "External playlist",
    musicExternalFallback: "This provider cannot be embedded here. Open the playlist externally instead.",
    musicOpenExternal: "Open playlist externally",
    musicLocalPrivacy: "Audio is not uploaded and plays only on the device that selected the file.",
    musicPlaybackError: "There was a problem playing this audio file.",
    musicSpotifyVolumeHint: "Spotify's Embed API does not expose app-controlled mute or volume.",
    musicSpotifyControlLimit: "Spotify limitation: Play/Pause and Loop are available here; Mute/Volume must be changed on the device or in Spotify.",
    musicLoop: "Loop",
    musicVolume: "Volume",
    musicProviderLoading: "Connecting to the playlist player...",
    musicProviderError: "The embedded player could not load. You can open the playlist externally.",
    musicYoutubeErrorInvalid: "The YouTube link or video ID is invalid (Error 2).",
    musicYoutubeErrorHtml5: "This browser could not play the video in the HTML5 player (Error 5).",
    musicYoutubeErrorUnavailable: "The video was not found or is private (Error 100).",
    musicYoutubeErrorEmbedBlocked: "The video owner does not allow playback in embedded players (Error 101/150).",
    musicYoutubeErrorReferrer: "The browser did not send a site referrer to YouTube (Error 153). Open the site directly in Chrome or Safari.",
    musicYoutubeAutoplayBlocked: "The browser blocked playback. Tap Play again or open the link in YouTube."
  }
};

export const V4_LANGUAGE_STORAGE_KEY = "1zw.v4.preferences";

export function readV4Language(): Language {
  if (typeof window === "undefined") return "th";
  try {
    const raw = window.localStorage.getItem(V4_LANGUAGE_STORAGE_KEY);
    if (!raw) return "th";
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === "object" && parsed !== null && "language" in parsed) {
      return (parsed as { language?: unknown }).language === "en" ? "en" : "th";
    }
  } catch {
    return "th";
  }
  return "th";
}

export function writeV4Language(language: Language): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(V4_LANGUAGE_STORAGE_KEY, JSON.stringify({ language }));
  } catch {
    // Language remains usable in memory if browser storage is unavailable.
  }
}
