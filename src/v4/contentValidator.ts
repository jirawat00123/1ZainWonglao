import {
  V4_GAME_IDS,
  type ContentIntensity,
  type ContentMode,
  type PackValidationResult,
  type V4ContentPack,
  type V4GameId
} from "./contentTypes";

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isContentMode(value: unknown): value is ContentMode {
  return value === "duo" || value === "group" || value === "both";
}

function isIntensity(value: unknown): value is ContentIntensity {
  return value === "chill" || value === "deep" || value === "18plus";
}

const CARD_RANKS = new Set(["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]);
const CARD_SUITS = new Set(["hearts", "diamonds", "clubs", "spades"]);

export function validateV4ContentPack(input: unknown): PackValidationResult {
  const errors: string[] = [];

  if (!isRecord(input)) {
    return { valid: false, errors: ["$ must be an object."] };
  }

  if (input.schemaVersion !== 1) errors.push("$.schemaVersion must equal 1.");
  if (!V4_GAME_IDS.includes(input.gameId as V4GameId)) {
    errors.push("$.gameId must be one of " + V4_GAME_IDS.join(", ") + ".");
  }
  if (!Number.isInteger(input.contentVersion) || Number(input.contentVersion) < 1) {
    errors.push("$.contentVersion must be a positive integer.");
  }
  if (!Array.isArray(input.cards)) {
    errors.push("$.cards must be an array.");
    return { valid: false, errors };
  }
  if (input.cards.length === 0) errors.push("$.cards must contain at least one schema fixture or content record.");

  const gameId = V4_GAME_IDS.includes(input.gameId as V4GameId)
    ? input.gameId as V4GameId
    : null;
  const seenIds = new Set<string>();

  input.cards.forEach((value, index) => {
    const path = "$.cards[" + index + "]";
    if (!isRecord(value)) {
      errors.push(path + " must be an object.");
      return;
    }

    if (!isNonEmptyString(value.id)) {
      errors.push(path + ".id must be a non-empty stable string.");
    } else if (seenIds.has(value.id)) {
      errors.push(path + ".id is duplicated in this pack: " + value.id + ".");
    } else {
      seenIds.add(value.id);
    }

    if (!isContentMode(value.mode)) errors.push(path + ".mode must be duo, group, or both.");
    if (typeof value.isNSFW !== "boolean") errors.push(path + ".isNSFW must be a boolean.");
    if (!isNonEmptyString(value.th)) errors.push(path + ".th must be a non-empty string.");
    if (!isNonEmptyString(value.en)) errors.push(path + ".en must be a non-empty string.");

    if (!gameId) continue;

    switch (gameId) {
      case "G1":
        if (value.kind !== "wheel-task") errors.push(path + ".kind must be wheel-task for G1.");
        if (!isNonEmptyString(value.category)) errors.push(path + ".category is required for G1.");
        if (value.isNSFW === true) errors.push(path + " G1 content cannot be Adult.");
        break;
      case "G2":
        if (value.kind !== "never-have-i-ever") errors.push(path + ".kind must be never-have-i-ever for G2.");
        if (!isNonEmptyString(value.category)) errors.push(path + ".category is required for G2.");
        if (value.isNSFW === true) errors.push(path + " G2 content cannot be Adult.");
        break;
      case "G3":
        if (value.kind !== "most-likely-to") errors.push(path + ".kind must be most-likely-to for G3.");
        if (!isNonEmptyString(value.category)) errors.push(path + ".category is required for G3.");
        if (value.mode !== "group") errors.push(path + " G3 content must be Group-only.");
        if (value.isNSFW === true) errors.push(path + " G3 content cannot be Adult.");
        break;
      case "G4":
        if (value.kind !== "truth-or-dare") errors.push(path + ".kind must be truth-or-dare for G4.");
        if (value.pool !== "truth" && value.pool !== "dare") errors.push(path + ".pool must be truth or dare for G4.");
        if (!isNonEmptyString(value.category)) errors.push(path + ".category is required for G4.");
        if (value.isNSFW === true && value.mode !== "duo") {
          errors.push(path + " G4 Adult content must be Duo-only.");
        }
        if (value.timerSeconds !== undefined && (
          typeof value.timerSeconds !== "number" || !Number.isFinite(value.timerSeconds) || value.timerSeconds <= 0
        )) {
          errors.push(path + ".timerSeconds must be a positive number when supplied.");
        }
        break;
      case "G8":
        if (value.kind !== "kings-cup-card") errors.push(path + ".kind must be kings-cup-card for G8.");
        if (!CARD_RANKS.has(String(value.rank))) errors.push(path + ".rank is not a standard card rank.");
        if (!CARD_SUITS.has(String(value.suit))) errors.push(path + ".suit must be a standard card suit.");
        if (value.mode !== "group") errors.push(path + " G8 content must be Group-only.");
        if (value.isNSFW === true) errors.push(path + " G8 content cannot be Adult.");
        break;
      case "G9":
        if (value.kind !== "deep-talk") errors.push(path + ".kind must be deep-talk for G9.");
        if (!isNonEmptyString(value.category)) errors.push(path + ".category is required for G9.");
        if (!isIntensity(value.intensity)) {
          errors.push(path + ".intensity must be chill, deep, or 18plus.");
        } else if (value.intensity === "18plus") {
          if (value.isNSFW !== true) errors.push(path + " 18plus intensity must set isNSFW=true.");
          if (value.mode !== "duo") errors.push(path + " 18plus intensity must be Duo-only.");
        } else if (value.isNSFW === true) {
          errors.push(path + " Chill and Deep records must set isNSFW=false.");
        }
        break;
    }

    if (gameId !== "G9" && value.intensity !== undefined) {
      errors.push(path + ".intensity is only supported by G9.");
    }
  });

  if (errors.length > 0) return { valid: false, errors };
  return { valid: true, errors: [], pack: input as unknown as V4ContentPack };
}
