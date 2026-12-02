# Phase 3A — First Playable Games & Content Runtime

**Project:** 1ZainWonglao  
**Product baseline:** Product Scope V2.2  
**Branch:** feature/v2-phase-3-gameplay-content-packs  
**Status:** First playable batch implemented; owner testing pending.

## Phase 3 overall goal

Implement all nine approved games with game-specific rules, interaction patterns, bilingual content packs, and no-repeat behavior. Phase 3 is delivered in smaller batches. Phase 3 is not complete until G1–G9 and their required initial content pack quantities have been implemented and accepted.

## Phase 3A scope — G1, G2, G3

### G1 — Random Wheel

- Uses the participant roster snapshot saved when the game starts.
- In Individual mode, randomly selects one participant for each round. In Team mode, randomly selects one team.
- The same participant/team is not selected again until every participant/team in the current play mode has been selected once.
- When all participants have been selected, the selection cycle resets.
- The selection history persists inside the current Party Session and survives refresh/browser restart.

### G2 — Never Have I Ever

- Shows one bilingual prompt at a time, randomly drawn from all selected content categories.
- The setup screen supports selecting one or multiple categories; at least one category must remain selected.
- The prompt card shows the category from which the current prompt was drawn.
- The group reads the statement and proceeds together.
- Difficulty filters the eligible prompts: Basic uses Basic prompts; Medium includes Basic and Medium; High includes all levels.
- The minimum amount is the difficulty default multiplied by the number of selected categories: Basic 10, Medium 15, High 20 per category. Users may increase the amount but cannot reduce it below this calculated minimum.
- No prompt repeats within a category until that category's eligible prompts are exhausted. A multi-category selection draws only from unused prompts across the combined selected categories; the cycle resets only when all selected categories are exhausted.
- Category history remains stored per category, including when a later game session uses a different combination of categories.
- Initial starter categories: General, Friends, Love, Humor, Secrets.
- The current starter pack contains five prompt entries per category (25 entries total). This is a playable seed pack, not the approved full pack quantity.

### G3 — Most Likely To

- Shows one bilingual prompt at a time, randomly drawn from all selected content categories.
- The setup screen supports selecting one or multiple categories; at least one category must remain selected.
- The prompt card shows the category from which the current prompt was drawn.
- The device is passed to each voter in sequence.
- Each voter privately selects one participant.
- Previous votes remain hidden until every participant has voted.
- After the final participant submits a vote, the app reveals the count and top-voted participant(s); ties are displayed as ties.
- The minimum amount is the difficulty default multiplied by the number of selected categories: Basic 10, Medium 15, High 20 per category. Users may increase the amount but cannot reduce it below this calculated minimum.
- No prompt repeats within a category until that category's eligible prompts are exhausted. A multi-category selection draws only from unused prompts across the combined selected categories; the cycle resets only when all selected categories are exhausted.
- Category history remains stored per category, including when a later game session uses a different combination of categories.
- Initial starter categories: General, Friends, Love, Humor, Secrets.
- The current starter pack contains five prompt entries per category (25 entries total). This is a playable seed pack, not the approved full pack quantity.

### Persistence

- Selected content category IDs, current prompt ID, and bilingual text snapshot are persisted in the active GameRun.
- Current wheel selection or secret voting progress is persisted.
- Used prompt IDs are persisted in PartySession.usedContentIds by game and category, so category history is retained across different multi-category combinations.
- Random Wheel selection history is persisted using the key `random-wheel:players`.
- Older saved GameRuns that contain the single `contentCategory` field remain readable.
- The Party Session remains local to the same browser profile and device.

## Multi-category selection contract

The multi-category selection behavior is shared by all content-based games. The setup screen discovers the categories available for a game from its registered content packs, so the same selector and amount calculation can be used as later game packs are added. Games that do not use category-based prompts or content (for example, Random Wheel and Reaction Test) do not show an irrelevant category selector.

The amount rule is:

| Difficulty | Base amount per category | 1 category | 2 categories | 3 categories |
|---|---:|---:|---:|---:|
| Basic | 10 | 10 | 20 | 30 |
| Medium | 15 | 15 | 30 | 45 |
| High | 20 | 20 | 40 | 60 |

The selected categories are mixed into one random prompt pool. No-repeat history remains separated by category so a prompt already used in one category does not return merely because the user changes the selected category combination.

## Current content vs approved full target

The approved Product Scope V2.2 target remains:
- Never Have I Ever: 60 prompts per category.
- Most Likely To: 60 prompts per category.

Phase 3A provides 5 per category as a seed pack for verifying the complete interaction and persistence behavior. Content expansion to the full approved target is still required before Phase 3 release. The 18+ category is not included in this starter batch and must not be exposed before the separate consent/safety flow is implemented.

## Not included in Phase 3A

- G4 Truth or Dare.
- G5 Quiz.
- G6 Charades.
- G7 Reaction Test.
- G8 King's Cup.
- G9 Deep Talk Couples.
- Score ledger calculations, Ranking Points, and leaderboards.
- 18+ consent/safety activation.
- Admin Dashboard, server/backend, room/multiplayer, and expense management.

## Frontend / backend

- Frontend: React + TypeScript game-specific boards for Random Wheel, Never Have I Ever, and Most Likely To.
- Backend: none.
- Content: bilingual TypeScript/JSON-compatible starter pack in the repository.
- Session and no-repeat state: existing local IndexedDB Party Session store.

## Files added or changed

- `src/data/gameplayContent.ts` — bilingual starter content and category metadata.
- `src/data/gameplayRuntime.ts` — no-repeat prompt and player selection helpers.
- `src/data/gameEngine.ts` — persisted game-specific UI state.
- `src/components/GamePlayBoard.tsx` — actual first-batch gameplay interfaces.
- `src/components/GameSessionFlow.tsx` — category setup and routing to the specific game boards.
- `src/styles.css` — first-batch gameplay and voting styles.
- `docs/phase-3/phase-3a-first-playable-games.md` — scope and user acceptance checklist.
- `docs/architecture/adr/0005-gameplay-content-and-no-repeat.md` — content and used-history design.

## User Acceptance Testing

### When each behavior occurs

| Test | When it occurs | Expected behavior |
|---|---|---|
| Category selection | Before pressing Start, on the Game Settings screen | Select multiple categories; at least one must stay selected. |
| Amount multiplication | Immediately when category selection or difficulty changes | Minimum amount recalculates live as difficulty base × selected-category count. |
| Mixed prompt selection | During G2/G3, when the first prompt loads and after each Next action | Each prompt is randomly drawn from the combined selected categories; its actual source category is shown on the prompt card. |
| G3 private voting | After each voter submits and the device passes to the next voter | The next voter's name appears; previous vote choices and totals remain hidden. |
| G3 reveal and tie | Immediately after the final participant submits a vote | The totals and top-voted participant(s) appear; a tie is shown when top totals are equal. |
| No-repeat cycle | After each Next action during content gameplay | Unused prompts from all selected categories are drawn first. The combined pool resets only after every selected category's eligible prompts have been used. |

### Detailed checklist

- [x] G1 Random Wheel selects a player at random.
- [x] G1 does not select the same player/team again until all participants/teams have been selected.
- [x] G1 selection history survives refresh and resuming the same Party Session.
- [x] G1 starts a new selection cycle after all participants have been selected.
- [ ] G2 allows multiple categories to be selected before the game starts.
- [ ] G2 minimum amount equals difficulty base × number of selected categories (10/15/20 per category).
- [ ] G2 randomly mixes prompts from all selected categories and displays the source category of each prompt.
- [x] G2 shows the prompt in the current language.
- [x] G2 changes the prompt when Next is pressed.
- [ ] G2 does not repeat prompts in any selected category until the combined eligible pool is exhausted.
- [ ] G2 selection history survives refresh/resume.
- [ ] G3 allows multiple categories to be selected before the game starts.
- [ ] G3 minimum amount equals difficulty base × number of selected categories (10/15/20 per category).
- [ ] G3 randomly mixes prompts from all selected categories and displays the source category of each prompt.
- [x] G3 shows the prompt in the current language.
- [x] G3 shows the current voter's name and passes the device from voter to voter (previous UAT passed).
- [x] G3 hides all vote selections and totals before the final voter submits (previous UAT passed).
- [x] G3 reveals totals only after the final voter submits, and displays ties correctly (previous UAT passed).
- [x] G3 resets vote entries for the next prompt.
- [ ] G3 does not repeat prompts in any selected category until the combined eligible pool is exhausted.
- [x] G3 vote progress survives refresh/resume without exposing votes early.
- [x] Thai/English content changes correctly.
- [x] Changing Party Session resets used prompt/player history.
- [x] Test mobile, tablet, and desktop layouts.
- [ ] Confirm future content-based games (G4–G6, G8–G9) use the same multi-category selection contract when their category packs are implemented; games without category-based content remain unchanged.

## Phase 3 status after Phase 3A acceptance

- Phase 3A: accepted and merged into main.
- Phase 3B: G4 Truth or Dare and G5 Quiz are being implemented on branch `feature/v2-phase-3b-truth-dare-quiz`; see `phase-3b-truth-dare-quiz.md` for current scope and UAT.
- Phase 3C: G6 Charades, G7 Reaction Test, and G8 King's Cup.
- Phase 3D: G9 Deep Talk Couples.
- Phase 3E: Expand content packs to the approved quantities, implement 18+ consent/safety, and complete end-to-end integration/UAT.
