import { useMemo, useState } from "react";
import type { GameDefinition } from "../data/games";
import type { GameParticipant, RuleAcknowledgementTopic } from "../data/gameEngine";
import type { DifficultyLevel } from "../data/gameSettings";
import {
  getDifficultyDescription,
  getGameRulePolicy,
  getRequiredAcknowledgementTopics,
  getSkipExplanation
} from "../data/gameRules";

type Language = "th" | "en";

interface RuleAcknowledgementModalProps {
  game: GameDefinition;
  difficulty: DifficultyLevel;
  categories: string[];
  participants: GameParticipant[];
  language: Language;
  onComplete: (acknowledgements: Record<string, RuleAcknowledgementTopic[]>) => void;
  onCancel: () => void;
}

interface AcknowledgementRole {
  id: string;
  name: string;
  role: "organizer" | "player";
}

interface AcknowledgementTopic {
  id: RuleAcknowledgementTopic;
  title: string;
  summary: string;
  details: string;
}

const gameRuleDescriptions: Record<string, Record<Language, string>> = {
  "random-wheel": {
    th: "ระบบจะสุ่มผู้เล่นหรือทีมตามรูปแบบที่เลือก แล้วดำเนินกิจกรรมตามผลการสุ่ม",
    en: "The app selects a player or team using the chosen play mode, then follows the activity drawn."
  },
  "never-have-i-ever": {
    th: "ระบบสุ่มข้อความจากหมวดที่เลือก ผู้เล่นมีส่วนร่วมตามโจทย์และกติกาการข้ามของระดับนี้",
    en: "The app draws prompts from selected categories. Players respond under this difficulty's skip rules."
  },
  "most-likely-to": {
    th: "ผู้เล่นโหวตแบบส่วนตัว ระบบเปิดผลเมื่อทุกคนโหวตครบ และผู้ได้คะแนนสูงสุดรับภารกิจต่อยอด",
    en: "Players vote privately. Results appear after everyone votes, and the top-voted player receives a follow-up task."
  },
  "truth-or-dare": {
    th: "ผู้เล่นเลือก Truth หรือ Dare แล้วทำตามโจทย์ที่สุ่มได้ โดยมีสิทธิ์ Skip และ Safety Stop ตามกติกา",
    en: "The current player chooses Truth or Dare and follows the drawn prompt, with Skip and Safety Stop controls."
  },
  quiz: {
    th: "ผู้เล่นหรือทีมตอบคำถาม 4 ตัวเลือก ตอบถูกได้ 1 คะแนน ตอบผิดได้ 0 คะแนน",
    en: "Players or teams answer four-option questions. Correct answers earn 1 point; incorrect answers earn 0."
  },
  charades: {
    th: "ผู้เล่นหรือทีมใบ้คำด้วยท่าทางตามเวลาที่กำหนด และสะสมคะแนนตามผลการทาย",
    en: "Players or teams act out words within the time limit and score based on correct guesses."
  },
  "reaction-test": {
    th: "ผู้เล่นทดสอบความเร็วในการตอบสนอง ผู้ชนะและผู้แพ้ได้รับผลตามระดับความยาก",
    en: "Players test their reaction speed. Winners and losers receive outcomes based on the selected difficulty."
  },
  "kings-cup": {
    th: "ผู้เล่นผลัดกันจั่วไพ่ดิจิทัลและทำตามกิจกรรมที่กำหนดบนไพ่ ไม่บังคับดื่มแอลกอฮอล์",
    en: "Players take turns drawing digital cards and completing the listed activities. Alcohol is never required."
  },
  "deep-talk-couples": {
    th: "ผู้เล่นสองคนผลัดกันตอบคำถามหรือทำกิจกรรมสำหรับคู่รักตามระดับที่เลือก",
    en: "Two players take turns answering prompts or completing couple activities at the selected difficulty."
  }
};

function makeTopics(
  game: GameDefinition,
  difficulty: DifficultyLevel,
  categories: string[],
  language: Language
): AcknowledgementTopic[] {
  const policy = getGameRulePolicy(game.id);
  const hasAdultCategory = categories.some((category) => category === "adult" || category === "18+");
  const topics: AcknowledgementTopic[] = [
    {
      id: "game-rules",
      title: language === "th" ? "กติกาของเกม" : "Game rules",
      summary: gameRuleDescriptions[game.id]?.[language]
        ?? (language === "th" ? "เล่นตามกติกาของเกมที่เลือก" : "Follow the rules of the selected game."),
      details: language === "th"
        ? "เล่นตามลำดับที่ระบบแสดง ห้ามแก้ไขผลการสุ่มหรือคะแนนของผู้เล่นคนอื่น หากมีปัญหากับโจทย์ให้ใช้ Safety Stop หรือแจ้งว่าภารกิจไม่เหมาะกับสถานการณ์"
        : "Follow the displayed turn order. Do not alter another player's random result or score. Use Safety Stop or report an unsuitable task when needed."
    },
    {
      id: "difficulty",
      title: language === "th" ? "ระดับความยาก" : "Difficulty",
      summary: language === "th"
        ? `ระดับที่เลือก: ${difficulty === "basic" ? "ง่าย" : difficulty === "medium" ? "ปานกลาง" : "ยาก"}`
        : `Selected level: ${difficulty === "basic" ? "Basic" : difficulty === "medium" ? "Medium" : "High"}`,
      details: getDifficultyDescription(game.id, difficulty, language)
    },
    {
      id: "scoring",
      title: language === "th" ? "วิธีคิดคะแนน" : "Scoring",
      summary: language === "th"
        ? game.id === "quiz"
          ? "ตอบถูกได้ 1 คะแนน ตอบผิดได้ 0 คะแนน คะแนน Skip แยกตามระดับ"
          : `ทำกิจกรรมสำเร็จได้ ${policy.missionCompletionPoints} คะแนน คะแนนภายในเกมแยกจาก Ranking Points`
        : game.id === "quiz"
          ? "Correct answer: 1 point. Incorrect answer: 0. Skip outcomes depend on difficulty."
          : `Completing an activity earns ${policy.missionCompletionPoints} point. Game score is separate from Ranking Points.`,
      details: language === "th"
        ? "คะแนนที่ได้หรือเสียจะถูกบันทึกใน Session และนำไปคำนวณผลตามกติกาของเกมเมื่อจบเกม คะแนนภายในเกมไม่ใช่ Ranking Points โดยตรง"
        : "Earned or deducted points are saved in the session and used to calculate the game's result. The in-game score is not Ranking Points itself."
    },
    {
      id: "skip",
      title: language === "th" ? "การข้ามและโควต้า" : "Skip and quota",
      summary: getSkipExplanation(game.id, difficulty, language),
      details: language === "th"
        ? "ระดับง่ายข้ามได้โดยไม่ได้คะแนนของกิจกรรมนั้น ระดับปานกลางข้ามได้แต่ถูกหักคะแนน ระดับยากมีโควต้าจำกัด เมื่อหมดโควต้าแล้วหากไม่ทำภารกิจ ระบบจะสุ่มบทลงโทษ ปุ่ม Safety Stop แยกจาก Skip และไม่เสียโควต้าหรือคะแนน"
        : "Basic skips are unlimited but earn no point for the skipped task. Medium skips deduct points. High skips use a limited quota; refusing after it is exhausted triggers a random penalty. Safety Stop is separate and never costs quota or points."
    }
  ];

  if (hasAdultCategory) {
    topics.push({
      id: "adult-warning",
      title: language === "th" ? "คำเตือนหมวดหมู่ 18+" : "18+ category warning",
      summary: language === "th"
        ? "หมวดนี้มีเนื้อหาสำหรับผู้ใหญ่ โปรดคำนึงถึงขอบเขตและความสมัครใจของทุกคน"
        : "This category contains adult-oriented content. Respect everyone's boundaries and willingness.",
      details: language === "th"
        ? "การเลือกหมวด 18+ ไม่ได้แปลว่ายินยอมทำทุกภารกิจ กิจกรรมที่เกี่ยวข้องกับร่างกายหรือผู้เล่นคนอื่นต้องได้รับความยินยอมจากผู้เกี่ยวข้องทุกครั้ง สามารถใช้ Safety Stop ได้เสมอ และไม่มีการบังคับดื่มแอลกอฮอล์"
        : "Selecting 18+ does not mean consenting to every task. Any activity involving another person or physical contact requires everyone's agreement each time. Safety Stop is always available, and alcohol is never required."
    });
  }

  return topics;
}

export default function RuleAcknowledgementModal({
  game,
  difficulty,
  categories,
  participants,
  language,
  onComplete,
  onCancel
}: RuleAcknowledgementModalProps) {
  const topics = useMemo(
    () => makeTopics(game, difficulty, categories, language),
    [game, difficulty, categories, language]
  );
  const roles = useMemo<AcknowledgementRole[]>(() => [
    { id: "organizer", name: language === "th" ? "ผู้จัดเกม" : "Organizer", role: "organizer" },
    ...participants.map((participant) => ({
      id: participant.id,
      name: participant.name,
      role: "player" as const
    }))
  ], [language, participants]);
  const [roleIndex, setRoleIndex] = useState(0);
  const [topicIndex, setTopicIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [acknowledgements, setAcknowledgements] = useState<Record<string, RuleAcknowledgementTopic[]>>({});
  const t = {
    th: {
      eyebrow: "โปรดอ่านก่อนเริ่มเกม",
      heading: "รับทราบกติกาการเล่น",
      organizer: "ผู้จัดเกม",
      player: "ผู้เล่น",
      progress: "ลำดับการรับทราบ",
      more: "ดูรายละเอียดเพิ่มเติม",
      less: "ซ่อนรายละเอียด",
      next: "รับทราบหัวข้อนี้",
      nextPerson: "รับทราบครบแล้ว · ไปคนถัดไป",
      finish: "รับทราบครบทุกคน · เริ่มเกม",
      cancel: "กลับไปตั้งค่า",
      notice: "ทุกคนต้องรับทราบหัวข้อทั้งหมดก่อนเริ่มเกม"
    },
    en: {
      eyebrow: "PLEASE READ BEFORE PLAYING",
      heading: "Acknowledge game rules",
      organizer: "Organizer",
      player: "Player",
      progress: "Acknowledgement progress",
      more: "Read more details",
      less: "Hide details",
      next: "Acknowledge this topic",
      nextPerson: "Topics acknowledged · Next person",
      finish: "Everyone acknowledged · Start game",
      cancel: "Back to settings",
      notice: "Everyone must acknowledge all topics before the game can start."
    }
  }[language];

  const currentRole = roles[roleIndex];
  const currentTopic = topics[topicIndex];
  if (!currentRole || !currentTopic) return null;

  function acknowledgeCurrentTopic() {
    const current = acknowledgements[currentRole.id] ?? [];
    const updated = {
      ...acknowledgements,
      [currentRole.id]: [...new Set([...current, currentTopic.id])]
    };

    if (topicIndex < topics.length - 1) {
      setAcknowledgements(updated);
      setTopicIndex(topicIndex + 1);
      setShowDetails(false);
      return;
    }

    if (roleIndex < roles.length - 1) {
      setAcknowledgements(updated);
      setRoleIndex(roleIndex + 1);
      setTopicIndex(0);
      setShowDetails(false);
      return;
    }

    onComplete(updated);
  }

  const totalSteps = roles.length * topics.length;
  const completedSteps = roleIndex * topics.length + topicIndex;

  return (
    <div className="rules-modal-backdrop">
      <section className="rules-modal" role="dialog" aria-modal="true" aria-labelledby="rules-modal-title">
        <div className="rules-modal-topline">
          <span className="eyebrow">{t.eyebrow}</span>
          <span className="rules-modal-step">{completedSteps + 1}/{totalSteps}</span>
        </div>
        <h2 id="rules-modal-title">{t.heading}</h2>
        <div className="rules-modal-game">{game.emoji} {game.name[language]} · {difficulty === "basic" ? (language === "th" ? "ง่าย" : "Basic") : difficulty === "medium" ? (language === "th" ? "ปานกลาง" : "Medium") : (language === "th" ? "ยาก" : "High")}</div>
        <div className="rules-modal-progress"><span style={{ width: `${Math.round((completedSteps / totalSteps) * 100)}%` }} /></div>
        <div className="rules-modal-person">
          <span>{currentRole.role === "organizer" ? t.organizer : t.player}</span>
          <strong>{currentRole.name}</strong>
        </div>
        <div className="rules-modal-topic">
          <span className="eyebrow">{topicIndex + 1}/{topics.length}</span>
          <h3>{currentTopic.title}</h3>
          <p>{currentTopic.summary}</p>
          {showDetails && <div className="rules-modal-details">{currentTopic.details}</div>}
          <button className="rules-modal-details-toggle" type="button" onClick={() => setShowDetails((value) => !value)}>
            {showDetails ? t.less : t.more}
          </button>
        </div>
        <p className="rules-modal-notice">{t.notice}</p>
        <div className="rules-modal-actions">
          <button className="button secondary" type="button" onClick={onCancel}>{t.cancel}</button>
          <button className="button primary" type="button" onClick={acknowledgeCurrentTopic}>
            {roleIndex === roles.length - 1 && topicIndex === topics.length - 1
              ? t.finish
              : topicIndex === topics.length - 1 ? t.nextPerson : t.next}
          </button>
        </div>
      </section>
    </div>
  );
}
