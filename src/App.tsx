import { useEffect, useState, type FormEvent } from "react";

type Page = "home" | "create" | "join" | "lobby";
type Language = "th" | "en";
type Theme = "midnight" | "ember" | "violet" | "paper" | "ocean" | "mint";
type Difficulty = "basic" | "medium" | "high";
type Player = { id: string; nickname: string; avatar: string; isHost: boolean };
type Room = {
  code: string; name: string; maxPlayers: number; password: string;
  isLocked: boolean;
  difficulty: Difficulty; players: Player[];
};
type JoinRequest = { id: string; nickname: string; avatar: string };
type PreviewSnapshot = { room: Room; request: JoinRequest | null; capacityRequest: JoinRequest | null };
const PREVIEW_STORAGE_KEY = "1zainwonglao.preview-session.v1";
const THEME_STORAGE_KEY = "1zainwonglao.personal-theme.v1";
const LANGUAGE_STORAGE_KEY = "1zainwonglao.personal-language.v1";

function readPreviewSnapshot(): PreviewSnapshot | null {
  try {
    if (typeof window === "undefined") return null;
    const raw = window.sessionStorage.getItem(PREVIEW_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PreviewSnapshot;
    if (!parsed || !parsed.room || typeof parsed.room.code !== "string") return null;
    return parsed;
  } catch {
    return null;
  }
}

const AVATARS = ["🍋", "🍇", "🍒", "🍉", "🪩", "🎲", "🦊", "🐸", "🐼", "🐯", "🐙", "👾"];
const THEMES: Theme[] = ["midnight", "ember", "violet", "paper", "ocean", "mint"];

function readLanguagePreference(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "th" || saved === "en") return saved;
  } catch {
    // Use Thai when browser storage is unavailable.
  }
  return "th";
}

function readThemePreference(): Theme {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && THEMES.includes(saved as Theme)) return saved as Theme;
  } catch {
    // Use the default theme when browser storage is unavailable.
  }
  return "midnight";
}

const copy = {
  th: {
    home: "หน้าแรก", create: "สร้างห้อง", join: "เข้าร่วมห้อง", solo: "เล่นคนเดียว",
    headline1: "วงนี้มีเกม", headline2: "ไม่ต้องคิดเกมเอง",
    intro: "ชวนเพื่อนเข้าห้อง เลือกเกมที่ใช่ แล้วเริ่มสนุกไปด้วยกัน",
    createCta: "สร้างห้องใหม่", joinHint: "มีรหัสห้องแล้ว?", how: "เริ่มเล่นง่าย ๆ",
    createTitle: "สร้างห้องของคุณ", createDesc: "ตั้งค่าพื้นฐานก่อนชวนเพื่อนเข้าวง",
    roomName: "ชื่อห้อง", nickname: "ชื่อเล่นของคุณ", max: "จำนวนสมาชิกสูงสุด",
    password: "รหัสผ่านห้อง (ไม่บังคับ)", language: "ภาษาเริ่มต้น", siteTheme: "ธีมส่วนตัว",
    difficulty: "ระดับการเล่น", avatar: "เลือกรูปประจำตัว", submitCreate: "สร้างห้อง",
    joinTitle: "เข้าร่วมวงเพื่อน", code: "รหัสห้อง", roomPassword: "รหัสผ่านห้อง",
    sendRequest: "ส่งคำขอเข้าห้อง", back: "ย้อนกลับ", room: "ห้องของคุณ",
    inviteCode: "รหัสเชิญเข้าห้อง", members: "สมาชิก", host: "เจ้าของห้อง",
    online: "ออนไลน์", lock: "ล็อกห้อง", unlock: "ปลดล็อกห้อง",
    increase: "เพิ่มจำนวนสมาชิก", leave: "กลับหน้าแรก", pending: "คำขอเข้าร่วม (ตัวอย่าง)",
    approve: "อนุมัติ", reject: "ปฏิเสธ", noPending: "ยังไม่มีคำขอเข้าร่วม",
    inviteLater: "QR Code และลิงก์เชิญจริงจะเชื่อมกับระบบห้องในขั้น Backend",
    demo: "โหมดตัวอย่าง: ข้อมูลห้องอยู่ในแท็บนี้เท่านั้น",
    demoDetail: "ห้องตัวอย่างจำไว้ในแท็บนี้และกู้คืนได้เมื่อรีเฟรช แต่ยังไม่ซิงก์ข้ามแท็บหรืออุปกรณ์ และจะถูกล้างเมื่อออกจากห้องหรือปิดแท็บ",
    basic: "เบื้องต้น", medium: "ปานกลาง", high: "ท้าทาย",
    created: "สร้างห้องตัวอย่างสำเร็จ", missing: "ไม่พบห้องในแท็บนี้ ตรวจว่าคุณเปิดแท็บเดียวกับที่สร้างห้องไว้",
    duplicateName: "ชื่อเล่นนี้มีผู้ใช้แล้วในห้อง", duplicateAvatar: "รูปประจำตัวนี้ถูกใช้แล้ว",
    full: "ห้องเต็มแล้ว", wrongPassword: "รหัสผ่านห้องไม่ถูกต้อง",
    brandTagline: "เกมดี ๆ กับเพื่อนที่รู้ใจ",
    heroEyebrow: "วงของคุณ เกมของคุณ",
    heroArtTop: "เกมคืนนี้",
    heroArtBottom: "เพื่อน · สนุก · เล่น",
    noAccount: "ไม่ต้องสมัครสมาชิก · แค่มีเพื่อนและความสนุก",
    howLabel: "วิธีเริ่มต้น",
    formEyebrow: "เริ่มจัดวง",
    formArt: "มารวมวงกัน",
    roomSetup: "ตั้งค่าห้อง / 01",
    joinArtTitle: "เพื่อนของคุณ\nอยู่ที่นี่แล้ว",
    joinArtSub: "ห้อง · เพื่อน · สนุก",
    joinPanelSub: "เข้าร่วมห้อง",
    passwordPlaceholder: "อย่างน้อย 4 ตัวอักษร",
    passwordHelp: "รหัสผ่านแยกจากรหัสห้อง และใช้เมื่อเปิดล็อกห้อง",
    lobbyEyebrow: "ล็อบบี้ห้อง",
    playersSub: "ผู้เล่นในห้องนี้",
    hostControls: "เครื่องมือเจ้าของห้อง / ตัวอย่าง",
    roomSettings: "ตั้งค่าห้อง",
    localRoomTitle: "ห้องตัวอย่างในแท็บนี้",
    noLocalRoomTitle: "ยังไม่มีห้องตัวอย่างในแท็บนี้",
    createInThisTab: "สร้างห้องในแท็บนี้",
    localJoinDisabled: "ต้องสร้างห้องในแท็บนี้ก่อนจึงจะทดลองเข้าร่วมได้",
    localRoomHelp: "ห้องตัวอย่างนี้ถูกเก็บไว้ในแท็บปัจจุบัน กดปุ่มเพื่อกรอกข้อมูลและทดลองส่งคำขอได้เลย",
    useLocalRoom: "ใช้ห้องนี้ทดสอบ",
    localOnlyJoinHelp: "ยังไม่มีห้องตัวอย่างในแท็บนี้ ให้สร้างห้องในแท็บนี้ก่อน หรือกลับไป Lobby ของห้องเดิมแล้วกดปุ่มทดลองเข้าห้อง หากเปิดคนละแท็บหรือปิดแท็บเดิมจะไม่พบห้อง",
    testJoinFilled: "กรอกข้อมูลห้องตัวอย่างแล้ว เปลี่ยนชื่อเล่นหรือ Avatar ได้ก่อนส่งคำขอ",
    testJoinShortcut: "ทดลองเข้าห้องในแท็บนี้",
    addMember: "เพิ่มสมาชิก",
    removeMember: "นำออกจากห้อง",
    confirmRemovePrompt: "ต้องการนำสมาชิกนี้ออกจากห้องหรือไม่?",
    confirmRemove: "ยืนยันนำออก",
    cancel: "ยกเลิก",
    memberRemoved: "นำสมาชิกออกจากห้องแล้ว",
    themeLivePreview: "เลือกธีมแล้วหน้าตาของเว็บจะเปลี่ยนให้ดูทันที",
    createRequired: "กรุณากรอกชื่อห้องและชื่อเล่น",
    maxInvalid: "จำนวนสมาชิกต้องอยู่ระหว่าง 2–100 คน",
    passwordShort: "รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร",
    copySuccess: "คัดลอกรหัสห้องแล้ว",
    copyFailed: "คัดลอกรหัสไม่สำเร็จ รหัสห้องคือ",
    roomNamePlaceholder: "เช่น แก๊งคืนนี้",
    soon: "เร็ว ๆ นี้",
    soloSoon: "โหมดเล่นคนเดียวจะเปิดเมื่อเชื่อม Game Engine ใน Phase ถัดไป",
    copyCodeLabel: "คัดลอกรหัส",
    capacityFull: "ห้องเต็ม — คำขอเพิ่มจำนวนสมาชิก",
    addPlace: "เพิ่มที่ว่าง +1",
    lockHintTitle: "ตั้งรหัสผ่านห้องก่อนจึงจะล็อกได้",
    lockHint: "หากยังไม่ได้ตั้งรหัสผ่าน สามารถตั้งได้จากหน้านี้ก่อนล็อกห้อง",
    setPasswordToLock: "ตั้งรหัสผ่านเพื่อเปิดล็อกห้อง",
    newRoomPassword: "รหัสผ่านสำหรับล็อกห้อง",
    setAndLock: "บันทึกรหัสผ่านและล็อกห้อง",
    roomLockedNotice: "ล็อกห้องแล้ว ผู้เข้าร่วมต้องใช้รหัสผ่าน",
    roomUnlockedNotice: "ปลดล็อกห้องแล้ว",
    footerTagline: "สร้างมาเพื่อช่วงเวลาดี ๆ ที่มีร่วมกัน",
    themeLabels: {
      midnight: "Midnight · กรมท่า", ember: "Ember · ส้มอำพัน", violet: "Violet · ม่วง",
      paper: "Paper · ครีม", ocean: "Ocean · ฟ้า", mint: "Mint · เขียว"
    },
    themeHelp: "ธีมนี้มีผลเฉพาะหน้าจอของคุณ ไม่เปลี่ยนธีมให้สมาชิกคนอื่น",
    artworkTurn: "ตาคุณแล้ว",
    artworkVibe: "บรรยากาศดี",
    joinRequired: "กรุณากรอกรหัสห้องและชื่อเล่น",
    capacityFullNotice: "ห้องเต็มแล้ว ส่งคำขอให้เจ้าของห้องพิจารณาเพิ่มจำนวนสมาชิก",
    previewRequestSent: "ส่งคำขอเข้าห้องตัวอย่างแล้ว กลับไปอนุมัติใน Lobby",
    capacityLimitReached: "ห้องถึงจำนวนสูงสุดที่ระบบตัวอย่างกำหนดแล้ว",
    capacityExtended: "เพิ่มจำนวนสมาชิกแล้ว กรุณาอนุมัติคำขอเข้าห้อง",
    capacityRejected: "ปฏิเสธคำขอเนื่องจากห้องเต็มแล้ว",
    decreaseCapacity: "ลดจำนวนสมาชิกสูงสุด",
    capacityDecreased: "ลดจำนวนสมาชิกสูงสุดลง 1 คนแล้ว",
    capacityMinimum: "ไม่สามารถลดจำนวนสมาชิกสูงสุดให้ต่ำกว่าจำนวนสมาชิกปัจจุบัน หรือ 2 คนได้",
    memberApproved: "อนุมัติสมาชิกตัวอย่างแล้ว",
    hostTag: "เจ้าของห้อง",
    languageThai: "ภาษาไทย",
    languageEnglish: "ภาษาอังกฤษ",
    gameCardTitle: "เริ่ม\\nเกม!",
    artworkNumber: "01 / ปาร์ตี้",
    artworkLabel: "ภาพประกอบเกมปาร์ตี้",
    steps: ["สร้างห้อง", "ชวนเพื่อน", "เลือกเกม"],
    descriptions: ["ตั้งชื่อวงและเลือกจำนวนคน", "แชร์รหัสห้องให้เพื่อนเข้าร่วม", "เตรียมสนุกไปด้วยกัน"]
  },
  en: {
    home: "Home", create: "Create room", join: "Join room", solo: "Play solo",
    headline1: "Every round needs", headline2: "a better game",
    intro: "Bring your friends together, pick a game, and make the moment memorable.",
    createCta: "Create a room", joinHint: "Already have a room code?", how: "Three easy steps",
    createTitle: "Create your room", createDesc: "Set up the basics before inviting your friends.",
    roomName: "Room name", nickname: "Your nickname", max: "Maximum players",
    password: "Room password (optional)", language: "Room default language", siteTheme: "My website theme",
    difficulty: "Difficulty", avatar: "Choose your avatar", submitCreate: "Create room",
    joinTitle: "Join your friends", code: "Room code", roomPassword: "Room password",
    sendRequest: "Send join request", back: "Go back", room: "Your room",
    inviteCode: "Room invite code", members: "Members", host: "Host", online: "Online",
    lock: "Lock room", unlock: "Unlock room", increase: "Increase player limit",
    leave: "Back to home", pending: "Join requests (preview)", approve: "Approve",
    reject: "Reject", noPending: "No pending requests",
    inviteLater: "Real QR codes and invite links will connect to the room backend.",
    demo: "Preview mode: room data only lives in this browser tab.",
    demoDetail: "This preview is saved only in this browser tab and can be restored after refresh. It is not shared across tabs or devices and is cleared when you leave the room or close the tab.",
    basic: "Basic", medium: "Medium", high: "High", created: "Preview room created",
    missing: "Room not found in this tab. Open the same browser tab where the room was created.", duplicateName: "Nickname is already in this room.",
    duplicateAvatar: "Avatar is already used in this room.", full: "This room is full.",
    wrongPassword: "Incorrect room password.",
    brandTagline: "Good games with great company",
    heroEyebrow: "Your group, your game",
    heroArtTop: "TONIGHT'S PICK",
    heroArtBottom: "FRIENDS · FUN · PLAY",
    noAccount: "NO ACCOUNT NEEDED · JUST FRIENDS AND FUN",
    howLabel: "HOW IT WORKS",
    formEyebrow: "SET THE SCENE",
    formArt: "LET'S GATHER",
    roomSetup: "ROOM SETUP / 01",
    joinArtTitle: "YOUR PEOPLE\nARE HERE.",
    joinArtSub: "ROOM · FRIENDS · FUN",
    joinPanelSub: "JOIN A ROOM",
    passwordPlaceholder: "At least 4 characters",
    passwordHelp: "The room password is separate from the room code and is required when the room is locked.",
    lobbyEyebrow: "ROOM LOBBY",
    playersSub: "PLAYERS IN THIS ROOM",
    hostControls: "HOST CONTROLS / PREVIEW",
    roomSettings: "Room settings",
    localRoomTitle: "Local preview room",
    noLocalRoomTitle: "No preview room in this tab yet",
    createInThisTab: "Create a room in this tab",
    localJoinDisabled: "Create a room in this tab before testing the join flow.",
    localRoomHelp: "This preview room is saved in the current tab. Use the button to fill in the details and test a join request.",
    useLocalRoom: "Use this room",
    localOnlyJoinHelp: "There is no preview room in this tab. Create a room in this tab first, or return to the room lobby and use the test-join shortcut. A different tab or a closed original tab cannot share this preview room.",
    testJoinFilled: "Preview room details filled in. Change the nickname or avatar before sending the request if needed.",
    testJoinShortcut: "Test joining in this tab",
    addMember: "Add member",
    removeMember: "Remove",
    confirmRemovePrompt: "Remove this member from the room?",
    confirmRemove: "Confirm remove",
    cancel: "Cancel",
    memberRemoved: "Member removed from the room.",
    themeLivePreview: "Select a theme to preview the website appearance immediately.",
    createRequired: "Enter a room name and nickname.",
    maxInvalid: "The player limit must be between 2 and 100.",
    passwordShort: "The password must contain at least 4 characters.",
    copySuccess: "Room code copied.",
    copyFailed: "Could not copy the room code. Room code:",
    roomNamePlaceholder: "e.g. Tonight's group",
    soon: "Coming soon",
    soloSoon: "Solo play will be enabled when the Game Engine is added in a later phase.",
    copyCodeLabel: "Copy code",
    capacityFull: "Room full — capacity request",
    addPlace: "Add 1 place",
    lockHintTitle: "Set a room password before locking.",
    lockHint: "If you did not set a password when creating the room, you can set one here before locking.",
    setPasswordToLock: "Set a password to lock this room",
    newRoomPassword: "Room password",
    setAndLock: "Save password and lock room",
    roomLockedNotice: "Room locked. A password is required to join.",
    roomUnlockedNotice: "Room unlocked.",
    footerTagline: "Made for the moments that matter.",
    themeLabels: {
      midnight: "Midnight · Navy", ember: "Ember · Amber", violet: "Violet · Purple",
      paper: "Paper · Cream", ocean: "Ocean · Blue", mint: "Mint · Green"
    },
    themeHelp: "This theme only changes your screen. It does not affect other room members.",
    artworkTurn: "YOUR TURN",
    artworkVibe: "GOOD VIBES",
    joinRequired: "Enter a room code and nickname.",
    capacityFullNotice: "The room is full. Ask the host to increase the player limit.",
    previewRequestSent: "Preview request sent. Approve it in the lobby.",
    capacityLimitReached: "The preview room has reached its player limit.",
    capacityExtended: "Player limit increased. Approve the pending join request.",
    capacityRejected: "Join request rejected because the room is full.",
    decreaseCapacity: "Decrease player limit",
    capacityDecreased: "The player limit was reduced by 1.",
    capacityMinimum: "The player limit cannot be lower than the current member count or 2.",
    memberApproved: "Preview member approved.",
    hostTag: "Host",
    languageThai: "Thai",
    languageEnglish: "English",
    gameCardTitle: "GAME\\nON!",
    artworkNumber: "01 / PARTY",
    artworkLabel: "Party game artwork",
    steps: ["Create a room", "Invite friends", "Pick a game"],
    descriptions: ["Name your room and set the player limit", "Share the room code with your group", "Get everyone playing together"]
  }
};

function roomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}
function id() { return Math.random().toString(36).slice(2, 10); }

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [language, setLanguage] = useState<Language>(() => readLanguagePreference());
  const [theme, setTheme] = useState<Theme>(() => readThemePreference());
  const [room, setRoom] = useState<Room | null>(() => readPreviewSnapshot()?.room ?? null);
  const [request, setRequest] = useState<JoinRequest | null>(() => readPreviewSnapshot()?.request ?? null);
  const [capacityRequest, setCapacityRequest] = useState<JoinRequest | null>(() => readPreviewSnapshot()?.capacityRequest ?? null);
  const [confirmRemovePlayerId, setConfirmRemovePlayerId] = useState<string | null>(null);
  const [showLockPasswordForm, setShowLockPasswordForm] = useState(false);
  const [lockPasswordDraft, setLockPasswordDraft] = useState("");
  const [notice, setNotice] = useState("");
  const [createForm, setCreateForm] = useState({
    name: "", nickname: "", maxPlayers: "8", password: "",
    avatar: AVATARS[0],
    difficulty: "basic" as Difficulty
  });
  const [joinForm, setJoinForm] = useState({
    code: "", password: "", nickname: "", avatar: AVATARS[1]
  });
  const t = copy[language];
  const activeTheme = theme;

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // The selected theme remains active for this session when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // The selected language remains active for this session when storage is unavailable.
    }
  }, [language]);

  useEffect(() => {
    try {
      if (!room) {
        window.sessionStorage.removeItem(PREVIEW_STORAGE_KEY);
        return;
      }
      const snapshot: PreviewSnapshot = { room, request, capacityRequest };
      window.sessionStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // The room preview still works in memory when browser storage is unavailable.
    }
  }, [room, request, capacityRequest]);

  function createRoom(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = createForm.name.trim();
    const nickname = createForm.nickname.trim();
    const maxPlayers = Number(createForm.maxPlayers);
    if (!name || !nickname) return setNotice(t.createRequired);
    if (!Number.isInteger(maxPlayers) || maxPlayers < 2 || maxPlayers > 100) return setNotice(t.maxInvalid);
    if (createForm.password && createForm.password.length < 4) return setNotice(t.passwordShort);
    setRoom({
      code: roomCode(), name, maxPlayers, password: createForm.password,
      isLocked: Boolean(createForm.password),
      difficulty: createForm.difficulty,
      players: [{ id: id(), nickname, avatar: createForm.avatar, isHost: true }]
    });
    setRequest(null);
    setCapacityRequest(null);
    setNotice(t.created);
    setPage("lobby");
  }

  function fillPreviewJoin() {
    if (!room) return;
    const usedNames = new Set(room.players.map(player => player.nickname.toLowerCase()));
    const nameOptions = language === "th"
      ? ["ผู้เล่นทดสอบ", "เพื่อนทดสอบ", "สมาชิกใหม่"]
      : ["Test Player", "Guest Player", "New Player"];
    const nickname = nameOptions.find(name => !usedNames.has(name.toLowerCase())) ?? (language === "th" ? "ผู้เล่นใหม่" : "Player 2");
    const avatar = AVATARS.find(candidate => !room.players.some(player => player.avatar === candidate)) ?? joinForm.avatar;
    setJoinForm({ ...joinForm, code: room.code, password: room.password, nickname, avatar });
    setNotice(t.testJoinFilled);
  }

  function openPreviewJoin() {
    fillPreviewJoin();
    setPage("join");
  }

  function submitJoin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const enteredCode = joinForm.code.trim().toUpperCase();
    const nickname = joinForm.nickname.trim();
    if (!enteredCode || !nickname) return setNotice(t.joinRequired);
    if (!room || room.code !== enteredCode) return setNotice(t.missing);
    if (room.isLocked && room.password !== joinForm.password) return setNotice(t.wrongPassword);
    if (room.players.some(p => p.nickname.toLowerCase() === nickname.toLowerCase())) return setNotice(t.duplicateName);
    if (room.players.some(p => p.avatar === joinForm.avatar)) return setNotice(t.duplicateAvatar);
    const playerRequest = { id: id(), nickname, avatar: joinForm.avatar };
    if (room.players.length >= room.maxPlayers) {
      setCapacityRequest(playerRequest);
      setNotice(t.capacityFullNotice);
      setPage("lobby");
      return;
    }
    setRequest(playerRequest);
    setNotice(t.previewRequestSent);
    setPage("lobby");
  }

  function increaseCapacityForRequest() {
    if (!room || !capacityRequest) return;
    if (room.maxPlayers >= 100) {
      setNotice(t.capacityLimitReached);
      setCapacityRequest(null);
      return;
    }
    setRoom({ ...room, maxPlayers: room.maxPlayers + 1 });
    setRequest(capacityRequest);
    setCapacityRequest(null);
    setNotice(t.capacityExtended);
  }
  function rejectCapacityRequest() {
    setCapacityRequest(null);
    setNotice(t.capacityRejected);
  }

  function decreaseCapacity() {
    if (!room) return;
    const minimumCapacity = Math.max(2, room.players.length);
    if (room.maxPlayers <= minimumCapacity) {
      setNotice(t.capacityMinimum);
      return;
    }
    setRoom({ ...room, maxPlayers: room.maxPlayers - 1 });
    setNotice(t.capacityDecreased);
  }

  function toggleRoomLock() {
    if (!room) return;
    if (room.isLocked) {
      setRoom({ ...room, isLocked: false });
      setShowLockPasswordForm(false);
      setLockPasswordDraft("");
      setNotice(t.roomUnlockedNotice);
      return;
    }
    if (!room.password) {
      setShowLockPasswordForm(true);
      return;
    }
    setRoom({ ...room, isLocked: true });
    setNotice(t.roomLockedNotice);
  }

  function saveLockPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!room) return;
    const password = lockPasswordDraft.trim();
    if (password.length < 4) {
      setNotice(t.passwordShort);
      return;
    }
    setRoom({ ...room, password, isLocked: true });
    setShowLockPasswordForm(false);
    setLockPasswordDraft("");
    setNotice(t.roomLockedNotice);
  }

  function approve() {
    if (!room || !request) return;
    if (room.players.length >= room.maxPlayers) { setNotice(t.full); setRequest(null); return; }
    setRoom({ ...room, players: [...room.players, { ...request, isHost: false }] });
    setRequest(null);
    setNotice(t.memberApproved);
  }
  function removePlayer(playerId: string) {
    if (!room) return;
    const target = room.players.find(player => player.id === playerId);
    if (!target || target.isHost) return;
    setRoom({ ...room, players: room.players.filter(player => player.id !== playerId) });
    setConfirmRemovePlayerId(null);
    setNotice(t.memberRemoved);
  }

  function copyCode() {
    if (!room) return;
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(room.code).then(
        () => setNotice(t.copySuccess),
        () => setNotice(t.copyFailed + " " + room.code)
      );
    } else setNotice(t.copyFailed + " " + room.code);
  }
  function leave() { setRoom(null); setRequest(null); setCapacityRequest(null); setConfirmRemovePlayerId(null); setNotice(""); setPage("home"); }

  return (
    <main className={"app-shell theme-" + activeTheme}>
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <header className="topbar">
        <button className="brand" onClick={() => setPage("home")}>
          <span className="brand-mark">1Z</span>
          <span><b>1ZainWonglao</b><small>{t.brandTagline}</small></span>
        </button>
        <nav>
          <button onClick={() => setPage("home")}>{t.home}</button>
          <button onClick={() => setPage("create")}>{t.create}</button>
          <button onClick={() => setPage("join")}>{t.join}</button>
          <label className="theme-picker" title={t.themeHelp}>
            <span>{t.siteTheme}</span>
            <select className="theme-select" aria-label={t.siteTheme} value={theme} onChange={event => setTheme(event.target.value as Theme)}>
              {THEMES.map(item => <option key={item} value={item}>{t.themeLabels[item]}</option>)}
            </select>
          </label>
          <button className="language" aria-label={language === "th" ? "Switch language to English" : "เปลี่ยนภาษาเป็นไทย"} onClick={() => setLanguage(language === "th" ? "en" : "th")}>{language.toUpperCase()}⌄</button>
        </nav>
      </header>

      <div className="demo-banner">
        <span className="status-dot" />
        <div><b>{t.demo}</b><small>{t.demoDetail}</small></div>
      </div>
      {notice && <div className="notice" role="status"><span>{notice}</span><button onClick={() => setNotice("")}>×</button></div>}

      {page === "home" && <section className="page home">
        <div className="hero">
          <div className="hero-copy">
            <div className="eyebrow">✦ &nbsp; {t.heroEyebrow}</div>
            <h1>{t.headline1}<br /><em>{t.headline2}</em></h1>
            <p>{t.intro}</p>
            <div className="actions">
              <button className="btn primary" onClick={() => setPage("create")}>＋ {t.createCta}</button>
              <button className="btn secondary" onClick={() => setPage("join")}>{t.joinHint} ↗</button>
              <button className="btn text-button" onClick={() => setNotice(t.soloSoon)}>{t.solo} · {t.soon}</button>
            </div>
            <small className="microcopy">✦ &nbsp; {t.noAccount}</small>
          </div>
          <div className="hero-art" aria-label={t.artworkLabel}>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="game-card back-card"><span>✦</span><b>{language === "th" ? "มาเล่น\nกันเถอะ" : "LET'S\nPLAY"}</b><small>{t.artworkNumber}</small></div>
            <div className="game-card front-card"><small>{t.heroArtTop}</small><strong>🎲</strong><b>{t.gameCardTitle.split("\\n").map((line, index) => <span key={index}>{line}{index === 0 ? <br /> : null}</span>)}</b><small>{t.heroArtBottom}</small></div>
            <div className="float-tag tag-one">🎤 &nbsp; {t.artworkTurn}</div>
            <div className="float-tag tag-two">🍋 &nbsp; {t.artworkVibe}</div>
          </div>
        </div>
        <div className="steps">
          <div className="steps-title"><small>{t.howLabel}</small><h2>{t.how}</h2></div>
          <div className="step-grid">
            {t.steps.map((title, i) => <article className="step" key={title}>
              <div><small>0{i + 1}</small><b>{["✳", "↗", "🎲"][i]}</b></div>
              <h3>{title}</h3><p>{t.descriptions[i]}</p>
            </article>)}
          </div>
        </div>
      </section>}

      {page === "create" && <section className="page form-page">
        <button className="back" onClick={() => setPage("home")}>← {t.back}</button>
        <div className="form-layout">
          <div className="form-side"><div className="eyebrow">✦ &nbsp; {t.formEyebrow}</div><h1>{t.createTitle}</h1><p>{t.createDesc}</p><div className="form-art">🎲<b>{t.formArt}</b></div></div>
          <form className="panel" onSubmit={createRoom}>
            <div className="panel-title"><span>✳</span><div><h2>{t.create}</h2><small>{t.roomSetup}</small></div></div>
            <label>{t.roomName}<input placeholder={t.roomNamePlaceholder} value={createForm.name} maxLength={40} onChange={e => setCreateForm({ ...createForm, name: e.target.value })} required /></label>
            <label>{t.nickname}<input value={createForm.nickname} maxLength={20} onChange={e => setCreateForm({ ...createForm, nickname: e.target.value })} required /></label>
            <label>{t.max}<input type="number" min="2" max="100" value={createForm.maxPlayers} onChange={e => setCreateForm({ ...createForm, maxPlayers: e.target.value })} /></label>
            <label>{t.password}<input type="password" value={createForm.password} onChange={e => setCreateForm({ ...createForm, password: e.target.value })} placeholder={t.passwordPlaceholder} /></label>
            <small className="hint">{t.passwordHelp}</small>
            <div className="field-label">{t.avatar}</div>
            <div className="avatars">{AVATARS.map(a => <button type="button" key={a} className={createForm.avatar === a ? "avatar chosen" : "avatar"} onClick={() => setCreateForm({ ...createForm, avatar: a })}>{a}</button>)}</div>
            <label>{t.difficulty}<select value={createForm.difficulty} onChange={e => setCreateForm({ ...createForm, difficulty: e.target.value as Difficulty })}><option value="basic">{t.basic}</option><option value="medium">{t.medium}</option><option value="high">{t.high}</option></select></label>
            <button className="btn primary full" type="submit">{t.submitCreate} →</button>
          </form>
        </div>
      </section>}

      {page === "join" && <section className="page form-page">
        <button className="back" onClick={() => setPage("home")}>← {t.back}</button>
        <div className="join-layout">
          <div className="join-art"><div><span>✦</span><b>{t.joinArtTitle.split("\n").map((line, index) => <span key={index}>{line}{index === 0 ? <br /> : null}</span>)}</b><small>{t.joinArtSub}</small></div></div>
          <form className="panel" onSubmit={submitJoin}>
            <div className="panel-title"><span>↗</span><div><h2>{t.joinTitle}</h2><small>{t.joinPanelSub}</small></div></div>
            {room ? <div className="request local-room-preview"><div><b>{t.localRoomTitle}</b><p>{room.name} · {room.code}</p><small>{t.localRoomHelp}</small></div><button type="button" className="btn secondary small" onClick={fillPreviewJoin}>{t.useLocalRoom}</button></div> : <div className="request local-room-note"><div><b>{t.noLocalRoomTitle}</b><p>{t.localOnlyJoinHelp}</p></div><button type="button" className="btn secondary small" onClick={() => setPage("create")}>{t.createInThisTab}</button></div>}
            <label>{t.code}<input className="code-input" value={joinForm.code} maxLength={6} onChange={e => setJoinForm({ ...joinForm, code: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "") })} placeholder="ABC123" required /></label>
            <label>{t.roomPassword}<input type="password" value={joinForm.password} onChange={e => setJoinForm({ ...joinForm, password: e.target.value })} /></label>
            <label>{t.nickname}<input value={joinForm.nickname} maxLength={20} onChange={e => setJoinForm({ ...joinForm, nickname: e.target.value })} required /></label>
            <div className="field-label">{t.avatar}</div>
            <div className="avatars">{AVATARS.map(a => <button type="button" key={a} className={joinForm.avatar === a ? "avatar chosen" : "avatar"} onClick={() => setJoinForm({ ...joinForm, avatar: a })}>{a}</button>)}</div>
            <button className="btn primary full" type="submit" disabled={!room} title={!room ? t.localJoinDisabled : ""}>{t.sendRequest} →</button>
          </form>
        </div>
      </section>}

      {page === "lobby" && room && <section className="page lobby-page">
        <div className="lobby-head">
          <div><button className="back" onClick={leave}>← {t.leave}</button><div className="eyebrow">✦ &nbsp; {t.lobbyEyebrow}</div><h1>{room.name}</h1><p>{t.members} · {room.players.length}/{room.maxPlayers}</p></div>
          <div className="room-code"><small>{t.inviteCode}</small><strong>{room.code}</strong><button className="btn secondary" onClick={copyCode}>▣ {t.copyCodeLabel}</button><button className="btn primary" onClick={openPreviewJoin}>＋ {t.addMember}</button><small className="room-code-hint">{t.testJoinShortcut}</small></div>
        </div>
        <div className="lobby-grid">
          <div className="panel lobby-panel">
            <div className="panel-title"><span>♟</span><div><h2>{t.members}</h2><small>{t.playersSub}</small></div><b className="count">{room.players.length}/{room.maxPlayers}</b></div>
            {room.players.map(player => (
              <div className="player" key={player.id}>
                <span className="player-avatar">{player.avatar}</span>
                <div className="player-identity"><b>{player.nickname}</b><small>{player.isHost ? t.host : t.online}</small></div>
                {player.isHost ? <strong className="host-tag">{t.hostTag.toUpperCase()}</strong> : (
                  <div className="player-actions">
                    {confirmRemovePlayerId === player.id ? (
                      <div className="remove-confirm">
                        <small>{t.confirmRemovePrompt}</small>
                        <button className="btn primary small" onClick={() => removePlayer(player.id)}>{t.confirmRemove}</button>
                        <button className="btn secondary small" onClick={() => setConfirmRemovePlayerId(null)}>{t.cancel}</button>
                      </div>
                    ) : (
                      <button className="btn secondary small remove-member-btn" onClick={() => setConfirmRemovePlayerId(player.id)}>{t.removeMember}</button>
                    )}
                  </div>
                )}
                <i />
              </div>
            ))}
            {capacityRequest && <div className="request"><div><b>{t.capacityFull}</b><p>{capacityRequest.avatar} {capacityRequest.nickname}</p></div><div className="request-actions"><button className="btn primary small" onClick={increaseCapacityForRequest}>{t.addPlace}</button><button className="btn secondary small" onClick={rejectCapacityRequest}>{t.reject}</button></div></div>}
            {request ? <div className="request"><div><b>{t.pending}</b><p>{request.avatar} {request.nickname}</p></div><div className="request-actions"><button className="btn primary small" onClick={approve}>{t.approve}</button><button className="btn secondary small" onClick={() => { setRequest(null); setNotice(t.reject); }}>{t.reject}</button></div></div> : !capacityRequest ? <div className="empty">{t.noPending}</div> : null}
          </div>
          <aside className="panel lobby-panel">
            <div className="panel-title"><span>⚙</span><div><h2>{t.roomSettings}</h2><small>{t.hostControls}</small></div></div>
            <div className="setting"><span>{t.difficulty}</span><b>{room.difficulty === "basic" ? t.basic : room.difficulty === "medium" ? t.medium : t.high}</b></div>
            <div className="setting"><span>{t.lock}</span><b>{room.isLocked ? "ON" : "OFF"}</b></div>
            <button className="btn secondary full" onClick={toggleRoomLock}>{room.isLocked ? t.unlock : t.lock}</button>
            {!room.password && !showLockPasswordForm && <small className="hint">{t.lockHint}</small>}
            {showLockPasswordForm && (
              <form className="lock-password-form" onSubmit={saveLockPassword}>
                <label>{t.setPasswordToLock}
                  <input
                    type="password"
                    value={lockPasswordDraft}
                    minLength={4}
                    maxLength={64}
                    autoComplete="new-password"
                    placeholder={t.passwordPlaceholder}
                    onChange={event => setLockPasswordDraft(event.target.value)}
                    required
                  />
                </label>
                <small className="hint">{t.passwordHelp}</small>
                <button className="btn primary full" type="submit">{t.setAndLock}</button>
                <button className="btn secondary full" type="button" onClick={() => { setShowLockPasswordForm(false); setLockPasswordDraft(""); }}>{t.cancel}</button>
              </form>
            )}
            <div className="capacity-controls">
              <button className="btn secondary full" disabled={room.maxPlayers >= 100} onClick={() => setRoom({ ...room, maxPlayers: Math.min(100, room.maxPlayers + 1) })}>＋ {t.increase}</button>
              <button className="btn secondary full" disabled={room.maxPlayers <= Math.max(2, room.players.length)} onClick={decreaseCapacity}>－ {t.decreaseCapacity}</button>
            </div>
            <div className="qr-placeholder"><span>▦</span><small>{t.inviteLater}</small></div>
          </aside>
        </div>
      </section>}

      <footer><span>© 2026 1ZainWonglao</span><span>{t.footerTagline}</span></footer>
    </main>
  );
}
