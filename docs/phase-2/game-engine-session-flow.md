# Phase 2 — Game Engine, Party Session Flow & Game Settings

**Project:** 1ZainWonglao  
**Product baseline:** Product Scope V2.2  
**Branch:** feature/v2-phase-2-game-engine-session-flow  
**Status:** Implementation ready for owner testing; not yet accepted.

## Goal

Connect the Phase 1 player-preparation flow to reusable game settings and a persistent Party Session. Provide shared turn/round lifecycle controls that later game-specific modules can extend.

## In scope

### Game settings

- Difficulty levels: Basic, Medium, High. The initial selection is Basic.
- Each game's default amount follows the approved Product Scope V2.2 table.
- The organizer may increase the amount, but cannot set it below the default for the selected difficulty.
- Changing difficulty resets the amount to that difficulty's default.
- Games that support teams expose Individual/Team mode and Random/Manual team setup.
- Teams are saved as a snapshot when the game starts and cannot be edited during play.
- Deep Talk Couples requires exactly two players.
- Games that need more than one participant validate their minimum before a session can start.

### Approved default amounts

| Game | Basic | Medium | High | Unit |
|---|---:|---:|---:|---|
| Random Wheel | 5 | 10 | 15 | rounds |
| Never Have I Ever | 10 | 15 | 20 | prompts |
| Most Likely To | 10 | 15 | 20 | prompts |
| Truth or Dare | 5 | 10 | 15 | rounds |
| Quiz | 10 | 15 | 20 | questions |
| Charades | 10 | 15 | 20 | words |
| Reaction Test | 5 | 7 | 10 | rounds |
| King's Cup | 13 | 26 | 52 | cards |
| Deep Talk Couples | 8 | 12 | 16 | questions |

### Team-mode support in this phase

The first implementation exposes team mode for Random Wheel, Quiz, and Charades. This maps to the approved player-or-team selection for Random Wheel and the common team-capable formats for Quiz and Charades. This list can be adjusted during user acceptance before the game-specific Phase 3 implementations.

### Party Session and game lifecycle

- Create or load one active Party Session on the same device.
- Persist game configuration, player snapshots, team assignments, current round, current turn, and lifecycle status in IndexedDB.
- Support start, next turn, pause, resume, finish early, and completed states.
- When the browser is reopened, the Home page displays a Resume banner for the saved game. The user can continue without rebuilding the player roster.
- Starting a New Party Session requires confirmation. It resets the active game, score ledger, and used-content history while preserving the separate player roster and preferences.
- The generic controller advances through each player/team turn in a round, then moves to the next round. Phase 3 may provide game-specific advancement behavior.

## Explicitly not included

- Game-specific questions, cards, words, truth/dare tasks, quiz answers, or other gameplay content.
- Final rules or scoring for any of the nine games.
- Ranking Points, tie calculations, or score result screens.
- Actual no-repeat content selection; the session store includes the persistence boundary for Phase 3.
- 18+ consent and content safety flow.
- Admin Dashboard, Service Worker, offline cache, account, backend, Room/Multiplayer, or Expense Management.

## Frontend / backend

- Frontend: React + TypeScript screens for game settings, team setup, session progression, pause/resume, and completion.
- Backend: none. Session data is stored locally in a dedicated IndexedDB database named `1zw-v2-party-data`.
- Player roster remains in the existing `1zw-v2-local-data` database. This separation avoids an IndexedDB version upgrade conflict with the Phase 1 roster store.
- Language and theme remain in localStorage.

## Files added or changed

- `src/data/gameSettings.ts` — difficulty, count defaults, units, and player/team capabilities.
- `src/data/gameEngine.ts` — game-run types and pure lifecycle/turn transitions.
- `src/data/partySessionRepository.ts` — active Party Session persistence.
- `src/components/GameSessionFlow.tsx` — settings, teams, resume, gameplay-shell, pause and completion UI.
- `src/App.tsx` — route from confirmed player preparation to Phase 2.
- `src/styles.css` — responsive Phase 2 styles.
- `docs/architecture/adr/0004-game-engine-and-party-session.md` — architecture decision.

## User Acceptance Testing

- [ ] Confirming a non-empty, fully named player roster opens Game Settings.
- [ ] Empty roster and blank player names cannot continue.
- [ ] Every game displays its approved Basic/Medium/High default amount.
- [ ] Changing difficulty updates the amount to the matching default.
- [ ] Amount cannot be reduced below that default, but can be increased.
- [ ] Most Likely To, Charades, and King's Cup enforce their participant minimums.
- [ ] Deep Talk Couples requires exactly two participants.
- [ ] Only team-capable games display Individual/Team mode.
- [ ] Random team assignment distributes players across teams.
- [ ] Manual team assignment can be changed before starting; every team must have a member.
- [ ] Starting a team game freezes team assignments in the session screen.
- [ ] Starting a session stores the selected game, difficulty, amount, roster snapshot, and teams.
- [ ] Next Turn advances through player/team turns and then moves to the next round.
- [ ] Pause and Resume preserve the current round and turn.
- [ ] Finish Early changes the session to completed.
- [ ] Refreshing or reopening the browser preserves the active Party Session; Home displays a Resume banner and offers the saved game directly.
- [ ] New Party Session asks for confirmation, clears active game/session score/history state, and preserves the player roster.
- [ ] Thai/English and all six themes remain usable.
- [ ] Test phone, tablet, and desktop layouts.

## Testing and acceptance boundary

The product owner tests the branch personally in a browser. Fix in-scope defects before merge. This phase must not be merged until the owner explicitly accepts it.

## Next phase

Phase 3 adds the actual G1–G9 game-specific rules and bilingual content packs on top of this engine. The generic turn controller is a foundation, not the final rule implementation for each game.
