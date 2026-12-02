import { useEffect, useMemo } from "react";
import {
  finishGameRun,
  type GameRun
} from "../data/gameEngine";
import {
  pickNextPrompt,
  pickNextWheelPlayer
} from "../data/gameplayRuntime";
import type { PartySession } from "../data/partySessionRepository";
import { CONTENT_CATEGORIES, GAME_CONTENT, type ContentCategoryId } from "../data/gameplayContent";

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
    playing: "กำลังเล่น",
    round: "รอบ",
    next: "ข้อต่อไป",
    pause: "พักเกม",
    finish: "จบเกมก่อนกำหนด",
    selectedPlayer: "ผู้เล่นที่ถูกสุ่มได้",
    wheelHint: "ระบบจะไม่สุ่มคนเดิมซ้ำจนกว่าผู้เล่นทุกคนจะถูกเลือกครบ",
    promptHint: "อ่านข้อความให้ทุกคนฟัง แล้วกดปุ่มเพื่อไปข้อต่อไป",
    nextPrompt: "เปิดข้อความถัดไป",
    voteInstruction: "ส่งอุปกรณ์ให้ผู้เล่นที่แสดงอยู่ แล้วเลือกคนที่คิดว่าตรงกับคำถามมากที่สุด",
    voter: "ตาของผู้โหวต",
    submitVote: "ส่งคะแนนโหวต",
    waitingReveal: "ทุกคนโหวตครบแล้ว แสดงผลคะแนนของแต่ละคนด้านล่าง",
    reveal: "เปิดผลโหวต",
    results: "ผลโหวต",
    votes: "คะแนน",
    winner: "ได้รับคะแนนโหวตสูงสุด",
    tie: "คะแนนเสมอกัน",
    nextQuestion: "ไปคำถามถัดไป",
    noContent: "หมวดนี้ยังไม่มีเนื้อหาในชุดเริ่มต้น",
    saved: "บันทึกความคืบหน้าแล้ว",
    home: "หน้าแรก",
    category: "หมวดเนื้อหา",
    categories: {
      general: "ทั่วไป",
      friends: "เพื่อน",
      love: "ความรัก",
      humor: "สายฮา",
      secrets: "ความลับ"
    }
  },
  en: {
    playing: "In progress",
    round: "Round",
    next: "Next",
    pause: "Pause",
    finish: "Finish early",
    selectedPlayer: "Selected player",
    wheelHint: "A player will not be selected again until everyone has had a turn.",
    promptHint: "Read the prompt to the group, then move to the next one.",
    nextPrompt: "Next prompt",
    voteInstruction: "Pass the device to the displayed voter and select who best fits the prompt.",
    voter: "Current voter",
    submitVote: "Submit vote",
    waitingReveal: "Everyone has voted. The results are now shown below.",
    reveal: "Reveal results",
    results: "Voting results",
    votes: "votes",
    winner: "Top-voted",
    tie: "Tie",
    nextQuestion: "Next question",
    noContent: "This category has no starter content yet.",
    saved: "Progress saved",
    home: "Home",
    category: "Content category",
    categories: {
      general: "General",
      friends: "Friends",
      love: "Love",
      humor: "Humor",
      secrets: "Secrets"
    }
  }
} as const;

export default function GamePlayBoard({
  run,
  session,
  language,
  persistSession,
  onPause,
  onFinish,
  onHome,
  onComplete
}: GamePlayBoardProps) {
  const t = copy[language];
  const gameplay = run.gameplay ?? {};
  const wheelEntries = run.playMode === "team"
    ? run.teams.map((team) => ({ id: team.id, name: team.name }))
    : run.participants;
  const selectedCategories = useMemo<ContentCategoryId[]>(
    () => gameplay.contentCategories?.length
      ? gameplay.contentCategories as ContentCategoryId[]
      : gameplay.contentCategory
        ? [gameplay.contentCategory as ContentCategoryId]
        : ["general"],
    [gameplay.contentCategories, gameplay.contentCategory]
  );
  const currentPromptCategory = GAME_CONTENT.find((item) => item.id === gameplay.currentContentId)?.category;
  const categoryLabel = currentPromptCategory
    ? CONTENT_CATEGORIES.find((item) => item.id === currentPromptCategory)?.label[language] ?? currentPromptCategory
    : selectedCategories
      .map((category) => CONTENT_CATEGORIES.find((item) => item.id === category)?.label[language] ?? category)
      .join(" · ");
  const currentPlayer = wheelEntries.find((player) => player.id === gameplay.currentTargetId);
  const currentTeam = run.teams.find((team) => team.id === gameplay.currentTargetId);
  const currentVoter = run.participants[gameplay.currentVoterIndex ?? 0];
  const voteResults = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.values(gameplay.votes ?? {}).forEach((targetId) => {
      counts[targetId] = (counts[targetId] ?? 0) + 1;
    });
    const maxVotes = Math.max(0, ...Object.values(counts));
    return {
      counts,
      maxVotes,
      winners: run.participants.filter((player) => counts[player.id] === maxVotes && maxVotes > 0)
    };
  }, [gameplay.votes, run.participants]);

  async function persistRun(nextRun: GameRun, usedContentIds = session.usedContentIds): Promise<boolean> {
    return persistSession({
      ...session,
      currentGame: nextRun,
      usedContentIds
    });
  }

  useEffect(() => {
    if (run.gameId === "random-wheel" && !gameplay.currentTargetId) {
      const selection = pickNextWheelPlayer(
        wheelEntries,
        session,
        run.playMode === "team" ? "random-wheel:teams" : "random-wheel:players"
      );
      if (!selection) return;
      void persistRun({
        ...run,
        gameplay: { ...gameplay, currentTargetId: selection.player.id }
      }, selection.usedContentIds);
      return;
    }
    if (
      (run.gameId === "never-have-i-ever" || run.gameId === "most-likely-to")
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

  async function nextWheelRound() {
    if (run.currentRound >= run.totalRounds) {
      await completeOrAdvance(finishGameRun(run));
      return;
    }
    const selection = pickNextWheelPlayer(
      wheelEntries,
      session,
      run.playMode === "team" ? "random-wheel:teams" : "random-wheel:players"
    );
    if (!selection) return;
    await completeOrAdvance({
      ...run,
      currentRound: run.currentRound + 1,
      currentTurnIndex: 0,
      updatedAt: new Date().toISOString(),
      gameplay: { ...gameplay, currentTargetId: selection.player.id }
    }, selection.usedContentIds);
  }

  async function nextPrompt() {
    if (run.currentRound >= run.totalRounds) {
      await completeOrAdvance(finishGameRun(run));
      return;
    }
    const selection = pickNextPrompt(run.gameId, selectedCategories, run.difficulty, session);
    if (!selection) return;
    await completeOrAdvance({
      ...run,
      currentRound: run.currentRound + 1,
      currentTurnIndex: 0,
      updatedAt: new Date().toISOString(),
      gameplay: {
        ...gameplay,
        currentContentId: selection.item.id,
        currentContent: selection.item.text,
        currentVoterIndex: 0,
        votes: {},
        revealed: false
      }
    }, selection.usedContentIds);
  }

  async function submitVote(targetId: string) {
    if (!currentVoter || gameplay.revealed) return;
    const votes = { ...(gameplay.votes ?? {}), [currentVoter.id]: targetId };
    const nextIndex = (gameplay.currentVoterIndex ?? 0) + 1;
    const revealed = nextIndex >= run.participants.length;
    await persistRun({
      ...run,
      updatedAt: new Date().toISOString(),
      gameplay: {
        ...gameplay,
        votes,
        currentVoterIndex: nextIndex,
        revealed
      }
    });
  }

  const promptText = gameplay.currentContent?.[language] ?? "";
  const isWheel = run.gameId === "random-wheel";
  const isNever = run.gameId === "never-have-i-ever";
  const isMostLikely = run.gameId === "most-likely-to";
  const progress = Math.min(100, Math.round(((run.currentRound - 1) / run.totalRounds) * 100));
  const isLastRound = run.currentRound >= run.totalRounds;

  return (
    <main className="page-content setup-page session-page">
      <div className="session-top-actions">
        <span className="session-status"><span className="status-dot"/> {t.playing}</span>
        <button className="button secondary" type="button" onClick={onHome}>{t.home}</button>
      </div>
      <section className="session-panel game-run-panel gameplay-board">
        <div className="eyebrow">{run.gameId.replaceAll("-", " ").toUpperCase()}</div>
        <h1>{t.round} {run.currentRound} <span className="muted-inline">/ {run.totalRounds}</span></h1>
        <div className="session-progress-label"><span>{t.playing}</span><strong>{progress}%</strong></div>
        <div className="session-progress"><span style={{ width: `${progress}%` }}/></div>

        {isWheel && (
          <div className="gameplay-content-card wheel-result-card">
            <div className="eyebrow">{t.selectedPlayer}</div>
            <strong>{currentPlayer?.name ?? "…"}</strong>
            {currentTeam && <small>{currentTeam.memberNames.join(" · ")}</small>}
            <p>{t.wheelHint}</p>
            <button className="button primary" type="button" onClick={nextWheelRound}>
              {isLastRound ? t.finish : t.next}
            </button>
          </div>
        )}

        {isNever && (
          <div className="gameplay-content-card">
            <div className="gameplay-category">{categoryLabel}</div>
            <p className="gameplay-prompt">{promptText || t.noContent}</p>
            <p>{t.promptHint}</p>
            <button className="button primary" type="button" onClick={nextPrompt} disabled={!promptText}>
              {isLastRound ? t.finish : t.nextPrompt}
            </button>
          </div>
        )}

        {isMostLikely && (
          <div className="gameplay-content-card voting-card">
            <div className="gameplay-category">{categoryLabel}</div>
            <p className="gameplay-prompt">{promptText || t.noContent}</p>
            {!gameplay.revealed ? (
              <>
                <p className="voting-instruction">{t.voteInstruction}</p>
                <div className="voter-banner">{t.voter}: <strong>{currentVoter?.name ?? "—"}</strong></div>
                <div className="vote-options">
                  {run.participants.map((player) => (
                    <button
                      className="vote-option"
                      type="button"
                      key={player.id}
                      onClick={() => void submitVote(player.id)}
                    >
                      {player.name}
                    </button>
                  ))}
                </div>
                <p className="session-help">{(gameplay.currentVoterIndex ?? 0) + 1}/{run.participants.length}</p>
              </>
            ) : (
              <>
                <h2>{t.results}</h2>
                <p>{t.waitingReveal}</p>
                <div className="vote-results">
                  {run.participants
                    .map((player) => ({ ...player, votes: voteResults.counts[player.id] ?? 0 }))
                    .sort((a,b) => b.votes - a.votes)
                    .map((player) => (
                      <div className="vote-result-row" key={player.id}>
                        <span>{player.name}</span>
                        <strong>{player.votes} {t.votes}</strong>
                      </div>
                    ))}
                </div>
                <p className="winner-line">
                  {voteResults.winners.length > 1 ? t.tie : t.winner}: {voteResults.winners.map((player) => player.name).join(", ")}
                </p>
                <button className="button primary" type="button" onClick={nextPrompt}>
                  {isLastRound ? t.finish : t.nextQuestion}
                </button>
              </>
            )}
          </div>
        )}

        <div className="session-actions gameplay-actions">
          <button className="button secondary" type="button" onClick={onPause}>{t.pause}</button>
          <button className="button secondary" type="button" onClick={onFinish}>{t.finish}</button>
        </div>
      </section>
    </main>
  );
}
