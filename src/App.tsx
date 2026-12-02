import { useState, type FormEvent } from "react";

type Page = "home" | "create" | "join" | "lobby";
type Language = "th" | "en";
type Theme = "midnight" | "ember" | "violet";
type Difficulty = "basic" | "medium" | "high";
type Player = { id: string; nickname: string; avatar: string; isHost: boolean };
type Room = {
  code: string; name: string; maxPlayers: number; password: string;
  isLocked: boolean; language: Language; theme: Theme;
  difficulty: Difficulty; players: Player[];
};
type JoinRequest = { id: string; nickname: string; avatar: string };

const AVATARS = ["🍋", "🍇", "🍒", "🍉", "🪩", "🎲", "🦊", "🐸", "🐼", "🐯", "🐙", "👾"];
const THEMES: { id: Theme; name: string; note: string }[] = [
  { id: "midnight", name: "Midnight", note: "ดำ เรียบ เท่" },
  { id: "ember", name: "Ember", note: "ส้ม อบอุ่น" },
  { id: "violet", name: "Violet", note: "ม่วง ลึกลับ" },
];

const copy = {
  th: {
    home: "หน้าแรก", create: "สร้างห้อง", join: "เข้าร่วมห้อง", solo: "เล่นคนเดียว",
    headline1: "วงนี้มีเกม", headline2: "ไม่ต้องคิดเกมเอง",
    intro: "ชวนเพื่อนเข้าห้อง เลือกเกมที่ใช่ แล้วเริ่มสนุกไปด้วยกัน",
    createCta: "สร้างห้องใหม่", joinHint: "มีรหัสห้องแล้ว?", how: "เริ่มเล่นง่าย ๆ",
    createTitle: "สร้างห้องของคุณ", createDesc: "ตั้งค่าพื้นฐานก่อนชวนเพื่อนเข้าวง",
    roomName: "ชื่อห้อง", nickname: "ชื่อเล่นของคุณ", max: "จำนวนสมาชิกสูงสุด",
    password: "รหัสผ่านห้อง (ไม่บังคับ)", language: "ภาษาเริ่มต้น", theme: "ธีมห้อง",
    difficulty: "ระดับการเล่น", avatar: "เลือกรูปประจำตัว", submitCreate: "สร้างห้อง",
    joinTitle: "เข้าร่วมวงเพื่อน", code: "รหัสห้อง", roomPassword: "รหัสผ่านห้อง",
    sendRequest: "ส่งคำขอเข้าห้อง", back: "ย้อนกลับ", room: "ห้องของคุณ",
    inviteCode: "รหัสเชิญเข้าห้อง", members: "สมาชิก", host: "เจ้าของห้อง",
    online: "ออนไลน์", lock: "ล็อกห้อง", unlock: "ปลดล็อกห้อง",
    increase: "เพิ่มจำนวนสมาชิก", leave: "กลับหน้าแรก", pending: "คำขอเข้าร่วม (ตัวอย่าง)",
    approve: "อนุมัติ", reject: "ปฏิเสธ", noPending: "ยังไม่มีคำขอเข้าร่วม",
    inviteLater: "QR Code และลิงก์เชิญจริงจะเชื่อมกับระบบห้องในขั้น Backend",
    demo: "โหมดตัวอย่าง: ข้อมูลห้องอยู่ในแท็บนี้เท่านั้น",
    demoDetail: "ยังไม่เชื่อม Server จึงยังไม่ซิงก์ข้ามอุปกรณ์และข้อมูลจะหายเมื่อรีเฟรช",
    basic: "เบื้องต้น", medium: "ปานกลาง", high: "ท้าทาย",
    created: "สร้างห้องตัวอย่างสำเร็จ", missing: "ไม่พบห้องนี้ในตัวอย่างปัจจุบัน",
    duplicateName: "ชื่อเล่นนี้มีผู้ใช้แล้วในห้อง", duplicateAvatar: "รูปประจำตัวนี้ถูกใช้แล้ว",
    full: "ห้องเต็มแล้ว", wrongPassword: "รหัสผ่านห้องไม่ถูกต้อง",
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
    password: "Room password (optional)", language: "Room default language", theme: "Room theme",
    difficulty: "Difficulty", avatar: "Choose your avatar", submitCreate: "Create room",
    joinTitle: "Join your friends", code: "Room code", roomPassword: "Room password",
    sendRequest: "Send join request", back: "Go back", room: "Your room",
    inviteCode: "Room invite code", members: "Members", host: "Host", online: "Online",
    lock: "Lock room", unlock: "Unlock room", increase: "Increase player limit",
    leave: "Back to home", pending: "Join requests (preview)", approve: "Approve",
    reject: "Reject", noPending: "No pending requests",
    inviteLater: "Real QR codes and invite links will connect to the room backend.",
    demo: "Preview mode: room data only lives in this browser tab.",
    demoDetail: "No server is connected, so other devices cannot sync and refresh clears this preview.",
    basic: "Basic", medium: "Medium", high: "High", created: "Preview room created",
    missing: "Room not found in this preview.", duplicateName: "Nickname is already in this room.",
    duplicateAvatar: "Avatar is already used in this room.", full: "This room is full.",
    wrongPassword: "Incorrect room password.",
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
  const [language, setLanguage] = useState<Language>("th");
  const [room, setRoom] = useState<Room | null>(null);
  const [request, setRequest] = useState<JoinRequest | null>(null);
  const [capacityRequest, setCapacityRequest] = useState<JoinRequest | null>(null);
  const [notice, setNotice] = useState("");
  const [createForm, setCreateForm] = useState({
    name: "แก๊งคืนนี้", nickname: "", maxPlayers: "8", password: "",
    avatar: AVATARS[0], language: "th" as Language,
    theme: "midnight" as Theme, difficulty: "basic" as Difficulty
  });
  const [joinForm, setJoinForm] = useState({
    code: "", password: "", nickname: "", avatar: AVATARS[1]
  });
  const t = copy[language];
  const activeTheme = room?.theme ?? "midnight";

  function createRoom(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = createForm.name.trim();
    const nickname = createForm.nickname.trim();
    const maxPlayers = Number(createForm.maxPlayers);
    if (!name || !nickname) return setNotice("กรุณากรอกชื่อห้องและชื่อเล่น");
    if (!Number.isInteger(maxPlayers) || maxPlayers < 2 || maxPlayers > 100) return setNotice("จำนวนสมาชิกต้องอยู่ระหว่าง 2–100 คน");
    if (createForm.password && createForm.password.length < 4) return setNotice("รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร");
    setRoom({
      code: roomCode(), name, maxPlayers, password: createForm.password,
      isLocked: Boolean(createForm.password), language: createForm.language,
      theme: createForm.theme, difficulty: createForm.difficulty,
      players: [{ id: id(), nickname, avatar: createForm.avatar, isHost: true }]
    });
    setLanguage(createForm.language);
    setRequest(null);
    setCapacityRequest(null);
    setNotice(t.created);
    setPage("lobby");
  }

  function submitJoin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const enteredCode = joinForm.code.trim().toUpperCase();
    const nickname = joinForm.nickname.trim();
    if (!enteredCode || !nickname) return setNotice(language === "th" ? "กรุณากรอกรหัสห้องและชื่อเล่น" : "Enter a room code and nickname.");
    if (!room || room.code !== enteredCode) return setNotice(t.missing);
    if (room.isLocked && room.password !== joinForm.password) return setNotice(t.wrongPassword);
    if (room.players.some(p => p.nickname.toLowerCase() === nickname.toLowerCase())) return setNotice(t.duplicateName);
    if (room.players.some(p => p.avatar === joinForm.avatar)) return setNotice(t.duplicateAvatar);
    const playerRequest = { id: id(), nickname, avatar: joinForm.avatar };
    if (room.players.length >= room.maxPlayers) {
      setCapacityRequest(playerRequest);
      setNotice(language === "th"
        ? "ห้องเต็มแล้ว ส่งคำขอให้เจ้าของห้องพิจารณาเพิ่มจำนวนสมาชิก"
        : "The room is full. The host has been notified to increase the player limit.");
      setPage("lobby");
      return;
    }
    setRequest(playerRequest);
    setNotice(language === "th" ? "ส่งคำขอเข้าห้องตัวอย่างแล้ว กลับไปอนุมัติใน Lobby" : "Preview request sent. Approve it in the lobby.");
    setPage("lobby");
  }

  function increaseCapacityForRequest() {
    if (!room || !capacityRequest) return;
    if (room.maxPlayers >= 100) {
      setNotice(language === "th" ? "ห้องถึงจำนวนสูงสุดที่ระบบตัวอย่างกำหนดแล้ว" : "The preview room has reached its player limit.");
      setCapacityRequest(null);
      return;
    }
    setRoom({ ...room, maxPlayers: room.maxPlayers + 1 });
    setRequest(capacityRequest);
    setCapacityRequest(null);
    setNotice(language === "th" ? "เพิ่มจำนวนสมาชิกแล้ว กรุณาอนุมัติคำขอเข้าห้อง" : "Player limit increased. Approve the pending join request.");
  }
  function rejectCapacityRequest() {
    setCapacityRequest(null);
    setNotice(language === "th" ? "ปฏิเสธคำขอเนื่องจากห้องเต็มแล้ว" : "Join request rejected because the room is full.");
  }

  function approve() {
    if (!room || !request) return;
    if (room.players.length >= room.maxPlayers) { setNotice(t.full); setRequest(null); return; }
    setRoom({ ...room, players: [...room.players, { ...request, isHost: false }] });
    setRequest(null);
    setNotice(language === "th" ? "อนุมัติสมาชิกตัวอย่างแล้ว" : "Preview member approved.");
  }
  function copyCode() {
    if (!room) return;
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(room.code).then(
        () => setNotice(language === "th" ? "คัดลอกรหัสห้องแล้ว" : "Room code copied."),
        () => setNotice("Room code: " + room.code)
      );
    } else setNotice("Room code: " + room.code);
  }
  function leave() { setRoom(null); setRequest(null); setCapacityRequest(null); setNotice(""); setPage("home"); }

  return (
    <main className={"app-shell theme-" + activeTheme}>
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <header className="topbar">
        <button className="brand" onClick={() => setPage("home")}>
          <span className="brand-mark">1Z</span>
          <span><b>1ZainWonglao</b><small>GOOD GAMES. GOOD COMPANY.</small></span>
        </button>
        <nav>
          <button onClick={() => setPage("home")}>{t.home}</button>
          <button onClick={() => setPage("create")}>{t.create}</button>
          <button onClick={() => setPage("join")}>{t.join}</button>
          <button className="language" onClick={() => setLanguage(language === "th" ? "en" : "th")}>{language.toUpperCase()}⌄</button>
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
            <div className="eyebrow">✦ &nbsp; YOUR GROUP. YOUR GAME.</div>
            <h1>{t.headline1}<br /><em>{t.headline2}</em></h1>
            <p>{t.intro}</p>
            <div className="actions">
              <button className="btn primary" onClick={() => setPage("create")}>＋ {t.createCta}</button>
              <button className="btn secondary" onClick={() => setPage("join")}>{t.joinHint} ↗</button>
              <button className="btn text-button" onClick={() => setNotice(language === "th" ? "โหมดเล่นคนเดียวจะเปิดเมื่อเชื่อม Game Engine ใน Phase ถัดไป" : "Solo play will be enabled when the Game Engine is added in a later phase.")}>{t.solo} · {language === "th" ? "เร็ว ๆ นี้" : "Coming soon"}</button>
            </div>
            <small className="microcopy">✦ &nbsp; NO ACCOUNT NEEDED · JUST FRIENDS AND FUN</small>
          </div>
          <div className="hero-art" aria-label="Party game artwork">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="game-card back-card"><span>✦</span><b>LET'S<br />PLAY</b><small>01 / PARTY</small></div>
            <div className="game-card front-card"><small>TONIGHT'S PICK</small><strong>🎲</strong><b>GAME<br /><em>ON!</em></b><small>FRIENDS · FUN · PLAY</small></div>
            <div className="float-tag tag-one">🎤 &nbsp; YOUR TURN</div>
            <div className="float-tag tag-two">🍋 &nbsp; GOOD VIBES</div>
          </div>
        </div>
        <div className="steps">
          <div className="steps-title"><small>HOW IT WORKS</small><h2>{t.how}</h2></div>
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
          <div className="form-side"><div className="eyebrow">✦ &nbsp; SET THE SCENE</div><h1>{t.createTitle}</h1><p>{t.createDesc}</p><div className="form-art">🎲<b>LET'S<br />GATHER</b></div></div>
          <form className="panel" onSubmit={createRoom}>
            <div className="panel-title"><span>✳</span><div><h2>{t.create}</h2><small>ROOM SETUP / 01</small></div></div>
            <label>{t.roomName}<input value={createForm.name} maxLength={40} onChange={e => setCreateForm({ ...createForm, name: e.target.value })} required /></label>
            <label>{t.nickname}<input value={createForm.nickname} maxLength={20} onChange={e => setCreateForm({ ...createForm, nickname: e.target.value })} required /></label>
            <div className="two-col">
              <label>{t.max}<input type="number" min="2" max="100" value={createForm.maxPlayers} onChange={e => setCreateForm({ ...createForm, maxPlayers: e.target.value })} /></label>
              <label>{t.language}<select value={createForm.language} onChange={e => setCreateForm({ ...createForm, language: e.target.value as Language })}><option value="th">ภาษาไทย</option><option value="en">English</option></select></label>
            </div>
            <label>{t.password}<input type="password" value={createForm.password} onChange={e => setCreateForm({ ...createForm, password: e.target.value })} placeholder="อย่างน้อย 4 ตัวอักษร" /></label>
            <small className="hint">รหัสผ่านแยกจากรหัสห้อง ใช้เมื่อเปิดล็อกห้อง</small>
            <div className="field-label">{t.avatar}</div>
            <div className="avatars">{AVATARS.map(a => <button type="button" key={a} className={createForm.avatar === a ? "avatar chosen" : "avatar"} onClick={() => setCreateForm({ ...createForm, avatar: a })}>{a}</button>)}</div>
            <div className="field-label">{t.theme}</div>
            <div className="themes">{THEMES.map(item => <button type="button" key={item.id} className={"theme-choice " + item.id + (createForm.theme === item.id ? " chosen" : "")} onClick={() => setCreateForm({ ...createForm, theme: item.id })}><i /><b>{item.name}</b><small>{item.note}</small></button>)}</div>
            <label>{t.difficulty}<select value={createForm.difficulty} onChange={e => setCreateForm({ ...createForm, difficulty: e.target.value as Difficulty })}><option value="basic">{t.basic}</option><option value="medium">{t.medium}</option><option value="high">{t.high}</option></select></label>
            <button className="btn primary full" type="submit">{t.submitCreate} →</button>
          </form>
        </div>
      </section>}

      {page === "join" && <section className="page form-page">
        <button className="back" onClick={() => setPage("home")}>← {t.back}</button>
        <div className="join-layout">
          <div className="join-art"><div><span>✦</span><b>YOUR PEOPLE<br /><em>ARE HERE.</em></b><small>ROOM · FRIENDS · FUN</small></div></div>
          <form className="panel" onSubmit={submitJoin}>
            <div className="panel-title"><span>↗</span><div><h2>{t.joinTitle}</h2><small>JOIN A ROOM</small></div></div>
            <label>{t.code}<input className="code-input" value={joinForm.code} maxLength={6} onChange={e => setJoinForm({ ...joinForm, code: e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "") })} placeholder="ABC123" required /></label>
            <label>{t.roomPassword}<input type="password" value={joinForm.password} onChange={e => setJoinForm({ ...joinForm, password: e.target.value })} /></label>
            <label>{t.nickname}<input value={joinForm.nickname} maxLength={20} onChange={e => setJoinForm({ ...joinForm, nickname: e.target.value })} required /></label>
            <div className="field-label">{t.avatar}</div>
            <div className="avatars">{AVATARS.map(a => <button type="button" key={a} className={joinForm.avatar === a ? "avatar chosen" : "avatar"} onClick={() => setJoinForm({ ...joinForm, avatar: a })}>{a}</button>)}</div>
            <button className="btn primary full" type="submit">{t.sendRequest} →</button>
          </form>
        </div>
      </section>}

      {page === "lobby" && room && <section className="page lobby-page">
        <div className="lobby-head">
          <div><button className="back" onClick={leave}>← {t.leave}</button><div className="eyebrow">✦ &nbsp; ROOM LOBBY</div><h1>{room.name}</h1><p>{t.members} · {room.players.length}/{room.maxPlayers}</p></div>
          <div className="room-code"><small>{t.inviteCode}</small><strong>{room.code}</strong><button className="btn secondary" onClick={copyCode}>▣ {language === "th" ? "คัดลอกรหัส" : "Copy code"}</button></div>
        </div>
        <div className="lobby-grid">
          <div className="panel lobby-panel">
            <div className="panel-title"><span>♟</span><div><h2>{t.members}</h2><small>PLAYERS IN THIS ROOM</small></div><b className="count">{room.players.length}/{room.maxPlayers}</b></div>
            {room.players.map(player => <div className="player" key={player.id}><span className="player-avatar">{player.avatar}</span><div><b>{player.nickname}</b><small>{player.isHost ? t.host : t.online}</small></div>{player.isHost && <strong className="host-tag">HOST</strong>}<i /></div>)}
            {capacityRequest && <div className="request"><div><b>{language === "th" ? "ห้องเต็ม — คำขอเพิ่มจำนวนสมาชิก" : "Room full — capacity request"}</b><p>{capacityRequest.avatar} {capacityRequest.nickname}</p></div><div className="request-actions"><button className="btn primary small" onClick={increaseCapacityForRequest}>{language === "th" ? "เพิ่มที่ว่าง +1" : "Add 1 place"}</button><button className="btn secondary small" onClick={rejectCapacityRequest}>{t.reject}</button></div></div>}
            {request ? <div className="request"><div><b>{t.pending}</b><p>{request.avatar} {request.nickname}</p></div><div className="request-actions"><button className="btn primary small" onClick={approve}>{t.approve}</button><button className="btn secondary small" onClick={() => { setRequest(null); setNotice(t.reject); }}>{t.reject}</button></div></div> : !capacityRequest ? <div className="empty">{t.noPending}</div> : null}
          </div>
          <aside className="panel lobby-panel">
            <div className="panel-title"><span>⚙</span><div><h2>{language === "th" ? "ตั้งค่าห้อง" : "Room settings"}</h2><small>HOST CONTROLS / PREVIEW</small></div></div>
            <div className="setting"><span>{t.difficulty}</span><b>{room.difficulty === "basic" ? t.basic : room.difficulty === "medium" ? t.medium : t.high}</b></div>
            <div className="setting"><span>{t.theme}</span><b>{room.theme}</b></div>
            <div className="setting"><span>{t.lock}</span><b>{room.isLocked ? "ON" : "OFF"}</b></div>
            <button className="btn secondary full" disabled={!room.isLocked && !room.password} title={!room.password ? (language === "th" ? "ตั้งรหัสผ่านห้องก่อนจึงจะล็อกได้" : "Set a room password before locking.") : ""} onClick={() => setRoom({ ...room, isLocked: !room.isLocked })}>{room.isLocked ? t.unlock : t.lock}</button>
            {!room.password && <small className="hint">{language === "th" ? "หากต้องการล็อกห้อง ให้กำหนดรหัสผ่านตั้งแต่ตอนสร้างห้อง" : "Set a password when creating the room to enable locking."}</small>}
            <button className="btn secondary full" onClick={() => setRoom({ ...room, maxPlayers: Math.min(100, room.maxPlayers + 1) })}>{t.increase}</button>
            <div className="qr-placeholder"><span>▦</span><small>{t.inviteLater}</small></div>
          </aside>
        </div>
      </section>}

      <footer><span>© 2026 1ZainWonglao</span><span>MADE FOR THE MOMENTS THAT MATTER.</span></footer>
    </main>
  );
}
