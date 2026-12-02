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

- Shows one bilingual prompt at a time in the selected content category.
- The group reads the statement and proceeds together.
- Difficulty filters the eligible prompts: Basic uses Basic prompts; Medium includes Basic and Medium; High includes all levels.
- No prompt repeats until the eligible selected-category pack is exhausted. Once exhausted, the next cycle begins.
- Initial starter categories: General, Friends, Love, Humor, Secrets.
- The current starter pack contains five prompt entries per category (25 entries total). This is a playable seed pack, not the approved full pack quantity.

### G3 — Most Likely To

- Shows one bilingual prompt at a time.
- The device is passed to each voter in sequence.
- Each voter privately selects one participant.
- Previous votes remain hidden until every participant has voted.
- After all votes are submitted, the app reveals the count and top-voted participant(s); ties are displayed as ties.
- No prompt repeats until the eligible selected-category pack is exhausted.
- Initial starter categories: General, Friends, Love, Humor, Secrets.
- The current starter pack contains five prompt entries per category (25 entries total). This is a playable seed pack, not the approved full pack quantity.

### Persistence

- Current prompt ID and bilingual text snapshot are persisted in the active GameRun.
- Current wheel selection or secret voting progress is persisted.
- Used prompt IDs are persisted in PartySession.usedContentIds using the game/category key.
- Random Wheel selection history is persisted using the key `random-wheel:players`.
- The Party Session remains local to the same browser profile and device.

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

- [ ] G1 Random Wheel selects a player at random.
- [ ] G1 does not select the same player/team again until all participants/teams have been selected.
- [ ] G1 selection history survives refresh and resuming the same Party Session.
- [ ] G1 starts a new selection cycle after all participants have been selected.
- [ ] G2 shows a prompt in the selected category and current language.
- [ ] G2 changes the prompt when Next is pressed.
- [ ] G2 does not repeat a prompt until the eligible category pack is exhausted.
- [ ] G2 selection history survives refresh/resume.
- [ ] G3 shows a prompt in the selected category and current language.
- [ ] G3 shows the current voter's name and passes the device from voter to voter.
- [ ] G3 does not show previous votes before all participants have voted.
- [ ] G3 reveals the vote totals only after the final voter submits.
- [ ] G3 displays ties when multiple participants share the highest count.
- [ ] G3 resets vote entries for the next prompt.
- [ ] G3 does not repeat a prompt until the eligible category pack is exhausted.
- [ ] G3 vote progress survives refresh/resume without exposing votes early.
- [ ] Thai/English content changes correctly.
- [ ] Changing Party Session resets used prompt/player history.
- [ ] Test mobile, tablet, and desktop layouts.
- [ ] Confirm G4–G9 remain explicitly marked as later Phase 3 batches and do not falsely behave as completed game implementations.

## Remaining Phase 3 batches

- Phase 3B: G4 Truth or Dare and G5 Quiz.
- Phase 3C: G6 Charades, G7 Reaction Test, and G8 King's Cup.
- Phase 3D: G9 Deep Talk Couples.
- Phase 3E: Expand content packs to the approved quantities, implement 18+ consent/safety, and complete end-to-end integration/UAT.
