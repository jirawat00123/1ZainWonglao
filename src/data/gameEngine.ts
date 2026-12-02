import type { DifficultyLevel, GameCountUnit, PlayMode, TeamSetupMode } from "./gameSettings";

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
    updatedAt: now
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

  return {
    ...run,
    currentRound: run.currentRound + 1,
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
