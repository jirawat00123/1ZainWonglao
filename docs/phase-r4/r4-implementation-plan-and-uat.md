# Phase R4 — Implementation Plan & UAT

- Branch: `feature/v3-phase-r4-g4-truth-or-dare`
- Scope: G4 Truth or Dare
- Base: `main` at R3 release
- Owner requirement decisions: approved 2026-12-08
- Sample language / tone: approved with 3 editorial amendments 2026-12-08
- Current state: 600 bilingual content records approved by the product owner on 2026-12-08; Master Safety & Editorial Standard 1.1 applied. Dedicated G4 setup, card gameplay, R4 draw engine, persistence normalization and App integration are implemented. Product owner reported Windows Chrome UAT, iPhone Safari portrait / landscape UAT and cross-game regression as PASS on 2026-12-08. Eight automated unit tests, Typecheck and Production Build pass on latest PR head `b20bd6b`.
- Content, editorial and manual UAT approvals passed on 2026-12-08. Runtime implementation and automated logic coverage are complete on this feature branch; final Phase R4 acceptance remains gated by explicit product-owner acceptance.

## 1. Implementation sequence

### R4-A — Repository audit and product baseline

- [x] Confirm G4 exists in the V3 game catalogue.
- [x] Confirm G4 has a basic placeholder interaction type in the V3 model.
- [x] Confirm G4 currently renders the generic foundation placeholder, not playable gameplay.
- [x] Confirm no dedicated G4 component or content registry exists in `src/components/games/` / `src/v3/games/`.
- [x] Confirm the current Party Session already has independent Truth / Dare history arrays.
- [x] Create the R4 feature branch from current `main`.
- [x] Record all owner-approved requirements and sample editorial rules.

### R4-B — Specification and content design

- [x] Product specification and setup sequence.
- [x] Truth / Dare / Mix pool contract and 50:50 Random Mix rule.
- [x] General and Adult category catalogs, separated by Truth / Dare.
- [x] 600-record content matrix and category distribution rules.
- [x] Card Flip UI / interaction flow.
- [x] Persistence / migration contract.
- [x] Produce the complete 600-record Thai / English content pack (150 records in each General Truth, General Dare, Adult Truth and Adult Dare segment).
- [x] Add the typed R4 registry and reusable structural validator; version bumped to 2, and validator checks totals, category distribution, bilingual fields, unique IDs, exact duplicates and Thai pronoun/polite-particle rules.
- [x] Product-owner semantic/editorial approval recorded in PR #13 on 2026-12-08, including category fit, concise Thai, Adult progression and consent placement.
- [x] Review Adult Dare consent-note placement, voluntary drink prompts and Social / Mobile owner-control rules against V3 Master Safety Rules; owner approved the 600-record pack and Standard 1.1 on 2026-12-08.
- [x] Include couple-oriented Romantic / Intimate / Sensual records within the existing five Adult categories and 600-record target; product-owner content/editorial scope accepted 2026-12-08.
- [x] Author Social / Mobile records with device/account-owner selection, review and final-action control; third-party privacy safeguards are included.

### R4-C — Content runtime and G4 Setup

- [x] Create typed Truth and Dare content records, four separated packs and the versioned G4 aggregate registry.
- [x] Implement strict mode + pool + difficulty + category filtering in the dedicated R4 runtime engine.
- [x] Implement General multi-category selection separately for Truth / Dare.
- [x] Implement Adult automatic all-category pools with explicit 20+ confirmation.
- [x] Implement Setup order exactly as approved: Mode → Difficulty → Play Style → Categories → Start.

### R4-D — G4 Card Flip gameplay

- [x] Build the dedicated G4 card component and responsive styles.
- [x] Implement one-card draw / flip / reveal / next interaction.
- [x] Implement Dare title, instruction, detail, optional duration and conditional consent note.
- [x] Reuse shared G4 SFX preferences and add optional haptic / visual feedback on card draw.
- [x] Guard against rapid double taps and draw exactly one unused record per action.
- [x] Persist the selected ID, card snapshot and pool history before animation; resume the same card and remaining flip transition after refresh.

### R4-E — Random Mix, exhaustion and state safety

- [x] Enforce 50:50 type-first selection while both eligible pools have unused records.
- [x] Keep Truth and Dare no-repeat histories separate.
- [x] Implement type-specific exhaustion modal for Random Mix and single-type modes.
- [x] Restart only the selected exhausted type and resume balanced Mix.
- [x] Continue remaining type only without clearing its history.
- [x] Implement Start New / Resume without changing G1/G2/G3/G8/G9 state.
- [x] Add G4-only content-pack v2 normalization and migration; unrelated games remain untouched.

### R4-F — Integration and validation

- [x] Integrate G4 component into `App.tsx`.
- [x] Extend game rules / 20+ Adult acknowledgement for G4.
- [x] Reuse the existing G4 sound profile and shared media feedback controls.
- [x] Automated unit tests pass: 8 tests, 8 passed, 0 failed on latest PR head `b20bd6b`.
- [x] Typecheck and Production Build pass on latest PR head `b20bd6b` (GitHub Actions Push run #48000990074 and PR run #48000996452, 2026-12-08).
- [x] Add Node's built-in test runner through the `tsx` TypeScript execution tool; cover eligibility / mode-pool isolation, 50:50 selection with unequal pool sizes, independent no-repeat histories, partial / full exhaustion, content-pack migration, Adult acknowledgement and unrelated-game preservation. Latest CI passed all 8 tests on 2026-12-08.

## 2. Manual UAT — Windows Chrome

- [ ] Setup follows Mode → Difficulty → Play Style → Categories → Start.
- [ ] General defaults and Basic default are correct.
- [ ] Truth Only shows only Truth categories / content.
- [ ] Dare Only shows only Dare categories / content.
- [ ] Random Mix shows independent Truth and Dare category selectors.
- [ ] General multi-category pools combine only the selected categories for the relevant type.
- [ ] Adult confirmation requires everyone to be 20+ and hides General selectors.
- [ ] Adult Truth / Dare automatically combine all five categories in their own pool.
- [ ] Adult content cannot be previewed before confirmation.
- [ ] Random Mix is 50:50 when both pools are non-empty, regardless of pool size.
- [ ] Truth / Dare used IDs remain independent; no repeated content during the Party Session.
- [ ] Exhaustion of one Mix pool offers Restart that type or Continue the other type only.
- [ ] Restarting one type does not clear the other type's history.
- [ ] Truth card shows a concise prompt.
- [ ] Dare card shows title, instruction, optional detail and optional duration without clutter.
- [ ] General Dare has no note/footer.
- [ ] Only eligible Adult Dare physical-contact / intimate-touch / exposure records show one short consent note.
- [ ] Adult couple-oriented records remain inside the existing Adult pools with no new selector or category.
- [ ] Real-device tasks never access private content automatically; the device/account owner selects, reviews and personally confirms any reveal / send / publish action.
- [ ] Third-party private information is not exposed without permission; no harassment or contact after a block / clear no-contact request.
- [ ] Voluntary drink prompts may include an optional sip, one agreed ordinary shot, paired toast/drink or one appropriately sized serving.
- [ ] No forced, rapid, competitive, chugging, oversized-container, dangerous-quantity or intoxication-focused drinking task appears.
- [ ] Declining drink or physical participation never produces an in-app penalty or forced alternative.
- [ ] No Skip button, participant names, in-app voting, score or penalty controls appear.
- [ ] Card flip / SFX / Haptics follow app preferences.
- [ ] Rapid repeated taps cannot draw multiple cards.
- [ ] Changing language keeps the same record ID.
- [ ] Resume restores the exact current card and phase.
- [ ] Start New resets only G4.

## 3. Manual UAT — iPhone Safari

- [ ] Setup controls fit portrait and landscape.
- [ ] Category controls are touch-accessible and readable.
- [ ] Card flip works with touch without double draws.
- [ ] Truth text and Dare details fit portrait and landscape.
- [ ] Music Player does not cover the card or next-card action.
- [ ] Adult confirmation and exhaustion modals work by touch.
- [ ] Refresh / return Home / Resume restores the same card.
- [ ] SFX remains independent from Music Player volume.
- [ ] Unsupported haptics falls back without claiming physical vibration.
- [ ] Reduced motion / browser backgrounding does not corrupt the current card.

## 4. Cross-game regression

- [ ] G4 Truth history and Dare history remain independent.
- [ ] G4 does not consume G2/G3 content IDs.
- [ ] Starting / resetting G4 does not change G1, G2, G3, G8 or G9 state.
- [ ] G1 wheel content and spin behavior remain unchanged.
- [ ] G2 and G3 content, category modes, timers and histories remain unchanged.
- [ ] Legacy G7 remains hidden / readable.
- [ ] Music Player and Sound Effects volume controls remain independent.

## 5. Acceptance and release

- [x] All 600 bilingual records pass structural validation.\n- [x] Product owner approved the 600-record bilingual Content Pack and Master Safety & Editorial Standard 1.1 on 2026-12-08 (recorded in PR #13).
- [x] Product owner approved the pack against the Standard 1.1 editorial/safety scope; runtime and device-specific safeguards remain subject to UAT.
- [x] Typecheck and Production Build pass on latest PR head `b20bd6b` (GitHub Actions Push run #48000990074 and PR run #48000996452, 2026-12-08).
- [x] Windows Chrome UAT passes — product-owner reported PASS on 2026-12-08.
- [x] iPhone Safari portrait / landscape UAT passes — product-owner reported PASS on 2026-12-08.
- [x] Cross-game regression passes — product-owner reported PASS on 2026-12-08.
- [x] Product owner explicitly accepts Phase R4 — approved on 2026-12-08 in the project conversation.
- [ ] Only then mark PR Ready and merge.
- [ ] Create release tag `v3.0-r4` only after merge and explicit release approval.
