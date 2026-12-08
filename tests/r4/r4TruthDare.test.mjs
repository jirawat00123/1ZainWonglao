import assert from "node:assert/strict";
import { after, test } from "node:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const projectRequire = createRequire(join(projectRoot, "package.json"));
const ts = projectRequire("typescript");
const buildRoot = mkdtempSync(join(tmpdir(), "1zw-r4-unit-tests-"));
writeFileSync(join(buildRoot, "package.json"), '{ "type": "commonjs" }\n');

const compiledFiles = new Set();

function resolveImportedSource(importer, specifier) {
  const requested = resolve(dirname(importer), specifier);
  const withoutJsExtension = requested.replace(/\.(?:mjs|cjs|js)$/u, "");
  const candidates = [
    requested,
    `${withoutJsExtension}.ts`,
    `${withoutJsExtension}.tsx`,
    `${withoutJsExtension}.js`,
    join(withoutJsExtension, "index.ts")
  ];
  return candidates.find((candidate) => existsSync(candidate) && /\.tsx?$/u.test(candidate)) ?? null;
}

function compileTypeScript(sourcePath) {
  const absoluteSource = resolve(sourcePath);
  if (!absoluteSource.startsWith(projectRoot + sep)) {
    throw new Error(`Test compiler refused to read outside the repository: ${absoluteSource}`);
  }

  const outputRelative = relative(projectRoot, absoluteSource).replace(/\.tsx?$/u, ".js");
  const outputPath = join(buildRoot, outputRelative);
  if (compiledFiles.has(absoluteSource)) return outputPath;
  compiledFiles.add(absoluteSource);

  const source = readFileSync(absoluteSource, "utf8");
  const result = ts.transpileModule(source, {
    fileName: absoluteSource,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true
    }
  });
  const errors = (result.diagnostics ?? []).filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error);
  if (errors.length) {
    const details = errors.map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")).join("\n");
    throw new Error(`Could not transpile ${absoluteSource}:\n${details}`);
  }

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, result.outputText, "utf8");

  // Compile the relative TypeScript dependencies used by the emitted CommonJS modules.
  const imports = [...result.outputText.matchAll(/require\(["']([^"']+)["']\)/gu)];
  for (const match of imports) {
    const specifier = match[1];
    if (!specifier || !specifier.startsWith(".")) continue;
    const dependency = resolveImportedSource(absoluteSource, specifier);
    if (dependency) compileTypeScript(dependency);
  }
  return outputPath;
}

const buildRequire = createRequire(join(buildRoot, "package.json"));
const engine = buildRequire(compileTypeScript(join(projectRoot, "src/v3/games/r4TruthDareEngine.ts")));
const content = buildRequire(compileTypeScript(join(projectRoot, "src/v3/games/r4TruthDareContent.ts")));
const model = buildRequire(compileTypeScript(join(projectRoot, "src/v3/model.ts")));
const repository = buildRequire(compileTypeScript(join(projectRoot, "src/v3/sessionRepository.ts")));

after(() => {
  rmSync(buildRoot, { recursive: true, force: true });
});

const allGeneralTruthCategories = content.R4_TRUTH_OR_DARE_CONTENT
  .filter((record) => record.mode === "general" && record.pool === "truth")
  .map((record) => record.category);
const allGeneralDareCategories = content.R4_TRUTH_OR_DARE_CONTENT
  .filter((record) => record.mode === "general" && record.pool === "dare")
  .map((record) => record.category);
const generalTruthCategories = [...new Set(allGeneralTruthCategories)];
const generalDareCategories = [...new Set(allGeneralDareCategories)];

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
  const result = engine.drawNextR4Card(createDrawInput({
    mode: "adult",
    difficulty: "medium",
    selectedCategoriesByPool: { truth: [], dare: [] }
  }));
  assert.equal(result.kind, "drawn");
  assert.equal(result.card.mode, "adult");
  return result.card;
}

function makeLegacyG4Game(overrides = {}) {
  const base = model.createDefaultGameState("truth-or-dare", "medium");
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
  const records = engine.getR4EligibleRecords("general", "truth", "basic", selected);

  assert.ok(records.length > 0);
  assert.ok(records.every((record) =>
    record.mode === "general"
    && record.pool === "truth"
    && record.difficulty === "basic"
    && selected.includes(record.category)
  ));
  assert.equal(engine.getR4EligibleRecords("general", "dare", "basic", selected).length, 0);
});

test("Adult eligibility automatically includes every Adult category without a category selection", () => {
  const truth = engine.getR4EligibleRecords("adult", "truth", "medium", []);
  const dare = engine.getR4EligibleRecords("adult", "dare", "medium", []);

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

  assert.ok(engine.getR4EligibleRecords("general", "truth", "basic", truthCategory).length < 50);
  assert.equal(engine.getR4EligibleRecords("general", "dare", "basic", dareCategories).length, 50);

  for (let index = 0; index < trials; index += 1) {
    const result = engine.drawNextR4Card(createDrawInput({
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
  const firstTruth = engine.getR4EligibleRecords("general", "truth", "basic", generalTruthCategories)[0];
  const firstDare = engine.getR4EligibleRecords("general", "dare", "basic", generalDareCategories)[0];
  assert.ok(firstTruth);
  assert.ok(firstDare);

  const truthResult = engine.drawNextR4Card(createDrawInput({
    playStyle: "truth-only",
    usedContentByPool: { truth: [firstTruth.id], dare: [firstDare.id] }
  }));
  const dareResult = engine.drawNextR4Card(createDrawInput({
    playStyle: "dare-only",
    usedContentByPool: { truth: [firstTruth.id], dare: [firstDare.id] }
  }));

  assert.equal(truthResult.kind, "drawn");
  assert.equal(truthResult.pool, "truth");
  assert.ok(![firstTruth.id].includes(truthResult.card.id));
  assert.equal(dareResult.kind, "drawn");
  assert.equal(dareResult.pool, "dare");
  assert.ok(![firstDare.id].includes(dareResult.card.id));
});

test("Random Mix reports partial exhaustion and continues only the remaining pool", () => {
  const allTruthIds = engine.getR4EligibleRecords("general", "truth", "basic", generalTruthCategories)
    .map((record) => record.id);

  const exhausted = engine.drawNextR4Card(createDrawInput({
    usedContentByPool: { truth: allTruthIds, dare: [] }
  }));
  assert.deepEqual(exhausted, {
    kind: "exhausted",
    exhaustedPools: ["truth"],
    remainingPool: "dare"
  });

  const continued = engine.drawNextR4Card(createDrawInput({
    mixContinuation: "dare-only",
    usedContentByPool: { truth: allTruthIds, dare: [] }
  }));
  assert.equal(continued.kind, "drawn");
  assert.equal(continued.pool, "dare");
});

test("Pack-version migration resets G4 card state and histories but preserves valid setup choices", () => {
  const legacy = makeLegacyG4Game();
  const normalized = repository.normalizeR4GameState(legacy);
  const interaction = normalized.interaction;

  assert.equal(normalized.contentPackVersion, content.R4_CONTENT_PACK_VERSION);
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
  const base = model.createDefaultGameState("truth-or-dare", "medium");
  const confirmed = {
    ...base,
    contentPackVersion: content.R4_CONTENT_PACK_VERSION,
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

  const resumed = repository.normalizeR4GameState(confirmed);
  assert.equal(resumed.status, "playing");
  assert.equal(resumed.adultModeAcknowledged, true);
  assert.equal(resumed.currentContentId, snapshot.id);
  assert.deepEqual(resumed.interaction.currentCardSnapshot, snapshot);
  assert.equal(resumed.interaction.phase, "displayed");

  const unconfirmed = repository.normalizeR4GameState({
    ...confirmed,
    adultModeAcknowledged: false
  });
  assert.equal(unconfirmed.status, "setup");
  assert.equal(unconfirmed.adultModeAcknowledged, false);
  assert.equal(unconfirmed.currentContentId, null);
  assert.equal(unconfirmed.interaction.currentCardSnapshot, null);
  assert.equal(unconfirmed.interaction.phase, "ready");
  assert.deepEqual(unconfirmed.usedContentByPool, confirmed.usedContentByPool);
});

test("Session normalization leaves unrelated game state untouched during G4 migration", () => {
  const legacyG4 = makeLegacyG4Game();
  const randomWheel = {
    ...model.createDefaultGameState("random-wheel", "high"),
    adultModeAcknowledged: false,
    status: "playing"
  };
  const deepTalk = {
    ...model.createDefaultGameState("deep-talk-couples", "basic"),
    adultModeAcknowledged: false
  };
  const session = {
    ...model.createNewPartySession(),
    activeGameId: "truth-or-dare",
    games: {
      "truth-or-dare": legacyG4,
      "random-wheel": randomWheel,
      "deep-talk-couples": deepTalk
    }
  };

  const normalized = repository.normalizePartySession(session);
  assert.equal(normalized.games["truth-or-dare"].status, "setup");
  assert.strictEqual(normalized.games["random-wheel"], randomWheel);
  assert.strictEqual(normalized.games["deep-talk-couples"], deepTalk);
});
