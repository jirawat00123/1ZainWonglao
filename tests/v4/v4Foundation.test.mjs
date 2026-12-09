import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { getAvailableGames, pickRandomGame } from "../../src/v4/catalog.ts";
import { validateV4ContentPack } from "../../src/v4/contentValidator.ts";

const testDirectory = dirname(fileURLToPath(import.meta.url));
async function loadPack(gameId) {
  const raw = await readFile(resolve(testDirectory, "../../src/v4/content/" + gameId.toLowerCase() + ".json"), "utf8");
  return JSON.parse(raw);
}

test("Duo lobby exposes only G1, G2, G4 and G9", () => {
  assert.deepEqual(getAvailableGames("duo").map((game) => game.id), ["G1", "G2", "G4", "G9"]);
});

test("Group lobby exposes all six active games except no inactive games", () => {
  assert.deepEqual(getAvailableGames("group").map((game) => game.id), ["G1", "G2", "G3", "G4", "G8", "G9"]);
});

test("Random Game chooses only eligible games and supports deterministic random input", () => {
  assert.equal(pickRandomGame("duo", () => 0)?.id, "G1");
  assert.equal(pickRandomGame("duo", () => 0.999)?.id, "G9");
  assert.equal(pickRandomGame("group", () => 0.999)?.id, "G9");
});

test("Random Game safely handles a non-finite random source", () => {
  assert.equal(pickRandomGame("group", () => Number.NaN)?.id, "G1");
});

for (const gameId of ["G1", "G2", "G3", "G4", "G8", "G9"]) {
  test(gameId + " schema fixture passes runtime validation", async () => {
    const result = validateV4ContentPack(await loadPack(gameId));
    assert.equal(result.valid, true, result.errors.join("\n"));
    assert.equal(result.pack?.gameId, gameId);
  });
}

test("validator rejects duplicate IDs inside a pack", async () => {
  const pack = await loadPack("G1");
  pack.cards.push({ ...pack.cards[0] });
  const result = validateV4ContentPack(pack);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("duplicated")));
});

test("validator rejects missing bilingual text", async () => {
  const pack = await loadPack("G2");
  pack.cards[0].en = " ";
  const result = validateV4ContentPack(pack);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes(".en")));
});

test("validator rejects a G3 Duo record", async () => {
  const pack = await loadPack("G3");
  pack.cards[0].mode = "duo";
  const result = validateV4ContentPack(pack);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("G3 content must be Group-only")));
});

test("validator rejects a G8 Duo record", async () => {
  const pack = await loadPack("G8");
  pack.cards[0].mode = "duo";
  const result = validateV4ContentPack(pack);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("G8 content must be Group-only")));
});

test("validator rejects Adult G4 records outside Duo", async () => {
  const pack = await loadPack("G4");
  pack.cards[0].isNSFW = true;
  pack.cards[0].mode = "both";
  const result = validateV4ContentPack(pack);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("G4 Adult content must be Duo-only")));
});

test("validator accepts an Adult G4 record only when Duo-tagged", async () => {
  const pack = await loadPack("G4");
  pack.cards = [{
    ...pack.cards[0],
    id: "G4-ADULT-SCHEMA-ONLY",
    mode: "duo",
    isNSFW: true,
    pool: "truth"
  }];
  const result = validateV4ContentPack(pack);
  assert.equal(result.valid, true, result.errors.join("\n"));
});

test("validator rejects G9 18plus records unless NSFW and Duo-only", async () => {
  const pack = await loadPack("G9");
  pack.cards = [{
    ...pack.cards[0],
    id: "G9-INVALID-18PLUS",
    mode: "group",
    isNSFW: true,
    intensity: "18plus"
  }];
  const result = validateV4ContentPack(pack);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("18plus intensity must be Duo-only")));
});

test("validator accepts G9 18plus schema only for Duo", async () => {
  const pack = await loadPack("G9");
  pack.cards = [{
    ...pack.cards[0],
    id: "G9-ADULT-SCHEMA-ONLY",
    mode: "duo",
    isNSFW: true,
    intensity: "18plus"
  }];
  const result = validateV4ContentPack(pack);
  assert.equal(result.valid, true, result.errors.join("\n"));
});
