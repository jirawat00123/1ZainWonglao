import assert from "node:assert/strict";
import { test } from "node:test";
import {
  R7_CATEGORY_CATALOG,
  R7_CONTENT_PACK_VERSION
} from "../../src/v3/games/r7DeepTalkTypes.ts";
import {
  R7_DEEP_TALK_CONTENT
} from "../../src/v3/games/r7DeepTalkContent.ts";
import {
  drawR7NextRecord,
  getR7EligibleRecords,
  validateR7Content
} from "../../src/v3/games/r7DeepTalkEngine.ts";
import {
  createDefaultGameState,
  createNewPartySession
} from "../../src/v3/model.ts";
import {
  normalizePartySession,
  normalizeR4GameState,
  normalizeR6GameState,
  normalizeR7GameState
} from "../../src/v3/sessionRepository.ts";

const MODES = ["general", "adult"];
const DIFFICULTIES = ["basic", "medium", "high"];
const CONTEXTS = ["couples", "dating", "friends", "friend-group", "open-to-all"];
const DEPTHS = ["getting-to-know-you", "reflective", "deep", "intimate"];

function selection(overrides = {}) {
  return {
    mode: "general",
    context: "open-to-all",
    difficulty: "basic",
    depth: "getting-to-know-you",
    selectedCategories: [...R7_CATEGORY_CATALOG.general.map((category) => category.id)],
    adultModeAcknowledged: false,
    adult18PlusAcknowledged: false,
    ...overrides
  };
}

test("R7 contains six bilingual packs with exactly 50 records each", () => {
  assert.equal(R7_DEEP_TALK_CONTENT.length, 300);
  for (const mode of MODES) {
    for (const difficulty of DIFFICULTIES) {
      const pack = R7_DEEP_TALK_CONTENT.filter((record) =>
        record.mode === mode && record.difficulty === difficulty
      );
      assert.equal(pack.length, 50, `${mode}/${difficulty}`);
      assert.equal(new Set(pack.map((record) => record.id)).size, 50);
      assert.ok(pack.every((record) =>
        record.gameId === "deep-talk-couples"
        && record.text.th.trim().length > 0
        && record.text.en.trim().length > 0
      ));
    }
  }
});

test("registry validation passes structure, IDs, bilingual fields and context-depth coverage", () => {
  assert.deepEqual(validateR7Content(), []);
  assert.equal(R7_CONTENT_PACK_VERSION, 1);
});

test("General and Adult pools remain strictly isolated and Adult is blocked without 20+ acknowledgement", () => {
  const general = getR7EligibleRecords(selection({ mode: "general" }));
  assert.ok(general.length > 0);
  assert.ok(general.every((record) => record.mode === "general" && !record.requiresAdultConfirmation));

  const blockedAdult = getR7EligibleRecords(selection({
    mode: "adult",
    selectedCategories: R7_CATEGORY_CATALOG.adult.filter((item) => item.id !== "g9-adult-18-plus").map((item) => item.id),
    adultModeAcknowledged: false
  }));
  assert.deepEqual(blockedAdult, []);

  const adult = getR7EligibleRecords(selection({
    mode: "adult",
    selectedCategories: R7_CATEGORY_CATALOG.adult.filter((item) => item.id !== "g9-adult-18-plus").map((item) => item.id),
    adultModeAcknowledged: true
  }));
  assert.ok(adult.length > 0);
  assert.ok(adult.every((record) => record.mode === "adult" && record.requiresAdultConfirmation));
});

test("18+ records require both Adult 20+ and separate category acknowledgement", () => {
  const id = "g9-adult-18-plus";
  const only18Plus = [id];
  assert.deepEqual(getR7EligibleRecords(selection({
    mode: "adult",
    selectedCategories: only18Plus,
    adultModeAcknowledged: false,
    adult18PlusAcknowledged: false
  })), []);

  assert.deepEqual(getR7EligibleRecords(selection({
    mode: "adult",
    selectedCategories: only18Plus,
    adultModeAcknowledged: true,
    adult18PlusAcknowledged: false
  })), []);
  assert.deepEqual(getR7EligibleRecords(selection({
    mode: "adult",
    selectedCategories: [...R7_CATEGORY_CATALOG.adult.filter((item) => item.id !== id).slice(0, 2).map((item) => item.id), id],
    adultModeAcknowledged: true,
    adult18PlusAcknowledged: false
  })), []);

  const unlocked = getR7EligibleRecords(selection({
    mode: "adult",
    context: "couples",
    selectedCategories: only18Plus,
    adultModeAcknowledged: true,
    adult18PlusAcknowledged: true
  }));
  assert.ok(unlocked.length > 0);
  assert.ok(unlocked.every((record) => record.categoryId === id && record.mode === "adult"));
  assert.ok(unlocked.every((record) => record.contexts.every((context) => context === "couples" || context === "dating")));
});

test("couples-only intimacy categories do not leak into friend contexts", () => {
  const generalIntimate = R7_DEEP_TALK_CONTENT.filter((record) =>
    record.mode === "general" && record.categoryId === "g9-general-romance-intimacy"
  );
  const adultIntimate = R7_DEEP_TALK_CONTENT.filter((record) =>
    record.mode === "adult" && ["g9-adult-romance-intimacy", "g9-adult-18-plus"].includes(record.categoryId)
  );
  assert.ok(generalIntimate.length > 0);
  assert.ok(adultIntimate.length > 0);
  assert.ok([...generalIntimate, ...adultIntimate].every((record) =>
    record.contexts.every((context) => context === "couples" || context === "dating")
  ));
});

test("context, difficulty and depth are exact filters", () => {
  const records = getR7EligibleRecords(selection({
    context: "friends",
    difficulty: "medium",
    depth: "deep",
    selectedCategories: ["g9-general-inner-feelings", "g9-general-trust-communication"]
  }));
  assert.ok(records.length > 0);
  assert.ok(records.every((record) =>
    record.mode === "general"
    && record.contexts.includes("friends")
    && record.difficulty === "medium"
    && record.depth === "deep"
    && ["g9-general-inner-feelings", "g9-general-trust-communication"].includes(record.categoryId)
  ));
  assert.deepEqual(getR7EligibleRecords(selection({
    context: "friends",
    difficulty: "medium",
    depth: "deep",
    selectedCategories: ["not-a-real-category"]
  })), []);
});

test("multi-category selection unions only records from the selected categories", () => {
  const first = "g9-general-getting-to-know-you";
  const second = "g9-general-memories-experiences";
  const records = getR7EligibleRecords(selection({
    selectedCategories: [first, second]
  }));
  assert.ok(records.length > 0);
  assert.ok(records.some((record) => record.categoryId === first));
  assert.ok(records.some((record) => record.categoryId === second));
  assert.ok(records.every((record) => [first, second].includes(record.categoryId)));
});

test("draw uses eligible unused records only, never repeats, then reports exhaustion", () => {
  const config = selection({
    selectedCategories: ["g9-general-getting-to-know-you", "g9-general-memories-experiences"]
  });
  const records = getR7EligibleRecords(config);
  assert.ok(records.length > 1);

  const first = drawR7NextRecord(config, [], () => 0);
  assert.equal(first.kind, "drawn");
  if (first.kind !== "drawn") return;
  assert.ok(records.some((record) => record.id === first.record.id));

  const second = drawR7NextRecord(config, [first.record.id], () => 0);
  assert.equal(second.kind, "drawn");
  if (second.kind !== "drawn") return;
  assert.notEqual(second.record.id, first.record.id);

  const exhausted = drawR7NextRecord(config, records.map((record) => record.id), () => 0);
  assert.deepEqual(exhausted, { kind: "exhausted" });
});

test("pack-version migration resets only stale G9 state and keeps other games intact", () => {
  const g9 = {
    ...createDefaultGameState("deep-talk-couples", "medium"),
    contentPackVersion: 0,
    status: "playing",
    currentContentId: "stale-g9-id",
    currentContentSnapshot: { th: "ข้อมูลเก่า", en: "Stale prompt" },
    usedContentIds: ["stale-g9-id"],
    cycleNumber: 4,
    firstEntryAcknowledged: true
  };
  const g1 = { ...createDefaultGameState("random-wheel", "high"), status: "playing" };
  const g2 = { ...createDefaultGameState("never-have-i-ever", "basic"), status: "playing" };
  const g4 = { ...createDefaultGameState("truth-or-dare", "medium"), status: "playing" };
  const g8 = { ...createDefaultGameState("kings-cup", "high"), status: "playing" };
  const session = {
    ...createNewPartySession(),
    activeGameId: "deep-talk-couples",
    games: {
      "deep-talk-couples": g9,
      "random-wheel": g1,
      "never-have-i-ever": g2,
      "truth-or-dare": g4,
      "kings-cup": g8
    }
  };

  const normalized = normalizePartySession(session);
  const migrated = normalized.games["deep-talk-couples"];
  assert.equal(migrated.contentPackVersion, R7_CONTENT_PACK_VERSION);
  assert.equal(migrated.status, "setup");
  assert.equal(migrated.currentContentId, null);
  assert.equal(migrated.currentContentSnapshot, null);
  assert.deepEqual(migrated.usedContentIds, []);
  assert.equal(migrated.cycleNumber, 1);
  assert.equal(migrated.firstEntryAcknowledged, false);
  assert.strictEqual(normalized.games["random-wheel"], g1);
  assert.equal(normalized.games["never-have-i-ever"].status, "playing");
  assert.deepEqual(normalized.games["never-have-i-ever"].usedContentIds, g2.usedContentIds);
  const normalizedG4 = normalized.games["truth-or-dare"];
  const expectedG4 = normalizeR4GameState(g4);
  const { updatedAt: _actualG4UpdatedAt, ...actualG4WithoutTimestamp } = normalizedG4;
  const { updatedAt: _expectedG4UpdatedAt, ...expectedG4WithoutTimestamp } = expectedG4;
  assert.deepEqual(actualG4WithoutTimestamp, expectedG4WithoutTimestamp);

  const normalizedG8 = normalized.games["kings-cup"];
  const expectedG8 = normalizeR6GameState(g8);
  const { updatedAt: _actualG8UpdatedAt, ...actualG8WithoutTimestamp } = normalizedG8;
  const { updatedAt: _expectedG8UpdatedAt, ...expectedG8WithoutTimestamp } = expectedG8;
  assert.deepEqual(actualG8WithoutTimestamp, expectedG8WithoutTimestamp);
});

test("Adult G9 normalization does not resume stale content without 20+ confirmation", () => {
  const base = createDefaultGameState("deep-talk-couples", "high");
  const unconfirmed = normalizeR7GameState({
    ...base,
    contentPackVersion: R7_CONTENT_PACK_VERSION,
    status: "playing",
    adultModeAcknowledged: false,
    currentContentId: "adult-current",
    currentContentSnapshot: { th: "ข้อมูลผู้ใหญ่", en: "Adult prompt" },
    usedContentIds: ["adult-current"],
    interaction: {
      ...base.interaction,
      mode: "adult",
      revealState: "revealed",
      adult18PlusAcknowledged: true
    }
  });
  assert.equal(unconfirmed.status, "setup");
  assert.equal(unconfirmed.currentContentId, null);
  assert.equal(unconfirmed.currentContentSnapshot, null);
  assert.equal(unconfirmed.adultModeAcknowledged, false);
  assert.equal(unconfirmed.interaction.revealState, "hidden");
  assert.equal(unconfirmed.interaction.adult18PlusAcknowledged, false);
});
