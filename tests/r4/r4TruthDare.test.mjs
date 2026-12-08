import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawNextR4Card,
  getR4EligibleRecords
} from "../../src/v3/games/r4TruthDareEngine.ts";
import {
  R4_CONTENT_PACK_VERSION,
  R4_TRUTH_OR_DARE_CONTENT
} from "../../src/v3/games/r4TruthDareContent.ts";
import {
  createDefaultGameState,
  createNewPartySession
} from "../../src/v3/model.ts";
import {
  normalizePartySession,
  normalizeR4GameState
} from "../../src/v3/sessionRepository.ts";

const generalTruthCategories = [...new Set(R4_TRUTH_OR_DARE_CONTENT
  .filter((record) => record.mode === "general" && record.pool === "truth")
  .map((record) => record.category))];
const generalDareCategories = [...new Set(R4_TRUTH_OR_DARE_CONTENT
  .filter((record) => record.mode === "general" && record.pool === "dare")
  .map((record) => record.category))];

function createDrawInput(overrides = {}) {
  return {
    mode: "general",
    difficulty: "basic",
    playStyle: "random-mix",
    selectedCategoriesByPool: {
      truth: generalTruthCategories,
      dare: generalDareCategories
    },
    usedContentByPool: { truth: [], dare: [] },
    mixContinuation: "balanced",
    randomIndex: () => 0,
    ...overrides
  };
}

function makeAdultSnapshot() {
  const result = drawNextR4Card(createDrawInput({
    mode: "adult",
    difficulty: "medium",
    selectedCategoriesByPool: { truth: [], dare: [] }
  }));
  assert.equal(result.kind, "drawn");
  assert.equal(result.card.mode, "adult");
  return result.card;
}

function makeLegacyG4Game(overrides = {}) {
  const base = createDefaultGameState("truth-or-dare", "medium");
  return {
    ...base,
    contentPackVersion: 1,
    status: "playing",
    adultModeAcknowledged: false,
    currentContentId: "legacy-current-id",
    currentContentSnapshot: { th: "ข้อมูลเดิม", en: "Legacy content" },
    usedContentIds: ["legacy-history-id"],
    usedContentByPool: { truth: ["legacy-truth-id"], dare: ["legacy-dare-id"] },
    cycleNumber: 7,
    firstEntryAcknowledged: true,
    acknowledgedDifficulty: "medium",
    interaction: {
      ...base.interaction,
      contentPackVersion: 1,
      mode: "general",
      playStyle: "random-mix",
      phase: "displayed",
      activePool: "truth",
      currentCardSnapshot: null,
      selectedCategoriesByPool: {
        truth: ["self-thoughts", "unknown-category"],
        dare: ["funny-challenges"]
      }
    },
    ...overrides
  };
}

test("General eligibility strictly filters mode, pool, difficulty and selected categories", () => {
  const selected = ["self-thoughts"];
  const records = getR4EligibleRecords("general", "truth", "basic", selected);

  assert.ok(records.length > 0);
  assert.ok(records.every((record) =>
    record.mode === "general"
    && record.pool === "truth"
    && record.difficulty === "basic"
    && selected.includes(record.category)
  ));
  assert.equal(getR4EligibleRecords("general", "dare", "basic", selected).length, 0);
});

test("Adult eligibility automatically includes every Adult category without a category selection", () => {
  const truth = getR4EligibleRecords("adult", "truth", "medium", []);
  const dare = getR4EligibleRecords("adult", "dare", "medium", []);

  assert.equal(truth.length, 50);
  assert.equal(dare.length, 50);
  assert.equal(new Set(truth.map((record) => record.category)).size, 5);
  assert.equal(new Set(dare.map((record) => record.category)).size, 5);
  assert.ok([...truth, ...dare].every((record) => record.mode === "adult"));
});

test("Random Mix stays statistically 50:50 even when the eligible pool sizes differ", () => {
  let state = 0x4a1d2e3f;
  const randomIndex = (length) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((state / 0x1_0000_0000) * length);
  };
  const truthCategory = [generalTruthCategories[0]];
  const dareCategories = generalDareCategories;
  const trials = 20_000;
  let truthCount = 0;
  let dareCount = 0;

  assert.ok(getR4EligibleRecords("general", "truth", "basic", truthCategory).length < 50);
  assert.equal(getR4EligibleRecords("general", "dare", "basic", dareCategories).length, 50);

  for (let index = 0; index < trials; index += 1) {
    const result = drawNextR4Card(createDrawInput({
      selectedCategoriesByPool: { truth: truthCategory, dare: dareCategories },
      randomIndex
    }));
    assert.equal(result.kind, "drawn");
    if (result.pool === "truth") truthCount += 1;
    else dareCount += 1;
  }

  const difference = Math.abs(truthCount - trials / 2);
  assert.ok(difference <= trials * 0.025, `Expected near 50:50; Truth=${truthCount}, Dare=${dareCount}`);
});

test("Truth and Dare no-repeat histories remain independent", () => {
  const firstTruth = getR4EligibleRecords("general", "truth", "basic", generalTruthCategories)[0];
  const firstDare = getR4EligibleRecords("general", "dare", "basic", generalDareCategories)[0];
  assert.ok(firstTruth);
  assert.ok(firstDare);

  const truthResult = drawNextR4Card(createDrawInput({
    playStyle: "truth-only",
    usedContentByPool: { truth: [firstTruth.id], dare: [firstDare.id] }
  }));
  const dareResult = drawNextR4Card(createDrawInput({
    playStyle: "dare-only",
    usedContentByPool: { truth: [firstTruth.id], dare: [firstDare.id] }
  }));

  assert.equal(truthResult.kind, "drawn");
  assert.equal(truthResult.pool, "truth");
  assert.ok(truthResult.card.id !== firstTruth.id);
  assert.equal(dareResult.kind, "drawn");
  assert.equal(dareResult.pool, "dare");
  assert.ok(dareResult.card.id !== firstDare.id);
});

test("Random Mix reports partial exhaustion and continues only the remaining pool", () => {
  const allTruthIds = getR4EligibleRecords("general", "truth", "basic", generalTruthCategories)
    .map((record) => record.id);

  const exhausted = drawNextR4Card(createDrawInput({
    usedContentByPool: { truth: allTruthIds, dare: [] }
  }));
  assert.deepEqual(exhausted, {
    kind: "exhausted",
    exhaustedPools: ["truth"],
    remainingPool: "dare"
  });

  const continued = drawNextR4Card(createDrawInput({
    mixContinuation: "dare-only",
    usedContentByPool: { truth: allTruthIds, dare: [] }
  }));
  assert.equal(continued.kind, "drawn");
  assert.equal(continued.pool, "dare");
});

test("Pack-version migration resets G4 card state and histories but preserves valid setup choices", () => {
  const normalized = normalizeR4GameState(makeLegacyG4Game());
  const interaction = normalized.interaction;

  assert.equal(normalized.contentPackVersion, R4_CONTENT_PACK_VERSION);
  assert.equal(normalized.status, "setup");
  assert.equal(normalized.currentContentId, null);
  assert.equal(normalized.currentContentSnapshot, null);
  assert.deepEqual(normalized.usedContentIds, []);
  assert.deepEqual(normalized.usedContentByPool, { truth: [], dare: [] });
  assert.equal(interaction.mode, "general");
  assert.equal(interaction.playStyle, "random-mix");
  assert.equal(interaction.phase, "ready");
  assert.deepEqual(interaction.selectedCategoriesByPool.truth, ["self-thoughts"]);
  assert.deepEqual(interaction.selectedCategoriesByPool.dare, ["funny-challenges"]);
});

test("Compatible persisted Adult card resumes only after the 20+ acknowledgement is present", () => {
  const snapshot = makeAdultSnapshot();
  const base = createDefaultGameState("truth-or-dare", "medium");
  const confirmed = {
    ...base,
    contentPackVersion: R4_CONTENT_PACK_VERSION,
    status: "playing",
    adultModeAcknowledged: true,
    currentContentId: snapshot.id,
    usedContentByPool: {
      truth: snapshot.pool === "truth" ? [snapshot.id] : [],
      dare: snapshot.pool === "dare" ? [snapshot.id] : []
    },
    interaction: {
      ...base.interaction,
      mode: "adult",
      playStyle: "random-mix",
      phase: "displayed",
      activePool: snapshot.pool,
      currentCardSnapshot: snapshot,
      revealStartedAt: "2026-12-08T06:00:00.000Z"
    }
  };

  const resumed = normalizeR4GameState(confirmed);
  assert.equal(resumed.status, "playing");
  assert.equal(resumed.adultModeAcknowledged, true);
  assert.equal(resumed.currentContentId, snapshot.id);
  assert.deepEqual(resumed.interaction.currentCardSnapshot, snapshot);
  assert.equal(resumed.interaction.phase, "displayed");

  const unconfirmed = normalizeR4GameState({
    ...confirmed,
    adultModeAcknowledged: false
  });
  assert.equal(unconfirmed.status, "setup");
  assert.equal(unconfirmed.adultModeAcknowledged, false);
  assert.equal(unconfirmed.currentContentId, null);
  assert.equal(unconfirmed.currentContentSnapshot, null);
  assert.equal(unconfirmed.interaction.currentCardSnapshot, null);
  assert.equal(unconfirmed.interaction.phase, "ready");
  assert.deepEqual(unconfirmed.usedContentByPool, confirmed.usedContentByPool);
});

test("Session normalization leaves unrelated game state untouched during G4 migration", () => {
  const legacyG4 = makeLegacyG4Game();
  const randomWheel = {
    ...createDefaultGameState("random-wheel", "high"),
    adultModeAcknowledged: false,
    status: "playing"
  };
  const deepTalk = {
    ...createDefaultGameState("deep-talk-couples", "basic"),
    adultModeAcknowledged: false
  };
  const session = {
    ...createNewPartySession(),
    activeGameId: "truth-or-dare",
    games: {
      "truth-or-dare": legacyG4,
      "random-wheel": randomWheel,
      "deep-talk-couples": deepTalk
    }
  };

  const normalized = normalizePartySession(session);
  assert.equal(normalized.games["truth-or-dare"].status, "setup");
  assert.strictEqual(normalized.games["random-wheel"], randomWheel);
  assert.strictEqual(normalized.games["deep-talk-couples"], deepTalk);
});
