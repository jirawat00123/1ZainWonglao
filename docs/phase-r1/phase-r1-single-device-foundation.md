# Phase R1 — Single-device Foundation

- **Project:** 1ZainWonglao
- **Baseline:** Phase R0 merge commit `43ebd1172de9d8b7a4b67fbfb5ba58e7cd121090`
- **Branch:** `feature/v3-phase-r1-single-device-foundation`
- **Phase type:** V3 application shell, per-game setup, persistence and media services
- **Merge policy:** Do not merge until CI passes and the product owner completes manual UAT.

## 1. Objective

Replace the V2 player/one-game entry flow with the approved V3 single-device, multi-game Party Session foundation. Preserve legacy V2 data and isolate game-specific gameplay implementation into later phases.

## 2. Included work

1. Create a typed V3 domain model for the seven active Game IDs.
2. Create one Party Session containing a map of independent per-game states.
3. Persist V3 state in a new IndexedDB database named `1zw-v3-party-data`, separate from the V2 database.
4. Inspect the V2 session database read-only. If a V2 active session exists, retain a backup in the V3 database before writing the migrated V3 state.
5. Migrate only clearly compatible data: saved difficulty, bilingual current-content snapshot where available, and game-scoped used-content IDs where their meaning remains unambiguous.
6. Never migrate V2 player/team identities, turn order, scores, vote outcomes, or player-targeted G1 wheel results into active V3 behavior.
7. Keep a separate state record for each active game: difficulty, current content, used IDs, sub-pool history, cycle, rules acknowledgement, and game-specific interaction state.
8. Store language, theme, background music/effects settings, and haptics in local preferences. Difficulty is chosen on the selected game's setup page, not in global settings.
9. Replace the always-visible party-settings panel with a settings gear in the top-right corner and a centered Settings modal.
10. Use the game-entry flow: select a game → choose its difficulty → start game → acknowledge rules → enter the game screen.
11. When a game already has a saved state, show **Resume game** or **Start a new game**. Starting a fresh game resets only that game's state and content history.
12. Place **New Party Session** and **Full Screen** as separate controls on the game page. New Party Session resets the entire V3 session; Full Screen is attempted only when the browser exposes support.
13. Expose only G1, G2, G3, G4, G7, G8, and G9. G5 and G6 stay hidden from the active catalogue.
14. Add audio-unlock handling for browser autoplay policies, a background ambience service, UI sound tests, per-game sound profiles/previews, and guarded haptics tests.
15. Show capability feedback when a browser does not support a requested feature. Do not report haptics or fullscreen as available merely because a control is visible.

## 3. Persistence design

- V3 database: `1zw-v3-party-data`.
- Active record store: `partySessions`, key `active`.
- Legacy snapshot store: `legacyBackups`.
- Legacy V2 source: `1zw-v2-party-data/partySessions/active`, read-only.
- Separate V2 player database: not opened, changed, deleted, or migrated.
- New Party Session: creates a new session ID and empty game map; it does not delete the V2 database or V3 legacy backup.
- Starting a new game from its per-game Resume/New choice only resets the selected game's state; it does not reset other games.

Migration is intentionally conservative. G1 player/team outcomes are discarded from the active V3 state because they have no valid V3 command meaning. G4 legacy used IDs are not copied into one shared pool because V3 Truth and Dare pools must remain independent. G5/G6 are not migrated into the active game map.

## 4. User experience

- The home screen shows the seven active game cards; no settings panel or global difficulty selector is shown there.
- Settings opens from a gear icon in the top-right corner as a centered modal containing language, theme, background music, sound effects, and haptics.
- The settings modal has sound and haptics test controls, plus a game-sound preview selector.
- Background ambience is enabled by default and is intended to continue across app pages. Browser playback starts after a user interaction because browsers may suspend audio until an interaction.
- Sound-effect and haptics preferences are enabled by default. Game-specific sound profiles are provided for future game interaction screens to use.
- Haptics are feature-detected. If the browser lacks `navigator.vibrate`, the app reports that haptics are unavailable rather than silently pretending they worked. API availability does not prove that the device has a vibration motor.
- On first game selection, open that game's setup page with Basic/Medium/High selection. Difficulty is not selected from the global app home screen.
- Pressing Start game opens the centered rules modal, displaying the selected difficulty description. The single device acknowledgement starts the game and is persisted.
- If a selected game already has a saved state, show **Resume game** and **Start a new game**. Resume preserves its state; Start a new game resets only that game.
- The game page has separate **Full Screen** and **New Party Session** controls. New Party Session clears all V3 game states and histories.
- Fullscreen is feature-detected. When arbitrary-element fullscreen is unavailable on iPhone Safari, the app explains the limitation and provides the Add to Home Screen alternative instead of claiming fullscreen succeeded.
- Refreshing the browser restores the same Party Session and most recently active game.
- Changing the interface language does not change a saved content snapshot.
- G5 Quiz and G6 Charades are absent from the active catalogue.

## 5. Browser media limitations

- Web Audio requires a user gesture to create/resume an audible context in browsers that enforce autoplay restrictions. R1 attempts to unlock audio on a real pointer/key interaction and exposes a test-sound action.
- iPhone Safari does not implement the standard Vibration API; no web-only implementation can guarantee native iPhone vibration in this app. The UI must show this as unsupported and must not use unsupported hidden-control tricks.
- iPhone Safari does not provide standard fullscreen for arbitrary page elements. The app detects this and explains the limitation. The Add to Home Screen presentation is a browser-supported alternative, not a true JavaScript fullscreen transition.
- Windows desktop Chrome may expose the Vibration API without any physical vibration hardware. A successful API call is not proof that a device physically vibrated; manual verification remains necessary.

## 6. Not included in R1

- Actual prompt/card/command gameplay and content packs for G1/G2/G3/G4/G7/G8/G9.
- Full game-specific SFX timing during gameplay; R1 establishes distinct per-game sound profiles and preview, while each game phase wires its own reveal/action/result events.
- Content category pickers and 18+ confirmation.
- G7 live multi-touch round mechanics.
- G8 card shuffle/draw and the final V3 house-rule mapping.
- G4 mode-specific gameplay screens.
- G9 context/depth selectors.
- G5 Quiz and G6 Charades reactivation.
- Cloud, account, server, rooms, or cross-device sync.

The game page in R1 is a foundation/status view. It must not be represented as completed gameplay.

## 7. Manual UAT checklist

1. Open the app and verify exactly seven game cards appear; G5 Quiz and G6 Charades are absent.
2. Verify global settings and difficulty are not displayed as large panels on the home screen.
3. Open the gear modal. Verify language, all six themes, background music, effects volume/toggle, haptics toggle, sound test and game sound preview are available.
4. Verify the sound test works after a direct tap and that changing volume/toggles takes effect.
5. Verify haptics capability is reported honestly. On iPhone Safari, the UI should state unsupported and disable the test button. On Windows Chrome, test only if the browser reports API support and note whether the device has an actual vibration actuator.
6. Select G1, choose Basic/Medium/High, press Start game, and verify the rules modal shows the selected difficulty before acknowledgement.
7. Change a game's difficulty before starting and verify that the selected explanation updates. Verify different games keep independent difficulties.
8. Start G1, return to the home screen, select G1 again, and verify **Resume game** and **Start a new game** appear.
9. Verify Resume preserves G1's difficulty/state; Start a new game clears only G1 and leaves the other game states unchanged.
10. Open G2, G3, and G4. Verify each gets its own setup and saved state.
11. Refresh while a game is active and verify the same Party Session and last active game return without an unsolicited new prompt.
12. Change Thai/English and verify the selected game and difficulty remain the same.
13. Verify Full Screen works in Windows Chrome. On iPhone Safari, verify the app explains why it is unavailable and does not claim it entered fullscreen.
14. Verify New Party Session is a separate button on the game page and that confirming it resets all V3 game states.
15. Confirm the previous V2 session/player data is not deleted by the V3 flow.

## 8. Technical validation

- `npm run typecheck`
- `npm run build`
- CI must pass both Typecheck and Production build.
- No merge or release tag until manual UAT is explicitly accepted.
