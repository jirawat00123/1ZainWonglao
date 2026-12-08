# Phase R7 — Implementation Plan & UAT

- **Branch:** `feature/v3-phase-r7-g9-deep-talk`
- **Scope:** G9 Deep Talk only
- **Base:** `main` after Phase R6 merge
- **Status:** 24 bilingual sample prompts approved on 2026-12-08; 300 bilingual content records, typed schema, strict selection engine, G9-only persistence normalization and initial setup/gameplay integration are implemented; automated tests (29/29), Typecheck and Production Build passed in GitHub Actions on 2026-12-08; full semantic/editorial review and device UAT remain pending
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
- [x] Owner approved all 24 bilingual sample prompts and Adult High direction on 2026-12-08.
- [x] Record approved sample baseline and embed the 24 exact samples in the corresponding runtime packs.

## 3. R7-B — Content packs

- [x] Implement typed R7 content schema and separate General / Adult category/context catalogs.
- [x] Create six 50-record packs (300 bilingual records total), including the 24 exact owner-approved sample anchors.
- [x] Add explicit context allow-lists, including Couples / Dating-only intimacy and 18+ records.
- [x] Registry validator and automated tests verify six pack counts, IDs, bilingual text, category metadata, context/depth coverage and strict filters.
- [ ] Run stable-ID, bilingual, category, context, mode and difficulty validation.
- [ ] Complete exact duplicate review.
- [ ] Complete semantic near-duplicate review across Thai and English.
- [ ] Complete game-specific editorial and safety review.

## 4. R7-C — Engine and session integration

- [x] Add strict eligibility filtering for mode, context, difficulty, depth and multi-category union.
- [x] Add no-repeat draw and explicit exhaustion outcomes.
- [x] Persist prompt ID and bilingual snapshot before display.
- [x] Add R7 pack version and G9-only migration.
- [x] Preserve unrelated game state during G9 Start New, Resume and migration.
- [x] Keep language switching on the same persisted bilingual prompt snapshot.
- [ ] Verify all persistence and cross-game cases with the automated suite and local UAT.

## 5. R7-D — Setup and gameplay UI

- [x] Add independent mode, context, difficulty, depth and category controls.
- [x] Add Adult 20+ gate and separate 18+ category acknowledgement.
- [x] Add the centered pre-game explanation modal with separate difficulty and depth explanations.
- [x] Add one-prompt-at-a-time gameplay card and Next question control.
- [x] Reuse shared Resume / Start New behavior.
- [x] Add explicit pool-exhaustion state with restart or exit.
- [ ] Support Thai / English, reduced motion and responsive layout.
- [ ] Keep Music Player, SFX, Haptics and Full Screen shared services unchanged.

## 6. R7-E — Automated QA

- [x] Add tests for registry counts, exact filtering, multi-category union, no-repeat, exhaustion, acknowledgement gates and G9-only migration.
- [x] GitHub Actions: `npm test` — 29/29 passed on 2026-12-08.
- [x] GitHub Actions: `npm run typecheck` — passed on 2026-12-08.
- [x] GitHub Actions: `npm run build` — passed on 2026-12-08.
- [ ] Product owner runs the same three commands on the local Windows environment.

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

- [x] Owner approves the 24 bilingual sample prompts on 2026-12-08.
- [ ] Owner approves the full R7 setup/content specification.
- [ ] All 6 mode/difficulty packs pass quantity and filter coverage.
- [ ] Full structural, bilingual editorial, exact duplicate, semantic near-duplicate and safety reviews pass for all 300 records (automated structural and exact duplicate tests are green; manual semantic/editorial review remains open).
- [ ] Automated tests, Typecheck and Production Build pass.
- [ ] Windows Chrome UAT passes.
- [ ] iPhone Safari portrait / landscape UAT passes.
- [ ] Cross-game regression passes.
- [ ] Product owner explicitly accepts Phase R7.
- [ ] Only then mark the implementation PR Ready and merge.
- [ ] Create a release tag only after merge and separate explicit release approval.


## Owner approval boundary

The owner approved the 24 bilingual sample prompts on 2026-12-08. Those exact sample records are included as the first four IDs in each of the six packs. This does not mark the remaining 276 records, semantic review, automated tests, Windows/iPhone UAT or Phase R7 as accepted.


## CI record — 2026-12-08

The latest Push workflow run #1098 and Pull Request workflow run #1099 both completed successfully on commit `631b5c33da41a14285af2984b88dc2b00b3b8278`: 29/29 automated tests, Typecheck and Production Build passed. Manual Windows Chrome, iPhone Safari portrait/landscape and full editorial/safety acceptance remain open.
