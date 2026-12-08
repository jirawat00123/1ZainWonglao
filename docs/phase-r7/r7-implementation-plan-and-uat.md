# Phase R7 — Implementation Plan & UAT

- **Branch:** `feature/v3-phase-r7-g9-deep-talk`
- **Scope:** G9 Deep Talk only
- **Base:** `main` after Phase R6 merge
- **Status:** Initial specification and content matrix prepared; sample approval, implementation and UAT remain open
- **Release:** Separate release-tag approval required after merge

## 1. Repository audit

- [x] Confirm G9 is active in the V3 catalogue.
- [x] Confirm existing `deep-talk-couples` GameId and persisted interaction placeholder.
- [x] Confirm existing session state already has current-content snapshot, used IDs and cycle number.
- [x] Confirm G9 has a distinct media sound profile.
- [x] Confirm Master Requirements define five contexts, 12 category concepts, three difficulties and four depth levels.
- [x] Create the R7 feature branch from main after R6 merge.
- [x] Draft G9 specification, UI flow, content matrix and persistence contract.

## 2. R7-A — Owner review and sample approval

- [ ] Owner approves General / Adult and 20+ / 18+ confirmation boundaries.
- [ ] Owner approves all five contexts.
- [ ] Owner approves 11 General categories and 12 separate Adult categories.
- [ ] Owner approves the independent Basic / Medium / High and four-step depth dimensions.
- [ ] Owner approves bilingual sample prompts and Adult High directness.
- [ ] Record approved sample baseline before full content authoring.

## 3. R7-B — Content packs

- [ ] Implement typed R7 content schema and category/context catalogs.
- [ ] Author at least 50 prompts per mode × difficulty pack; increase if required for filter coverage.
- [ ] Ensure every context × depth combination has eligible prompts in all six packs.
- [ ] Run stable-ID, bilingual, category, context, mode and difficulty validation.
- [ ] Complete exact duplicate review.
- [ ] Complete semantic near-duplicate review across Thai and English.
- [ ] Complete game-specific editorial and safety review.

## 4. R7-C — Engine and session integration

- [ ] Add strict eligibility filtering for mode, context, difficulty, depth and multi-category union.
- [ ] Add no-repeat draw and explicit exhaustion outcomes.
- [ ] Persist prompt ID and bilingual snapshot before display.
- [ ] Add R7 pack version and G9-only migration.
- [ ] Preserve unrelated game state during G9 Start New, Resume and migration.
- [ ] Language switching keeps the same prompt ID.

## 5. R7-D — Setup and gameplay UI

- [ ] Add independent mode, context, difficulty, depth and category controls.
- [ ] Add Adult 20+ gate and separate 18+ category acknowledgement.
- [ ] Add centered difficulty/depth explanation modal.
- [ ] Add one-prompt-at-a-time gameplay card and Next question control.
- [ ] Add Resume / Start New choice.
- [ ] Add explicit pool-exhaustion dialog.
- [ ] Support Thai / English, reduced motion and responsive layout.
- [ ] Keep Music Player, SFX, Haptics and Full Screen shared services unchanged.

## 6. R7-E — Automated QA

- [ ] Validate registry counts and all context × depth filter combinations.
- [ ] Validate exact mode/category isolation and adult acknowledgements.
- [ ] Test multi-category union and strict exact filtering.
- [ ] Test no-repeat, pool exhaustion and explicit cycle restart.
- [ ] Test prompt snapshot and language switching.
- [ ] Test refresh / Resume determinism.
- [ ] Test G9-only migration and preservation of G1/G2/G3/G4/G8.
- [ ] Run `npm test`, `npm run typecheck` and `npm run build`.

## 7. Manual UAT

### Windows Chrome
- [ ] Every setup control is independent and persists.
- [ ] Context matches every displayed prompt.
- [ ] Difficulty and depth have separate explanations and exact filters.
- [ ] General and Adult content never mix.
- [ ] Adult 20+ and category 18+ acknowledgements block access correctly.
- [ ] Multiple categories pool and shuffle together.
- [ ] Next question never repeats during the active cycle.
- [ ] No names, answers, votes, scores or skip penalties appear.
- [ ] Refresh / Resume restores the exact prompt and configuration.
- [ ] Language switch does not change prompt ID.
- [ ] Exhaustion offers only explicit restart or exit.

### iPhone Safari
- [ ] Portrait and landscape setup remain usable.
- [ ] Modal and category selection work by touch.
- [ ] Prompt text and Next control remain readable.
- [ ] No keyboard / viewport overlap in setup.
- [ ] Refresh / Resume and reduced-motion behavior work.
- [ ] Music Player does not obscure the prompt or primary action.

### Cross-game regression
- [ ] G1, G2, G3, G4 and G8 states and histories are unchanged.
- [ ] New G9 cycle does not reset any other game.
- [ ] Adult / 18+ acknowledgements are local to G9 and never affect other games.

## 8. Acceptance and merge gate

- [ ] Owner approves sample prompts and R7 rules.
- [ ] All 6 mode/difficulty packs pass quantity and filter coverage.
- [ ] Structural, bilingual, duplicate, semantic and safety reviews pass.
- [ ] Automated tests, Typecheck and Production Build pass.
- [ ] Windows Chrome UAT passes.
- [ ] iPhone Safari portrait / landscape UAT passes.
- [ ] Cross-game regression passes.
- [ ] Product owner explicitly accepts Phase R7.
- [ ] Only then mark the implementation PR Ready and merge.
- [ ] Create a release tag only after merge and separate explicit release approval.
