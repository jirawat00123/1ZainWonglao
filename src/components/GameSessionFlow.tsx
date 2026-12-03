import { useEffect, useMemo, useState } from "react";
import type { GameDefinition } from "../data/games";
import type { Player } from "../data/playerRepository";
import {
  advanceGameRun,
  createGameRun,
  finishGameRun,
  getCurrentTurn,
  getGameRunProgress,
  pauseGameRun,
  resumeGameRun,
  type GameParticipant,
  type GameTeam,
  type RuleAcknowledgementTopic
} from "../data/gameEngine";
import {
  DIFFICULTY_LEVELS,
  getCountUnitLabel,
  getDefaultAmount,
  getGameSetting,
  type DifficultyLevel,
  type PlayMode,
  type TeamSetupMode
} from "../data/gameSettings";
import {
  createNewPartySession,
  loadOrCreatePartySession,
  savePartySession,
  type PartySession
} from "../data/partySessionRepository";
import { GAMES } from "../data/games";
import GamePlayBoard from "./GamePlayBoard";
import RuleAcknowledgementModal from "./RuleAcknowledgementModal";
import { getAvailableCategories, type ContentCategoryId } from "../data/gameplayContent";

type Language = "th" | "en";
type SessionView = "loading" | "settings" | "resume" | "playing" | "paused" | "completed";

interface GameSessionFlowProps {
  game: GameDefinition;
  players: Player[];
  language: Language;
  onBack: () => void;
  onHome: () => void;
}

const copy = {
  th: {
    back: "กลับไปจัดการผู้เล่น",
    home: "กลับหน้าแรก",
    setupEyebrow: "STEP 02 · GAME SETUP",
    setupTitle: "ตั้งค่าเกม",
    setupDescription: "เลือกระดับความยากและจำนวนเนื้อหาที่ต้องการเล่นในวงนี้",
    difficulty: "ระดับความยาก",
    basic: "พื้นฐาน",
    medium: "ปานกลาง",
    high: "ท้าทาย",
    amount: "จำนวนที่ต้องการเล่น",
    minAmount: "ปรับเพิ่มได้ แต่ลดต่ำกว่าจำนวนขั้นต่ำที่คำนวณจากระดับและจำนวนหมวดไม่ได้",
    categories: "เลือกหมวดเนื้อหา (เลือกได้หลายหมวด)",
    categoryHint: "ระบบจะสุ่มคำถามปะปนจากทุกหมวดที่เลือก จำนวนขั้นต่ำ = จำนวนพื้นฐานของระดับ × จำนวนหมวด",
    playMode: "รูปแบบการเล่น",
    individual: "เล่นรายบุคคล",
    team: "เล่นเป็นทีม",
    teamSetup: "วิธีจัดทีม",
    random: "สุ่มทีมอัตโนมัติ",
    manual: "จัดทีมเอง",
    teamCount: "จำนวนทีม",
    chooseTeam: "เลือกทีม",
    teamName: (number: number) => `ทีม ${number}`,
    players: "ผู้เล่น",
    start: "เริ่ม Session เกม",
    newParty: "เริ่มวงใหม่",
    partySession: "Party Session",
    loading: "กำลังโหลด Session ที่บันทึกไว้...",
    loadError: "โหลด Session ไม่สำเร็จ ตรวจสอบการตั้งค่า Browser แล้วลองใหม่",
    saveError: "บันทึก Session ไม่สำเร็จ ข้อมูลล่าสุดอาจยังไม่ถูกเก็บไว้",
    tooFew: (count: number) => `เกมนี้ต้องมีผู้เล่นอย่างน้อย ${count} คน`,
    tooMany: (count: number) => `เกมนี้รองรับผู้เล่น ${count} คนพอดี`,
    teamMinimum: "การเล่นเป็นทีมต้องมีผู้เล่นอย่างน้อย 2 คน",
    emptyTeam: "ทุกทีมต้องมีสมาชิกอย่างน้อย 1 คน",
    resumeTitle: "พบเกมที่เล่นค้างไว้",
    resumeDescription: "มี Session ที่บันทึกไว้จากครั้งก่อน คุณสามารถเล่นต่อหรือเริ่มเกมใหม่ได้",
    continue: "เล่นต่อจากเดิม",
    replace: "ตั้งเกมใหม่แทน",
    playing: "กำลังเล่น",
    paused: "พักเกมชั่วคราว",
    round: "รอบ",
    turn: "ลำดับ",
    nextTurn: "ผู้เล่น/ทีมถัดไป",
    pause: "พักเกม",
    finish: "จบเกมก่อนกำหนด",
    resume: "เล่นต่อ",
    completeTitle: "จบ Session เกมแล้ว",
    completeDescription: "ระบบบันทึกสถานะเกมเรียบร้อย คุณสามารถกลับไปเลือกเกมอื่นได้",
    phasePreview: "เกมนี้จะได้รับกติกาและรูปแบบการเล่นจริงในชุดถัดไปของ Phase 3",
    frozenTeams: "ทีมถูกล็อกแล้วระหว่างเล่นเกม",
    storageSaved: "บันทึก Session ในอุปกรณ์นี้แล้ว",
    confirmReplace: "เกมที่เล่นค้างอยู่จะถูกแทนที่ด้วยเกมใหม่ ต้องการดำเนินการต่อหรือไม่?",
    confirmFinish: "ต้องการจบเกมนี้ก่อนกำหนดหรือไม่?",
    confirmNewParty: "เริ่มวงใหม่จะล้างเกมที่ค้างอยู่ คะแนน และประวัติเนื้อหาที่ใช้ใน Party Session ปัจจุบัน แต่ไม่ลบรายชื่อผู้เล่น ต้องการดำเนินการหรือไม่?",
    randomTeams: "สุ่มกระจายผู้เล่นให้แต่ละทีมใกล้เคียงกัน",
    sessionProgress: "ความคืบหน้า Session",
    gameTeam: "ทีม",
    gamePlayer: "ผู้เล่น"
  },
  en: {
    back: "Back to players",
    home: "Home",
    setupEyebrow: "STEP 02 · GAME SETUP",
    setupTitle: "Game settings",
    setupDescription: "Choose the difficulty and amount of content for this play session.",
    difficulty: "Difficulty",
    basic: "Basic",
    medium: "Medium",
    high: "High",
    amount: "Amount to play",
    minAmount: "You can increase this amount, but not below the minimum calculated from difficulty and selected categories.",
    categories: "Content categories (select multiple)",
    categoryHint: "Prompts are mixed randomly from all selected categories. Minimum amount = difficulty default × selected category count.",
    playMode: "Play mode",
    individual: "Individual",
    team: "Teams",
    teamSetup: "Team setup",
    random: "Random teams",
    manual: "Assign manually",
    teamCount: "Number of teams",
    chooseTeam: "Choose team",
    teamName: (number: number) => `Team ${number}`,
    players: "Players",
    start: "Start game session",
    newParty: "New party session",
    partySession: "Party Session",
    loading: "Loading your saved session...",
    loadError: "Could not load the session. Check browser storage and try again.",
    saveError: "Could not save the session. The latest state may not be stored.",
    tooFew: (count: number) => `This game needs at least ${count} players`,
    tooMany: (count: number) => `This game requires exactly ${count} players`,
    teamMinimum: "Team mode needs at least two players.",
    emptyTeam: "Every team must have at least one member.",
    resumeTitle: "A saved game was found",
    resumeDescription: "A previous game session is saved on this device. Continue it or replace it with a new game.",
    continue: "Continue saved game",
    replace: "Set up a new game",
    playing: "In progress",
    paused: "Game paused",
    round: "Round",
    turn: "Turn",
    nextTurn: "Next player/team",
    pause: "Pause",
    finish: "Finish early",
    resume: "Resume",
    completeTitle: "Game session completed",
    completeDescription: "The game state has been saved. You can return to the catalogue and choose another game.",
    phasePreview: "This game will receive its full rules and gameplay in a later Phase 3 batch.",
    frozenTeams: "Teams are locked for the duration of this game.",
    storageSaved: "Session saved on this device",
    confirmReplace: "The saved game will be replaced by a new game. Continue?",
    confirmFinish: "Finish this game before all rounds are complete?",
    confirmNewParty: "A new party clears the saved game, scores, and used-content history for the current Party Session, but keeps the player roster. Continue?",
    randomTeams: "Players are distributed as evenly as possible.",
    sessionProgress: "Session progress",
    gameTeam: "Team",
    gamePlayer: "Player"
  }
} as const;

function makeId(prefix: string): string {
  const value = typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
  return prefix + "-" + value;
}

function makeTeams(
  players: Player[],
  count: number,
  setupMode: TeamSetupMode,
  assignments: Record<string, number>,
  language: Language
): GameTeam[] {
  const safeCount = Math.max(2, Math.min(count, players.length));
  const members = Array.from({ length: safeCount }, () => [] as Player[]);

  if (setupMode === "random") {
    const shuffled = [...players];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    shuffled.forEach((player, index) => members[index % safeCount].push(player));
  } else {
    players.forEach((player, index) => {
      const rawTeam = assignments[player.id] ?? index % safeCount;
      const teamIndex = Math.max(0, Math.min(safeCount - 1, rawTeam));
      members[teamIndex].push(player);
    });
  }

  return members.map((teamPlayers, index) => ({
    id: makeId("team"),
    name: language === "th" ? `ทีม ${index + 1}` : `Team ${index + 1}`,
    memberIds: teamPlayers.map((player) => player.id),
    memberNames: teamPlayers.map((player) => player.name)
  }));
}

export default function GameSessionFlow({
  game,
  players,
  language,
  onBack,
  onHome
}: GameSessionFlowProps) {
  const t = copy[language];
  const gameSetting = getGameSetting(game.id);
  const availableContentCategories = getAvailableCategories(game.id);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("basic");
  const [selectedContentCategories, setSelectedContentCategories] = useState<ContentCategoryId[]>(() =>
    availableContentCategories.length > 0 ? [availableContentCategories[0].id] : []
  );
  const [amount, setAmount] = useState(() => getDefaultAmount(game.id, "basic"));
  const [playMode, setPlayMode] = useState<PlayMode>("individual");
  const [teamSetupMode, setTeamSetupMode] = useState<TeamSetupMode>("random");
  const [teamCount, setTeamCount] = useState(2);
  const [assignments, setAssignments] = useState<Record<string, number>>(() =>
    Object.fromEntries(players.map((player, index) => [player.id, index % 2]))
  );
  const [partySession, setPartySession] = useState<PartySession | null>(null);
  const [view, setView] = useState<SessionView>("loading");
  const [storageError, setStorageError] = useState(false);
  const [ruleModalOpen, setRuleModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    loadOrCreatePartySession()
      .then((session) => {
        if (!active) return;
        setPartySession(session);
        setView(
          session.currentGame && session.currentGame.status !== "completed"
            ? "resume"
            : "settings"
        );
      })
      .catch(() => {
        if (!active) return;
        setStorageError(true);
        setView("settings");
      });
    return () => { active = false; };
  }, []);

  const baseMinimumAmount = gameSetting.defaultAmount[difficulty];
  const minimumAmount = baseMinimumAmount * Math.max(1, selectedContentCategories.length);
  const activeRun = partySession?.currentGame ?? null;
  const activeGameDefinition = activeRun ? GAMES.find((item) => item.id === activeRun.gameId) ?? game : game;
  const currentTurn = activeRun ? getCurrentTurn(activeRun) : null;
  const progress = activeRun ? getGameRunProgress(activeRun) : 0;
  const expectedPlayerCount = players.length >= gameSetting.minPlayers
    && (gameSetting.maxPlayers === undefined || players.length <= gameSetting.maxPlayers);
  const availableTeamCount = Math.max(2, Math.min(teamCount, players.length));
  const teamsPreview = useMemo(
    () => playMode === "team"
      ? makeTeams(players, availableTeamCount, teamSetupMode, assignments, language)
      : [],
    [players, availableTeamCount, playMode, teamSetupMode, assignments, language]
  );
  const teamSetupValid = playMode !== "team"
    || (gameSetting.supportsTeams
      && players.length >= 2
      && teamsPreview.every((team) => team.memberIds.length > 0));

  async function commitSession(next: PartySession): Promise<boolean> {
    const updated = { ...next, updatedAt: new Date().toISOString() };
    try {
      await savePartySession(updated);
      setPartySession(updated);
      setStorageError(false);
      return true;
    } catch {
      setStorageError(true);
      return false;
    }
  }

  async function startGame() {
    if (!partySession) return;
    if (players.length < gameSetting.minPlayers) return;
    if (gameSetting.maxPlayers !== undefined && players.length !== gameSetting.maxPlayers) return;
    if (!teamSetupValid) return;
    if (activeRun && activeRun.status !== "completed"
      && !window.confirm(t.confirmReplace)) return;
    setRuleModalOpen(true);
  }

  async function startGameAfterAcknowledgement(
    acknowledgements: Record<string, RuleAcknowledgementTopic[]>
  ) {
    if (!partySession) return;
    const participants: GameParticipant[] = players.map(({ id, name }) => ({ id, name }));
    const teams = playMode === "team" ? teamsPreview : [];
    const nextRun = {
      ...createGameRun({
        gameId: game.id,
        difficulty,
        amount: Math.max(minimumAmount, Math.floor(amount)),
        unit: gameSetting.unit,
        playMode,
        teamSetupMode: playMode === "team" ? teamSetupMode : null,
        participants,
        teams,
        ruleAcknowledgements: acknowledgements
      }),
      gameplay: availableContentCategories.length > 0
        ? { contentCategories: selectedContentCategories, currentContentId: null, currentContent: null, currentVoterIndex: 0, votes: {}, revealed: false }
        : game.id === "random-wheel"
          ? { currentTargetId: null }
          : undefined
    };
    const saved = await commitSession({ ...partySession, currentGame: nextRun });
    if (saved) {
      setRuleModalOpen(false);
      setView("playing");
    }
  }

  async function continueSavedGame() {
    if (!partySession?.currentGame) return;
    const resumed = resumeGameRun(partySession.currentGame);
    const saved = await commitSession({ ...partySession, currentGame: resumed });
    if (saved) setView("playing");
  }

  async function pauseGame() {
    if (!partySession?.currentGame) return;
    const paused = pauseGameRun(partySession.currentGame);
    const saved = await commitSession({ ...partySession, currentGame: paused });
    if (saved) setView("paused");
  }

  async function advanceTurn() {
    if (!partySession?.currentGame) return;
    const advanced = advanceGameRun(partySession.currentGame);
    const saved = await commitSession({ ...partySession, currentGame: advanced });
    if (saved && advanced.status === "completed") setView("completed");
  }

  async function finishEarly() {
    if (!partySession?.currentGame || !window.confirm(t.confirmFinish)) return;
    const completed = finishGameRun(partySession.currentGame);
    const saved = await commitSession({ ...partySession, currentGame: completed });
    if (saved) setView("completed");
  }

  async function beginNewParty() {
    if (!window.confirm(t.confirmNewParty)) return;
    try {
      const next = await createNewPartySession();
      setPartySession(next);
      setStorageError(false);
      setView("settings");
    } catch {
      setStorageError(true);
    }
  }

  async function returnToPlayers() {
    if (activeRun?.status === "playing") {
      const paused = pauseGameRun(activeRun);
      await commitSession({ ...partySession!, currentGame: paused });
    }
    onBack();
  }

  async function returnHome() {
    if (activeRun?.status === "playing") {
      const paused = pauseGameRun(activeRun);
      await commitSession({ ...partySession!, currentGame: paused });
    }
    onHome();
  }

  const difficultyNames: Record<DifficultyLevel, string> = {
    basic: t.basic,
    medium: t.medium,
    high: t.high
  };

  if (view === "loading") {
    return <main className="page-content setup-page"><div className="session-panel">{t.loading}</div></main>;
  }

  if (view === "resume" && activeRun) {
    const savedGame = GAMES.find((item) => item.id === activeRun.gameId);
    return (
      <main className="page-content setup-page session-page">
        <div className="session-top-actions">
          <button className="back-link" type="button" onClick={returnHome}>← {t.home}</button>
          <button className="button secondary" type="button" onClick={beginNewParty}>{t.newParty}</button>
        </div>
        <section className="session-panel">
          <div className="eyebrow">{t.partySession}</div>
          <h1>{t.resumeTitle}</h1>
          <p>{t.resumeDescription}</p>
          <div className="saved-session-summary">
            <strong>{savedGame?.name[language] ?? activeRun.gameId}</strong>
            <span>{difficultyNames[activeRun.difficulty]} · {activeRun.amount} {getCountUnitLabel(activeRun.unit, language)}</span>
            <span>{getCountUnitLabel(activeRun.unit, language)} {activeRun.currentRound}/{activeRun.totalRounds}</span>
            <span>{activeRun.status === "paused" ? t.paused : t.playing}</span>
          </div>
          <div className="session-actions">
            <button className="button primary" type="button" onClick={continueSavedGame}>{t.continue}</button>
            <button className="button secondary" type="button" onClick={() => setView("settings")}>{t.replace}</button>
          </div>
          <button className="session-link" type="button" onClick={returnToPlayers}>{t.back}</button>
        </section>
      </main>
    );
  }

  if (view === "playing" && activeRun) {
    if (["random-wheel", "never-have-i-ever", "most-likely-to", "truth-or-dare", "quiz"].includes(activeRun.gameId)) {
      return (
        <GamePlayBoard
          run={activeRun}
          session={partySession!}
          language={language}
          persistSession={commitSession}
          onPause={pauseGame}
          onFinish={finishEarly}
          onHome={returnHome}
          onComplete={() => setView("completed")}
        />
      );
    }
    return (
      <main className="page-content setup-page session-page">
        <div className="session-top-actions">
          <span className="session-status"><span className="status-dot"/> {t.playing}</span>
          <button className="button secondary" type="button" onClick={returnHome}>{t.home}</button>
        </div>
        <section className="session-panel game-run-panel">
          <div className="eyebrow">{activeGameDefinition.name[language]}</div>
          <h1>{getCountUnitLabel(activeRun.unit, language)} {activeRun.currentRound} <span className="muted-inline">/ {activeRun.totalRounds}</span></h1>
          <p>{t.phasePreview}</p>
          <div className="session-progress-label"><span>{t.sessionProgress}</span><strong>{progress}%</strong></div>
          <div className="session-progress"><span style={{ width: `${progress}%` }}/></div>
          <div className="current-turn-card">
            <div className="eyebrow">{t.turn} {activeRun.currentTurnIndex + 1} / {activeRun.turnOrder.length}</div>
            <strong>{currentTurn?.name ?? "—"}</strong>
            <span>{currentTurn?.kind === "team" ? t.gameTeam : t.gamePlayer}</span>
            {currentTurn?.kind === "team" && <small>{currentTurn.memberNames.join(" · ")}</small>}
          </div>
          {activeRun.playMode === "team" && (
            <div className="locked-team-list">
              <strong>{t.frozenTeams}</strong>
              <div className="team-chip-list">
                {activeRun.teams.map((team) => (
                  <span className="team-chip" key={team.id}>
                    <b>{team.name}</b> · {team.memberNames.join(", ")}
                  </span>
                ))}
              </div>
            </div>
          )}
          <div className="session-actions">
            <button className="button secondary" type="button" onClick={pauseGame}>{t.pause}</button>
            <button className="button primary" type="button" onClick={advanceTurn}>{t.nextTurn} →</button>
          </div>
          <button className="session-link danger-link" type="button" onClick={finishEarly}>{t.finish}</button>
        </section>
      </main>
    );
  }

  if ((view === "paused" || view === "completed") && activeRun) {
    const isCompleted = view === "completed";
    return (
      <main className="page-content setup-page session-page">
        <div className="session-top-actions">
          <span className="session-status"><span className={isCompleted ? "status-dot done" : "status-dot paused"}/> {isCompleted ? t.completeTitle : t.paused}</span>
          <button className="button secondary" type="button" onClick={returnHome}>{t.home}</button>
        </div>
        <section className="session-panel">
          <div className="eyebrow">{activeGameDefinition.name[language]}</div>
          <h1>{isCompleted ? t.completeTitle : t.paused}</h1>
          <p>{isCompleted ? t.completeDescription : t.resumeDescription}</p>
          <div className="saved-session-summary">
            <strong>{getCountUnitLabel(activeRun.unit, language)} {activeRun.currentRound}/{activeRun.totalRounds}</strong>
            <span>{activeRun.amount} {getCountUnitLabel(activeRun.unit, language)}</span>
            <span>{progress}%</span>
          </div>
          {isCompleted && activeRun.gameId === "quiz" && (
            <div className="quiz-final-scores">
              <h2>{language === "th" ? "คะแนนรวม" : "Final scores"}</h2>
              {[...activeRun.turnOrder]
                .sort((a, b) => (activeRun.gameplay?.quizScores?.[b.id] ?? 0) - (activeRun.gameplay?.quizScores?.[a.id] ?? 0))
                .map((turn) => (
                  <div className="vote-result-row" key={turn.id}>
                    <span>{turn.name}</span>
                    <strong>{activeRun.gameplay?.quizScores?.[turn.id] ?? 0} {language === "th" ? "คะแนน" : "points"}</strong>
                  </div>
                ))}
            </div>
          )}

          {isCompleted && activeRun.rules && (
            <div className="game-rule-final-summary">
              <h2>{language === "th" ? "สรุปกติกาและผลการเล่น" : "Rules and play summary"}</h2>
              <div className="game-rule-summary-totals">
                <span>{language === "th" ? "ภารกิจสำเร็จ" : "Completed"} <b>{activeRun.rules.completionEvents?.length ?? 0}</b></span>
                <span>{language === "th" ? "ข้าม" : "Skips"} <b>{activeRun.rules.skipEvents?.length ?? 0}</b></span>
                <span>{language === "th" ? "บทลงโทษ" : "Penalties"} <b>{activeRun.rules.punishmentEvents?.length ?? 0}</b></span>
                <span>Safety Stop <b>{activeRun.rules.safetyStopEvents?.length ?? 0}</b></span>
                <span>{language === "th" ? "ภารกิจไม่เหมาะสม" : "Unsuitable rerolls"} <b>{activeRun.rules.unsuitableTaskEvents?.length ?? 0}</b></span>
                <span>{language === "th" ? "คะแนนที่ถูกหัก" : "Points deducted"} <b>{activeRun.rules.skipEvents?.reduce((sum, event) => sum + Math.max(0, -event.pointsDelta), 0) ?? 0}</b></span>
              </div>
              {activeRun.gameId !== "quiz" && (
                <div className="quiz-final-scores">
                  <h3>{language === "th" ? "คะแนนกติกาภายในเกม" : "In-game rule scores"}</h3>
                  {[...activeRun.turnOrder]
                    .sort((a, b) => (activeRun.rules?.scores?.[b.id] ?? 0) - (activeRun.rules?.scores?.[a.id] ?? 0))
                    .map((turn) => (
                      <div className="vote-result-row" key={turn.id}>
                        <span>{turn.name}</span>
                        <strong>{activeRun.rules?.scores?.[turn.id] ?? 0} {language === "th" ? "คะแนน" : "points"}</strong>
                      </div>
                    ))}
                </div>
              )}
              <div className="game-rule-summary-details">
                {activeRun.turnOrder.map((turn) => {
                  const skipped = activeRun.rules?.skipEvents?.filter((event) => event.actorId === turn.id).length ?? 0;
                  const punished = activeRun.rules?.punishmentEvents?.filter((event) => event.actorId === turn.id).length ?? 0;
                  const safetyStops = activeRun.rules?.safetyStopEvents?.filter((event) => event.actorId === turn.id).length ?? 0;
                  return (
                    <div className="vote-result-row" key={turn.id}>
                      <span>{turn.name}</span>
                      <small>{language === "th" ? `ข้าม ${skipped} · บทลงโทษ ${punished} · Safety Stop ${safetyStops}` : `Skips ${skipped} · Penalties ${punished} · Safety Stops ${safetyStops}`}</small>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          <div className="session-actions">
            {isCompleted
              ? <button className="button primary" type="button" onClick={returnHome}>{t.home}</button>
              : <button className="button primary" type="button" onClick={continueSavedGame}>{t.resume}</button>}
            <button className="button secondary" type="button" onClick={beginNewParty}>{t.newParty}</button>
          </div>
        </section>
      </main>
    );
  }

  const playerCountMessage = players.length < gameSetting.minPlayers
    ? t.tooFew(gameSetting.minPlayers)
    : gameSetting.maxPlayers !== undefined && players.length > gameSetting.maxPlayers
      ? t.tooMany(gameSetting.maxPlayers)
      : "";
  const teamValidationMessage = playMode === "team" && players.length < 2
    ? t.teamMinimum
    : playMode === "team" && !teamSetupValid
      ? t.emptyTeam
      : "";
  const amountValue = Math.max(minimumAmount, Number.isFinite(amount) ? Math.floor(amount) : minimumAmount);

  return (
    <main className="page-content setup-page session-page">
      <div className="session-top-actions">
        <button className="back-link" type="button" onClick={onBack}>← {t.back}</button>
        <button className="button secondary" type="button" onClick={beginNewParty}>{t.newParty}</button>
      </div>
      <section className="selected-game-panel">
        <span className={"game-mark tone-" + game.accent}>{game.emoji}</span>
        <div className="selected-game-copy">
          <div className="eyebrow">{t.setupEyebrow}</div>
          <h1>{game.name[language]}</h1>
          <p>{game.description[language]}</p>
        </div>
      </section>
      <section className="session-panel">
        <div className="section-heading session-heading">
          <div>
            <div className="eyebrow">{t.partySession}</div>
            <h2>{t.setupTitle}</h2>
            <p>{t.setupDescription}</p>
          </div>
          <span className="player-count-badge">👥 {players.length} {t.players}</span>
        </div>

        <div className="session-form-grid">
          <label className="session-field">
            <span>{t.difficulty}</span>
            <select
              value={difficulty}
              onChange={(event) => {
                const next = event.target.value as DifficultyLevel;
                setDifficulty(next);
                setAmount(getDefaultAmount(game.id, next) * Math.max(1, selectedContentCategories.length));
              }}
            >
              {DIFFICULTY_LEVELS.map((level) => (
                <option key={level} value={level}>{difficultyNames[level]}</option>
              ))}
            </select>
          </label>
          <label className="session-field">
            <span>{t.amount}</span>
            <input
              type="number"
              min={minimumAmount}
              step="1"
              value={amountValue}
              onChange={(event) => {
                const next = Number(event.target.value);
                setAmount(Number.isFinite(next) ? Math.max(minimumAmount, Math.floor(next)) : minimumAmount);
              }}
            />
            <small>{t.minAmount} · {minimumAmount} {getCountUnitLabel(gameSetting.unit, language)}</small>
          </label>
        </div>

        {availableContentCategories.length > 0 && (
          <div className="session-field content-category-field">
            <span>{t.categories}</span>
            <div className="content-category-options">
              {availableContentCategories.map((item) => {
                const selected = selectedContentCategories.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={selected ? "content-category-option selected" : "content-category-option"}
                    aria-pressed={selected}
                    onClick={() => {
                      const next = selected
                        ? selectedContentCategories.filter((category) => category !== item.id)
                        : [...selectedContentCategories, item.id];
                      if (next.length === 0) return;
                      const oldMinimum = baseMinimumAmount * Math.max(1, selectedContentCategories.length);
                      const extraAmount = Math.max(0, amount - oldMinimum);
                      setSelectedContentCategories(next);
                      setAmount(baseMinimumAmount * next.length + extraAmount);
                    }}
                  >
                    <span aria-hidden="true">{selected ? "✓" : "+"}</span>
                    {item.label[language]}
                  </button>
                );
              })}
            </div>
            <small>{t.categoryHint}</small>
          </div>
        )}

        {gameSetting.supportsTeams && (
          <div className="team-settings">
            <label className="session-field">
              <span>{t.playMode}</span>
              <select value={playMode} onChange={(event) => setPlayMode(event.target.value as PlayMode)}>
                <option value="individual">{t.individual}</option>
                <option value="team">{t.team}</option>
              </select>
            </label>
            {playMode === "team" && (
              <>
                <div className="session-form-grid">
                  <label className="session-field">
                    <span>{t.teamSetup}</span>
                    <select value={teamSetupMode} onChange={(event) => setTeamSetupMode(event.target.value as TeamSetupMode)}>
                      <option value="random">{t.random}</option>
                      <option value="manual">{t.manual}</option>
                    </select>
                  </label>
                  <label className="session-field">
                    <span>{t.teamCount}</span>
                    <input
                      type="number"
                      min="2"
                      max={players.length}
                      step="1"
                      value={availableTeamCount}
                      onChange={(event) => {
                        const next = Number(event.target.value);
                        if (Number.isSafeInteger(next)) {
                          const safeCount = Math.max(2, Math.min(players.length, next));
                          setTeamCount(safeCount);
                          setAssignments((current) => Object.fromEntries(
                            Object.entries(current).map(([playerId, teamIndex]) => [
                              playerId,
                              Math.min(teamIndex, safeCount - 1)
                            ])
                          ));
                        }
                      }}
                    />
                  </label>
                </div>
                {teamSetupMode === "random"
                  ? <p className="session-help">{t.randomTeams}</p>
                  : (
                    <div className="manual-team-list">
                      {players.map((player, index) => (
                        <label className="manual-team-row" key={player.id}>
                          <span>{player.name || `${t.players} ${index + 1}`}</span>
                          <select
                            value={assignments[player.id] ?? index % availableTeamCount}
                            onChange={(event) => setAssignments((current) => ({
                              ...current,
                              [player.id]: Number(event.target.value)
                            }))}
                          >
                            {Array.from({ length: availableTeamCount }, (_, teamIndex) => (
                              <option key={teamIndex} value={teamIndex}>{t.teamName(teamIndex + 1)}</option>
                            ))}
                          </select>
                        </label>
                      ))}
                    </div>
                  )}
                {teamsPreview.length > 0 && (
                  <div className="team-chip-list">
                    {teamsPreview.map((team) => (
                      <span className="team-chip" key={team.id}>
                        <b>{team.name}</b> · {team.memberNames.length > 0 ? team.memberNames.join(", ") : "—"}
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {playerCountMessage && <p className="session-validation" role="alert">{playerCountMessage}</p>}
        {teamValidationMessage && <p className="session-validation" role="alert">{teamValidationMessage}</p>}
        {storageError && <p className="session-validation" role="alert">{view === "settings" ? t.saveError : t.loadError}</p>}
        <div className="session-actions">
          <button className="button secondary" type="button" onClick={onBack}>{t.back}</button>
          <button
            className="button primary"
            type="button"
            disabled={!partySession || !expectedPlayerCount || !teamSetupValid}
            onClick={startGame}
          >
            {t.start} →
          </button>
        </div>
        <p className="session-help">{t.phasePreview}</p>
        {partySession && <p className="session-storage-note">✓ {t.storageSaved}</p>}
      </section>
      {ruleModalOpen && (
        <RuleAcknowledgementModal
          game={game}
          difficulty={difficulty}
          categories={selectedContentCategories}
          participants={players.map(({ id, name }) => ({ id, name }))}
          language={language}
          onComplete={startGameAfterAcknowledgement}
          onCancel={() => setRuleModalOpen(false)}
        />
      )}
    </main>
  );
}
