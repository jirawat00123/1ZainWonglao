# Phase R0 — Requirement & Architecture Revision

- **Project:** 1ZainWonglao
- **Baseline:** Product Scope V3.0 approved 2026-12-03
- **Branch:** `feature/v3-phase-r0-architecture-revision`
- **Phase type:** Documentation and architecture design only
- **Status:** Draft for owner review
- **Runtime code changes:** None in this phase

## 1. Phase objective

Reconcile the V3.0 product direction with the existing V2 codebase before implementation. Produce a safe migration design for the single-device multi-game session, playerless game state, per-game content history, and game-specific interactions.

R0 does not implement gameplay changes, remove legacy data, or merge the previous Foundation PR.

## 2. Repository baseline inspected

Repository: `jirawat00123/1ZainWonglao`

Main baseline commit inspected: `2e5e649b9e26cf2eed74399071a30738732e4b33`

Current implementation stack:
- React 19 + TypeScript 7 + Vite 8.
- Node.js 22.12+ and npm 10+ as declared by the project.
- Local-first IndexedDB Party Session database `1zw-v2-party-data`.
- Separate IndexedDB player-roster database.
- localStorage for language and theme preferences.
- Versioned repository-owned TypeScript content packs.
- No backend or server-side multiplayer.

## 3. Current implementation inventory

| Existing area | Current V2 behavior | V3 impact |
|---|---|---|
| `src/App.tsx` | Home/catalogue, player state, player manager, setup/session navigation | Remove player roster UI and player-dependent navigation; retain language/theme and catalogue capabilities |
| `src/data/playerRepository.ts` | Separate persistent player roster | No longer used by V3 UI; preserve old database during migration |
| `src/data/gameEngine.ts` | GameRun includes participants, teams, turn order, current turn and amount-based lifecycle | Replace active V3 contract with per-game state and game-specific interaction state |
| `src/data/partySessionRepository.ts` | One `currentGame`, score ledger, shared `usedContentIds` | Evolve to a multi-game state map under one Party Session |
| `src/data/gameSettings.ts` | Per-game amounts, player minimums, team capability, difficulty | Replace participant/team/amount assumptions; retain difficulty enum and game-specific settings |
| `src/data/gameplayContent.ts` | Bilingual content with game/category/difficulty and quiz fields | Expand into explicit game-specific content item types |
| `src/data/gameplayRuntime.ts` | Prompt no-repeat by game/category, auto-cycle when exhausted; wheel selects players | Make no-repeat per game and require explicit cycle reset; G1 selects command outcomes rather than people |
| `src/components/GameSessionFlow.tsx` | Player-driven setup, categories, amounts, modes, pause/finish and single GameRun | Replace with multi-game session navigation and game-specific pre-game setup |
| `src/components/GamePlayBoard.tsx` | Player turns, vote flow, Truth/Dare per player, Quiz answers and common controls | Split into game-specific screens; remove player/score/skip controls; retain reusable card/animation/audio primitives where useful |
| `src/components/ResumeSessionBanner.tsx` | Resume one saved game | Resume the last active game inside a multi-game Party Session |
| `src/styles.css` | Shared V2 visual system and game styles | Retain reusable tokens/layout primitives; introduce game-specific themes and interaction effects |

### Findings verified from source

1. `PartySession` currently has one `currentGame` property, not a map of per-game states.
2. `GameRun` requires at least one participant and constructs a player/team turn order.
3. `GameSettingDefinition` includes `supportsTeams` and `minPlayers` for all game IDs.
4. `pickNextPrompt` automatically starts a new content cycle when no unused content remains. V3 requires a user choice before resetting.
5. Random Wheel currently uses `pickNextWheelPlayer`; V3 requires a wheel of individual command outcomes.
6. App startup loads and saves player roster data, and the game setup page renders the player manager.
7. Main branch content packs are starter packs smaller than the approved V3 full-release quantity targets.

## 4. Legacy PR #7 assessment

PR #7: `[Draft] Phase 3 Foundation — Shared Difficulty & Game Rules`

- URL: https://github.com/jirawat00123/1ZainWonglao/pull/7
- State observed during R0: open, Draft, not merged.
- Head observed during R0: `1fea47c3e3756c805336cef7a39a3d700adb254f`.
- Changed files include `gameRules.ts`, GameRun rule-state additions, a multi-participant acknowledgement modal, G1–G5 Skip/quota controls, Safety Stop, score tracking, and completed-game summaries.

### Compatibility decision

PR #7 must not be merged as-is because its primary behavior conflicts with the approved V3.0 requirements:
- It adds Skip/quota controls while V3 removes Skip entirely.
- It adds scores and per-player/team ledgers while V3 has no scores or identities.
- It requires organizer/player acknowledgement in sequence while V3 uses one device-level acknowledgement.
- It adds player/team-dependent gameplay behavior.
- It assumes a single active GameRun.

Do not close or rewrite PR #7 during R0. Keep it as a visible Draft until the V3 R1 implementation plan is approved. Before the first V3 code PR, either close #7 with an explanation that V3 supersedes it or explicitly retarget/reuse only isolated compatible code after a code review. Do not merge its branch into V3.

## 5. Target architecture

### 5.1 Application layers

1. **App shell:** navigation, active Session, game catalogue, language/theme, audio/haptic preferences.
2. **Session domain:** multi-game Party Session, persistence, per-game settings and active-game restore.
3. **Content domain:** versioned bilingual packs, game-specific categories/types, no-repeat selection, content exhaustion.
4. **Game interaction layer:** isolated G1/G2/G3/G4/G7/G8/G9 game screens and deterministic interaction states.
5. **Presentation services:** audio, haptics, visual feedback, fullscreen helper, responsive game themes.
6. **Persistence adapter:** IndexedDB session repository and migration/normalization utilities.

### 5.2 Target Party Session model

Use the V3 shape defined in ADR 0007:
- Session metadata and schema version.
- One active Game ID.
- A map of independent game states keyed by Game ID.
- Each game state carries its own difficulty, selected options, current displayed content, no-repeat history, cycle number, and game-specific interaction data.

No player roster, team, score ledger, ranking points, or turn index is part of the active V3 model.

### 5.3 Persistence and migration

- Keep IndexedDB as the local persistence boundary.
- Add an explicit schema version and pure migration function for V2-to-V3 record normalization.
- Preserve the old player-roster database and old session snapshot initially; V3 UI simply stops reading player data.
- Migrate only data that has a valid V3 meaning (e.g. difficulty, current bilingual prompt snapshot, used content IDs).
- Do not invent playerless outcomes from old player/team assignments.
- Backup the legacy session before replacing the active record.
- Validate migration idempotency: running it twice must not change the migrated result.
- Persist a selected content result before rendering/animation so refresh cannot produce a different result.

### 5.4 No-repeat behavior

History key scope: Party Session → Game ID → optional game-specific sub-pool (for example, G4 Truth/Dare) → content IDs.

When the pool is empty, present explicit reset/exit choices. The reset action only affects the active game’s content cycle.

### 5.5 Input and timing

- Use a shared game event model for deterministic states such as ready, revealing, displayed, countdown, result, and exhausted.
- Persist time anchors and current phase for timed games.
- G7 touch contacts are transient and cannot be restored after reload; on reload return to a pre-signal retry boundary and explain the interrupted round.
- Multi-touch uses Pointer Events on supported touch hardware. Mouse-only devices receive an explanatory limitation or preview.
- Fullscreen is requested only in direct response to a user gesture; provide a manual fallback.

### 5.6 Notifications and media

- One app-level feedback dispatcher prevents duplicate notifications for the same event.
- Visual feedback is the default. Audio and haptics are preferences.
- Do not use repeated system notifications for the same wheel stop, prompt reveal, timeout, or exhaustion event.
- Store sound/haptic preference separately from the game state.

## 6. Migration map: V2 → V3

| V2 data | V3 treatment |
|---|---|
| Player roster database | Preserve untouched; do not load/display it in V3 |
| `currentGame` | Move into `games[currentGame.gameId]` when a valid conversion exists |
| Game difficulty | Preserve as that game’s saved difficulty |
| Current prompt ID/text | Preserve as current content snapshot if the item exists and is compatible |
| Used-content IDs | Convert only IDs with a valid game namespace; preserve within that game |
| Player/team/turn order | Drop from active V3 state; do not use to select/target anyone |
| Scores and ranking ledger | Do not migrate into V3 |
| G1 selected player/team | Do not invent a wheel command; initialize G1 before its first V3 spin |
| G3 vote records/results | Do not show or migrate as a V3 vote; preserve only the current prompt if valid |
| G4 Truth/Dare | Preserve prompt type/current item when valid; map to the new mode only if unambiguous |
| V2 rule-state additions from PR #7 | Do not migrate Skip, quota, score, group acknowledgement, or Safety Stop state |

## 7. New phase roadmap

| Phase | Scope | Exit condition |
|---|---|---|
| R0 — Requirement & Architecture Revision | Master requirements, code audit, ADRs, migration design | Owner accepts the architecture and scope |
| R1 — Single-device Foundation | Remove player flow from V3 UI, build multi-game Session map, per-game difficulty, migration, language, preferences, audio/haptics, fullscreen and feedback services | Refresh/switch/resume UAT passes |
| R2 — G1 Random Wheel | Individual wheel outcomes, dynamic segments, spin animation/audio, per-game no-repeat | G1 UAT passes |
| R3 — G2 & G3 | Never Have I Ever cards and Most Likely To prompt/countdown | G2/G3 UAT passes |
| R4 — G4 Truth or Dare | Truth/Dare/Mix setup, content, categories, reveal effects | G4 UAT passes |
| R5 — G7 Reaction Test | Multi-touch signals, release timing, last-touch marker, false-start and interruption handling | Touch-device UAT passes |
| R6 — G8 King's Cup | Virtual 52-card deck, fixed V3 house rules, difficulty-specific instructions | Deck and card-rule UAT passes |
| R7 — G9 Deep Talk | Context selection, categories, depth progression, prompt packs | G9 UAT passes |
| R8 — Content & final integration | Full content targets, adult-category confirmation, bilingual validation, cross-game regression | Release content audit and E2E UAT pass |

G5 Quiz and G6 Charades remain disabled and are not included in R1–R8 implementation scope unless the owner reactivates them.

## 8. R0 deliverables

- `docs/product/master-requirements-v3.md`
- `docs/architecture/adr/0007-multi-game-session-state.md`
- `docs/architecture/adr/0008-game-specific-content-and-interactions.md`
- `docs/phase-r0/phase-r0-architecture-revision.md`
- Updated repository README baseline/status.

## 9. R0 acceptance checklist

- [ ] Product scope correctly describes a single-device app with no player/team/score/skip model.
- [ ] Multi-game Session and per-game resume behavior are correctly described.
- [ ] Per-game no-repeat and explicit content-exhaustion reset behavior are correct.
- [ ] G1, G2, G3, G4, G7, G8, and G9 specifications match the owner’s approved decisions.
- [ ] G5 and G6 are marked disabled.
- [ ] Categories, bilingual content, per-game difficulty, and content quantity targets are documented.
- [ ] G7 multi-touch and reload limitations are explicit.
- [ ] V2-to-V3 migration protects existing local data and does not invent playerless game outcomes.
- [ ] PR #7 is not merged as-is and the next implementation work is based on V3.
- [ ] No runtime source code was changed in R0.

## 10. Implementation constraints carried forward

- The product owner tests the application manually.
- Use Windows Terminal/PowerShell instructions for local commands; do not require an AI CLI.
- Each implementation Phase gets its own feature branch and Draft PR.
- Run TypeScript typecheck and production build in CI.
- Do not merge until the product owner explicitly reports UAT pass.
- Do not create or claim a Git tag unless it is actually created.
