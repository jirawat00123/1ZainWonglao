# Phase R3 — Implementation Plan & UAT

- Branch: `feature/v3-phase-r3-g2-g3-gameplay`
- Scope: G2 Never Have I Ever + G3 Most Likely To
- Status: Requirements approved; implementation pending

## 1. Implementation sequence

### R3-A — Baseline and repository setup
- [x] Confirm product decisions for all 24 planning questions (owner confirmation 2026-12-07).
- [x] Verify `v3.0-r2` exists and points to the accepted R2 release.
- [x] Create the R3 branch from the latest `main`.
- [x] Write the R3 product specification, G2/G3 flows, content matrix and data contract.
- [ ] Open the Phase R3 Draft PR.

### R3-B — Content model and session migration
- [ ] Add typed General / Adult mode metadata for G2 and G3.
- [ ] Extend G2 interaction state to persist ready / transition / displayed card state.
- [ ] Extend G3 interaction state with entering / reading / countdown / point phases and timestamps.
- [ ] Preserve existing V3 game states and add backward-compatible defaulting / migration.
- [ ] Add tests for mode isolation, multi-category pool composition and independent game histories.

### R3-C — Content pack authoring and validation
- [ ] Author six G2 packs (General / Adult × Basic / Medium / High), 60 records per pack.
- [ ] Author six G3 packs (General / Adult × Basic / Medium / High), 70 records per pack.
- [ ] Complete Thai and native-sounding English editorial review.
- [ ] Add registry validators for totals, metadata, uniqueness, bilingual fields and category balance.
- [ ] Complete safety review of all adult and drink-related content.

### R3-D — G2 gameplay
- [ ] Build the G2 setup for mode, difficulty and multi-category selection.
- [ ] Implement the 20+ adult mode acknowledgement gate.
- [ ] Implement card-back, card reveal, tap-to-next and no-progress-counter behavior.
- [ ] Integrate persistence, Resume / Start New, content exhaustion and shared media feedback.
- [ ] Run G2-specific automated and manual checks.

### R3-E — G3 gameplay
- [ ] Build the G3 setup for mode, difficulty and multi-category selection.
- [ ] Implement the 20+ adult mode acknowledgement gate.
- [ ] Implement prompt entry, 5-second reading phase, 3–2–1 countdown and persistent POINT phase.
- [ ] Implement timestamp-based timer restoration on refresh / Resume.
- [ ] Integrate persistence, no-repeat, content exhaustion and shared media feedback.
- [ ] Run G3-specific automated and manual checks.

### R3-F — Integration and acceptance
- [ ] Verify both games independently and in alternating order within one Party Session.
- [ ] Verify G1 / G4 / G7 / G8 / G9 session state remains intact.
- [ ] Run Typecheck and Production Build on the latest PR head.
- [ ] Complete G2 and G3 Windows Chrome UAT.
- [ ] Complete G2 and G3 iPhone Safari UAT in portrait and landscape.
- [ ] Fix findings and retest.
- [ ] Obtain explicit owner acceptance before merge.
- [ ] Merge PR and create `v3.0-r3` only after acceptance.

## 2. Source files expected to change

Likely files (confirm against actual code before editing):
- `src/App.tsx` — mount the dedicated G2/G3 gameplay components and route state updates through existing V3 handlers.
- `src/v3/model.ts` — typed modes and interaction phases.
- `src/v3/catalog.ts` — update G2/G3 rules and difficulty descriptions.
- `src/v3/sessionRepository.ts` and/or a migration helper — backwards-compatible state restoration.
- `src/v3/games/` — pool selection, content registry, ID and validation helpers.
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

## 4. Manual UAT — G2 Windows Chrome

- [ ] New G2 run defaults to General.
- [ ] Select one category and multiple categories; verify pool composition.
- [ ] General Basic / Medium / High show the correct content intensity.
- [ ] Tap card to reveal the first prompt.
- [ ] Tap again to reveal exactly one next prompt.
- [ ] No progress / used-content count is displayed.
- [ ] Double taps during flip do not skip multiple prompts.
- [ ] Language change shows the same record in the other language.
- [ ] Used prompts do not repeat during the Party Session.
- [ ] Pool exhaustion shows Restart Cycle / Exit and does not silently repeat.
- [ ] Exclusive 18+ content remains hidden until 20+ confirmation.
- [ ] Declining an activity does not produce an in-app penalty.
- [ ] Resume restores the exact statement; Start New resets only G2.

## 5. Manual UAT — G2 iPhone Safari

- [ ] Card is readable and tappable in portrait.
- [ ] Card is readable and tappable in landscape.
- [ ] Card animation does not cause accidental double draws.
- [ ] The Music Player does not obscure the card or Next affordance.
- [ ] Refresh returns Home and Resume restores the same card.
- [ ] Adult confirmation and all modal actions work on touch.
- [ ] Reduced motion / scrolling do not break the card surface.

## 6. Manual UAT — G3 Windows Chrome

- [ ] New G3 run defaults to General.
- [ ] Mode, difficulty and multiple category selection restrict the pool correctly.
- [ ] Prompt entry animation completes before the five-second reading period begins.
- [ ] Reading window lasts exactly five seconds.
- [ ] Countdown visibly shows 3, 2, 1, one second each.
- [ ] POINT appears only after countdown completion.
- [ ] POINT remains until Next is pressed; it never auto-advances.
- [ ] Next selects a new unused prompt.
- [ ] No votes, names, targets, scores or tie-break UI are captured.
- [ ] G3 history is independent from G2.
- [ ] Pool exhaustion requires explicit Restart Cycle / Exit choice.
- [ ] Adult content is blocked until 20+ confirmation.
- [ ] Resume restores the exact phase and prompt.

## 7. Manual UAT — G3 iPhone Safari

- [ ] Prompt text fits portrait and landscape layouts.
- [ ] Five-second reading progress is understandable.
- [ ] Countdown is large and readable from around the device.
- [ ] POINT and Next are clearly separated.
- [ ] Touching the page during countdown does not skip phases.
- [ ] Refresh / background / resume restores the correct remaining time or phase.
- [ ] Music Player does not cover prompt or Next.
- [ ] Sound Effects / Haptics respect app preferences.
- [ ] Adult gate and rules modal are touch-accessible.

## 8. Cross-game regression

- [ ] Play G2, switch to G3, then return to G2: both retain separate current prompts and histories.
- [ ] Start New G2 does not reset G3.
- [ ] Start New G3 does not reset G2.
- [ ] G1, G4, G7, G8 and G9 session data remain intact.
- [ ] Music Player volume remains independent from Sound Effects.
- [ ] Home-after-refresh and Resume / Start New remain consistent with R1.
