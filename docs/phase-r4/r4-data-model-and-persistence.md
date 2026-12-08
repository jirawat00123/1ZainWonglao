# Phase R4 — G4 Data Model & Persistence Contract

## 1. Existing repository baseline

Inspected on `main` after the R3 merge:
- `src/v3/model.ts` already reserves a basic `truth-or-dare` interaction with a play mode, `activePool` and `revealState`.
- `GameSessionState` already has `usedContentByPool: { truth: string[]; dare: string[] }`.
- `src/App.tsx` currently mounts Random Wheel, G2 and G3 components. G4 falls through to the generic foundation placeholder.
- `src/components/games/` contains G1, G2 and G3 components only; there is no dedicated G4 gameplay component.
- `src/v3/games/` contains the R3 content runtime and G1 wheel sources; there is no G4 content registry or Truth/Dare content pack.
- `src/v3/sessionRepository.ts` normalizes the R3 games but has no G4-specific content-pack migration.
- `src/v3/migration.ts` intentionally does not restore old Truth/Dare used-content history from legacy data.

These are the implementation gaps R4 closes. Do not rewrite the V3 persistence architecture.

## 2. Content types

Conceptual TypeScript contracts:

```ts
type R4Pool = "truth" | "dare";
type R4PlayStyle = "truth-only" | "dare-only" | "random-mix";
type R4Mode = "general" | "adult";

interface R4TruthRecord {
  id: string;
  gameId: "truth-or-dare";
  mode: R4Mode;
  pool: "truth";
  difficulty: Difficulty;
  category: string;
  prompt: LocalizedText;
}

interface R4DareRecord {
  id: string;
  gameId: "truth-or-dare";
  mode: R4Mode;
  pool: "dare";
  difficulty: Difficulty;
  category: string;
  title: LocalizedText;
  instruction: LocalizedText;
  details?: LocalizedText;
  durationSeconds?: number;
  consentNote?: LocalizedText;
}

interface R4CardSnapshot {
  id: string;
  pool: R4Pool;
  mode: R4Mode;
  difficulty: Difficulty;
  category: string;
  title: LocalizedText | null;
  prompt: LocalizedText;
  details: LocalizedText | null;
  durationSeconds: number | null;
  consentNote: LocalizedText | null;
}
```

The runtime registry validates exact game + mode + pool + difficulty + category membership. There is no fallback across modes or pools.

Editorial data rules:
- G4 couple-oriented Romantic / Intimate / Sensual Adult records use the existing five Adult category IDs and are included in the normal Adult pool. They do not require a new Couple mode, pool, category selector or player/partner assignment field.
- Social / Mobile records may describe real app actions, but the application does not perform them. The device/account owner selects the content and performs the final reveal / send / publish action outside the game UI.
- consentNote is reserved for qualifying Adult Dare records involving direct physical contact, intimate touch or disrobing / exposure; it is not a blanket footer.

## 3. Game interaction state

Expand the existing G4 interaction instead of introducing a separate game or database.

The persisted G4 interaction should represent:
- `kind: "truth-or-dare"`.
- `mode: general | adult`.
- `playStyle: truth-only | dare-only | random-mix`.
- `phase: ready | revealing | displayed | pool-exhausted`.
- `activePool: truth | dare | null`.
- `selectedCategoriesByPool: { truth: string[]; dare: string[] }`.
- `mixContinuation: balanced | truth-only | dare-only | null`.
- Separate `truthCycle` and `dareCycle` counters.
- A content-pack version.
- A typed current card snapshot / current record ID.
- Optional timestamp / animation identity needed to complete the same flip after refresh.

Use the existing `usedContentByPool` arrays for independent no-repeat histories. IDs encode mode / pool / difficulty / category, so General and Adult records cannot consume one another.

## 4. Selection invariants

- Truth draws read and update only `usedContentByPool.truth`.
- Dare draws read and update only `usedContentByPool.dare`.
- Truth category selection filters only Truth.
- Dare category selection filters only Dare.
- In Random Mix, choose type at 50:50 when both pools have remaining records; then uniformly select an unused item inside that pool.
- Restarting Truth clears only Truth used IDs and increments only `truthCycle`.
- Restarting Dare clears only Dare used IDs and increments only `dareCycle`.
- Continuing with one remaining type must not clear the exhausted type or the remaining type's history.
- Changing display language does not alter ID, pool, category, difficulty, history or cycle.

## 5. Persistence and migration

- Keep existing V3 IndexedDB database and Party Session schema unless a tested additive migration is required.
- Add a G4-specific normalizer to `sessionRepository.ts`.
- A missing / old G4 content-pack version normalizes only G4 to Setup; clear the stale G4 card snapshot and stale G4 Truth / Dare histories.
- Preserve valid Setup configuration if its category IDs remain valid. Reset only invalid category selections to that type's default General selection.
- Preserve Adult 20+ acknowledgement only if the acknowledgement flag and selected Adult mode are both valid; do not auto-enable Adult.
- Preserve G1, G2, G3, G8 and G9 state and history exactly.
- Never clear the entire V3 database or all Party Session state for a G4 content update.
- Existing legacy Truth/Dare data does not define valid V3 no-repeat history and must not be imported as if it were an R4 content ID.

## 6. Content-pack version

Use an explicit G4 R4 content-pack version. The current authored pack is version 2 (version 1 was the initial 600-record pack before the Adult intensity / Thai editorial amendment on 2026-12-08). Increment it when a future release changes prompt IDs / category membership incompatibly. A pack update must reset only G4's stale state as defined above.


## 7. Implemented runtime contract (feature branch)

The feature branch now implements the G4 interaction with these persisted fields:
- `contentPackVersion`, `mode`, `playStyle`, `phase`, `activePool`.
- `exhaustedPools` and `remainingPool` for type-specific exhaustion choices.
- `selectedCategoriesByPool.truth` and `selectedCategoriesByPool.dare` for independent General category selection.
- `mixContinuation` (`balanced`, `truth-only`, `dare-only`, or `null`).
- `truthCycle`, `dareCycle`, `currentCardSnapshot`, and `revealStartedAt`.

The runtime draw engine filters on exact mode, pool, difficulty and selected categories. Adult automatically uses the complete selected-type Adult pool. Random Mix selects the type with equal probability before selecting one unused item from that pool. A continuation mode remains locked to the selected remaining pool; when that pool later exhausts, its own modal offers only a restart of that pool or exit.

The G4 normalizer is additive and game-specific. An incompatible content-pack version clears only G4's stale current card, Truth history and Dare history, returns G4 to Setup, and preserves valid G4 setup values and valid Adult acknowledgement. General mode clears Adult acknowledgement. Unrelated game states and the V3 IndexedDB schema are not reset.
