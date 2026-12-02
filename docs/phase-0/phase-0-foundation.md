# Phase 0 — Project Foundation & V2 Reset

**Project:** 1ZainWonglao  
**Approved product baseline:** Product Scope V2.2  
**Branch:** feature/v2-phase-0-foundation  
**Phase status:** Foundation scaffold created; awaiting owner UAT and approval.

## 1. Purpose

Prepare a clean V2 codebase for a local-first party-game application. This phase establishes repository separation, project shell, UI tokens, proposed domain model, persistence architecture, PWA/offline approach, and a verification plan.

Phase 0 does not implement the game catalogue, player setup flow, Game Engine, scoring flow, content packs, Admin Dashboard, Room System, or Expense Management.

## 2. Confirmed product boundaries

- Single-device play: one shared device is passed between players.
- No account, room creation, room code, lobby, server, multiplayer sync, or cross-device data sync in First Release.
- Nine games are in scope: Random Wheel, Never Have I Ever, Most Likely To, Truth or Dare, Quiz, Charades, Reaction Test, King's Cup, and Deep Talk Couples.
- Thai and English are supported. Language is a personal browser preference.
- Six personal themes are supported: Midnight, Ember, Violet, Paper, Ocean, and Mint.
- Player roster, Party Session, scores, and no-repeat history survive refresh and browser restart in the same browser profile.
- A user action to start a new Party Session resets the current session's score ledger and no-repeat history. The roster and personal preferences remain available.
- All nine games must work Offline after initial installation and successful download of the required content packs.
- No Admin Dashboard in First Release. Content ships with the app as versioned typed JSON packs.
- Room & Multiplayer and Expense Management are future modules; V1 Room prototype stays on its original branch and Draft PR #1 is not merged.

## 3. Repository and branch strategy

| Branch | Purpose | Policy |
|---|---|---|
| main | Stable release branch | Merge only after owner acceptance |
| feature/v2-phase-0-foundation | Clean V2 foundation | Current Phase 0 work |
| feature/phase-1-home-room-foundation | V1 Room prototype | Preserve as Future Module; do not merge into V2 |

V2 is created from main, not from the V1 Room branch. This prevents the room-first flows and room data model from leaking into the single-device app.

## 4. Selected technical baseline

| Area | Phase 0 baseline |
|---|---|
| UI | React + TypeScript |
| Build/dev server | Vite |
| App model | Client-only, local-first PWA |
| User preferences | localStorage |
| Roster/session/score/history | IndexedDB (to be implemented in later phases) |
| Content | Versioned JSON packs with TypeScript schemas |
| Offline | Service Worker + precache/content cache, implemented in Phase 6 |
| Backend | None in First Release |
| Admin | None in First Release |

The scaffold reuses the previously CI-validated React/Vite/TypeScript baseline. IndexedDB, PWA plugin, and test-runner dependencies are intentionally deferred until the phase that uses them.

## 5. Proposed domain model (logical, not a database server)

- **Player**: stable local ID, display name, roster order, created/updated timestamps.
- **PartySession**: stable ID, created/updated timestamps, status, active game reference, session version.
- **GameDefinition**: game ID, title key, description key, category tags, supported play modes, setup schema, rules/content version.
- **GameRun**: run ID, session ID, game ID, selected difficulty, selected content categories, selected content level, players/teams snapshot, lifecycle state, timestamps.
- **Team**: team ID, name, ordered player IDs, team order.
- **GameResult**: run ID, player/team result, raw game score or performance metric, rank/tie group, derived ranking points.
- **SessionScoreLedger**: session ID, player totals, team totals, per-game breakdown, calculation version.
- **ContentPack**: pack ID, game ID, category, content level (General/18+), language, item type, schema version, items.
- **UsedContentHistory**: session ID, game ID, pack ID, used item IDs, shuffle-cycle ID.
- **Preferences**: language, personal theme, sound/animation preferences when later implemented.

### Ranking points

For a ranked competition with N competitors (individuals or teams), ranking points are:

Ranking Points = N - Rank + 1

Tied ranks receive the average of the point values for the occupied positions. In team mode, every member receives the full team ranking points; the team ledger also retains the team score. Raw game scores remain separate from ranking points.

### No-repeat behavior

Used content history is retained across browser restarts for the same Party Session. When the user explicitly creates a new Party Session, session-scoped no-repeat history and score ledgers reset. Game-specific exceptions such as Reaction Test's randomized timings and King's Cup deck exhaustion are governed by the approved Game Matrix.

## 6. Persistence proposal

- localStorage: language, personal theme, and small display preferences only.
- IndexedDB: player roster, current Party Session, game runs, score ledger, used-content history, and downloaded content pack metadata/content.
- Every persisted entity includes a schema version or migration strategy.
- Writes that change a game run and its score ledger should be committed together in a single IndexedDB transaction where possible.
- The UI must distinguish "saved locally" from "not yet saved" and recover from storage errors without falsely claiming persistence.
- Browser storage is scoped to the current browser profile/device. Clearing site data may erase saved data; warn users before any in-app clear/reset action.
- Cross-device sync and cloud backup are not included in First Release.

## 7. App shell and design tokens

The Phase 0 shell provides:
- Responsive page frame and header.
- Personal theme selector with six approved themes.
- Thai/English toggle with browser persistence.
- Accessible labels, focusable controls, and reduced-motion handling.
- No Room UI or game interactions.

Theme tokens use semantic CSS variables (canvas, panel, text, muted, accent, line) so all future pages share consistent theming. Page-specific design is deferred to Phase 1 and game phases.

## 8. Proposed source structure

src/
  app/                 # app entry, routing, global providers
  components/          # reusable UI components
  features/
    home/               # home page and game discovery (Phase 1)
    players/             # roster and player setup (Phase 1)
    session/             # Party Session state and persistence
    results/             # results and leaderboards
  games/
    registry/            # game metadata and adapters
    random-wheel/
    never-have-i-ever/
    most-likely-to/
    truth-or-dare/
    quiz/
    charades/
    reaction-test/
    kings-cup/
    deep-talk-couples/
  content/
    schemas/             # typed content schemas
    packs/               # versioned JSON content packs
  data/
    db/                  # IndexedDB database and migrations
    repositories/        # local data access
  preferences/           # language/theme persistence
  styles/                # global tokens and reset
  pwa/                   # service-worker and cache policies
tests/
  unit/
  integration/
  e2e/
docs/
  phase-0/
  architecture/

This is a target structure. Folders are introduced with their first implementation to avoid empty scaffolding and speculative abstractions.

## 9. Test strategy

| Layer | What to verify | Tool/timing |
|---|---|---|
| Static checks | TypeScript and production build | CI in Phase 0 |
| Unit | scoring, tie averaging, no-repeat, team balance, validation | Add with domain modules |
| Integration | IndexedDB writes, migrations, restore, content availability | Add with persistence/engine phases |
| E2E | Home → game setup → play → results → replay | Add as flows arrive |
| Offline | initial install/download, airplane mode, full game coverage, update safety | Phase 6 |
| UAT | owner checks each acceptance checklist on real devices | Every phase |

Owner acceptance is required before advancing. After acceptance, changes can be merged/tagged according to the repository's phase release process.

## 10. Phase 0 acceptance checklist

- [ ] V2 branch is separate from the Room prototype branch.
- [ ] React/TypeScript/Vite project installs and starts.
- [ ] Typecheck and production build pass in CI.
- [ ] Theme selector works for all six themes.
- [ ] Language selector works in Thai/English.
- [ ] Theme and language preferences persist after refresh and browser restart in the same browser profile.
- [ ] App shell is responsive at mobile, tablet, desktop, and wide-screen breakpoints.
- [ ] No Room / Lobby / room-code UI is present in the V2 shell.
- [ ] Logical data model, persistence proposal, source structure, PWA plan, and test strategy are documented.
- [ ] Product owner accepts the Phase 0 structure before Phase 1 begins.

## 11. Explicitly not part of Phase 0

- Game cards, game search/category filters, featured games, or random-game selection.
- Player roster CRUD.
- Game setup screens, Game Engine, or gameplay.
- Any question/card/mission content pack.
- Ranking screen or game results.
- Offline service worker and full offline content download.
- Admin, Room & Multiplayer, or Expense Management.
