import assert from "node:assert/strict";
import { test } from "node:test";
import {
  R6_CONTENT_PACK_VERSION,
  R6_KINGS_CUP_CONTENT,
  getR6CardById,
  getR6EligibleCards,
  validateR6Content
} from "../../src/v3/games/r6KingsCupContent.ts";
import {
  drawR6NextCard,
  isValidR6Deck,
  shuffleR6Deck
} from "../../src/v3/games/r6KingsCupEngine.ts";
import {
  R6_RANKS,
  R6_SUITS,
  type KingsCupInteraction
} from "../../src/v3/games/r6KingsCupTypes.ts";
import {
  createDefaultGameState,
  createNewPartySession
} from "../../src/v3/model.ts";
import {
  normalizePartySession,
  normalizeR6GameState
} from "../../src/v3/sessionRepository.ts";

const PACKS = [
  ["general", "basic"],
  ["general", "medium"],
  ["general", "high"],
  ["adult", "basic"],
  ["adult", "medium"],
  ["adult", "high"]
] as const;

const CORE_RANKS = ["A", "4", "7", "8", "J", "Q", "K"] as const;
const PROMPT_RANKS = ["2", "3", "5", "6", "9", "10"] as const;

function seededRandom(initial = 0x12345678) {
  let state = initial >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x1_0000_0000;
  };
}

function makeG8SessionState(
  mode: "general" | "adult",
  difficulty: "basic" | "medium" | "high",
  drawnCount: number,
  phase: "card-revealed" | "final-king" | "deck-complete" = "card-revealed",
  finalRoute: "kings-cup" | "final-challenge" | null = null
) {
  const base = createDefaultGameState("kings-cup", difficulty);
  const kings = getR6EligibleCards(mode, difficulty).filter((card) => card.rank === "K");
  const others = getR6EligibleCards(mode, difficulty).filter((card) => card.rank !== "K");
  const deckOrder = [...kings.map((card) => card.cardId), ...others.map((card) => card.cardId)];
  const drawnCardIds = deckOrder.slice(0, drawnCount);
  const currentCardId = drawnCardIds.at(-1) ?? null;
  const currentCard = currentCardId ? getR6CardById(currentCardId) : null;
  const interaction: KingsCupInteraction = {
    ...base.interaction as KingsCupInteraction,
    contentPackVersion: R6_CONTENT_PACK_VERSION,
    mode,
    phase,
    deckOrder,
    drawnCardIds,
    currentCardId,
    currentCardSnapshot: currentCard,
    kingCount: drawnCardIds.filter((id) => getR6CardById(id)?.rank === "K").length,
    questionMasterActive: drawnCardIds.some((id) => getR6CardById(id)?.rank === "Q"),
    finalKingPending: false,
    finalRoute,
    deckCycle: 3,
    transitionStartedAt: null
  };
  return {
    ...base,
    contentPackVersion: R6_CONTENT_PACK_VERSION,
    status: "playing" as const,
    adultModeAcknowledged: mode === "adult",
    currentContentId: currentCardId,
    currentContentSnapshot: currentCard?.instruction ?? null,
    usedContentIds: [...drawnCardIds],
    cycleNumber: 3,
    firstEntryAcknowledged: true,
    acknowledgedDifficulty: difficulty,
    interaction
  };
}

test("six bilingual packs contain exactly 312 physical cards with complete 52-card decks", () => {
  assert.equal(R6_KINGS_CUP_CONTENT.length, 312);
  const validation = validateR6Content();
  assert.equal(validation.valid, true, validation.errors.join("\n"));
  assert.equal(Object.values(validation.packCounts).length, 6);

  for (const [mode, difficulty] of PACKS) {
    const cards = getR6EligibleCards(mode, difficulty);
    assert.equal(cards.length, 52, `${mode}/${difficulty} must have 52 cards`);
    assert.equal(new Set(cards.map((card) => card.cardId)).size, 52);
    assert.equal(new Set(cards.map((card) => card.rank + ":" + card.suit)).size, 52);
    assert.equal(new Set(cards.map((card) => card.suit)).size, 4);
    assert.equal(new Set(cards.map((card) => card.rank)).size, 13);
    assert.ok(cards.every((card) => card.mode === mode && card.difficulty === difficulty));
    assert.ok(cards.every((card) => card.title.th.length > 0 && card.title.en.length > 0));
  }
});

test("core ranks reuse one identical rule across four suits while prompt ranks stay unique", () => {
  for (const [mode, difficulty] of PACKS) {
    const cards = getR6EligibleCards(mode, difficulty);
    for (const rank of CORE_RANKS) {
      const group = cards.filter((card) => card.rank === rank);
      assert.equal(group.length, 4);
      assert.equal(new Set(group.map((card) => card.suit)).size, 4);
      assert.equal(new Set(group.map((card) => card.contentKey)).size, 1);
      assert.equal(new Set(group.map((card) => card.instruction.th)).size, 1);
      assert.equal(new Set(group.map((card) => card.instruction.en)).size, 1);
    }

    const prompts = cards.filter((card) => (PROMPT_RANKS as readonly string[]).includes(card.rank));
    assert.equal(prompts.length, 24);
    assert.equal(new Set(prompts.map((card) => card.contentKey)).size, 24);
    assert.equal(new Set(prompts.map((card) => card.instruction.th.normalize("NFC").trim())).size, 24);
    assert.equal(new Set(prompts.map((card) => card.instruction.en.toLowerCase().trim())).size, 24);
    for (const rank of PROMPT_RANKS) {
      const group = prompts.filter((card) => card.rank === rank);
      assert.equal(group.length, 4);
      assert.equal(new Set(group.map((card) => card.suit)).size, 4);
    }
  }
});

test("every pack contains the exact 13 ranks and four suits, with no Jokers", () => {
  for (const [mode, difficulty] of PACKS) {
    const cards = getR6EligibleCards(mode, difficulty);
    assert.deepEqual([...new Set(cards.map((card) => card.rank))].sort((a, b) => R6_RANKS.indexOf(a) - R6_RANKS.indexOf(b)), [...R6_RANKS]);
    assert.deepEqual([...new Set(cards.map((card) => card.suit))].sort(), [...R6_SUITS].sort());
    assert.ok(cards.every((card) => card.rank !== "JOKER"));
  }
});

test("Fisher-Yates shuffle returns a valid permutation of the selected 52-card pack", () => {
  const deck = shuffleR6Deck("general", "medium", seededRandom(73));
  const expected = new Set(getR6EligibleCards("general", "medium").map((card) => card.cardId));
  assert.equal(deck.length, 52);
  assert.equal(new Set(deck).size, 52);
  assert.ok(deck.every((id) => expected.has(id)));
  assert.equal(isValidR6Deck(deck, "general", "medium"), true);
  assert.equal(isValidR6Deck(deck.slice(1), "general", "medium"), false);
  assert.equal(isValidR6Deck(deck, "adult", "medium"), false);
});

test("draws consume one persisted deck ID at a time without repeats and stop at the fourth King", () => {
  const deck = shuffleR6Deck("adult", "high", seededRandom(20261208));
  let drawn: string[] = [];
  let lastResult: ReturnType<typeof drawR6NextCard> = null;
  let fourthKingAt = 0;

  for (let index = 0; index < 52; index += 1) {
    const result = drawR6NextCard(deck, drawn);
    assert.ok(result, `Expected card ${index + 1}`);
    drawn = result.drawnCardIds;
    lastResult = result;
    assert.equal(drawn.length, index + 1);
    assert.equal(new Set(drawn).size, drawn.length);
    assert.equal(result.remainingCount, 52 - drawn.length);
    assert.equal(result.kingCount, drawn.filter((id) => getR6CardById(id)?.rank === "K").length);
    if (result.finalKing) {
      fourthKingAt = drawn.length;
      break;
    }
  }

  assert.ok(lastResult);
  assert.equal(lastResult.kingCount, 4);
  assert.equal(lastResult.finalKing, true);
  assert.ok(fourthKingAt > 0 && fourthKingAt <= 52);
  assert.equal(drawR6NextCard(deck, drawn), null, "No card may be drawn after King 4");
});

test("a 52-card order ending with the four Kings consumes all 52 exactly once", () => {
  const cards = getR6EligibleCards("general", "basic");
  const nonKings = cards.filter((card) => card.rank !== "K").map((card) => card.cardId);
  const kings = cards.filter((card) => card.rank === "K").map((card) => card.cardId);
  const deck = [...nonKings, ...kings];
  let drawn: string[] = [];

  for (let index = 0; index < 52; index += 1) {
    const result = drawR6NextCard(deck, drawn);
    assert.ok(result);
    drawn = result.drawnCardIds;
    assert.equal(result.remainingCount, 51 - index);
    if (index === 50) assert.equal(result.finalKing, false);
    if (index === 51) {
      assert.equal(result.finalKing, true);
      assert.equal(result.kingCount, 4);
    }
  }

  assert.equal(drawn.length, 52);
  assert.equal(drawR6NextCard(deck, drawn), null);
});

test("Resume restores an exact General deck, drawn prefix, current card and King state", () => {
  const saved = makeG8SessionState("general", "medium", 4);
  const normalized = normalizeR6GameState(saved);
  assert.equal(normalized.status, "playing");
  assert.equal(normalized.contentPackVersion, R6_CONTENT_PACK_VERSION);
  assert.equal(normalized.currentContentId, saved.currentContentId);
  assert.equal(normalized.currentContentSnapshot?.th, saved.currentContentSnapshot?.th);
  assert.deepEqual(
    (normalized.interaction as KingsCupInteraction).deckOrder,
    (saved.interaction as KingsCupInteraction).deckOrder
  );
  assert.deepEqual(
    (normalized.interaction as KingsCupInteraction).drawnCardIds,
    (saved.interaction as KingsCupInteraction).drawnCardIds
  );
  assert.equal((normalized.interaction as KingsCupInteraction).kingCount, 4);
  assert.equal((normalized.interaction as KingsCupInteraction).phase, "final-king");
});

test("Final King's Cup route and completion state survive normalization", () => {
  const saved = makeG8SessionState("general", "basic", 4, "deck-complete", "final-challenge");
  const normalized = normalizeR6GameState(saved);
  const interaction = normalized.interaction as KingsCupInteraction;
  assert.equal(normalized.status, "playing");
  assert.equal(interaction.phase, "deck-complete");
  assert.equal(interaction.kingCount, 4);
  assert.equal(interaction.finalRoute, "final-challenge");
  assert.equal(interaction.currentCardSnapshot?.rank, "K");
});

test("Adult 20+ gate removes an unacknowledged current Adult card before Resume", () => {
  const saved = makeG8SessionState("adult", "high", 3, "card-revealed");
  const unacknowledged = {
    ...saved,
    adultModeAcknowledged: false,
    currentContentSnapshot: { th: "ต้องไม่แสดง", en: "Must not be shown" }
  };
  const normalized = normalizeR6GameState(unacknowledged);
  const interaction = normalized.interaction as KingsCupInteraction;
  assert.equal(normalized.status, "setup");
  assert.equal(normalized.adultModeAcknowledged, false);
  assert.equal(normalized.currentContentId, null);
  assert.equal(normalized.currentContentSnapshot, null);
  assert.equal(interaction.currentCardId, null);
  assert.equal(interaction.currentCardSnapshot, null);
  assert.deepEqual(interaction.deckOrder, []);
  assert.deepEqual(interaction.drawnCardIds, []);
});

test("an incompatible G8 content-pack version resets only G8 and preserves other games", () => {
  const staleG8 = {
    ...makeG8SessionState("general", "basic", 2),
    contentPackVersion: R6_CONTENT_PACK_VERSION - 1
  };
  const otherGame = {
    ...createDefaultGameState("random-wheel", "high"),
    adultModeAcknowledged: false,
    status: "playing" as const,
    currentContentId: "kept-wheel-state"
  };
  const session = {
    ...createNewPartySession(),
    activeGameId: "kings-cup" as const,
    games: { "kings-cup": staleG8, "random-wheel": otherGame }
  };
  const normalized = normalizePartySession(session);
  assert.equal(normalized.games["kings-cup"]?.status, "setup");
  assert.equal(normalized.games["kings-cup"]?.currentContentId, null);
  assert.strictEqual(normalized.games["random-wheel"], otherGame);
  assert.equal(normalized.games["random-wheel"]?.currentContentId, "kept-wheel-state");
});

test("a game state without a persisted deck is returned to Setup, not an empty playable session", () => {
  const base = createDefaultGameState("kings-cup", "basic");
  const normalized = normalizeR6GameState({
    ...base,
    contentPackVersion: R6_CONTENT_PACK_VERSION,
    status: "playing",
    firstEntryAcknowledged: true,
    interaction: { ...base.interaction as KingsCupInteraction, mode: "general" }
  });
  assert.equal(normalized.status, "setup");
  assert.equal(normalized.firstEntryAcknowledged, false);
  assert.deepEqual((normalized.interaction as KingsCupInteraction).deckOrder, []);
});
