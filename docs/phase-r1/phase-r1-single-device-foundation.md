# Phase R1 — Single-device Foundation

- **Project:** 1ZainWonglao
- **Baseline:** Phase R0 merge commit `43ebd1172de9d8b7a4b67fbfb5ba58e7cd121090`
- **Branch:** `feature/v3-phase-r1-single-device-foundation`
- **Phase type:** V3 application shell and persistence foundation
- **Merge policy:** Do not merge until CI passes and the product owner completes manual UAT.

## 1. Objective

Replace the V2 player/one-game application entry flow with the approved V3 single-device, multi-game Party Session foundation. Preserve legacy V2 data and isolate game-specific gameplay implementation into later phases.

## 2. Included work

1. Create a typed V3 domain model for the seven active Game IDs.
2. Create one Party Session containing a map of independent per-game states.
3. Persist V3 state in a new IndexedDB database named `1zw-v3-party-data`, separate from the V2 database.
4. Inspect the V2 session database read-only. If a V2 active session exists, retain a backup in the V3 database before writing the migrated V3 state.
5. Migrate only clearly compatible data: saved difficulty, bilingual current-content snapshot where available, and game-scoped used-content IDs where their meaning remains unambiguous.
6. Never migrate V2 player/team identities, turn order, scores, vote outcomes, or player-targeted G1 wheel results into active V3 behavior.
7. Keep a separate state record for each active game: difficulty, current content, used IDs, sub-pool history, cycle, rules acknowledgement, and game-specific interaction state.
8. Store language, theme, default difficulty, background ambience/effect controls, and haptics in local preferences.
9. Add responsive home/catalogue and a generic first-entry/difficulty rules modal.
10. Expose only G1, G2, G3, G4, G7, G8, and G9. G5 and G6 stay hidden from the active catalogue.
11. Add a manual fullscreen control and original generated ambient/effect audio services. Browser audio remains subject to user gesture and browser support.

## 3. Persistence design

- V3 database: `1zw-v3-party-data`.
- Active record store: `partySessions`, key `active`.
- Legacy snapshot store: `legacyBackups`.
- Legacy V2 source: `1zw-v2-party-data/partySessions/active`, read-only.
- Separate V2 player database: not opened, changed, deleted, or migrated.
- New Party Session: creates a new session ID and empty game map; it does not delete the V2 database or V3 legacy backup.

Migration is intentionally conservative. G1 player/team outcomes are discarded from the active V3 state because they have no valid V3 command meaning. G4 legacy used IDs are not copied into one shared pool because V3 Truth and Dare pools must remain independent. G5/G6 are not migrated into the active game map.

## 4. User experience

- The home catalogue contains exactly seven active games.
- Each game card shows its own saved difficulty.
- Opening a game creates only that game's state and updates the session's active game ID.
- First entry and any difficulty change require a centered rules acknowledgement modal.
- Acknowledgement is device-level and saved to that game's state.
- Returning to another game does not reset the previous game's state.
- Refreshing the browser restores the last active game and the same Party Session.
- Changing the interface language does not change a saved content snapshot.
- Changing the global default difficulty affects only games opened for the first time.

## 5. Not included in R1

- Actual prompt/card/command gameplay and content packs for G1/G2/G3/G4/G7/G8/G9.
- Content category pickers and 18+ confirmation.
- G7 live multi-touch round mechanics.
- G8 card shuffle/draw and the final V3 house-rule mapping.
- G4 mode-specific gameplay screens.
- G9 context/depth selectors.
- G5 Quiz and G6 Charades reactivation.
- Cloud, account, server, rooms, or cross-device sync.

The game page in R1 is a foundation/status view. It must not be represented as completed gameplay.

## 6. Manual UAT checklist

1. Open the app and verify the catalogue contains exactly seven games; G5 Quiz and G6 Charades are absent.
2. Open G1. Verify the first-entry rules modal blocks access until the single device acknowledgement is pressed.
3. Change G1 difficulty before gameplay. Verify the rules modal appears again and shows the new difficulty explanation.
4. Open G2 and select a different difficulty. Return to G1 and verify its difficulty remains unchanged.
5. Open G3 and then G4. Return to G2 and verify its game state still exists.
6. Refresh the browser while inside G4. Verify the same Party Session and last active game are restored.
7. Change Thai/English and verify the same game and saved difficulty remain selected.
8. Change theme, background ambience, effects volume, and haptics. Refresh and verify preferences persist.
9. Start a new Party Session and verify the V3 game map is empty and game states/history are reset.
10. Confirm the previous V2 session/player data is not deleted by the V3 flow.

## 7. Technical validation

- `npm run typecheck`
- `npm run build`
- CI must pass both Typecheck and Production build.
- No merge or release tag until manual UAT is explicitly accepted.
