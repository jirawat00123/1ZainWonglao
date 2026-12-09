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
  phaseComing: string;
  gameShellEyebrow: string;
  gameShellTitle: string;
  gameShellDescription: string;
  backToLobby: string;
  switchModeTitle: string;
  switchModeDescription: string;
  switchModeConfirm: string;
  cancel: string;
  chooseOtherMode: string;
  modeOnly: string;
  noAgeGateNote: string;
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
    phaseComing: "กำลังเตรียมเกมนี้",
    gameShellEyebrow: "GAME PREVIEW",
    gameShellTitle: "เกมนี้จะเปิดให้เล่นใน Phase ถัดไป",
    gameShellDescription: "Phase 1 เตรียมระบบเลือกโหมดและ Lobby ก่อน ยังไม่มี Gameplay จริงในหน้านี้",
    backToLobby: "กลับ Lobby",
    switchModeTitle: "ออกจากเกมและเปลี่ยนโหมด?",
    switchModeDescription: "การเปลี่ยนโหมดจะออกจากเกมที่เลือกอยู่ และเริ่มที่ Lobby ของโหมดใหม่",
    switchModeConfirm: "ยืนยันเปลี่ยนโหมด",
    cancel: "ยกเลิก",
    chooseOtherMode: "เลือกโหมดใหม่",
    modeOnly: "รูปแบบที่รองรับ",
    noAgeGateNote: "ไม่มีหน้าตรวจอายุส่วนกลาง • Adult consent จะอยู่ใน G4/G9 ตามข้อกำหนด Phase 3"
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
    phaseComing: "Coming in a later phase",
    gameShellEyebrow: "GAME PREVIEW",
    gameShellTitle: "This game will be playable in a later phase",
    gameShellDescription: "Phase 1 establishes mode selection and the lobby. Real gameplay is not included on this screen.",
    backToLobby: "Back to lobby",
    switchModeTitle: "Leave this game and change mode?",
    switchModeDescription: "Changing mode will leave the selected game and open the lobby for the new mode.",
    switchModeConfirm: "Confirm mode change",
    cancel: "Cancel",
    chooseOtherMode: "Choose another mode",
    modeOnly: "Available format",
    noAgeGateNote: "No site-wide age gate • Adult consent will be handled inside G4/G9 in Phase 3"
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
