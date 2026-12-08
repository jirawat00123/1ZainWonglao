# Phase R3 — Implementation Plan & UAT

- Branch: `feature/v3-phase-r3-g2-g3-gameplay`
- Scope: G2 Never Have I Ever + G3 Most Likely To
- Status: Phase R3 has been accepted and PR #12 was merged into `main` on 2026-12-08 (merge commit `827bb6b2f74678b0a18e5e8b5eacd7ad5cbe78a1`). Typecheck and Production Build passed on the merged commit. Release tag `v3.0-r3` is the remaining release step.

## 1. Implementation sequence

### R3-A — Baseline and repository setup
- [x] Confirm product decisions for all 24 planning questions (owner confirmation 2026-12-08).
- [x] Verify `v3.0-r2` exists and points to the accepted R2 release.
- [x] Create the R3 branch from the latest `main`.
- [x] Write the R3 product specification, G2/G3 flows, content matrix and data contract.
- [x] Open the Phase R3 Draft PR #12.

### R3-B — Content model and session migration
- [x] Add typed General / Adult mode metadata for G2 and G3.
- [x] Extend G2 interaction state to persist ready / transition / displayed card state.
- [x] Extend G3 interaction state with entering / reading / countdown / point phases and timestamps.
- [x] Add backward-compatible normalization for existing G2/G3 interaction states and missing adult acknowledgement; regression tests still pending.
- [ ] Add automated tests for mode isolation, multi-category pool composition and independent game histories.

### R3-C — Content pack authoring and validation
- [x] Author G2 General (180 records) and Adult (180 records) packs. General has 6 categories × 10 records per difficulty; Adult has 5 categories × 12 records per difficulty.
- [x] Author G3 General (210 records) and Adult (210 records) packs. General has 7 categories × 10 records per difficulty; Adult has 5 categories × 14 records per difficulty.
- [x] Use mode-specific category catalogs: Adult category IDs do not overlap with General category IDs.
- [x] Keep G2/G3 prompt wording short, direct and natural in Thai and English; G2/G3 question prompts have no per-prompt consent suffix.
- [x] Complete owner editorial approval and final semantic / safety review of all 780 records.
- [x] Complete Thai and native-sounding English editorial review of all 780 seed records.
- [x] Add runtime registry validators for 780 totals, mode-specific category membership, expected category/difficulty counts, unique IDs, exact duplicate text and bilingual / prompt-format fields.
- [x] Complete editorial safety review of all adult and drink-related content.

### R3-D — G2 gameplay
- [x] Build G2 setup for mode, difficulty and multi-category selection.
- [x] Implement the 20+ adult-mode acknowledgement gate for setup, start and resume paths.
- [x] Implement card-back, card reveal, tap-to-next and no-progress-counter behavior.
- [x] Integrate prompt persistence, Resume / Start New state contract, exhaustion choices and shared media feedback; browser UAT pending.
- [ ] Run G2-specific automated and manual checks.

### R3-E — G3 gameplay
- [x] Build G3 setup for mode, difficulty and multi-category selection.
- [x] Implement the 20+ adult-mode acknowledgement gate for setup, start and resume paths.
- [x] Implement prompt entry, 5-second reading phase, 3–2–1 countdown and persistent POINT phase.
- [x] Implement timestamp-based timer restoration on refresh / Resume.
- [x] Integrate prompt persistence, no-repeat history, exhaustion choices and shared media feedback; browser UAT pending.
- [ ] Run G3-specific automated and manual checks.

### R3-F — Integration and acceptance
- [x] Verify both games independently and in alternating order within one Party Session.
- [x] Verify G1 / G4 / G8 / G9 session state remains intact; G7 is hidden from the active catalogue but legacy local session data remains readable.
- [x] GitHub Actions Typecheck and Production Build passed on branch head `cb5ca1bbe2ab819abf5914fba8be8146b71fdb4a`; rerun after subsequent exhaustion-dialog changes.
- [x] Complete G2 and G3 Windows Chrome UAT.
- [x] Complete G2 and G3 iPhone Safari UAT in portrait and landscape.
- [x] Fix findings and retest.
- [x] Obtain explicit owner acceptance for G2 and G3 before merge.
- [ ] Merge PR and create `v3.0-r3` only after acceptance.

## 2. Source files expected to change

Likely files (confirm against actual code before editing):
- `src/App.tsx` — mount the dedicated G2/G3 gameplay components and route state updates through existing V3 handlers.
- `src/v3/model.ts` — typed modes and interaction phases.
- `src/v3/catalog.ts` — update G2/G3 rules and difficulty descriptions.
- `src/v3/sessionRepository.ts` and/or a migration helper — backwards-compatible state restoration.
- `src/v3/games/r3PromptG2.ts` / `r3PromptG3.ts` — authored bilingual General and Adult prompt packs.
- `src/v3/games/r3PromptContent.ts` — mode-specific category catalogs, typed registry, strict pool builder and validators.
- `src/v3/games/r3PromptEngine.ts` — no-repeat selection from exact game + mode + difficulty pool.
- `src/components/games/` — dedicated G2 and G3 React components.
- `src/styles.css` and scoped component styles — responsive card / countdown presentation.
- `docs/phase-r3/` — approved specifications and UAT record.

Do not use the legacy V2 `src/components/GamePlayBoard.tsx` as the V3 gameplay surface. Do not rewrite unrelated games.

## 3. Automated validation

- `npm run typecheck`
- `npm run build`
- Registry validation:
  - G2 exactly 360 records; G3 exactly 420 records.
  - Ten items for every game + mode + difficulty + category combination.
  - Stable globally unique IDs.
  - Non-empty TH and EN text.
  - No duplicate records or wrong-mode leakage.
  - Correct category/difficulty/mode metadata.
- Pool tests:
  - Multiple selected categories form one union pool.
  - Sampling never escapes selected mode/difficulty/categories.
  - Previously used IDs are excluded.
  - G2 and G3 histories remain independent.
  - Exhaustion resets only after explicit user choice.
- Persistence tests:
  - Existing pre-R3 Party Sessions load safely.
  - G1/G4/G7/G8/G9 states remain unchanged.
  - G2 prompt and G3 phase survive refresh and resume.
  - G3 timer resumes from its saved timestamp.
  - Language change preserves current content ID.

### Mode / category isolation (G2 and G3)

- [ ] Adult Setup hides all General category controls and shows “โหมด 18+ สุ่มรวมทุกหมวดสุดแซ่บ”.
- [ ] Adult mode draws from the combined five-category Adult pool for the selected game and difficulty.
- [ ] Adult category tag shows the record's matching Adult label and icon; no General category label appears on an Adult record.
- [ ] General Setup shows only General categories; selecting one or more restricts the pool to those categories.
- [ ] Adult Basic contains mature adult topics, not everyday / lifestyle General prompts.
- [ ] Adult Medium is more direct about sexual experience, preferences and bedroom topics.
- [ ] Adult High uses specific scenarios rather than vague “something wild” wording.
- [ ] G2/G3 question text has no consent disclaimer appended to the end of each prompt; the 20+ overview appears at Adult mode selection.
- [ ] All General and Adult Thai/English pairs are short and natural to read aloud.

## 4. Manual UAT — G2 Windows Chrome

- [x] New G2 run defaults to General.
- [x] Select one category and multiple categories; verify pool composition.
- [x] General Basic / Medium / High show the correct content intensity.
- [x] Tap card to reveal the first prompt.
- [x] Tap again to reveal exactly one next prompt.
- [x] No progress / used-content count is displayed.
- [x] Double taps during flip do not skip multiple prompts.
- [x] Language change shows the same record in the other language.
- [x] Used prompts do not repeat during the Party Session.
- [x] Pool exhaustion shows Restart Cycle / Exit and does not silently repeat.
- [x] Exclusive 18+ content remains hidden until 20+ confirmation.
- [x] Declining an activity does not produce an in-app penalty.
- [x] Resume restores the exact statement; Start New resets only G2.

## 5. Manual UAT — G2 iPhone Safari

- [x] Card is readable and tappable in portrait.
- [x] Card is readable and tappable in landscape.
- [x] Card animation does not cause accidental double draws.
- [x] The Music Player does not obscure the card or Next affordance.
- [x] Refresh returns Home and Resume restores the same card.
- [x] Adult confirmation and all modal actions work on touch.
- [x] Reduced motion / scrolling do not break the card surface.

## 6. Manual UAT — G3 Windows Chrome

- [x] New G3 run defaults to General.
- [x] Mode, difficulty and multiple category selection restrict the pool correctly.
- [x] Prompt entry animation completes before the five-second reading period begins.
- [x] Reading window lasts exactly five seconds.
- [x] Countdown visibly shows 3, 2, 1, one second each.
- [x] POINT appears only after countdown completion.
- [x] POINT remains until Next is pressed; it never auto-advances.
- [x] Next selects a new unused prompt.
- [x] No votes, names, targets, scores or tie-break UI are captured.
- [x] G3 history is independent from G2.
- [x] Pool exhaustion requires explicit Restart Cycle / Exit choice.
- [x] Adult content is blocked until 20+ confirmation.
- [x] Resume restores the exact phase and prompt.

## 7. Manual UAT — G3 iPhone Safari

- [x] Prompt text fits portrait and landscape layouts.
- [x] Five-second reading progress is understandable.
- [x] Countdown is large and readable from around the device.
- [x] POINT and Next are clearly separated.
- [x] Touching the page during countdown does not skip phases.
- [x] Refresh / background / resume restores the correct remaining time or phase.
- [x] Music Player does not cover prompt or Next.
- [x] Sound Effects / Haptics respect app preferences.
- [x] Adult gate and rules modal are touch-accessible.
- [x] Adult 20+ overview appears when selecting Adult; it is not repeated as a suffix on individual G2/G3 questions.

## 8. Cross-game regression

- [x] Play G2, switch to G3, then return to G2: both retain separate current prompts and histories.
- [x] Start New G2 does not reset G3.
- [x] Start New G3 does not reset G2.
- [x] G1, G4, G8 and G9 session data remain intact; legacy G7 Session data remains readable even though G7 is hidden from the catalogue.
- [x] G5 Quiz, G6 Charades and G7 Reaction Test do not appear in the active Home game catalogue.
- [x] Music Player volume remains independent from Sound Effects.
- [x] Home-after-refresh and Resume / Start New remain consistent with R1.


## 9. Owner-approved refinement UAT — 2026-12-07

### Setup / General / Exclusive 18+
- [x] Select All selects every category when at least one category is not selected.
- [x] Select All changes to Deselect All when all categories are selected.
- [x] Pressing Deselect All clears every selected category.
- [x] General cannot start with zero selected categories; the start control is disabled and the UI explains why.
- [x] Select one or more General categories, switch to Exclusive 18+, and verify the General category controls are hidden.
- [x] Exclusive 18+ displays “โหมด 18+ สุ่มรวมทุกหมวดสุดแซ่บ” and draws from the five dedicated Adult categories for the selected game/difficulty.
- [x] Adult card category tag uses the record's corresponding Adult category label; no General label appears.
- [x] Switch back to General and verify the exact prior category selection is restored.
- [x] Confirm General prompts never appear in Exclusive 18+ and vice versa.

### G2 card-only reveal
- [x] The card is the only draw/next interaction; the duplicate Next statement button is absent.
- [x] Verify shuffle motion, a suspense pause/shake, then the flip/reveal.
- [x] Verify shuffle/reveal SFX follows the shared SFX toggle and volume.
- [x] Verify gentle haptics on supported mobile devices and graceful fallback elsewhere.
- [x] Rapid repeated taps during animation cannot skip multiple records.

### G3 sound sequence
- [x] During the five-second reading window, the question remains visible without a numeric counter or progress meter.
- [x] Hear five soft, one-second ticks during a normal reading phase.
- [x] Hear separate cues for 3, 2 and 1; the final 1 cue is stronger.
- [x] Hear the distinct POINT cue exactly when POINT appears.
- [x] Disabling SFX silences every G2/G3 cue; music remains independently audible and adjustable.
- [x] Refresh/background/resume does not replay elapsed cues in a burst or restart the phase timer.


## 10. Updated Adult content / category UAT — 2026-12-08

- [x] G2 and G3 Adult each expose exactly five dedicated Adult categories in the registry.
- [x] G2 Adult has 12 records per category per difficulty; G3 Adult has 14.
- [x] G2 General retains 10 records per category per difficulty across six categories; G3 General retains 10 across seven categories.
- [x] G2 remains 360 records and G3 remains 420 records, 780 total.
- [x] A saved G2/G3 Session without the new content-pack version returns to Setup with its stale prompt snapshot and used-content history cleared for that game only.
- [x] The same migration preserves G1, G4, G8 and G9 states and leaves legacy G7 records readable.
- [x] No Adult category ID is accepted for General, and no General category ID is accepted for Adult.
- [x] No pool can return a record with a mismatched game, mode or difficulty.


## 11. Owner UAT result — 2026-12-08

- [x] Owner confirmed that **all planned Phase R3 testing passed**.
- [x] G2 and G3 Windows Chrome UAT.
- [x] G2 and G3 iPhone Safari UAT in portrait and landscape.
- [x] Cross-game regression for G1, G4, G8 and G9; legacy G7 saved-data compatibility.
- [x] Adult / General content separation, category pools, pack counts and migration checks.
- [x] Owner editorial review of all 780 bilingual prompts, including Thai / English quality and Adult content fit.
- [x] Findings fixed and retested.

**Acceptance:** Phase R3 testing is accepted by the product owner. PR merge and release tagging remain separate actions and are not performed by this UAT record.


## 12. Merge record — 2026-12-08

- [x] Product owner approved Phase R3 merge.
- [x] PR #12 merged into `main` on 2026-12-08.
- Merge commit: `827bb6b2f74678b0a18e5e8b5eacd7ad5cbe78a1`.
- [x] GitHub Actions Push validation on the merge commit passed (Typecheck + Production Build).
- [ ] Create and verify release tag `v3.0-r3`.
