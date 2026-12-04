import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  GAME_CATEGORIES, GAMES,
  type GameCategoryId, type GameDefinition
} from "./data/games";
import { loadPlayers, savePlayers, createPlayer, type Player } from "./data/playerRepository";
import GameSessionFlow from "./components/GameSessionFlow";
import ResumeSessionBanner from "./components/ResumeSessionBanner";
import MusicPlayer from "./components/MusicPlayer";

type Language = "th" | "en";
type Theme = "midnight" | "ember" | "violet" | "paper" | "ocean" | "mint";
type Page = "home" | "setup" | "players" | "session";
type ViewMode = "grid" | "list";

const LANGUAGE_KEY = "1zw.v2.language";
const THEME_KEY = "1zw.v2.theme";
const themes: Theme[] = ["midnight", "ember", "violet", "paper", "ocean", "mint"];

const text = {
  th: {
    home: "หน้าแรก", players: "ผู้เล่น", theme: "ธีมส่วนตัว",
    language: "เปลี่ยนภาษา", eyebrow: "PARTY GAMES · ONE SHARED DEVICE",
    headline: "คืนนี้เล่นเกมอะไรกันดี?",
    intro: "เลือกเกมที่ใช่ ชวนทุกคนมารวมวง แล้วสนุกไปด้วยกันบนอุปกรณ์เครื่องเดียว",
    featured: "เกมแนะนำ", browse: "ค้นหาเกมที่อยากเล่น",
    searchPlaceholder: "ค้นหาชื่อเกมหรือคำอธิบาย...", allGames: "เกมทั้งหมด",
    random: "สุ่มเกมให้หน่อย", categories: "หมวดหมู่เกม", all: "ทั้งหมด",
    cardView: "การ์ด", listView: "รายการ", chooseGame: "เลือกเกมนี้",
    removePlayer: "ลบ", moveUp: "เลื่อนขึ้น", moveDown: "เลื่อนลง",
    noGames: "ไม่พบเกมที่ค้นหา", clearSearch: "ล้างการค้นหา",
    rosterTitle: "จัดการรายชื่อผู้เล่น",
    rosterDescription: "กำหนดจำนวนผู้เล่น แล้วเพิ่มชื่อให้ครบตามกลุ่มที่กำลังเล่น",
    playerCount: "จำนวนผู้เล่น", playerName: "ชื่อผู้เล่น",
    playerPlaceholder: "กรอกชื่อเล่น", addPlayer: "เพิ่มผู้เล่น",
    reorderHint: "จัดลำดับผู้เล่นด้วยปุ่มลูกศร รายชื่อจะถูกบันทึกไว้ในอุปกรณ์นี้",
    saveRoster: "ยืนยันรายชื่อ", saved: "บันทึกรายชื่อในอุปกรณ์นี้แล้ว",
    saving: "กำลังบันทึกรายชื่อ...",
    storageError: "บันทึกข้อมูลไม่ได้ โปรดตรวจสอบการตั้งค่า Browser",
    loadError: "โหลดรายชื่อเดิมไม่ได้ สามารถเพิ่มรายชื่อใหม่ได้",
    emptyRoster: "ยังไม่มีรายชื่อผู้เล่น",
    fillAllNames: "กรุณากรอกชื่อผู้เล่นให้ครบทุกช่อง",
    atLeastOne: "เพิ่มผู้เล่นอย่างน้อย 1 คนก่อนยืนยัน",
    back: "ย้อนกลับ", selectedGame: "เกมที่เลือก",
    prepareTitle: "เตรียมผู้เล่น",
    prepareDescription: "ตรวจสอบจำนวนและรายชื่อผู้เล่นก่อนเข้าสู่การตั้งค่าเกม",
    readyNote: "หลังยืนยันรายชื่อ จะเข้าสู่หน้าตั้งค่าเกมและเริ่ม Party Session",
    confirmed: "ยืนยันรายชื่อเรียบร้อย พร้อมสำหรับขั้นตอนตั้งค่าเกมใน Phase ถัดไป",
    playerUnit: "คน", rosterSaved: "บันทึกในอุปกรณ์นี้",
    featuredTag: "แนะนำสำหรับวงคืนนี้", footer: "สร้างช่วงเวลาดี ๆ ด้วยเกมที่เล่นร่วมกัน",
    themeNames: {
      midnight: "Midnight · กรมท่า", ember: "Ember · อำพัน", violet: "Violet · ม่วง",
      paper: "Paper · ครีม", ocean: "Ocean · ฟ้า", mint: "Mint · เขียว"
    },
    categoryNames: {
      party: "ปาร์ตี้และสังสรรค์",
      conversation: "พูดคุยและทำความรู้จัก",
      knowledge: "ความรู้และตอบคำถาม",
      action: "ทักษะและความท้าทาย",
      couples: "คู่รักและความสัมพันธ์"
    }
  },
  en: {
    home: "Home", players: "Players", theme: "My theme",
    language: "Change language", eyebrow: "PARTY GAMES · ONE SHARED DEVICE",
    headline: "What shall we play tonight?",
    intro: "Pick a game, gather everyone around, and enjoy the moment on one shared device.",
    featured: "Featured game", browse: "Find your next game",
    searchPlaceholder: "Search games or descriptions...", allGames: "All games",
    random: "Pick a random game", categories: "Game categories", all: "All",
    cardView: "Cards", listView: "List", chooseGame: "Choose this game",
    removePlayer: "Remove", moveUp: "Move up", moveDown: "Move down",
    noGames: "No games found", clearSearch: "Clear search",
    rosterTitle: "Manage players",
    rosterDescription: "Set the player count, then enter a name for everyone in your group.",
    playerCount: "Number of players", playerName: "Player name",
    playerPlaceholder: "Enter a nickname", addPlayer: "Add player",
    reorderHint: "Use the arrow buttons to change player order. Names are saved on this device.",
    saveRoster: "Confirm players", saved: "Players saved on this device.",
    saving: "Saving players...",
    storageError: "Could not save data. Check your browser storage settings.",
    loadError: "Could not load the saved roster. You can add players again.",
    emptyRoster: "No players added yet.",
    fillAllNames: "Enter a name for every player.",
    atLeastOne: "Add at least one player before confirming.",
    back: "Back", selectedGame: "Selected game",
    prepareTitle: "Prepare players",
    prepareDescription: "Review the player count and names before game setup.",
    readyNote: "Confirm the players to open game settings and start a Party Session.",
    confirmed: "Players confirmed. Ready for game setup in the next phase.",
    playerUnit: "players", rosterSaved: "Saved on this device",
    featuredTag: "A pick for tonight", footer: "Make good moments with games you play together.",
    themeNames: {
      midnight: "Midnight · Navy", ember: "Ember · Amber", violet: "Violet · Purple",
      paper: "Paper · Cream", ocean: "Ocean · Blue", mint: "Mint · Green"
    },
    categoryNames: {
      party: "Party & Social",
      conversation: "Conversation",
      knowledge: "Knowledge & Quiz",
      action: "Skills & Challenges",
      couples: "Couples & Relationships"
    }
  }
} as const;

function readPreference<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    if (value && allowed.includes(value as T)) return value as T;
  } catch {
    // Preferences fall back to their defaults when storage is unavailable.
  }
  return fallback;
}

function GameMark({ emoji, className = "" }: { emoji: string; className?: string }) {
  return <span className={"game-mark " + className} aria-hidden="true">{emoji}</span>;
}

export default function App() {
  const [language, setLanguage] = useState<Language>(
    () => readPreference(LANGUAGE_KEY, ["th", "en"] as const, "th")
  );
  const [theme, setTheme] = useState<Theme>(
    () => readPreference(THEME_KEY, themes, "midnight")
  );
  const [page, setPage] = useState<Page>("home");
  const [selectedGame, setSelectedGame] = useState<GameDefinition | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<GameCategoryId | "all">("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [players, setPlayers] = useState<Player[]>([]);
  const [playersLoaded, setPlayersLoaded] = useState(false);
  const [saveState, setSaveState] = useState<"loading" | "saved" | "saving" | "error">("loading");
  const [notice, setNotice] = useState("");
  const t = text[language];

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_KEY, language);
      document.documentElement.lang = language;
    } catch {
      // Keep the preference in memory if local storage is unavailable.
    }
  }, [language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Keep the preference in memory if local storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
    loadPlayers()
      .then((saved) => {
        if (!active) return;
        setPlayers(saved);
        setSaveState("saved");
        setPlayersLoaded(true);
      })
      .catch(() => {
        if (!active) return;
        setSaveState("error");
        setPlayersLoaded(true);
        setNotice(t.loadError);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!playersLoaded) return;
    let active = true;
    setSaveState("saving");
    savePlayers(players)
      .then(() => { if (active) setSaveState("saved"); })
      .catch(() => { if (active) setSaveState("error"); });
    return () => { active = false; };
  }, [players, playersLoaded]);

  const filteredGames = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return GAMES.filter((game) => {
      const matchesCategory = category === "all" || game.category === category;
      const haystack = [
        game.name.th, game.name.en, game.description.th, game.description.en
      ].join(" ").toLocaleLowerCase();
      return matchesCategory && (!query || haystack.includes(query));
    });
  }, [search, category]);

  const gameGroups = useMemo(() => {
    const categories = category === "all"
      ? GAME_CATEGORIES
      : GAME_CATEGORIES.filter((item) => item.id === category);
    return categories
      .map((item) => ({
        ...item,
        games: filteredGames.filter((game) => game.category === item.id)
      }))
      .filter((item) => item.games.length > 0);
  }, [category, filteredGames]);

  function openGame(game: GameDefinition) {
    setSelectedGame(game);
    setPage("setup");
    setNotice("");
  }

  function pickRandomGame() {
    if (filteredGames.length === 0) return;
    const index = Math.floor(Math.random() * filteredGames.length);
    openGame(filteredGames[index]);
  }

  function changePlayerCount(rawValue: string) {
    if (rawValue === "") {
      setPlayers([]);
      return;
    }
    const nextCount = Number(rawValue);
    if (!Number.isSafeInteger(nextCount) || nextCount < 0) return;
    setPlayers((current) => {
      if (nextCount <= current.length) return current.slice(0, nextCount);
      return [
        ...current,
        ...Array.from({ length: nextCount - current.length }, () => createPlayer(""))
      ];
    });
  }

  function addPlayer() {
    setPlayers((current) => [...current, createPlayer("")]);
  }

  function renamePlayer(playerId: string, name: string) {
    setPlayers((current) => current.map((player) =>
      player.id === playerId ? { ...player, name } : player
    ));
  }

  function removePlayer(playerId: string) {
    setPlayers((current) => current.filter((player) => player.id !== playerId));
  }

  function movePlayer(playerId: string, direction: -1 | 1) {
    setPlayers((current) => {
      const index = current.findIndex((player) => player.id === playerId);
      const destination = index + direction;
      if (index < 0 || destination < 0 || destination >= current.length) return current;
      const updated = [...current];
      [updated[index], updated[destination]] = [updated[destination], updated[index]];
      return updated;
    });
  }

  function confirmPlayers() {
    if (players.length === 0) {
      setNotice(t.atLeastOne);
      return;
    }
    if (players.some((player) => !player.name.trim())) {
      setNotice(t.fillAllNames);
      return;
    }
    setNotice("");
    setPage("session");
  }

  const playerManager = (
    <section className="roster-panel" aria-labelledby="roster-title">
      <div className="section-heading roster-heading">
        <div>
          <div className="eyebrow">{t.players.toUpperCase()}</div>
          <h2 id="roster-title">{t.rosterTitle}</h2>
          <p>{t.rosterDescription}</p>
        </div>
        <div className="player-count-control">
          <label htmlFor="player-count">{t.playerCount}</label>
          <input
            id="player-count"
            type="number"
            min="0"
            step="1"
            value={players.length}
            onChange={(event) => changePlayerCount(event.target.value)}
          />
        </div>
      </div>

      {players.length === 0 ? (
        <div className="empty-roster">
          <span aria-hidden="true">👥</span>
          <strong>{t.emptyRoster}</strong>
        </div>
      ) : (
        <div className="player-list">
          {players.map((player, index) => (
            <div className="player-row" key={player.id}>
              <span className="player-order">{String(index + 1).padStart(2, "0")}</span>
              <label className="player-input-wrap">
                <span>{t.playerName} {index + 1}</span>
                <input
                  value={player.name}
                  onChange={(event) => renamePlayer(player.id, event.target.value)}
                  placeholder={t.playerPlaceholder}
                  aria-label={t.playerName + " " + (index + 1)}
                />
              </label>
              <div className="player-row-actions">
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => movePlayer(player.id, -1)}
                  disabled={index === 0}
                  aria-label={t.moveUp}
                  title={t.moveUp}
                >↑</button>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => movePlayer(player.id, 1)}
                  disabled={index === players.length - 1}
                  aria-label={t.moveDown}
                  title={t.moveDown}
                >↓</button>
                <button
                  type="button"
                  className="remove-button"
                  onClick={() => removePlayer(player.id)}
                  aria-label={t.removePlayer + " " + (player.name || (index + 1))}
                >{t.removePlayer}</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="roster-footer">
        <button className="button secondary" type="button" onClick={addPlayer}>
          <span aria-hidden="true">＋</span> {t.addPlayer}
        </button>
        <span className="storage-state" data-state={saveState}>
          <span className="storage-dot" />
          {saveState === "loading" || saveState === "saving" ? t.saving :
            saveState === "error" ? t.storageError : t.rosterSaved}
        </span>
      </div>
      <p className="helper-text">{t.reorderHint}</p>
    </section>
  );

  let pageContent: ReactNode;

  if (page === "setup" && selectedGame) {
    pageContent = (
      <main className="page-content setup-page">
        <button className="back-link" type="button" onClick={() => setPage("home")}>← {t.back}</button>
        <section className="selected-game-panel">
          <GameMark emoji={selectedGame.emoji} className={"tone-" + selectedGame.accent}/>
          <div className="selected-game-copy">
            <div className="eyebrow">{t.selectedGame.toUpperCase()}</div>
            <h1>{selectedGame.name[language]}</h1>
            <p>{selectedGame.description[language]}</p>
            <span className="category-chip">{t.categoryNames[selectedGame.category]}</span>
          </div>
        </section>
        <div className="section-heading setup-heading">
          <div>
            <div className="eyebrow">STEP 01</div>
            <h2>{t.prepareTitle}</h2>
            <p>{t.prepareDescription}</p>
          </div>
        </div>
        {playerManager}
        {notice && <div className="notice" role="status">{notice}</div>}
        <div className="setup-actions">
          <button className="button secondary" type="button" onClick={() => setPage("home")}>{t.back}</button>
          <button className="button primary" type="button" onClick={confirmPlayers}>{t.saveRoster} →</button>
        </div>
        <p className="phase-note">{t.readyNote}</p>
      </main>
    );
  } else if (page === "session" && selectedGame) {
    pageContent = (
      <GameSessionFlow
        game={selectedGame}
        players={players}
        language={language}
        onBack={() => setPage("setup")}
        onHome={() => {
          setPage("home");
          setSelectedGame(null);
          setNotice("");
        }}
      />
    );
  } else if (page === "players") {
    pageContent = (
      <main className="page-content setup-page">
        <button className="back-link" type="button" onClick={() => setPage("home")}>← {t.back}</button>
        <div className="section-heading standalone-heading">
          <div>
            <div className="eyebrow">YOUR PARTY</div>
            <h1>{t.rosterTitle}</h1>
            <p>{t.rosterDescription}</p>
          </div>
        </div>
        {playerManager}
        {notice && <div className="notice" role="status">{notice}</div>}
        <div className="setup-actions">
          <button className="button primary" type="button" onClick={confirmPlayers}>{t.saveRoster}</button>
        </div>
      </main>
    );
  } else {
    pageContent = (
      <main className="page-content home-page">
        <ResumeSessionBanner
          language={language}
          onResume={(gameId) => {
            const savedGame = GAMES.find((item) => item.id === gameId);
            if (savedGame) {
              setSelectedGame(savedGame);
              setPage("session");
              setNotice("");
            }
          }}
        />
        <section className="hero-panel">
          <div className="hero-copy">
            <div className="eyebrow">✦ &nbsp; {t.eyebrow}</div>
            <h1>{t.headline}</h1>
            <p>{t.intro}</p>
            <div className="hero-actions">
              <button className="button primary" type="button" onClick={pickRandomGame}>
                <span aria-hidden="true">✦</span> {t.random}
              </button>
              <button className="button secondary" type="button" onClick={() => setPage("players")}>
                <span aria-hidden="true">👥</span> {t.players} ({players.length})
              </button>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one"/>
            <div className="hero-orbit orbit-two"/>
            <div className="hero-token token-one">🎲</div>
            <div className="hero-token token-two">🃏</div>
            <div className="hero-token token-three">🎤</div>
            <div className="hero-glow">✦</div>
          </div>
        </section>

        <section className="featured-section">
          <div className="section-kicker">{t.featured}</div>
          <div className="featured-card">
            <GameMark emoji={GAMES[3].emoji} className={"tone-" + GAMES[3].accent}/>
            <div className="featured-copy">
              <span className="featured-tag">{t.featuredTag}</span>
              <h2>{GAMES[3].name[language]}</h2>
              <p>{GAMES[3].description[language]}</p>
            </div>
            <button className="button primary" type="button" onClick={() => openGame(GAMES[3])}>{t.chooseGame} →</button>
          </div>
        </section>

        <section className="catalog-section" aria-labelledby="catalog-title">
          <div className="catalog-top">
            <div>
              <div className="eyebrow">{t.browse}</div>
              <h2 id="catalog-title">{t.allGames}</h2>
            </div>
            <div className="view-toggle" role="group" aria-label="View mode">
              <button type="button" className={viewMode === "grid" ? "active" : ""} onClick={() => setViewMode("grid")} aria-pressed={viewMode === "grid"}>▦ {t.cardView}</button>
              <button type="button" className={viewMode === "list" ? "active" : ""} onClick={() => setViewMode("list")} aria-pressed={viewMode === "list"}>☷ {t.listView}</button>
            </div>
          </div>

          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
            />
            {search && <button type="button" onClick={() => setSearch("")} aria-label={t.clearSearch}>×</button>}
          </label>

          <div className="category-filters" aria-label={t.categories}>
            <button className={category === "all" ? "active" : ""} type="button" onClick={() => setCategory("all")}>{t.all}</button>
            {GAME_CATEGORIES.map((item) => (
              <button key={item.id} className={category === item.id ? "active" : ""} type="button" onClick={() => setCategory(item.id)}>
                {item.icon} {t.categoryNames[item.id]}
              </button>
            ))}
          </div>

          {gameGroups.length === 0 ? (
            <div className="no-games">
              <span aria-hidden="true">🔎</span>
              <strong>{t.noGames}</strong>
              <button className="button secondary" type="button" onClick={() => { setSearch(""); setCategory("all"); }}>{t.clearSearch}</button>
            </div>
          ) : gameGroups.map((group) => (
            <section className="game-group" key={group.id}>
              <div className="group-heading">
                <div><span>{group.icon}</span><h3>{t.categoryNames[group.id]}</h3></div>
                <small>{group.games.length} {language === "th" ? "เกม" : "games"}</small>
              </div>
              <div className={viewMode === "grid" ? "game-grid" : "game-list"}>
                {group.games.map((game) => (
                  <article className={"game-card " + (viewMode === "list" ? "list-card" : "")} key={game.id}>
                    <GameMark emoji={game.emoji} className={"tone-" + game.accent}/>
                    <div className="game-card-copy">
                      <span className="game-card-category">{t.categoryNames[game.category]}</span>
                      <h4>{game.name[language]}</h4>
                      <p>{game.description[language]}</p>
                    </div>
                    <button className="card-action" type="button" onClick={() => openGame(game)} aria-label={t.chooseGame + ": " + game.name[language]}>
                      <span>{viewMode === "grid" ? "↗" : t.chooseGame}</span>
                    </button>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </section>
        {notice && <div className="notice" role="status">{notice}</div>}
      </main>
    );
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <header className="topbar">
        <button className="brand" type="button" onClick={() => { setPage("home"); setSelectedGame(null); }} aria-label="1ZainWonglao home">
          <span className="brand-mark">1Z</span>
          <span className="brand-copy"><strong>1ZainWonglao</strong><small>Your Party Games</small></span>
        </button>
        <nav className="topbar-actions" aria-label="Site preferences">
          <button className="nav-button" type="button" onClick={() => setPage("home")}>{t.home}</button>
          <button className="nav-button player-nav" type="button" onClick={() => setPage("players")}>👥 {t.players} <span>{players.length}</span></button>
          <label className="preference-control">
            <span>{t.theme}</span>
            <select value={theme} onChange={(event) => setTheme(event.target.value as Theme)} aria-label={t.theme}>
              {themes.map((item) => <option key={item} value={item}>{t.themeNames[item]}</option>)}
            </select>
          </label>
          <button className="language-button" type="button" onClick={() => setLanguage((current) => current === "th" ? "en" : "th")} aria-label={t.language}>
            {language.toUpperCase()}
          </button>
        </nav>
      </header>
      {pageContent}
      <MusicPlayer language={language} />
      <footer className="site-footer"><span>© 2026 1ZainWonglao</span><span>{t.footer}</span></footer>
    </div>
  );
}
