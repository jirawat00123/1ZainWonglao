import type { DifficultyLevel, GameCountUnit, PlayMode, TeamSetupMode } from "./gameSettings";

export type RuleAcknowledgementTopic =
  | "game-rules"
  | "difficulty"
  | "scoring"
  | "skip"
  | "adult-warning";

export interface RuleSkipEvent {
  id: string;
  actorId: string;
  difficulty: DifficultyLevel;
  round: number;
  createdAt: string;
  pointsDelta: number;
  outcome: "free-skip-no-reward" | "penalty" | "quota-used";
}

export interface RulePunishmentEvent {
  id: string;
  actorId: string;
  difficulty: DifficultyLevel;
  round: number;
  category?: string;
  createdAt: string;
  reason: "high-skip-quota-exhausted";
  text?: { th: string; en: string };
}

export interface DifficultyChangeRecord {
  from: DifficultyLevel;
  to: DifficultyLevel;
  changedBy: string;
  requestedAt: string;
  effectiveFromRound: number;
}

export interface PendingDifficultyChange {
  difficulty: DifficultyLevel;
  changedBy: string;
  requestedAt: string;
  effectiveFromRound: number;
}

export interface RuleSafetyStopEvent {
  id: string;
  actorId: string;
  difficulty: DifficultyLevel;
  round: number;
  category?: string;
  createdAt: string;
}

export interface RuleUnsuitableTaskEvent {
  id: string;
  actorId: string;
  difficulty: DifficultyLevel;
  round: number;
  category?: string;
  reason: "participant-count" | "situation-mismatch";
  createdAt: string;
}

export interface RuleCompletionEvent {
  id: string;
  actorId: string;
  difficulty: DifficultyLevel;
  round: number;
  category?: string;
  createdAt: string;
  pointsAwarded: number;
}

export interface GameRulesState {
  /** Keyed by game ID + difficulty + player/team ID so changing difficulty never resets a previous quota. */
  skipUsage: Record<string, number>;
  /** Game-specific internal scores, kept separate from Ranking Points and legacy Quiz scores. */
  scores: Record<string, number>;
  /** Acknowledgements are keyed by "organizer" or participant ID. */
  acknowledgements: Record<string, RuleAcknowledgementTopic[]>;
  skipEvents: RuleSkipEvent[];
  punishmentEvents: RulePunishmentEvent[];
  safetyStopEvents: RuleSafetyStopEvent[];
  unsuitableTaskEvents: RuleUnsuitableTaskEvent[];
  completionEvents: RuleCompletionEvent[];
  difficultyChanges: DifficultyChangeRecord[];
  pendingDifficulty?: PendingDifficultyChange;
}

export interface GameParticipant {
  id: string;
  name: string;
}

export interface GameTeam {
  id: string;
  name: string;
  memberIds: string[];
  memberNames: string[];
}

export interface TurnSlot {
  id: string;
  name: string;
  kind: "player" | "team";
  memberNames: string[];
}

export interface GamePlayState {
  contentCategory?: string;
  contentCategories?: string[];
  currentContentId?: string | null;
  currentContent?: { th: string; en: string } | null;
  promptType?: "truth" | "dare";
  currentOptions?: { th: string[]; en: string[] } | null;
  correctOptionIndex?: number | null;
  currentExplanation?: { th: string; en: string } | null;
  selectedOptionIndex?: number | null;
  answerRevealed?: boolean;
  quizScores?: Record<string, number>;
  currentTargetId?: string | null;
  currentSpecialTask?: { id: string; category: string; kind: "punishment" | "follow-up"; text: { th: string; en: string } } | null;
  currentVoterIndex?: number;
  votes?: Record<string, string>;
  revealed?: boolean;
}

export type GameRunStatus = "playing" | "paused" | "completed";

export interface GameRun {
  id: string;
  gameId: string;
  difficulty: DifficultyLevel;
  amount: number;
  unit: GameCountUnit;
  playMode: PlayMode;
  teamSetupMode: TeamSetupMode | null;
  participants: GameParticipant[];
  teams: GameTeam[];
  turnOrder: TurnSlot[];
  currentRound: number;
  currentTurnIndex: number;
  totalRounds: number;
  status: GameRunStatus;
  startedAt: string;
  updatedAt: string;
  completedAt?: string;
  gameplay?: GamePlayState;
  /** Optional for backwards compatibility with Party Sessions saved before Phase 3 Foundation. */
  rules?: GameRulesState;
}

export interface CreateGameRunInput {
  gameId: string;
  difficulty: DifficultyLevel;
  amount: number;
  unit: GameCountUnit;
  playMode: PlayMode;
  teamSetupMode: TeamSetupMode | null;
  participants: GameParticipant[];
  teams: GameTeam[];
  ruleAcknowledgements?: Record<string, RuleAcknowledgementTopic[]>;
}

function createId(prefix: string): string {
  const value = typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
  return prefix + "-" + value;
}

export function createGameRun(input: CreateGameRunInput): GameRun {
  if (input.participants.length === 0) {
    throw new Error("A game session needs at least one participant.");
  }
  if (!Number.isSafeInteger(input.amount) || input.amount < 1) {
    throw new Error("The session amount must be a positive whole number.");
  }

  const turnOrder: TurnSlot[] = input.playMode === "team"
    ? input.teams.map((team) => ({
        id: team.id,
        name: team.name,
        kind: "team",
        memberNames: [...team.memberNames]
      }))
    : input.participants.map((player) => ({
        id: player.id,
        name: player.name,
        kind: "player",
        memberNames: [player.name]
      }));

  if (turnOrder.length === 0) {
    throw new Error("The selected play mode has no valid turn order.");
  }

  const now = new Date().toISOString();
  return {
    id: createId("game-run"),
    gameId: input.gameId,
    difficulty: input.difficulty,
    amount: input.amount,
    unit: input.unit,
    playMode: input.playMode,
    teamSetupMode: input.playMode === "team" ? input.teamSetupMode : null,
    participants: input.participants.map(({ id, name }) => ({ id, name })),
    teams: input.teams.map((team) => ({
      ...team,
      memberIds: [...team.memberIds],
      memberNames: [...team.memberNames]
    })),
    turnOrder,
    currentRound: 1,
    currentTurnIndex: 0,
    totalRounds: input.amount,
    status: "playing",
    startedAt: now,
    updatedAt: now,
    rules: {
      skipUsage: {},
      scores: {},
      acknowledgements: input.ruleAcknowledgements ?? {},
      skipEvents: [],
      punishmentEvents: [],
      safetyStopEvents: [],
      unsuitableTaskEvents: [],
      completionEvents: [],
      difficultyChanges: []
    }
  };
}

export function pauseGameRun(run: GameRun): GameRun {
  if (run.status !== "playing") return run;
  return { ...run, status: "paused", updatedAt: new Date().toISOString() };
}

export function resumeGameRun(run: GameRun): GameRun {
  if (run.status !== "paused") return run;
  return { ...run, status: "playing", updatedAt: new Date().toISOString() };
}

export function finishGameRun(run: GameRun): GameRun {
  if (run.status === "completed") return run;
  const now = new Date().toISOString();
  return { ...run, status: "completed", completedAt: now, updatedAt: now };
}

export function advanceGameRun(run: GameRun): GameRun {
  if (run.status !== "playing") return run;

  const now = new Date().toISOString();
  const isLastTurn = run.currentTurnIndex >= run.turnOrder.length - 1;
  if (!isLastTurn) {
    return {
      ...run,
      currentTurnIndex: run.currentTurnIndex + 1,
      updatedAt: now
    };
  }

  if (run.currentRound >= run.totalRounds) {
    return {
      ...run,
      status: "completed",
      completedAt: now,
      updatedAt: now
    };
  }

  const nextRound = run.currentRound + 1;
  const pending = run.rules?.pendingDifficulty;
  const applyPending = Boolean(pending && nextRound >= pending.effectiveFromRound);
  const rules = run.rules && applyPending && pending
    ? {
        ...run.rules,
        pendingDifficulty: undefined,
        difficultyChanges: [
          ...run.rules.difficultyChanges,
          {
            from: run.difficulty,
            to: pending.difficulty,
            changedBy: pending.changedBy,
            requestedAt: pending.requestedAt,
            effectiveFromRound: pending.effectiveFromRound
          }
        ]
      }
    : run.rules;

  return {
    ...run,
    difficulty: applyPending && pending ? pending.difficulty : run.difficulty,
    rules,
    currentRound: nextRound,
    currentTurnIndex: 0,
    updatedAt: now
  };
}

export function getGameRunProgress(run: GameRun): number {
  const totalSteps = run.totalRounds * run.turnOrder.length;
  const completedSteps = (run.currentRound - 1) * run.turnOrder.length
    + run.currentTurnIndex
    + (run.status === "completed" ? 1 : 0);
  return Math.min(100, Math.round((completedSteps / totalSteps) * 100));
}

export function getCurrentTurn(run: GameRun): TurnSlot | null {
  return run.turnOrder[run.currentTurnIndex] ?? null;
}
