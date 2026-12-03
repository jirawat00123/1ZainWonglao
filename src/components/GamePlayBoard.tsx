import { useEffect, useMemo, useState } from "react";
import { finishGameRun, type GameRun } from "../data/gameEngine";
import { pickNextPrompt, pickNextWheelPlayer } from "../data/gameplayRuntime";
import type { PartySession } from "../data/partySessionRepository";
import { CONTENT_CATEGORIES, GAME_CONTENT, type ContentCategoryId } from "../data/gameplayContent";
import { GAMES } from "../data/games";
import type { DifficultyLevel, } from "../data/gameSettings";
import {
  applyPendingDifficultyAtRoundStart,
  applySkip,
  getRandomPunishment,
  getSkipStatus,
  recordMissionCompletion,
  recordPunishment,
  recordSafetyStop,
  recordUnsuitableTask,
  requestDifficultyChange
} from "../data/gameRules";
import { createEmptyGameRulesState } from "../data/gameRules";
import RuleAcknowledgementModal from "./RuleAcknowledgementModal";

interface GamePlayBoardProps {
  run: GameRun;
  session: PartySession;
  language: "th" | "en";
  persistSession: (next: PartySession) => Promise<boolean>;
  onPause: () => void;
  onFinish: () => void;
  onHome: () => void;
  onComplete: () => void;
}

const copy = {
  th: {
    playing: "กำลังเล่น", round: "รอบ", question: "ข้อ", next: "ข้อต่อไป", pause: "พักเกม", finish: "จบเกมก่อนกำหนด",
    selectedPlayer: "ผู้เล่นที่ถูกสุ่มได้", wheelHint: "ระบบจะไม่สุ่มคนเดิมซ้ำจนกว่าผู้เล่นทุกคนจะถูกเลือกครบ",
    promptHint: "อ่านข้อความให้ทุกคนฟัง แล้วกดปุ่มเพื่อไปข้อต่อไป",
    nextPrompt: "เปิดข้อความถัดไป", voteInstruction: "ส่งอุปกรณ์ให้ผู้เล่นที่แสดงอยู่ แล้วเลือกคนที่คิดว่าตรงกับคำถามมากที่สุด",
    voter: "ตาของผู้โหวต", waitingReveal: "ทุกคนโหวตครบแล้ว แสดงผลคะแนนของแต่ละคนด้านล่าง",
    results: "ผลโหวต", votes: "คะแนน", winner: "ได้รับคะแนนโหวตสูงสุด", tie: "คะแนนเสมอกัน",
    nextQuestion: "ไปคำถามถัดไป", noContent: "หมวดนี้ยังไม่มีเนื้อหาในชุดเริ่มต้น",
    home: "หน้าแรก", categories: { general: "ทั่วไป", friends: "เพื่อน", love: "ความรัก", humor: "สายฮา", secrets: "ความลับ", science: "วิทยาศาสตร์", history: "ประวัติศาสตร์", geography: "ภูมิศาสตร์", technology: "เทคโนโลยี", entertainment: "บันเทิง" },
    truth: "จริง (Truth)", dare: "กล้า (Dare)", chooseTruthDare: "เลือกคำท้าสำหรับผู้เล่นคนนี้", currentPlayer: "ผู้เล่นที่ถึงตา", truthHint: "ตอบตามความสมัครใจ สามารถขอผ่านได้", dareHint: "ทำภารกิจอย่างปลอดภัยและตามความสมัครใจ", done: "เรียบร้อย ไปคนถัดไป", skip: "ขอผ่าน",
    quizTurn: "ตาของ", score: "คะแนน", correct: "ถูกต้อง!", incorrect: "ยังไม่ถูก", correctAnswer: "คำตอบที่ถูกต้อง", yourAnswer: "คำตอบของคุณ", explanation: "คำอธิบาย", submitAnswer: "เลือกคำตอบหนึ่งข้อ", continue: "ข้อต่อไป",
    team: "ทีม", player: "ผู้เล่น"
  },
  en: {
    playing: "In progress", round: "Round", question: "Question", next: "Next", pause: "Pause", finish: "Finish early",
    selectedPlayer: "Selected player", wheelHint: "A player will not be selected again until everyone has had a turn.",
    promptHint: "Read the prompt to the group, then move to the next one.",
    nextPrompt: "Next prompt", voteInstruction: "Pass the device to the displayed voter and select who best fits the prompt.",
    voter: "Current voter", waitingReveal: "Everyone has voted. The results are now shown below.",
    results: "Voting results", votes: "votes", winner: "Top-voted", tie: "Tie",
    nextQuestion: "Next question", noContent: "This category has no starter content yet.",
    home: "Home", categories: { general: "General", friends: "Friends", love: "Love", humor: "Humor", secrets: "Secrets", science: "Science", history: "History", geography: "Geography", technology: "Technology", entertainment: "Entertainment" },
    truth: "Truth", dare: "Dare", chooseTruthDare: "Choose a prompt type for this turn", currentPlayer: "Current player", truthHint: "Answer only if you feel comfortable. You may skip.", dareHint: "Keep the challenge safe and voluntary.", done: "Done — next player", skip: "Skip",
    quizTurn: "Up next", score: "Points", correct: "Correct!", incorrect: "Not quite", correctAnswer: "Correct answer", yourAnswer: "Your answer", explanation: "Explanation", submitAnswer: "Choose one answer", continue: "Next question",
    team: "Team", player: "Player"
  }
} as const;

export default function GamePlayBoard({
  run, session, language, persistSession, onPause, onFinish, onHome, onComplete
}: GamePlayBoardProps) {
  const t = copy[language];
  const [requestedDifficulty, setRequestedDifficulty] = useState<DifficultyLevel | null>(null);
  const [difficultyModalOpen, setDifficultyModalOpen] = useState(false);
  const [ruleActionError, setRuleActionError] = useState("");
  const gameplay = run.gameplay ?? {};
  const wheelEntries = run.playMode === "team"
    ? run.teams.map((team) => ({ id: team.id, name: team.name }))
    : run.participants;
  const selectedCategories = useMemo<ContentCategoryId[]>(
    () => gameplay.contentCategories?.length
      ? gameplay.contentCategories as ContentCategoryId[]
      : gameplay.contentCategory ? [gameplay.contentCategory as ContentCategoryId] : ["general"],
    [gameplay.contentCategories, gameplay.contentCategory]
  );
  const activeTurn = run.turnOrder[run.currentTurnIndex] ?? run.turnOrder[0];
  const currentPromptCategory = gameplay.currentSpecialTask?.category
    ?? GAME_CONTENT.find((item) => item.id === gameplay.currentContentId)?.category;
  const categoryLabel = currentPromptCategory
    ? CONTENT_CATEGORIES.find((item) => item.id === currentPromptCategory)?.label[language] ?? currentPromptCategory
    : selectedCategories.map((category) => CONTENT_CATEGORIES.find((item) => item.id === category)?.label[language] ?? category).join(" · ");
  const currentPlayer = wheelEntries.find((player) => player.id === gameplay.currentTargetId);
  const currentTeam = run.teams.find((team) => team.id === gameplay.currentTargetId);
  const currentVoter = run.participants[gameplay.currentVoterIndex ?? 0];
  const voteResults = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.values(gameplay.votes ?? {}).forEach((targetId) => { counts[targetId] = (counts[targetId] ?? 0) + 1; });
    const maxVotes = Math.max(0, ...Object.values(counts));
    return { counts, winners: run.participants.filter((player) => counts[player.id] === maxVotes && maxVotes > 0) };
  }, [gameplay.votes, run.participants]);

  async function persistRun(nextRun: GameRun, usedContentIds = session.usedContentIds): Promise<boolean> {
    return persistSession({ ...session, currentGame: nextRun, usedContentIds });
  }

  useEffect(() => {
    if (run.gameId === "random-wheel" && !gameplay.currentTargetId) {
      const selection = pickNextWheelPlayer(wheelEntries, session, run.playMode === "team" ? "random-wheel:teams" : "random-wheel:players");
      if (!selection) return;
      void persistRun({ ...run, gameplay: { ...gameplay, currentTargetId: selection.player.id } }, selection.usedContentIds);
      return;
    }
    if (
      (run.gameId === "never-have-i-ever" || run.gameId === "most-likely-to" || run.gameId === "quiz")
      && !gameplay.currentContentId
    ) {
      const selection = pickNextPrompt(run.gameId, selectedCategories, run.difficulty, session);
      if (!selection) return;
      void persistRun({
        ...run,
        gameplay: {
          ...gameplay,
          contentCategories: selectedCategories,
          currentContentId: selection.item.id,
          currentContent: selection.item.text,
          currentOptions: selection.item.options ?? null,
          correctOptionIndex: selection.item.correctOptionIndex ?? null,
          currentExplanation: selection.item.explanation ?? null,
          selectedOptionIndex: null,
          answerRevealed: false,
          currentVoterIndex: 0,
          votes: {},
          revealed: false
        }
      }, selection.usedContentIds);
    }
  }, [run.id, run.gameId, run.currentRound, gameplay.currentTargetId, gameplay.currentContentId, selectedCategories]);

  async function completeOrAdvance(nextRun: GameRun, used = session.usedContentIds) {
    const saved = await persistRun(nextRun, used);
    if (saved && nextRun.status === "completed") onComplete();
  }

  async function nextWheelRound(baseRun: GameRun = run) {
    if (baseRun.currentRound >= baseRun.totalRounds) { await completeOrAdvance(finishGameRun(baseRun)); return; }
    const selection = pickNextWheelPlayer(wheelEntries, session, baseRun.playMode === "team" ? "random-wheel:teams" : "random-wheel:players");
    if (!selection) return;
    const progressed = applyPendingDifficultyAtRoundStart({
      ...baseRun,
      currentRound: baseRun.currentRound + 1,
      currentTurnIndex: 0,
      updatedAt: new Date().toISOString(),
      gameplay: { ...(baseRun.gameplay ?? {}), currentTargetId: selection.player.id, currentSpecialTask: null }
    });
    await completeOrAdvance(progressed, selection.usedContentIds);
  }

  async function nextPrompt(baseRun: GameRun = run) {
    if (baseRun.currentRound >= baseRun.totalRounds) { await completeOrAdvance(finishGameRun(baseRun)); return; }
    const selection = pickNextPrompt(baseRun.gameId, selectedCategories, baseRun.difficulty, session);
    if (!selection) return;
    const progressed = applyPendingDifficultyAtRoundStart({
      ...baseRun,
      currentRound: baseRun.currentRound + 1,
      currentTurnIndex: baseRun.gameId === "never-have-i-ever"
        ? (baseRun.currentTurnIndex + 1) % baseRun.turnOrder.length
        : 0,
      updatedAt: new Date().toISOString(),
      gameplay: {
        ...(baseRun.gameplay ?? {}),
        currentContentId: selection.item.id,
        currentContent: selection.item.text,
        currentOptions: selection.item.options ?? null,
        correctOptionIndex: selection.item.correctOptionIndex ?? null,
        currentExplanation: selection.item.explanation ?? null,
        selectedOptionIndex: null,
        answerRevealed: false,
        currentVoterIndex: 0,
        votes: {},
        revealed: false,
        currentSpecialTask: null
      }
    });
    await completeOrAdvance(progressed, selection.usedContentIds);
  }

  async function submitVote(targetId: string) {
    if (!currentVoter || gameplay.revealed) return;
    const votes = { ...(gameplay.votes ?? {}), [currentVoter.id]: targetId };
    const nextIndex = (gameplay.currentVoterIndex ?? 0) + 1;
    const revealed = nextIndex >= run.participants.length;
    const winners = run.participants.filter((player) => {
      const count = Object.values(votes).filter((id) => id === player.id).length;
      const max = Math.max(0, ...run.participants.map((candidate) => Object.values(votes).filter((id) => id === candidate.id).length));
      return revealed && max > 0 && count === max;
    });
    const followUp = revealed
      ? getRandomPunishment("most-likely-to", run.difficulty, selectedCategories, session.usedContentIds)
      : null;
    await persistRun({
      ...run,
      updatedAt: new Date().toISOString(),
      gameplay: {
        ...gameplay,
        votes,
        currentVoterIndex: nextIndex,
        revealed,
        currentTargetId: winners.length > 0 ? winners[Math.floor(Math.random() * winners.length)].id : null,
        currentSpecialTask: followUp
          ? { ...followUp, kind: "follow-up" }
          : null
      }
    }, followUp?.usedContentIds ?? session.usedContentIds);
  }

  async function chooseTruthDare(promptType: "truth" | "dare") {
    if (gameplay.currentContentId) return;
    const selection = pickNextPrompt("truth-or-dare", selectedCategories, run.difficulty, session, promptType);
    if (!selection) return;
    await persistRun({
      ...run, updatedAt: new Date().toISOString(),
      gameplay: { ...gameplay, contentCategories: selectedCategories, promptType, currentContentId: selection.item.id, currentContent: selection.item.text }
    }, selection.usedContentIds);
  }

  async function nextTruthDareRound(baseRun: GameRun = run) {
    if (baseRun.currentRound >= baseRun.totalRounds) { await completeOrAdvance(finishGameRun(baseRun)); return; }
    const progressed = applyPendingDifficultyAtRoundStart({
      ...baseRun,
      currentRound: baseRun.currentRound + 1,
      currentTurnIndex: (baseRun.currentTurnIndex + 1) % baseRun.turnOrder.length,
      updatedAt: new Date().toISOString(),
      gameplay: { ...(baseRun.gameplay ?? {}), promptType: undefined, currentContentId: null, currentContent: null, currentSpecialTask: null }
    });
    await completeOrAdvance(progressed);
  }

  async function answerQuiz(optionIndex: number) {
    if (gameplay.answerRevealed || !gameplay.currentContentId) return;
    const isCorrect = optionIndex === gameplay.correctOptionIndex;
    const scores = { ...(gameplay.quizScores ?? {}) };
    if (isCorrect && activeTurn) scores[activeTurn.id] = (scores[activeTurn.id] ?? 0) + 1;
    await persistRun({
      ...run, updatedAt: new Date().toISOString(),
      gameplay: { ...gameplay, selectedOptionIndex: optionIndex, answerRevealed: true, quizScores: scores }
    });
  }

  async function nextQuizQuestion(baseRun: GameRun = run) {
    if (baseRun.currentRound >= baseRun.totalRounds) { await completeOrAdvance(finishGameRun(baseRun)); return; }
    const selection = pickNextPrompt("quiz", selectedCategories, baseRun.difficulty, session);
    if (!selection) return;
    const progressed = applyPendingDifficultyAtRoundStart({
      ...baseRun,
      currentRound: baseRun.currentRound + 1,
      currentTurnIndex: (baseRun.currentTurnIndex + 1) % baseRun.turnOrder.length,
      updatedAt: new Date().toISOString(),
      gameplay: {
        ...(baseRun.gameplay ?? {}),
        currentContentId: selection.item.id,
        currentContent: selection.item.text,
        currentOptions: selection.item.options ?? null,
        correctOptionIndex: selection.item.correctOptionIndex ?? null,
        currentExplanation: selection.item.explanation ?? null,
        selectedOptionIndex: null,
        answerRevealed: false,
        currentSpecialTask: null
      }
    });
    await completeOrAdvance(progressed, selection.usedContentIds);
  }

  async function rerollCurrentContent(baseRun: GameRun) {
    if (baseRun.gameId === "random-wheel") {
      const selection = pickNextWheelPlayer(wheelEntries, session, baseRun.playMode === "team" ? "random-wheel:teams" : "random-wheel:players");
      if (!selection) return;
      const next = {
        ...baseRun,
        gameplay: { ...(baseRun.gameplay ?? {}), currentTargetId: selection.player.id, currentSpecialTask: null },
        updatedAt: new Date().toISOString()
      };
      await persistRun(next, selection.usedContentIds);
      return;
    }

    if (baseRun.gameId === "most-likely-to" && baseRun.gameplay?.currentSpecialTask) {
      const replacement = getRandomPunishment("most-likely-to", baseRun.difficulty, selectedCategories, session.usedContentIds);
      if (!replacement) return;
      const next = {
        ...baseRun,
        gameplay: { ...(baseRun.gameplay ?? {}), currentSpecialTask: { ...replacement, kind: baseRun.gameplay.currentSpecialTask.kind } },
        updatedAt: new Date().toISOString()
      };
      await persistRun(next, replacement.usedContentIds);
      return;
    }

    const type = baseRun.gameId === "truth-or-dare" ? baseRun.gameplay?.promptType : undefined;
    const selection = pickNextPrompt(baseRun.gameId, selectedCategories, baseRun.difficulty, session, type);
    if (!selection) {
      setRuleActionError(language === "th" ? "ยังไม่มีภารกิจทดแทนในหมวดที่เลือก" : "No replacement item is available in the selected categories.");
      return;
    }
    const oldState = baseRun.gameplay ?? {};
    const nextGameplay = {
      ...oldState,
      currentContentId: selection.item.id,
      currentContent: selection.item.text,
      currentOptions: selection.item.options ?? null,
      correctOptionIndex: selection.item.correctOptionIndex ?? null,
      currentExplanation: selection.item.explanation ?? null,
      selectedOptionIndex: null,
      answerRevealed: false,
      currentVoterIndex: 0,
      votes: {},
      revealed: false,
      currentSpecialTask: null
    };
    const next = {
      ...baseRun,
      gameplay: nextGameplay,
      updatedAt: new Date().toISOString()
    };
    await persistRun(next, selection.usedContentIds);
  }

  async function skipCurrent() {
    const actorId = run.gameId === "random-wheel"
      ? gameplay.currentTargetId ?? activeTurn?.id
      : run.gameId === "most-likely-to" && gameplay.revealed
        ? gameplay.currentTargetId ?? activeTurn?.id
        : activeTurn?.id;
    if (!actorId) return;
    const result = applySkip(run, actorId);
    if (!result.allowed) {
      const selection = getRandomPunishment(run.gameId, run.difficulty, selectedCategories, session.usedContentIds);
      if (!selection) {
        setRuleActionError(language === "th" ? "ไม่มีบทลงโทษในหมวดที่เลือก กรุณาใช้ Safety Stop หรือเลือกภารกิจทดแทน" : "No punishment is available in the selected categories. Use Safety Stop or choose a replacement.");
        return;
      }
      const punished = recordPunishment(result.run, actorId, selection.category, selection.text);
      await persistRun({
        ...punished,
        gameplay: { ...(punished.gameplay ?? {}), currentSpecialTask: { ...selection, kind: "punishment" } }
      }, selection.usedContentIds);
      return;
    }

    if (run.gameId === "random-wheel") await nextWheelRound(result.run);
    else if (run.gameId === "truth-or-dare") await nextTruthDareRound(result.run);
    else if (run.gameId === "quiz") await nextQuizQuestion(result.run);
    else await nextPrompt(result.run);
  }

  async function safetyStopCurrent() {
    const actorId = run.gameId === "random-wheel"
      ? gameplay.currentTargetId ?? activeTurn?.id
      : run.gameId === "most-likely-to" && gameplay.revealed
        ? gameplay.currentTargetId ?? activeTurn?.id
        : activeTurn?.id;
    if (!actorId) return;
    const updated = recordSafetyStop(run, actorId, currentPromptCategory);
    await rerollCurrentContent(updated);
  }

  async function reportUnsuitableTask() {
    const actorId = run.gameId === "random-wheel"
      ? gameplay.currentTargetId ?? activeTurn?.id
      : run.gameId === "most-likely-to" && gameplay.revealed
        ? gameplay.currentTargetId ?? activeTurn?.id
        : activeTurn?.id;
    if (!actorId) return;
    const updated = recordUnsuitableTask(run, "situation-mismatch", actorId, currentPromptCategory);
    await rerollCurrentContent(updated);
  }

  async function completeSpecialTask() {
    const special = gameplay.currentSpecialTask;
    if (!special) return;
    const actorId = run.gameId === "most-likely-to"
      ? gameplay.currentTargetId ?? activeTurn?.id
      : activeTurn?.id;
    if (!actorId) return;
    const completed = special.kind === "follow-up"
      ? recordMissionCompletion(run, actorId)
      : run;
    const cleared = {
      ...completed,
      gameplay: { ...(completed.gameplay ?? {}), currentSpecialTask: null }
    };
    if (run.gameId === "random-wheel") await nextWheelRound(cleared);
    else if (run.gameId === "truth-or-dare") await nextTruthDareRound(cleared);
    else if (run.gameId === "quiz") await nextQuizQuestion(cleared);
    else await nextPrompt(cleared);
  }

  function beginDifficultyChange(next: DifficultyLevel) {
    if (next === run.difficulty) return;
    setRequestedDifficulty(next);
    setDifficultyModalOpen(true);
  }

  async function finishDifficultyAcknowledgement(
    acknowledgements: Record<string, import("../data/gameEngine").RuleAcknowledgementTopic[]>
  ) {
    if (!requestedDifficulty) return;
    const baseRules = run.rules ?? createEmptyGameRulesState();
    const updated = requestDifficultyChange({
      ...run,
      rules: { ...baseRules, acknowledgements: { ...baseRules.acknowledgements, ...acknowledgements } }
    }, requestedDifficulty, "organizer");
    const saved = await persistRun(updated);
    if (saved) {
      setDifficultyModalOpen(false);
      setRequestedDifficulty(null);
    }
  }

  const promptText = gameplay.currentContent?.[language] ?? "";
  const isWheel = run.gameId === "random-wheel";
  const isNever = run.gameId === "never-have-i-ever";
  const isMostLikely = run.gameId === "most-likely-to";
  const isTruthOrDare = run.gameId === "truth-or-dare";
  const isQuiz = run.gameId === "quiz";
  const progress = Math.min(100, Math.round(((run.currentRound - 1) / run.totalRounds) * 100));
  const isLastRound = run.currentRound >= run.totalRounds;
  const answerOptions = gameplay.currentOptions?.[language] ?? [];
  const correctOption = gameplay.correctOptionIndex ?? -1;
  const scores = gameplay.quizScores ?? {};
  const ruleActorId = isWheel
    ? gameplay.currentTargetId ?? activeTurn?.id
    : isMostLikely && gameplay.revealed
      ? gameplay.currentTargetId ?? activeTurn?.id
      : activeTurn?.id;
  const skipStatus = ruleActorId ? getSkipStatus(run, ruleActorId) : null;
  const showRuleControls = isWheel
    ? Boolean(gameplay.currentTargetId)
    : isNever
      ? Boolean(gameplay.currentContentId)
      : isMostLikely
        ? Boolean(gameplay.revealed && gameplay.currentSpecialTask)
        : isTruthOrDare
          ? Boolean(gameplay.currentContentId)
          : isQuiz
            ? Boolean(gameplay.currentContentId && !gameplay.answerRevealed)
            : false;
  const hasPunishment = gameplay.currentSpecialTask?.kind === "punishment";
  const activeGame = GAMES.find((item) => item.id === run.gameId) ?? GAMES[0];

  async function completeCurrentPrompt() {
    const actorId = activeTurn?.id;
    if (!actorId) return;
    await nextPrompt(recordMissionCompletion(run, actorId));
  }

  async function completeCurrentTruthDare() {
    const actorId = activeTurn?.id;
    if (!actorId) return;
    await nextTruthDareRound(recordMissionCompletion(run, actorId));
  }

  return (
    <main className="page-content setup-page session-page">
      <div className="session-top-actions">
        <span className="session-status"><span className="status-dot"/> {t.playing}</span>
        <button className="button secondary" type="button" onClick={onHome}>{t.home}</button>
      </div>
      <section className="session-panel game-run-panel gameplay-board">
        <div className="game-rule-toolbar">
          <div className="game-rule-difficulty">
            <span>{language === "th" ? "ระดับความยาก" : "Difficulty"}</span>
            <strong>{run.difficulty === "basic" ? (language === "th" ? "ง่าย" : "Basic") : run.difficulty === "medium" ? (language === "th" ? "ปานกลาง" : "Medium") : (language === "th" ? "ยาก" : "High")}</strong>
          </div>
          <label className="game-rule-difficulty-change">
            <span>{language === "th" ? "ผู้จัดเปลี่ยนระดับ" : "Organizer: change level"}</span>
            <select value={run.difficulty} onChange={(event) => beginDifficultyChange(event.target.value as DifficultyLevel)}>
              <option value="basic">{language === "th" ? "ง่าย" : "Basic"}</option>
              <option value="medium">{language === "th" ? "ปานกลาง" : "Medium"}</option>
              <option value="high">{language === "th" ? "ยาก" : "High"}</option>
            </select>
          </label>
        </div>
        {run.rules?.pendingDifficulty && (
          <p className="rule-pending-notice" role="status">
            {language === "th"
              ? `เปลี่ยนเป็นระดับ ${run.rules.pendingDifficulty.difficulty === "basic" ? "ง่าย" : run.rules.pendingDifficulty.difficulty === "medium" ? "ปานกลาง" : "ยาก"} ตั้งแต่รอบถัดไป`
              : `Difficulty will change to ${run.rules.pendingDifficulty.difficulty} next round.`}
          </p>
        )}
        <div className="eyebrow">{run.gameId.replaceAll("-", " ").toUpperCase()}</div>
        <h1>{(isQuiz ? t.question : t.round)} {run.currentRound} <span className="muted-inline">/ {run.totalRounds}</span></h1>
        <div className="session-progress-label"><span>{t.playing}</span><strong>{progress}%</strong></div>
        <div className="session-progress"><span style={{ width: `${progress}%` }}/></div>

        {isWheel && !hasPunishment && (
          <div className="gameplay-content-card wheel-result-card">
            <div className="eyebrow">{t.selectedPlayer}</div>
            <strong>{currentPlayer?.name ?? "…"}</strong>
            {currentTeam && <small>{currentTeam.memberNames.join(" · ")}</small>}
            <p>{t.wheelHint}</p>
            <button className="button primary" type="button" onClick={() => void nextWheelRound()}>{isLastRound ? t.finish : t.next}</button>
          </div>
        )}

        {isNever && !hasPunishment && (
          <div className="gameplay-content-card">
            <div className="gameplay-category">{categoryLabel}</div>
            <div className="voter-banner">{language === "th" ? "ผู้เล่นเริ่มรอบนี้" : "Current prompt leader"}: <strong>{activeTurn?.name ?? "—"}</strong></div>
            <p className="gameplay-prompt">{promptText || t.noContent}</p>
            <p>{t.promptHint}</p>
            <button className="button primary" type="button" onClick={completeCurrentPrompt} disabled={!promptText}>{isLastRound ? t.finish : t.nextPrompt}</button>
          </div>
        )}

        {isMostLikely && !hasPunishment && (
          <div className="gameplay-content-card voting-card">
            <div className="gameplay-category">{categoryLabel}</div>
            <p className="gameplay-prompt">{promptText || t.noContent}</p>
            {!gameplay.revealed ? (
              <>
                <p className="voting-instruction">{t.voteInstruction}</p>
                <div className="voter-banner">{t.voter}: <strong>{currentVoter?.name ?? "—"}</strong></div>
                <div className="vote-options">
                  {run.participants.map((player) => (
                    <button className="vote-option" type="button" key={player.id} onClick={() => void submitVote(player.id)}>{player.name}</button>
                  ))}
                </div>
                <p className="session-help">{(gameplay.currentVoterIndex ?? 0) + 1}/{run.participants.length}</p>
              </>
            ) : (
              <>
                <h2>{t.results}</h2>
                <div className="vote-results">
                  {run.participants.map((player) => ({ ...player, votes: voteResults.counts[player.id] ?? 0 })).sort((a,b) => b.votes - a.votes).map((player) => (
                    <div className="vote-result-row" key={player.id}><span>{player.name}</span><strong>{player.votes} {t.votes}</strong></div>
                  ))}
                </div>
                <p className="winner-line">{voteResults.winners.length > 1 ? t.tie : t.winner}: {voteResults.winners.map((player) => player.name).join(", ")}</p>
                {gameplay.currentSpecialTask ? (
                  <div className="most-likely-follow-up">
                    <span className="content-type-badge">{language === "th" ? "ภารกิจต่อยอดสำหรับผู้ได้คะแนนสูงสุด" : "Follow-up task for the top-voted player"}</span>
                    <p className="gameplay-prompt">{gameplay.currentSpecialTask.text[language]}</p>
                    <button className="button primary" type="button" onClick={completeSpecialTask}>{language === "th" ? "ทำภารกิจแล้ว" : "Task completed"}</button>
                  </div>
                ) : (
                  <button className="button primary" type="button" onClick={() => void nextPrompt()}>{isLastRound ? t.finish : t.nextQuestion}</button>
                )}
              </>
            )}
          </div>
        )}

        {isTruthOrDare && !hasPunishment && (
          <div className="gameplay-content-card">
            <div className="gameplay-category">{categoryLabel}</div>
            <div className="voter-banner">{t.currentPlayer}: <strong>{activeTurn?.name ?? "—"}</strong></div>
            {!gameplay.currentContentId ? (
              <>
                <p className="gameplay-prompt">{t.chooseTruthDare}</p>
                <div className="truth-dare-actions">
                  <button className="button primary" type="button" onClick={() => void chooseTruthDare("truth")}>{t.truth}</button>
                  <button className="button secondary" type="button" onClick={() => void chooseTruthDare("dare")}>{t.dare}</button>
                </div>
                <p className="session-help">{t.truthHint} · {t.dareHint}</p>
              </>
            ) : (
              <>
                <span className="content-type-badge">{gameplay.promptType === "truth" ? t.truth : t.dare}</span>
                <p className="gameplay-prompt">{promptText}</p>
                <p>{gameplay.promptType === "truth" ? t.truthHint : t.dareHint}</p>
                <div className="truth-dare-actions">
                  <button className="button primary" type="button" onClick={completeCurrentTruthDare}>{isLastRound ? t.finish : t.done}</button>
                </div>
              </>
            )}
          </div>
        )}

        {isQuiz && !hasPunishment && (
          <div className="gameplay-content-card quiz-card">
            <div className="gameplay-category">{categoryLabel}</div>
            <div className="voter-banner">{t.quizTurn}: <strong>{activeTurn?.name ?? "—"}</strong>{activeTurn?.kind === "team" && <small> · {activeTurn.memberNames.join(", ")}</small>}</div>
            <p className="gameplay-prompt">{promptText || t.noContent}</p>
            {!gameplay.answerRevealed ? (
              <>
                <p>{t.submitAnswer}</p>
                <div className="quiz-options">
                  {answerOptions.map((option,index) => (
                    <button className="quiz-option" type="button" key={index} onClick={() => void answerQuiz(index)}>{String.fromCharCode(65+index)}. {option}</button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className={gameplay.selectedOptionIndex === correctOption ? "quiz-feedback correct" : "quiz-feedback incorrect"}>
                  {gameplay.selectedOptionIndex === correctOption ? t.correct : t.incorrect}
                </div>
                <div className="quiz-answer">
                  <p><b>{t.yourAnswer}:</b> {answerOptions[gameplay.selectedOptionIndex ?? -1] ?? "—"}</p>
                  <strong>{t.correctAnswer}: {answerOptions[correctOption] ?? "—"}</strong>
                  {gameplay.currentExplanation?.[language] && <p><b>{t.explanation}:</b> {gameplay.currentExplanation[language]}</p>}
                </div>
                <button className="button primary" type="button" onClick={() => void nextQuizQuestion()}>{isLastRound ? t.finish : t.continue}</button>
              </>
            )}
            <div className="quiz-score-strip">
              {run.turnOrder.map((turn) => <span key={turn.id}>{turn.name}: <b>{scores[turn.id] ?? 0}</b></span>)}
            </div>
          </div>
        )}

        {hasPunishment && gameplay.currentSpecialTask && (
          <div className="rule-punishment-card" role="alert">
            <span className="content-type-badge">{language === "th" ? "บทลงโทษที่สุ่มได้" : "Random penalty"}</span>
            <p className="gameplay-prompt">{gameplay.currentSpecialTask.text[language]}</p>
            <p className="session-help">{language === "th" ? "ทำภารกิจนี้ให้เสร็จ หรือใช้ Safety Stop เพื่อขอภารกิจทดแทนที่ปลอดภัย" : "Complete this task, or use Safety Stop to request a safer replacement."}</p>
            <div className="truth-dare-actions">
              <button className="button primary" type="button" onClick={completeSpecialTask}>{language === "th" ? "ทำแล้ว ไปต่อ" : "Done, continue"}</button>
              <button className="button secondary" type="button" onClick={safetyStopCurrent}>Safety Stop</button>
            </div>
          </div>
        )}

        {showRuleControls && !hasPunishment && (
          <div className="game-rule-actions">
            {skipStatus?.limited && (
              <div className="game-rule-quota" aria-live="polite">
                {language === "th" ? "โควต้าข้ามคงเหลือ" : "Skips remaining"}:
                <strong>{skipStatus.remaining}/{skipStatus.total}</strong>
              </div>
            )}
            <div className="game-rule-action-buttons">
              <button className="button secondary" type="button" onClick={skipCurrent}>
                {run.difficulty === "high" && skipStatus?.limited && !skipStatus.allowed
                  ? (language === "th" ? "ไม่ทำภารกิจ · รับบทลงโทษ" : "Refuse task · Receive penalty")
                  : (language === "th" ? "Skip · ข้ามภารกิจ" : "Skip task")}
              </button>
              <button className="button secondary" type="button" onClick={safetyStopCurrent}>Safety Stop</button>
              <button className="button secondary" type="button" onClick={reportUnsuitableTask}>
                {language === "th" ? "ไม่เหมาะกับสถานการณ์" : "Not suitable for this situation"}
              </button>
            </div>
          </div>
        )}

        {ruleActionError && <p className="session-validation" role="alert">{ruleActionError}</p>}

        <div className="session-actions gameplay-actions">
          <button className="button secondary" type="button" onClick={onPause}>{t.pause}</button>
          <button className="button secondary" type="button" onClick={onFinish}>{t.finish}</button>
        </div>
      </section>
      {difficultyModalOpen && requestedDifficulty && (
        <RuleAcknowledgementModal
          game={activeGame}
          difficulty={requestedDifficulty}
          categories={selectedCategories}
          participants={run.participants}
          language={language}
          onComplete={finishDifficultyAcknowledgement}
          onCancel={() => {
            setDifficultyModalOpen(false);
            setRequestedDifficulty(null);
          }}
        />
      )}
    </main>
  );
}
