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
14. Add audio-unlock handling for browser autoplay policies, UI sound tests, per-game sound profiles/previews, and real local audio playback. Users can add multiple local MP3/M4A/AAC/WAV/OGG/OPUS files to a selected genre/collection (Chill Lounge / Party Café, Upbeat Party, or R&B Couples × Thai or International). Store file Blobs in a separate IndexedDB database named `1zw-v3-local-audio`, play the selected collection in order, and loop it when the end is reached. No audio files are committed to GitHub.
15. Allow one HTTPS playlist URL to be saved per genre/collection and opened in its source service. Do not scrape, extract, proxy, or automatically play audio from arbitrary playlist URLs.
16. Keep haptics feature-detected and use a subtle visual pulse as the fallback when Vibration API is unavailable.
17. Show capability feedback when a browser does not support a requested feature. Do not report haptics or fullscreen as available merely because a control is visible.
18. Detect iOS Safari versus Home Screen Standalone Mode. Show Add to Home Screen instructions in Safari, identify an installed standalone launch correctly, and warn that local Safari and installed-app storage may be separate.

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
- Background music is enabled by default and uses real audio files selected by the user from the local device. Each track is assigned to the currently selected genre and collection (three genres × Thai/International). Multiple files play in their added order and automatically advance; after the final file, playback returns to the first track. A single file repeats after it ends.
- Local audio files are stored as Blobs in a separate IndexedDB database (`1zw-v3-local-audio`), separate from Party Session data and localStorage preferences. They remain in this browser profile only and are never uploaded to GitHub or a server. The app limits each file to 100 MB and relies on browser/device quota for total capacity.
- The user may save one HTTPS playlist link for each genre/collection. The link opens the user's chosen external music service in a new tab. Do not scrape, proxy, extract, or claim to play the external playlist inside the app.
- Sound-effect and haptics preferences are enabled by default. Game-specific sound profiles are provided for future game interaction screens to use.
- Haptics are feature-detected. If the browser lacks `navigator.vibrate`, the app states that physical vibration is unavailable and dispatches a subtle visual pulse. If the browser accepts a vibration request, the app still cannot verify that a physical actuator exists, so it also shows a subtle visual pulse and uses wording that does not claim physical vibration occurred.
- On first game selection, open that game's setup page with Basic/Medium/High selection. Difficulty is not selected from the global app home screen.
- Pressing Start game opens the centered rules modal, displaying the selected difficulty description. The single device acknowledgement starts the game and is persisted.
- If a selected game already has a saved state, show **Resume game** and **Start a new game**. Resume preserves its state; Start a new game resets only that game.
- The game page has separate **Full Screen** and **New Party Session** controls. New Party Session clears all V3 game states and histories.
- Fullscreen is feature-detected. On iOS Safari, show Share → Add to Home Screen guidance instead of claiming JavaScript fullscreen succeeded. When launched from the Home Screen, detect `navigator.standalone` and/or `(display-mode: standalone)`, identify Standalone Mode as already active, and do not show an unsupported-fullscreen warning.
- Warn that Home Screen installed web apps may have separate local storage from Safari. A Party Session saved in Safari may not be visible in the installed app; the user should continue the existing session in Safari if they need that data.
- Refreshing the browser restores the same Party Session and most recently active game.
- Changing the interface language does not change a saved content snapshot.
- G5 Quiz and G6 Charades are absent from the active catalogue.

## 5. Browser media limitations

- Browser media playback may require a real user interaction. The app attempts to start the selected local music collection on the first interaction when background music is enabled; explicit Play/Pause controls are also provided. Sound effects use Web Audio and expose a test-sound action.
- Supported local formats are MP3, M4A, AAC, WAV, OGG, and OPUS. MP3/M4A are recommended for better cross-browser compatibility. Actual codec support remains browser-dependent.
- iPhone Safari does not implement the standard Vibration API; no web-only implementation can guarantee native iPhone vibration in this app. The UI must state that physical vibration is unsupported and use a visual pulse fallback when feedback is enabled.
- iPhone Safari does not provide standard fullscreen for arbitrary page elements. In a Safari tab, the app gives Add to Home Screen instructions. When launched from its Home Screen icon, the app detects Standalone Mode and treats the app-like full-area display as already active.
- The Home Screen web app and Safari may have separate IndexedDB/local storage areas on iOS. The app warns that a Party Session stored in Safari may not appear in the installed app.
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
3. Open the gear modal. Verify language, all six themes, background music on/off and volume, all three music genres, Thai/International collection selection, local audio file picker, local track list, Play/Pause controls, external playlist link field, effects volume/toggle, haptics toggle, sound test and game sound preview are available.
4. Add two or more local audio files to one genre/collection. Verify they appear in the list, play inside the app, advance automatically, loop to the first track, pause/resume, and respect the volume/toggle. Refresh and verify files remain in the same browser. Delete one file and confirm it disappears. Repeat for a second category. Save an HTTPS playlist URL and verify Open playlist launches the source service; confirm the app does not claim to play that link internally.
5. Verify haptics feedback is reported honestly. On unsupported browsers, the test button should visibly pulse the screen. Where Vibration API exists (including desktop Chrome), the app may send a vibration request but must explain that physical vibration cannot be confirmed; the visual pulse must also appear.
6. Select G1, choose Basic/Medium/High, press Start game, and verify the rules modal shows the selected difficulty before acknowledgement.
7. Change a game's difficulty before starting and verify that the selected explanation updates. Verify different games keep independent difficulties.
8. Start G1, return to the home screen, select G1 again, and verify **Resume game** and **Start a new game** appear.
9. Verify Resume preserves G1's difficulty/state; Start a new game clears only G1 and leaves the other game states unchanged.
10. Open G2, G3, and G4. Verify each gets its own setup and saved state.
11. Refresh while a game is active and verify the same Party Session and last active game return without an unsolicited new prompt.
12. Change Thai/English and verify the selected game and difficulty remain the same.
13. Verify Full Screen works in Windows Chrome. In an iPhone Safari tab, verify Add to Home Screen guidance and the local-data warning appear. Launch from the installed Home Screen icon and verify Standalone Mode is recognized without an unsupported warning or a redundant fullscreen prompt. Verify existing Safari data is not claimed to migrate.
14. Verify New Party Session is a separate button on the game page and that confirming it resets all V3 game states.
15. Confirm the previous V2 session/player data is not deleted by the V3 flow.

## 8. Technical validation

- `npm run typecheck`
- `npm run build`
- CI must pass both Typecheck and Production build.
- No merge or release tag until manual UAT is explicitly accepted.
