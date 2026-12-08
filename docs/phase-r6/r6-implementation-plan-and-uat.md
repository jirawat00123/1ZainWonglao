# Phase R6 — Implementation Plan & UAT

- **Branch:** `feature/v3-phase-r6-g8-kings-cup`
- **Scope:** G8 King's Cup only
- **Base:** current `main` after R4 merge and README status correction
- **Status:** Six bilingual 52-card packs and G8 runtime are implemented; the product owner approved the 78 sample cards on 2026-12-08; Adult pack content and Mate core rules have been aligned to the approved samples; content pack version is now 2; full editorial/semantic review, refreshed CI and device UAT remain pending
- **Release:** Separate release-tag approval required after merge

## 1. Repository audit and baseline

- [x] Confirm G8 is listed in the V3 active game catalogue.
- [x] Confirm the model already has a minimal `kings-cup` interaction with deck order, drawn IDs, current card and phase.
- [x] Confirm G8 has no dedicated gameplay component in the current game-component folder.
- [x] Confirm R4 is accepted and merged into main.
- [x] Correct README phase status and record R4 merge commit.
- [x] Create the R6 feature branch from updated main.
- [x] Draft G8 specification, UI flow, content matrix and persistence contract.
- [x] Owner-approved Hybrid rank groups, prompt archetypes and revised 78 bilingual sample cards on 2026-12-08; Adult intensity and separate consent-note rules are recorded in Standard 1.2.
- [x] Align the registered 312-card pack and all six ♠ sample anchors with the approved Adult progression and shared-core-rank rules.
- [ ] Full semantic near-duplicate, Thai/English equivalence and safety review of all 312 physical card records.

## 2. R6-A — Specification approval

- [x] Document single-device / local-first boundaries.
- [x] Document General / Adult and Basic / Medium / High setup contract.
- [x] Document 52-card Hybrid model: seven shared core ranks and six suit-unique prompt ranks.
- [x] Document all 13 rank archetypes and proposed mappings for 2 / 3 / 5 / 6 / 9 / 10.
- [x] Document King count, fourth-King final screen and two optional closing routes.
- [x] Document safety constraints against forced drinking and unsafe physical activity.
- [x] Product owner approved the prompt-rank archetypes and all six sample pack tones / bilingual examples on 2026-12-08.
- [x] Lock six packs × 52 physical cards = 312 records, with 28 core-rank card entries and 24 unique suit-specific prompts per pack.
- [x] Apply sample-review amendments to the full registry and bump the G8 content-pack version to 2.

## 3. R6-B — Complete content packs

The 78 sample cards were approved on 2026-12-08. The six-pack registry had already been drafted before approval; this pass aligns its Adult content, core-rank Mate variants, consent-note text and matching ♠ sample anchors to the approved editorial direction.

- [x] Author six packs: General Basic / Medium / High and Adult Basic / Medium / High (312 bilingual physical card records).
- [x] Produce exactly 52 physical card records per pack, 312 total.
- [x] Reuse each core rank's same rule across its four suits inside each pack.
- [x] Author four suit-specific prompts for each of ranks 2, 3, 5, 6, 9 and 10 in every pack.
- [x] Add one pack-specific Final Challenge payload to the K rule; it is not an extra physical card.
- [ ] Validate unique IDs, rank/suit completeness, content keys, 24 prompt uniqueness per pack and bilingual equivalence after the version-2 content alignment.
- [ ] Review exact duplicates with a declared exemption only for core-rank suit reuse.
- [ ] Complete semantic near-duplicate review manually.
- [ ] Complete Thai / English editorial review and G8 safety review.
- [x] Add a reusable typed content registry / validator.

## 4. R6-C — Runtime and setup

- [x] Extend the existing G8 interaction in `src/v3/model.ts`; do not replace V3 Session architecture.
- [x] Add the six-pack G8 content registry and strict mode/difficulty filters.
- [x] Build the setup flow: Mode → Difficulty → Rules explanation → Adult 20+ acknowledgement (Adult only) → Start.
- [ ] Add Resume / Start New for saved G8 state.
- [x] Create a shuffled 52-card physical deck using a Fisher–Yates shuffle.
- [ ] Persist the full deck order before enabling gameplay.
- [ ] Do not add category selectors, player roster, player turns, teams, score, skip or drinking tracker.

## 5. R6-D — Gameplay and card mechanics

- [x] Build a dedicated responsive King's Cup component and styles.
- [x] Implement card-flip reveal animation, one-card-per-action and repeated-tap protection.
- [x] Show card rank, suit, title and localized instruction.
- [x] Show a remaining-card counter and a King counter.
- [x] Implement all seven core rank rules (A, 4, 7, 8, J, Q, K).
- [x] Implement six prompt-rank archetypes (2, 3, 5, 6, 9, 10).
- [x] Implement Question Master activity as a non-identity deck-level state.
- [x] On King 1–3, increment the King counter and continue the deck.
- [x] On King 4, open Final King's Cup / Final Challenge and disable further draws.
- [x] Support King's Cup and Final Challenge routes with equal visual weight; no-activity choice also available.
- [ ] Do not record participant names, drink consumption, personal answers or challenge completion.

## 6. R6-E — Persistence and migration

- [x] Extend the existing G8 normalizer in the V3 session repository.
- [x] Persist deck order, drawn IDs, current card snapshot, King count, Q status, final route and reveal phase.
- [x] Resume after refresh at the same card, with the same remaining deck and King count (automated normalizer coverage).
- [ ] Ensure language change only re-localizes the current card.
- [x] On a G8 content-pack version incompatibility, reset G8 only.
- [ ] Preserve G1/G2/G3/G4/G9 state and history.
- [x] Automated test verifies the Adult gate clears an unacknowledged current card before Resume.
- [x] General mode selection clears the Adult acknowledgement in setup.

## 7. R6-F — Automated validation and CI

- [x] Validate all six packs: 52 cards and all 13 ranks × four suits.
- [x] Validate core contentKey reuse and prompt rank/suit uniqueness.
- [x] Test strict General / Adult / difficulty filtering.
- [x] Test shuffle permutation and deterministic deck consumption.
- [x] Engine exposes one-card prefix-only draw and rejects invalid history; browser interaction still requires UAT.
- [x] Test remaining counter and King counter consistency.
- [x] Test King tally through the fourth King and final-draw guard.
- [x] Test final route persistence and verify the engine rejects a draw after King 4.
- [x] Test/implement Question Master deck-level activation without player identity storage.
- [x] Test Resume and G8-only content-pack migration.
- [x] Test unrelated game-state preservation.
- [x] Test Adult acknowledgement before any Adult card snapshot can Resume.
- [x] Run `npm test`, `npm run typecheck` and `npm run build` in GitHub Actions; latest Push run #48012376241 passed (19/19 tests, Typecheck and Production Build).

## 8. Manual UAT — Windows Chrome

- [ ] General setup defaults to Basic and has no category picker.
- [ ] Adult setup displays the 20+ warning before any Adult card content is revealed.
- [ ] All six mode/difficulty packs start with exactly 52 cards.
- [ ] Each card shows the correct rank and suit.
- [ ] Core ranks use the same rule across all four suits.
- [ ] Every prompt rank uses distinct content for ♠ ♥ ♦ ♣.
- [ ] Shuffle animation ends with the card that was actually consumed.
- [ ] One click draws exactly one card; rapid clicks cannot skip cards.
- [ ] Remaining counter is correct after every draw.
- [ ] Drawn cards never repeat within the deck.
- [ ] Waterfall never prompts chugging, racing or waiting for others to stop.
- [ ] Floor and Heaven are safe and accessible.
- [ ] Mate stays temporary and is never assigned by the app.
- [ ] Rule cards never introduce forced drinking, disclosure, contact or unsafe actions.
- [ ] Question Master activity transfers at the next Q.
- [ ] Kings 1–3 increment the count and continue.
- [ ] King 4 opens the final screen and disables further draw.
- [ ] Both final routes are optional and no completion/consumption is recorded.
- [ ] End Deck and Start New behave as specified.
- [ ] SFX / Haptics follow settings and stay independent of Music Player.

## 9. Manual UAT — iPhone Safari

- [ ] Setup fits portrait and landscape.
- [ ] Age gate and rules modal fit the viewport and work by touch.
- [ ] Card flip works without double draw.
- [ ] Card text, rank, suit, counters and Draw button remain readable.
- [ ] Music Player does not obscure the current card or primary action.
- [ ] Reduced-motion fallback is usable.
- [ ] Refresh during shuffle/reveal resumes the same card without losing deck order.
- [ ] Resume restores the exact current card and counter.
- [ ] Final King's Cup / Final Challenge is readable and operable in portrait and landscape.

## 10. Cross-game regression

- [ ] Start New G8 leaves G1, G2, G3, G4 and G9 session states unchanged.
- [ ] G8 deck order/history does not share IDs or content history with other games.
- [ ] Returning to G8 restores the exact deck.
- [ ] Changing language preserves the card ID and deck state.
- [ ] Adult acknowledgement and content remain isolated from General.
- [ ] Music Player / Sound Effects / Haptics remain unchanged.
- [ ] Legacy hidden games remain hidden and readable.

## 11. Acceptance and merge gate

- [x] Owner approved rank archetypes and samples on 2026-12-08.
- [ ] Owner approves the full version-2 content registry after bilingual/editorial/safety review.
- [ ] Structural and semantic QA pass.
- [ ] Automated tests pass.
- [ ] Typecheck and Production Build pass.
- [ ] Windows Chrome UAT passes.
- [ ] iPhone Safari portrait / landscape UAT passes.
- [ ] Cross-game regression passes.
- [ ] Product owner explicitly accepts Phase R6.
- [ ] Only then mark the implementation PR Ready and merge.
- [ ] Create a release tag only after merge and separate explicit release approval.
