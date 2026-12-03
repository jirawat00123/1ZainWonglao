import type { DifficultyLevel } from "./gameSettings";
import type {
  GameRun,
  GameRulesState,
  RuleAcknowledgementTopic,
  RulePunishmentEvent,
  RuleSkipEvent,
  RuleSafetyStopEvent,
  RuleUnsuitableTaskEvent,
  RuleCompletionEvent
} from "./gameEngine";

export type GameRuleId =
  | "random-wheel"
  | "never-have-i-ever"
  | "most-likely-to"
  | "truth-or-dare"
  | "quiz"
  | "charades"
  | "reaction-test"
  | "kings-cup"
  | "deep-talk-couples";

export interface GameRulePolicy {
  highSkipQuota: number;
  mediumSkipPenalty: number;
  missionCompletionPoints: number;
  highDifficultyPunishment: boolean;
  teamQuotaInTeamMode: boolean;
}

export const GAME_RULE_POLICIES: Record<GameRuleId, GameRulePolicy> = {
  "random-wheel": { highSkipQuota: 1, mediumSkipPenalty: 1, missionCompletionPoints: 1, highDifficultyPunishment: true, teamQuotaInTeamMode: true },
  "never-have-i-ever": { highSkipQuota: 2, mediumSkipPenalty: 1, missionCompletionPoints: 1, highDifficultyPunishment: true, teamQuotaInTeamMode: true },
  "most-likely-to": { highSkipQuota: 1, mediumSkipPenalty: 1, missionCompletionPoints: 1, highDifficultyPunishment: true, teamQuotaInTeamMode: true },
  "truth-or-dare": { highSkipQuota: 2, mediumSkipPenalty: 1, missionCompletionPoints: 1, highDifficultyPunishment: true, teamQuotaInTeamMode: true },
  quiz: { highSkipQuota: 1, mediumSkipPenalty: 1, missionCompletionPoints: 1, highDifficultyPunishment: true, teamQuotaInTeamMode: true },
  charades: { highSkipQuota: 1, mediumSkipPenalty: 1, missionCompletionPoints: 1, highDifficultyPunishment: true, teamQuotaInTeamMode: true },
  "reaction-test": { highSkipQuota: 1, mediumSkipPenalty: 1, missionCompletionPoints: 1, highDifficultyPunishment: true, teamQuotaInTeamMode: true },
  "kings-cup": { highSkipQuota: 2, mediumSkipPenalty: 1, missionCompletionPoints: 1, highDifficultyPunishment: true, teamQuotaInTeamMode: true },
  "deep-talk-couples": { highSkipQuota: 1, mediumSkipPenalty: 1, missionCompletionPoints: 1, highDifficultyPunishment: true, teamQuotaInTeamMode: false }
};

export interface SkipStatus {
  limited: boolean;
  used: number;
  total: number | null;
  remaining: number | null;
  allowed: boolean;
}

export interface SkipResult {
  allowed: boolean;
  requiresPunishment: boolean;
  remaining: number | null;
  run: GameRun;
}


function getNormalizedRules(run: GameRun): GameRulesState {
  const fallback = createEmptyGameRulesState();
  const stored = run.rules;
  return {
    ...fallback,
    ...(stored ?? {}),
    skipUsage: stored?.skipUsage ?? {},
    scores: stored?.scores ?? {},
    acknowledgements: stored?.acknowledgements ?? {},
    skipEvents: stored?.skipEvents ?? [],
    punishmentEvents: stored?.punishmentEvents ?? [],
    safetyStopEvents: stored?.safetyStopEvents ?? [],
    unsuitableTaskEvents: stored?.unsuitableTaskEvents ?? [],
    completionEvents: stored?.completionEvents ?? [],
    difficultyChanges: stored?.difficultyChanges ?? []
  };
}

export function getGameRulePolicy(gameId: string): GameRulePolicy {
  const policy = GAME_RULE_POLICIES[gameId as GameRuleId];
  if (!policy) {
    throw new Error(`No shared game-rule policy is configured for "${gameId}".`);
  }
  return policy;
}

export function getRuleActorId(run: GameRun, turnId?: string): string {
  const actorId = turnId ?? run.turnOrder[run.currentTurnIndex]?.id;
  if (!actorId) throw new Error("A skip or score action needs a current player or team.");
  return actorId;
}

export function getSkipQuotaKey(gameId: string, difficulty: DifficultyLevel, actorId: string): string {
  return `${gameId}:${difficulty}:${actorId}`;
}

export function getSkipStatus(run: GameRun, actorId = getRuleActorId(run)): SkipStatus {
  const policy = getGameRulePolicy(run.gameId);
  if (run.difficulty !== "high") {
    return { limited: false, used: 0, total: null, remaining: null, allowed: true };
  }

  const key = getSkipQuotaKey(run.gameId, run.difficulty, actorId);
  const used = run.rules?.skipUsage?.[key] ?? 0;
  const remaining = Math.max(0, policy.highSkipQuota - used);
  return {
    limited: true,
    used,
    total: policy.highSkipQuota,
    remaining,
    allowed: remaining > 0
  };
}

function appendSkipEvent(
  previous: RuleSkipEvent[],
  event: RuleSkipEvent
): RuleSkipEvent[] {
  return [...previous, event];
}

export function applySkip(run: GameRun, actorId = getRuleActorId(run)): SkipResult {
  const policy = getGameRulePolicy(run.gameId);
  const rules = getNormalizedRules(run);
  const now = new Date().toISOString();

  if (run.difficulty === "high") {
    const key = getSkipQuotaKey(run.gameId, run.difficulty, actorId);
    const used = rules.skipUsage[key] ?? 0;
    if (used >= policy.highSkipQuota) {
      return {
        allowed: false,
        requiresPunishment: true,
        remaining: 0,
        run: { ...run, rules }
      };
    }

    const nextUsed = used + 1;
    const event: RuleSkipEvent = {
      id: `skip-${now}-${nextUsed}`,
      actorId,
      difficulty: run.difficulty,
      round: run.currentRound,
      createdAt: now,
      pointsDelta: 0,
      outcome: "quota-used"
    };
    const nextRules: GameRulesState = {
      ...rules,
      skipUsage: { ...rules.skipUsage, [key]: nextUsed },
      skipEvents: appendSkipEvent(rules.skipEvents, event)
    };
    return {
      allowed: true,
      requiresPunishment: false,
      remaining: Math.max(0, policy.highSkipQuota - nextUsed),
      run: { ...run, rules: nextRules, updatedAt: now }
    };
  }

  const pointsDelta = run.difficulty === "medium" ? -policy.mediumSkipPenalty : 0;
  const nextScores = pointsDelta === 0 || run.gameId === "quiz"
    ? rules.scores
    : { ...rules.scores, [actorId]: (rules.scores[actorId] ?? 0) + pointsDelta };
  const nextGameplay = run.gameId === "quiz" && pointsDelta !== 0
    ? {
        ...(run.gameplay ?? {}),
        quizScores: {
          ...(run.gameplay?.quizScores ?? {}),
          [actorId]: (run.gameplay?.quizScores?.[actorId] ?? 0) + pointsDelta
        }
      }
    : run.gameplay;
  const event: RuleSkipEvent = {
    id: `skip-${now}`,
    actorId,
    difficulty: run.difficulty,
    round: run.currentRound,
    createdAt: now,
    pointsDelta,
    outcome: run.difficulty === "basic" ? "free-skip-no-reward" : "penalty"
  };
  return {
    allowed: true,
    requiresPunishment: false,
    remaining: null,
    run: {
      ...run,
      rules: {
        ...rules,
        scores: nextScores,
        skipEvents: appendSkipEvent(rules.skipEvents, event)
      },
      gameplay: nextGameplay,
      updatedAt: now
    }
  };
}

export function recordMissionCompletion(run: GameRun, actorId = getRuleActorId(run)): GameRun {
  if (run.gameId === "quiz") return run;
  const policy = getGameRulePolicy(run.gameId);
  const rules = getNormalizedRules(run);
  const now = new Date().toISOString();
  const event: RuleCompletionEvent = {
    id: `completion-${now}-${rules.completionEvents.length + 1}`,
    actorId,
    difficulty: run.difficulty,
    round: run.currentRound,
    createdAt: now,
    pointsAwarded: policy.missionCompletionPoints
  };
  return {
    ...run,
    rules: {
      ...rules,
      scores: {
        ...rules.scores,
        [actorId]: (rules.scores[actorId] ?? 0) + policy.missionCompletionPoints
      },
      completionEvents: [...(rules.completionEvents ?? []), event]
    },
    updatedAt: now
  };
}

export interface RandomPunishmentSelection {
  id: string;
  category: string;
  text: { th: string; en: string };
  usedContentIds: Record<string, string[]>;
}

const punishmentBank: Record<string, Record<DifficultyLevel, Array<{ th: string; en: string }>>> = {
  general: {
    basic: [{ th: "เล่าเรื่องขำ ๆ ที่เกิดขึ้นกับตัวเองหนึ่งเรื่อง", en: "Tell one funny story that happened to you." }],
    medium: [{ th: "แต่งเรื่องสั้นจากคำ 3 คำที่เพื่อนเลือกให้ภายใน 30 วินาที", en: "Make up a 30-second story using three words chosen by the group." }],
    high: [{ th: "เล่าเรื่องสด 60 วินาที โดยต้องเชื่อมคำ 5 คำที่กลุ่มเลือกให้ครบ", en: "Tell a 60-second improvised story that includes five words chosen by the group." }]
  },
  friends: {
    basic: [{ th: "กล่าวคำชมเพื่อนหนึ่งคนอย่างจริงใจ", en: "Give one friend a sincere compliment." }],
    medium: [{ th: "บอกจุดเด่นของเพื่อน 3 คนโดยห้ามใช้คำซ้ำ", en: "Name a strength of three friends without repeating an adjective." }],
    high: [{ th: "กล่าวคำขอบคุณเพื่อน 3 คน พร้อมยกตัวอย่างสิ่งที่ประทับใจ", en: "Thank three friends and give a specific example of why you appreciate them." }]
  },
  love: {
    basic: [{ th: "บอกคุณสมบัติหนึ่งอย่างที่ทำให้คนคนหนึ่งน่าประทับใจ", en: "Name one quality that makes someone attractive to you." }],
    medium: [{ th: "เล่าโมเมนต์โรแมนติกในจินตนาการภายใน 30 วินาที", en: "Describe an imagined romantic moment in 30 seconds." }],
    high: [{ th: "แต่งคำพูดชวนเดตแบบสร้างสรรค์ให้จบภายใน 45 วินาที", en: "Create an original invitation for a date within 45 seconds." }]
  },
  humor: {
    basic: [{ th: "ทำเสียงตัวละครสมมติให้กลุ่มทาย", en: "Use a funny character voice for the group to guess." }],
    medium: [{ th: "เลียนแบบเหตุการณ์ในชีวิตประจำวันโดยห้ามพูด 20 วินาที", en: "Act out an everyday situation silently for 20 seconds." }],
    high: [{ th: "แสดงละครใบ้ 3 ฉากต่อเนื่องให้กลุ่มทายภายใน 45 วินาที", en: "Perform a three-scene silent skit for the group to guess within 45 seconds." }]
  },
  secrets: {
    basic: [{ th: "เล่าเรื่องเล็ก ๆ ที่คนในกลุ่มอาจยังไม่เคยรู้ โดยเลือกเล่าได้เอง", en: "Share a small, harmless fact the group may not know; choose what to share." }],
    medium: [{ th: "เล่าความเข้าใจผิดที่คนอื่นเคยมีเกี่ยวกับคุณ", en: "Share a misconception someone once had about you." }],
    high: [{ th: "เล่าบทเรียนจากการตัดสินใจที่ยากหนึ่งเรื่อง โดยไม่จำเป็นต้องเปิดเผยชื่อหรือรายละเอียดส่วนตัว", en: "Share one lesson from a difficult decision without revealing names or private details." }]
  },
  science: {
    basic: [{ th: "อธิบายปรากฏการณ์ธรรมชาติหนึ่งอย่างด้วยคำง่าย ๆ", en: "Explain one natural phenomenon in simple terms." }],
    medium: [{ th: "อธิบายหลักการวิทยาศาสตร์หนึ่งอย่างภายใน 30 วินาที", en: "Explain one scientific principle within 30 seconds." }],
    high: [{ th: "ยกตัวอย่างการใช้หลักวิทยาศาสตร์แก้ปัญหาในชีวิตประจำวัน 3 แบบ", en: "Give three examples of using science to solve everyday problems." }]
  },
  history: {
    basic: [{ th: "เล่าเหตุการณ์ทางประวัติศาสตร์หนึ่งเหตุการณ์ที่คุณสนใจ", en: "Describe one historical event that interests you." }],
    medium: [{ th: "เรียงเหตุการณ์สำคัญ 3 เหตุการณ์ตามลำดับเวลา", en: "Put three important historical events in chronological order." }],
    high: [{ th: "อธิบายสาเหตุและผลกระทบของเหตุการณ์ทางประวัติศาสตร์หนึ่งเหตุการณ์", en: "Explain the causes and consequences of one historical event." }]
  },
  geography: {
    basic: [{ th: "บอกประเทศหนึ่งประเทศและสิ่งที่คุณอยากไปดูที่นั่น", en: "Name a country and one thing you would like to see there." }],
    medium: [{ th: "อธิบายเส้นทางท่องเที่ยว 3 จุดในประเทศที่กลุ่มเลือก", en: "Describe a three-stop travel route in a country chosen by the group." }],
    high: [{ th: "วางแผนทริปข้ามภูมิภาคพร้อมเหตุผลเลือกเส้นทางภายใน 60 วินาที", en: "Plan a cross-region trip and justify the route within 60 seconds." }]
  },
  technology: {
    basic: [{ th: "บอกเทคโนโลยีหนึ่งอย่างที่ช่วยให้ชีวิตง่ายขึ้น", en: "Name one technology that makes life easier." }],
    medium: [{ th: "อธิบายวิธีใช้แอปหนึ่งแอปให้คนที่ไม่เคยใช้เข้าใจ", en: "Explain how to use an app to someone who has never used it." }],
    high: [{ th: "เสนอแนวคิดเทคโนโลยีเพื่อแก้ปัญหาในชีวิตจริง พร้อมอธิบายวิธีทำงาน", en: "Propose a technology idea to solve a real-life problem and explain how it works." }]
  },
  entertainment: {
    basic: [{ th: "ฮัมทำนองเพลงที่ชอบให้กลุ่มทาย", en: "Hum a tune you like for the group to guess." }],
    medium: [{ th: "เล่าเรื่องย่อภาพยนตร์หรือซีรีส์โดยห้ามบอกชื่อ", en: "Summarize a film or series without naming it." }],
    high: [{ th: "ใบ้ผลงานบันเทิง 3 เรื่องต่อเนื่องโดยใช้คำใบ้ไม่เกินเรื่องละ 5 คำ", en: "Clue three entertainment titles in a row using no more than five words each." }]
  }
};

const gamePenaltyLeadIn: Record<string, { th: string; en: string }> = {
  "random-wheel": { th: "ผู้เล่นที่ถูกวงล้อเลือก", en: "The player selected by the wheel" },
  "never-have-i-ever": { th: "ผู้เล่นที่ถึงตา", en: "The current player" },
  "most-likely-to": { th: "ผู้เล่นที่ได้รับคะแนนโหวตสูงสุด", en: "The top-voted player" },
  "truth-or-dare": { th: "ผู้เล่นที่ถึงตา", en: "The current player" },
  quiz: { th: "ผู้เล่นหรือทีมที่ถึงตา", en: "The current player or team" },
  charades: { th: "ผู้เล่นหรือทีมที่ถึงตา", en: "The current player or team" },
  "reaction-test": { th: "ผู้เล่นที่แพ้รอบนี้", en: "The player who lost this round" },
  "kings-cup": { th: "ผู้เล่นที่จั่วไพ่", en: "The player who drew the card" },
  "deep-talk-couples": { th: "ผู้เล่นที่ถึงตา", en: "The current player" }
};

export function getRandomPunishment(
  gameId: string,
  difficulty: DifficultyLevel,
  categories: string[],
  usedContentIds: Record<string, string[]> = {}
): RandomPunishmentSelection | null {
  const selectedCategories = [...new Set(categories)].sort();
  const pack = selectedCategories.flatMap((category) =>
    (punishmentBank[category]?.[difficulty] ?? []).map((task, index) => ({
      category,
      task,
      index,
      id: `penalty-${gameId}-${difficulty}-${category}-${index}`
    }))
  );
  if (pack.length === 0) return null;

  const available = pack.filter((item) =>
    !(usedContentIds[`rule-task:${gameId}:${difficulty}:${item.category}`] ?? []).includes(item.id)
  );
  const cycleReset = available.length === 0;
  const pool = cycleReset ? pack : available;
  const selected = pool[Math.floor(Math.random() * pool.length)];
  const nextUsed = { ...usedContentIds };

  if (cycleReset) {
    selectedCategories.forEach((category) => {
      nextUsed[`rule-task:${gameId}:${difficulty}:${category}`] = [];
    });
  }
  const historyKey = `rule-task:${gameId}:${difficulty}:${selected.category}`;
  const previous = cycleReset ? [] : (nextUsed[historyKey] ?? []);
  nextUsed[historyKey] = [...previous, selected.id];

  return {
    id: selected.id,
    category: selected.category,
    text: {
      th: `${gamePenaltyLeadIn[gameId]?.th ?? "ผู้เล่น"}: ${selected.task.th}`,
      en: `${gamePenaltyLeadIn[gameId]?.en ?? "The player"}: ${selected.task.en}`
    },
    usedContentIds: nextUsed
  };
}

export function recordPunishment(
  run: GameRun,
  actorId = getRuleActorId(run),
  category?: string,
  text?: { th: string; en: string }
): GameRun {
  const rules = getNormalizedRules(run);
  const event: RulePunishmentEvent = {
    id: `punishment-${Date.now()}-${rules.punishmentEvents.length + 1}`,
    actorId,
    difficulty: run.difficulty,
    round: run.currentRound,
    category,
    createdAt: new Date().toISOString(),
    reason: "high-skip-quota-exhausted",
    text
  };
  return {
    ...run,
    rules: { ...rules, punishmentEvents: [...rules.punishmentEvents, event] },
    updatedAt: new Date().toISOString()
  };
}


export function recordSafetyStop(
  run: GameRun,
  actorId = getRuleActorId(run),
  category?: string
): GameRun {
  const rules = getNormalizedRules(run);
  const event: RuleSafetyStopEvent = {
    id: `safety-stop-${Date.now()}-${(rules.safetyStopEvents ?? []).length + 1}`,
    actorId,
    difficulty: run.difficulty,
    round: run.currentRound,
    category,
    createdAt: new Date().toISOString()
  };
  return {
    ...run,
    rules: { ...rules, safetyStopEvents: [...(rules.safetyStopEvents ?? []), event] },
    updatedAt: new Date().toISOString()
  };
}

export function recordUnsuitableTask(
  run: GameRun,
  reason: RuleUnsuitableTaskEvent["reason"],
  actorId = getRuleActorId(run),
  category?: string
): GameRun {
  const rules = getNormalizedRules(run);
  const event: RuleUnsuitableTaskEvent = {
    id: `unsuitable-${Date.now()}-${(rules.unsuitableTaskEvents ?? []).length + 1}`,
    actorId,
    difficulty: run.difficulty,
    round: run.currentRound,
    category,
    reason,
    createdAt: new Date().toISOString()
  };
  return {
    ...run,
    rules: { ...rules, unsuitableTaskEvents: [...(rules.unsuitableTaskEvents ?? []), event] },
    updatedAt: new Date().toISOString()
  };
}

export function requestDifficultyChange(
  run: GameRun,
  difficulty: DifficultyLevel,
  changedBy: string
): GameRun {
  if (difficulty === run.difficulty && !run.rules?.pendingDifficulty) return run;
  const rules = getNormalizedRules(run);
  return {
    ...run,
    rules: {
      ...rules,
      pendingDifficulty: {
        difficulty,
        changedBy,
        requestedAt: new Date().toISOString(),
        effectiveFromRound: run.currentRound + 1
      }
    },
    updatedAt: new Date().toISOString()
  };
}

export function applyPendingDifficultyAtRoundStart(run: GameRun): GameRun {
  const pending = run.rules?.pendingDifficulty;
  if (!pending || run.currentRound < pending.effectiveFromRound) return run;
  const previous = run.difficulty;
  return {
    ...run,
    difficulty: pending.difficulty,
    rules: {
      ...run.rules!,
      pendingDifficulty: undefined,
      difficultyChanges: [
        ...(run.rules!.difficultyChanges ?? []),
        {
          from: previous,
          to: pending.difficulty,
          changedBy: pending.changedBy,
          requestedAt: pending.requestedAt,
          effectiveFromRound: pending.effectiveFromRound
        }
      ]
    },
    updatedAt: new Date().toISOString()
  };
}

export function createEmptyGameRulesState(
  acknowledgements: Record<string, RuleAcknowledgementTopic[]> = {}
): GameRulesState {
  return {
    skipUsage: {},
    scores: {},
    acknowledgements,
    skipEvents: [],
    punishmentEvents: [],
    safetyStopEvents: [],
    unsuitableTaskEvents: [],
    completionEvents: [],
    difficultyChanges: []
  };
}

export function getDifficultyDescription(
  gameId: string,
  difficulty: DifficultyLevel,
  language: "th" | "en"
): string {
  const names: Record<string, Record<DifficultyLevel, { th: string; en: string }>> = {
    "random-wheel": {
      basic: { th: "สุ่มผู้เล่นและทำกิจกรรมเบา ๆ ตามกติกา สามารถข้ามได้โดยไม่ได้คะแนนกิจกรรมนั้น", en: "Randomly select a player for a light activity. Skips do not earn activity points." },
      medium: { th: "เพิ่มเงื่อนไขของกิจกรรมและความท้าทาย การข้ามจะถูกหัก 1 คะแนน", en: "Activities add more conditions and challenge. Each skip deducts 1 point." },
      high: { th: "กิจกรรมมีเงื่อนไขท้าทายมากขึ้น มีโควต้าข้ามจำกัด เมื่อใช้หมดแล้วการปฏิเสธภารกิจจะเข้าสู่บทลงโทษ", en: "Activities have more challenging conditions and limited skips. Refusing after the quota is exhausted triggers a penalty." }
    },
    "never-have-i-ever": {
      basic: { th: "คำถามเป็นเรื่องทั่วไป ข้ามได้ไม่จำกัดแต่ไม่ได้คะแนนของข้อนั้น", en: "Prompts stay light. You may skip freely, but earn no point for skipped prompts." },
      medium: { th: "คำถามมีความเป็นส่วนตัวมากขึ้น ข้ามได้แต่ถูกหัก 1 คะแนน", en: "Prompts become more personal. Skips are unlimited but deduct 1 point." },
      high: { th: "คำถามเข้มข้นและท้าทายขึ้น มีโควต้าข้ามจำกัด เมื่อหมดแล้วการไม่ตอบจะเข้าสู่บทลงโทษ", en: "Prompts are more intense. Skips are limited; refusing after the quota is exhausted triggers a penalty." }
    },
    "most-likely-to": {
      basic: { th: "โหวตคำถามทั่วไปอย่างสนุกสนาน ข้ามได้ไม่จำกัดแต่ไม่ได้คะแนนภารกิจ", en: "Vote on light prompts. Skips are unlimited but earn no activity point." },
      medium: { th: "คำถามมีความท้าทายและเจาะจงขึ้น ข้ามได้แต่ถูกหัก 1 คะแนน", en: "Prompts become more challenging and specific. Each skip deducts 1 point." },
      high: { th: "คำถามเข้มข้นขึ้น ผู้ได้คะแนนโหวตสูงสุดรับภารกิจต่อยอด มีโควต้าข้ามจำกัด", en: "Prompts are more intense. The top-voted player receives a follow-up task, with limited skips." }
    },
    "truth-or-dare": {
      basic: { th: "เลือกจริงหรือกล้าจากคำถามและกิจกรรมเบา ๆ ข้ามได้ไม่จำกัดแต่ไม่ได้คะแนนภารกิจ", en: "Choose light Truth or Dare prompts. Skips are unlimited but earn no activity point." },
      medium: { th: "คำถามและภารกิจท้าทายขึ้น การข้ามถูกหัก 1 คะแนน", en: "Truth and Dare prompts are more challenging. Each skip deducts 1 point." },
      high: { th: "คำถามและภารกิจเข้มข้นขึ้น มีโควต้าข้ามจำกัด หากหมดแล้วไม่ทำภารกิจจะได้รับบทลงโทษ", en: "Prompts are more intense. Skips are limited; refusing after the quota is exhausted triggers a penalty." }
    },
    quiz: {
      basic: { th: "คำถามความรู้พื้นฐาน ตัวเลือกตรงไปตรงมา ข้ามได้แต่ไม่ได้คะแนนข้อนั้น", en: "Basic knowledge questions with straightforward choices. Skipped questions earn no point." },
      medium: { th: "คำถามต้องคิดวิเคราะห์มากขึ้น ข้ามได้แต่ถูกหัก 1 คะแนน", en: "Questions require more reasoning. Each skip deducts 1 point." },
      high: { th: "คำถามมีความซับซ้อนและตัวเลือกใกล้เคียงกัน มีโควต้าข้ามจำกัด", en: "Questions are more complex with closer answer choices. Skips are limited." }
    },
    charades: {
      basic: { th: "คำใบ้เข้าใจง่ายและมีเวลาเพียงพอ ข้ามได้ไม่จำกัดแต่ไม่ได้คะแนนรอบนั้น", en: "Easy words with comfortable time. Skips earn no round point." },
      medium: { th: "คำใบ้ยากขึ้นและมีเวลาจำกัด การข้ามหัก 1 คะแนนทีม", en: "Harder words and shorter time. Each skip deducts 1 team point." },
      high: { th: "คำใบ้ซับซ้อนและมีเงื่อนไขเพิ่ม ทีมมีโควต้าข้ามจำกัด", en: "Complex words with extra constraints. Teams have limited skips." }
    },
    "reaction-test": {
      basic: { th: "ทดสอบปฏิกิริยาโดยไม่มีบทลงโทษผู้แพ้ ข้ามได้ไม่จำกัดแต่ไม่ได้คะแนนรอบนั้น", en: "Test reflexes without loser penalties. Skips earn no round point." },
      medium: { th: "เพิ่มจังหวะหลอกและความเร็ว ผู้แพ้มีบทลงโทษ และการข้ามหัก 1 คะแนน", en: "Faster rounds with decoys. The loser receives a penalty and skips deduct 1 point." },
      high: { th: "เพิ่มความเร็วและเงื่อนไขซับซ้อน ผู้แพ้มีบทลงโทษและมีโควต้าข้ามจำกัด", en: "Faster, more complex rounds. Losers receive penalties and skips are limited." }
    },
    "kings-cup": {
      basic: { th: "ไพ่กำหนดกิจกรรมเบา ๆ ข้ามได้ไม่จำกัดแต่ไม่ได้คะแนนกิจกรรมนั้น", en: "Cards assign light activities. Skips earn no activity point." },
      medium: { th: "ไพ่เพิ่มเงื่อนไขและกิจกรรมท้าทาย การข้ามหัก 1 คะแนน", en: "Cards add conditions and challenges. Each skip deducts 1 point." },
      high: { th: "ไพ่มีภารกิจหลายขั้นและเงื่อนไขเข้มข้น มีโควต้าข้ามจำกัด", en: "Cards contain multi-step, intense activities with limited skips." }
    },
    "deep-talk-couples": {
      basic: { th: "คำถามและกิจกรรมคู่รักเน้นความสบายใจ ข้ามได้ไม่จำกัดแต่ไม่ได้คะแนนข้อนั้น", en: "Prompts and couple activities stay comfortable. Skips earn no point." },
      medium: { th: "คำถามส่วนตัวและกิจกรรมใกล้ชิดมากขึ้น การข้ามหัก 1 คะแนน", en: "More personal prompts and closer activities. Each skip deducts 1 point." },
      high: { th: "คำถามและกิจกรรมคู่รักเข้มข้นขึ้น มีโควต้าข้ามจำกัดและบทลงโทษเมื่อปฏิเสธหลังใช้หมด", en: "More intense couple prompts and activities, with limited skips and penalties after the quota is exhausted." }
    }
  };
  return names[gameId]?.[difficulty]?.[language]
    ?? (language === "th" ? "เล่นตามกติกาและความท้าทายของระดับที่เลือก" : "Play using the rules and challenge level selected.");
}

export function getRequiredAcknowledgementTopics(hasAdultCategory: boolean): RuleAcknowledgementTopic[] {
  return hasAdultCategory
    ? ["game-rules", "difficulty", "scoring", "skip", "adult-warning"]
    : ["game-rules", "difficulty", "scoring", "skip"];
}

export function getSkipExplanation(gameId: string, difficulty: DifficultyLevel, language: "th" | "en"): string {
  const policy = getGameRulePolicy(gameId);
  if (difficulty === "basic") {
    return language === "th"
      ? "ข้ามได้ไม่จำกัด แต่จะไม่ได้คะแนนของภารกิจหรือข้อนั้น"
      : "Skip without a limit, but earn no point for the skipped activity or prompt.";
  }
  if (difficulty === "medium") {
    return language === "th"
      ? `ข้ามได้ไม่จำกัด แต่ถูกหัก ${policy.mediumSkipPenalty} คะแนนต่อครั้ง`
      : `Unlimited skips, with a deduction of ${policy.mediumSkipPenalty} point per skip.`;
  }
  return language === "th"
    ? `มีโควต้าข้าม ${policy.highSkipQuota} ครั้งต่อผู้เล่น/ทีมต่อเกม เมื่อใช้หมดแล้วไม่สามารถข้ามตามปกติ`
    : `You have ${policy.highSkipQuota} skip(s) per player/team per game. Normal skips are unavailable after the quota is used.`;
}
