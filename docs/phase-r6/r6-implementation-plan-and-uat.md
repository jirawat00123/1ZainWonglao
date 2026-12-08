# Phase R6 — Implementation Plan & UAT

- **Branch:** `feature/v3-phase-r6-g8-kings-cup`
- **Scope:** G8 King's Cup only
- **Base:** current `main` after R4 merge and README status correction
- **Status:** Documentation and sample review only; runtime implementation has not started
- **Release:** Separate release-tag approval required after merge

## 1. Repository audit and baseline

- [x] Confirm G8 is listed in the V3 active game catalogue.
- [x] Confirm the model already has a minimal `kings-cup` interaction with deck order, drawn IDs, current card and phase.
- [x] Confirm G8 has no dedicated gameplay component in the current game-component folder.
- [x] Confirm R4 is accepted and merged into main.
- [x] Correct README phase status and record R4 merge commit.
- [x] Create the R6 feature branch from updated main.
- [x] Draft G8 specification, UI flow, content matrix and persistence contract.
- [ ] Product-owner approval of rank mapping and 78 sample card examples.

## 2. R6-A — Specification approval

- [x] Document single-device / local-first boundaries.
- [x] Document General / Adult and Basic / Medium / High setup contract.
- [x] Document 52-card Hybrid model: seven shared core ranks and six suit-unique prompt ranks.
- [x] Document all 13 rank archetypes and proposed mappings for 2 / 3 / 5 / 6 / 9 / 10.
- [x] Document King count, fourth-King final screen and two optional closing routes.
- [x] Document safety constraints against forced drinking and unsafe physical activity.
- [ ] Owner approves or revises the six prompt-rank archetypes.
- [ ] Owner approves all six sample pack tones and bilingual examples.
- [ ] Lock the final content count and any editorial changes resulting from sample review.

## 3. R6-B — Complete content packs

Only begin after sample approval.

- [ ] Author six packs: General Basic / Medium / High and Adult Basic / Medium / High.
- [ ] Produce exactly 52 physical card records per pack, 312 total.
- [ ] Reuse each core rank's same rule across its four suits inside each pack.
- [ ] Author four different suit-specific prompts for each of ranks 2, 3, 5, 6, 9 and 10 in every pack.
- [ ] Add one pack-specific Final Challenge payload to the K rule; it is not an extra physical card.
- [ ] Validate unique IDs, rank/suit completeness, content keys, 24 prompt uniqueness per pack and bilingual equivalence.
- [ ] Review exact duplicates with a declared exemption only for core-rank suit reuse.
- [ ] Complete semantic near-duplicate review manually.
- [ ] Complete Thai / English editorial review and G8 safety review.
- [ ] Add a reusable typed content registry / validator.

## 4. R6-C — Runtime and setup

- [ ] Extend the existing G8 interaction in `src/v3/model.ts`; do not replace V3 Session architecture.
- [ ] Add the six-pack G8 content registry and strict mode/difficulty filters.
- [ ] Build the setup flow: Mode → Difficulty → Rules explanation → Adult 20+ acknowledgement (Adult only) → Start.
- [ ] Add Resume / Start New for saved G8 state.
- [ ] Create a shuffled 52-card physical deck using a reliable Fisher–Yates shuffle.
- [ ] Persist the full deck order before enabling gameplay.
- [ ] Do not add category selectors, player roster, player turns, teams, score, skip or drinking tracker.

## 5. R6-D — Gameplay and card mechanics

- [ ] Build a dedicated responsive King's Cup component and styles.
- [ ] Implement shuffle / card-flip animation, one-card-per-action and rapid-tap protection.
- [ ] Show card rank, suit, title and localized instruction.
- [ ] Show a clear remaining-card counter and a King counter.
- [ ] Implement all seven core rank rules (A, 4, 7, 8, J, Q, K).
- [ ] Implement six prompt-rank archetypes (2, 3, 5, 6, 9, 10).
- [ ] Implement Question Master activity as a non-identity deck-level state; it transfers/resets at the next Q.
- [ ] On King 1–3, increment the King counter and continue the deck.
- [ ] On King 4, open Final King's Cup / Final Challenge and disable further draws.
- [ ] Support King's Cup and Final Challenge routes, with optional/non-alcoholic/no-drink choice respected.
- [ ] Do not record participant names, drink consumption, personal answers or challenge completion.

## 6. R6-E — Persistence and migration

- [ ] Extend the existing G8 normalizer in the V3 session repository.
- [ ] Persist deck order, drawn IDs, current card snapshot, King count, Q status, final route and animation phase.
- [ ] Resume after refresh at the same card, with the same remaining deck and King count.
- [ ] Ensure language change only re-localizes the current card.
- [ ] On a G8 content-pack version incompatibility, reset G8 only.
- [ ] Preserve G1/G2/G3/G4/G9 state and history.
- [ ] Verify Adult gate prevents content preview/reveal before 20+ acknowledgement.
- [ ] Verify switching to General clears Adult acknowledgement.

## 7. R6-F — Automated validation and CI

- [ ] Validate all six packs: 52 cards and all 13 ranks × four suits.
- [ ] Validate core contentKey reuse and prompt rank/suit uniqueness.
- [ ] Test strict General / Adult / difficulty filtering.
- [ ] Test shuffle permutation and deterministic deck consumption.
- [ ] Test rapid double draw / one-card atomicity.
- [ ] Test remaining counter and King counter consistency.
- [ ] Test first, second, third and fourth King behavior.
- [ ] Test final route persistence and that no 53rd draw is possible.
- [ ] Test Question Master activation and transfer.
- [ ] Test Resume and G8-only content-pack migration.
- [ ] Test unrelated game-state preservation.
- [ ] Test Adult acknowledgement before any Adult data is exposed.
- [ ] Run `npm test`, `npm run typecheck` and `npm run build` in GitHub Actions.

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

- [ ] Owner approves rank archetypes and samples before full content authoring.
- [ ] Owner approves the full content registry after bilingual/editorial/safety review.
- [ ] Structural and semantic QA pass.
- [ ] Automated tests pass.
- [ ] Typecheck and Production Build pass.
- [ ] Windows Chrome UAT passes.
- [ ] iPhone Safari portrait / landscape UAT passes.
- [ ] Cross-game regression passes.
- [ ] Product owner explicitly accepts Phase R6.
- [ ] Only then mark the implementation PR Ready and merge.
- [ ] Create a release tag only after merge and separate explicit release approval.
