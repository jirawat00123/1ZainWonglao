# 1ZainWonglao V4 — Phase 1 Specification (Revision 1)

**Status:** Approved by Product Owner — 9 December 2026  
**Repository:** \`jirawat00123/1ZainWonglao\`  
**Base:** \`main\`  
**Implementation branch:** \`feature/v4-phase-1-foundation\`  
**Scope:** Foundation, mode selection, game availability, lobby, bilingual UI, and V4 content-data contract

## 1. Product outcome

V4 is a single-device pass-and-play party-game web app. The V4 entry flow is:

1. Open the app directly to Select Mode. There is no site-wide Age Gate.
2. Choose Duo (2 people) or Group (3+ people).
3. Enter a Lobby showing only games supported by the selected mode.
4. Select a game or use Random Game.
5. Change mode from Lobby, or confirm leaving the selected game before switching modes.

The app does not collect player names, verify the actual number of people present, provide accounts, rooms, cross-device multiplayer, backend services, or cloud storage.

## 2. Approved game availability

| Game | Duo | Group | Notes |
|---|---:|---:|---|
| G1 Random Wheel | Yes | Yes | Same wheel framework; task decks are mode-specific |
| G2 Never Have I Ever | Yes | Yes | Duo: both answer honestly when a statement appears; Group: party format |
| G3 Most Likely To | No | Yes | Group voting only; hidden in Duo |
| G4 Truth or Dare | Yes | Yes | Same core rules and UI; decks differ by mode; Adult later available only in Duo |
| G8 King's Cup | No | Yes | Group-only in V4; hidden in Duo |
| G9 Deep Talk | Yes | Yes | Duo relationship context; Group friend context |

G5, G6, and G7 remain hidden/inactive. If activated in a future release, they must support both Duo and Group.

Unsupported games are hidden, not shown as disabled cards. Content-level \`mode: "both"\` never overrides this game-level availability matrix.

## 3. Mode selection and Lobby

### 3.1 Select Mode

- Two large options: Duo (2 people) and Group (3+ people).
- No Age Gate, age attestation, birthdate, identity check, or age-confirmation storage.
- No player count input and no player-name form.
- Mode exists in memory only. Refresh/reopen returns to Select Mode.

### 3.2 Lobby

- Show the current mode clearly.
- Show eligible game cards with name, distinct visual identity, short mode-specific description, and a Duo/Group variant label.
- Provide Random Game and Change Mode.
- Random Game selects uniformly from the games available in the active mode.
- Random Game must be deterministic under an injected random source in automated tests.
- No search, favorites, player roster, login, room, or online-play controls.

### 3.3 Changing mode

- From Lobby, Change Mode opens Select Mode. Selecting Duo or Group updates the in-memory mode and returns to its Lobby.
- From a selected game screen, changing mode requires a confirmation dialog that explains the current game will be left.
- Cancel keeps the current selection/screen. Confirm discards the in-memory game selection and opens the Lobby for the new mode.
- No game state is converted between modes.

### 3.4 Phase 1 game route

Selecting a game in Phase 1 opens an honest preview/route shell showing that gameplay will arrive in its assigned later phase. Do not invent cards, tasks, scores, countdowns, or pretend gameplay is complete.

## 4. Game-specific V4 direction

These are routing and data boundaries only; Phase 1 must not implement game-specific gameplay.

- **G1:** The same wheel framework for both modes, with Duo-specific and Group-specific task decks.
- **G2:** Duo shows a statement and both people answer honestly; Group uses the party format.
- **G3:** Group only.
- **G4:** Both modes share the core rules and UI; use separate Duo and Group decks. Adult is Duo-only and is designed in Phase 3.
- **G8:** Group only.
- **G9:** The name is **Deep Talk**. Duo uses a couples/dating context and may later have Chill / Deep / 18+. Group uses friend/group context and may later have Chill / Deep only.

## 5. Adult boundary (future phases)

- No site-wide Age Gate is present in V4.
- Adult content may exist only in G4 and G9, in Duo mode.
- Group mode must never load or expose Adult records.
- G4 Adult will later be a mixed pool with General cards when the Adult switch is enabled and the required Duo consent is confirmed.
- G9 18+ will later be a pure 18+ pool, separate from Chill and Deep, and will use its own Intimate / Spicy presentation.
- Consent is not implemented in Phase 1. The detailed consent UX and per-activity consent rules are Phase 3 work.
- \`isNSFW: true\` is valid only for G4/G9 Duo records. G1, G2, G3, and G8 must never contain Adult records.

## 6. V4 content-data contract

Phase 1 creates shared types, per-game data extensions, JSON schema fixtures, and runtime validation. It does not write production question or mission packs.

Common record fields:

- \`id\`: stable, non-empty ID unique inside its pack.
- \`mode\`: \`"duo"\`, \`"group"\`, or \`"both"\`.
- \`isNSFW\`: required boolean.
- \`th\` and \`en\`: required, non-empty localized strings.
- \`category\`: required for games that use categories.
- \`intensity\`: G9 only; \`"chill"\`, \`"deep"\`, or \`"18plus"\`.

Game-specific discriminators:

- G1: \`kind: "wheel-task"\`, category.
- G2: \`kind: "never-have-i-ever"\`, category.
- G3: \`kind: "most-likely-to"\`, Group-only, category.
- G4: \`kind: "truth-or-dare"\`, \`pool: "truth" | "dare"\`, category; optional timer metadata may be added later.
- G8: \`kind: "kings-cup-card"\`, standard rank and suit.
- G9: \`kind: "deep-talk"\`, category, and intensity.

Adult validation:
- G4 Adult records: \`isNSFW: true\` and \`mode: "duo"\` only.
- G9 18+ records: \`isNSFW: true\`, \`mode: "duo"\`, \`intensity: "18plus"\`.
- G9 Chill/Deep records: \`isNSFW: false\`.
- G9 Group records cannot use 18+ intensity.
- G1/G2/G3/G8 cannot contain Adult records.
- A per-game schema fixture is a technical test fixture only, not approved production content.

Every JSON pack uses \`schemaVersion\`, \`gameId\`, \`contentVersion\`, and \`cards\`. Runtime validation accepts \`unknown\` and returns errors with paths/reasons; TypeScript assertions alone are not validation.

## 7. State and persistence

- All mode, screen, selected game, and later gameplay state are in memory only.
- Refresh/reopen begins at Select Mode; no prior mode or game is restored.
- Only V4 language preference is stored in LocalStorage, under \`1zw.v4.preferences\`, as \`{ "language": "th" | "en" }\`.
- No Age Gate key or value exists.
- V4 must not load, create, write, migrate, or resume V3 IndexedDB sessions.
- Existing V3 IndexedDB data and code remain untouched.
- Do not persist player data, mode, game selection, consent, Adult state, card history, or gameplay state.

## 8. i18n and visual design

- Thai and English are available throughout Phase 1.
- All visible UI text, including buttons, descriptions, empty states, dialogs, and helper text, must have authored Thai and English copy.
- Switching language updates the current screen without resetting mode or selected game.
- Default language is Thai when no valid preference exists.
- Dark Mode with neon accents; mobile-first portrait layout; large, readable text and touch targets.
- Game cards communicate each game's identity. They do not imply a shared gameplay layout.

## 9. Phase boundaries

### Phase 1 — Foundation (this branch)
- V4 entry point separate from the V3 App/session lifecycle.
- Select Mode, mode-aware Lobby, Random Game, Change Mode and confirmation while in the selected-game shell.
- Thai/English preference and UI.
- V4 content types, per-game schema fixtures, runtime validation and automated tests.
- No real gameplay or production content packs.

### Phase 2 — G1, G2, G3 and G8
Before implementation begins, notify the Product Owner and stop for owner-led design. The Product Owner defines and approves each game's rules, safety rules, penalties/social rules, questions, missions, content categories, bilingual samples, and final content-pack direction. Do not write gameplay or production content until those decisions and samples are explicitly approved.

### Phase 3 — G4 and G9
Before implementation begins, notify the Product Owner and stop for owner-led design. The Product Owner defines and approves G4 Normal/Adult decks, G9 Duo/Group content and intensity, Adult language and intensity boundaries, safety and consent UX, penalties/social rules, Dare interactions/timers, bilingual samples, and content-pack structure. Present representative examples and obtain approval before writing gameplay or production content.

Phase 3 Adult direction already recorded:
- G4 Duo Adult: mixed General + Adult eligible pool after explicit Duo consent; Truth and Dare remain their respective pools.
- G9 Duo 18+: pure 18+ pool only, not mixed with Chill/Deep; switch to Intimate / Spicy theme when successfully entering the 18+ intensity.
- G9 Group: Chill / Deep only; no Adult content.
- These future decisions do not authorize implementing Adult behavior in Phase 1.

### Phase 4 — Device UAT and release refinement
- Real-device mobile UX/UAT, tablet/desktop regression, motion polish, and deployment preparation.

## 10. Phase 1 acceptance checklist

- [ ] App opens directly to Select Mode; no Age Gate is shown.
- [ ] Duo selection opens Duo Lobby.
- [ ] Group selection opens Group Lobby.
- [ ] Duo Lobby shows exactly G1, G2, G4, G9.
- [ ] Group Lobby shows exactly G1, G2, G3, G4, G8, G9.
- [ ] G5, G6, G7 are absent from all lobbies and Random Game pools.
- [ ] Each card shows mode-appropriate description and variant label.
- [ ] Random Game selects only an eligible game; deterministic random tests pass.
- [ ] Change Mode from Lobby returns to the new mode's Lobby after selection.
- [ ] Change Mode from selected-game shell requires confirmation; cancel and confirm behave correctly.
- [ ] Thai/English switch updates the current screen and persists only the language preference.
- [ ] Refresh resets to Select Mode and does not restore mode/game.
- [ ] V4 startup does not call V3 IndexedDB/session functions.
- [ ] All six JSON schema fixtures validate; invalid Adult/mode combinations are rejected.
- [ ] Existing V3 files, data packs, and IndexedDB data are preserved.
- [ ] Existing R4/R6 tests, V4 tests, typecheck, and production build pass.
- [ ] Product Owner performs manual UAT and explicitly accepts Phase 1 before Phase 2 begins.

## 11. Owner approval gate for game content

The assistant/implementer must proactively notify the Product Owner before beginning Phase 2 or Phase 3. For every game, the Product Owner owns the final decisions for:
1. Game-specific rules and gameplay flow.
2. Safety rules and consent requirements.
3. Skip/social penalties and any other consequences.
4. Content categories and intensity levels.
5. Questions, statements, dares, tasks, and card wording.
6. Thai/English sample review and approval.
7. Final content-pack quantity and structure.

The implementer may research the existing code, prepare blank schemas, and present options. The implementer must not assume approval, silently finalize content, or begin game implementation before the Product Owner has reviewed and approved representative samples and the game specification.
