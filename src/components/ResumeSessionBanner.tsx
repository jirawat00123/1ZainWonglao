import { useEffect, useState } from "react";
import { GAMES } from "../data/games";
import { getCountUnitLabel } from "../data/gameSettings";
import { loadPartySession } from "../data/partySessionRepository";
import { getGameRunProgress, type GameRun } from "../data/gameEngine";

interface ResumeSessionBannerProps {
  language: "th" | "en";
  onResume: (gameId: string) => void;
}

const copy = {
  th: {
    title: "ยังมีเกมที่เล่นค้างไว้",
    description: "Session ล่าสุดถูกบันทึกไว้ในอุปกรณ์นี้",
    resume: "เล่นต่อ",
    round: "รายการ",
    status: "ความคืบหน้า"
  },
  en: {
    title: "You have a saved game",
    description: "Your latest session is saved on this device.",
    resume: "Resume game",
    round: "Item",
    status: "Progress"
  }
} as const;

export default function ResumeSessionBanner({ language, onResume }: ResumeSessionBannerProps) {
  const [run, setRun] = useState<GameRun | null>(null);
  const t = copy[language];

  useEffect(() => {
    let active = true;
    loadPartySession()
      .then((session) => {
        const savedRun = session?.currentGame;
        if (active && savedRun && savedRun.status !== "completed") setRun(savedRun);
      })
      .catch(() => {
        // The banner is optional; the user can still enter a game and load the session there.
      });
    return () => { active = false; };
  }, []);

  if (!run) return null;
  const game = GAMES.find((item) => item.id === run.gameId);
  const progress = getGameRunProgress(run);

  return (
    <aside className="resume-session-banner" aria-label={t.title}>
      <div className="resume-session-copy">
        <div className="eyebrow">{t.title}</div>
        <strong>{game?.name[language] ?? run.gameId}</strong>
        <span>{t.description} · {getCountUnitLabel(run.unit, language)} {run.currentRound}/{run.totalRounds}</span>
        <div className="resume-session-progress" aria-label={t.status + " " + progress + "%"}>
          <span style={{ width: `${progress}%` }}/>
        </div>
      </div>
      <button className="button primary" type="button" onClick={() => onResume(run.gameId)}>{t.resume} →</button>
    </aside>
  );
}
