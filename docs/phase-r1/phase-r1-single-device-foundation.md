# Phase R1 — Single-device Foundation (V3.1)

- **Project:** 1ZainWonglao
- **Approved baseline:** Requirements Baseline V3.1, approved 4 December 2026
- **Branch:** `feature/v3-phase-r1-single-device-foundation`
- **PR:** #9 (Draft)
- **Phase type:** V3 application shell, per-game setup, Session persistence and shared media services
- **Merge policy:** Do not merge until CI passes and the product owner completes manual UAT.

## 1. Objective

Provide the V3 single-device multi-game foundation, with Home as the default landing page, independent per-game Session state, local preferences, Sound Effects, Haptics, Full Screen, and the independent Music Player. Preserve legacy V2 records and avoid importing behavior that conflicts with V3.

## 2. Included work

1. Use the typed V3 domain model for the seven active Game IDs: G1, G2, G3, G4, G7, G8 and G9.
2. Store one Party Session with independent per-game state, current bilingual content snapshot, used-content history, difficulty, cycle, rules acknowledgement and game-specific interaction state.
3. Persist V3 state in IndexedDB database `1zw-v3-party-data`, separate from the legacy V2 database.
4. Inspect the V2 active Session read-only. If a V2 active Session exists, retain a backup before writing any compatible migrated data.
5. Migrate only clearly compatible data. Do not carry V2 player/team identities, turn order, scores, vote outcomes, Skip counters or player-targeted G1 wheel outcomes into active V3 behavior.
6. Keep difficulty and game-specific options on each game's setup page. Do not provide Game Defaults or a global difficulty setting in the Settings modal.
7. Start the app on Home at initial launch and after browser refresh. Restore the saved Party Session without automatically navigating into the last game. Show saved state on the relevant Home game card; selecting that card opens the game's Resume / Start New choice.
8. Show only G1, G2, G3, G4, G7, G8 and G9 in the active catalogue. Keep G5 Quiz and G6 Charades hidden and inactive.
9. Show the Settings gear only at the top-right of Home. Open a centered modal overlay. Move language and all six theme choices into that modal; do not show Settings controls on the game page.
10. Keep Settings limited to language, theme, Sound Effects (On/Off and its own volume), Haptics (On/Off and capability test), sound test and per-game sound preview.
11. Remove Background Music controls and the old in-app BGM IndexedDB file-library feature from the Settings modal. Do not delete or clear any pre-existing browser database as part of this code change.
12. Mount the approved Music Player as an independent floating player across Home and game pages. It must own its own volume, shuffle and repeat controls and must not share or modify the Sound Effects volume.
13. The Music Player supports multi-file MP3 selection and folder selection where the browser supports it; the local file input advertises only the `.mp3` extension. It can play selected local files in the current page session only. File Blobs and object URLs remain in memory, are not persisted to localStorage/IndexedDB, are not uploaded, and must be selected again after refresh.
13a. For local MP3 files with supported embedded ID3 cover art, read APIC frames (ID3v2.3/v2.4) or PIC frames (ID3v2.2) and display the embedded image for the current track and in the track list. Use the music-note fallback when no supported cover is present. Cover image object URLs remain in page memory and are revoked when a track is removed, the list is cleared, or the player unmounts.
14. The Music Player supports supported YouTube, Spotify and SoundCloud embeds where allowed by the provider; otherwise it offers a safe HTTPS link to the source service. Provider embeds own their playback controls and volume; the app must not claim it can fully control a cross-origin player's volume.
15. Persist Music Player volume, shuffle and repeat preferences separately from app preferences, using its own localStorage key.
16. Keep Sound Effects and their volume separate from Music Player. Sound Effects remain available to the V3 audio service and game-specific phases.
17. Keep Haptics feature-detected. Use device vibration only when the browser exposes the Vibration API and the setting is enabled. When unavailable or rejected, use a visual pulse instead; when the API accepts a request, do not claim that physical vibration occurred. The visual cue may accompany an API request because actual hardware cannot be verified.
18. Provide a Full Screen button on both Home and the game page, so users can activate it before selecting a game or while playing. Attempt fullscreen directly from the button press and from user-initiated Start/Resume actions where the browser permits. Explain unsupported cases; do not report false success.
19. Detect iOS Safari tab versus Home Screen Standalone Mode. Show Add to Home Screen guidance in Safari and warn that Party Session storage may be separate. Local files in Music Player are temporary and must be selected again after a page refresh.
20. Preserve New Party Session as a separate game-page control. Confirming it resets all V3 game states and histories, but must not delete music preferences or any Music Player data in the running page.
22. Hide visible native scrollbar tracks across the application in normal and Full Screen modes. Preserve native scrolling so content that exceeds the viewport remains reachable with mouse wheel, touchpad, touch gestures or keyboard.

## 3. Persistence design

- **Party Session:** `1zw-v3-party-data`, IndexedDB, with one active Session and a state map keyed by Game ID.
- **App preferences:** `localStorage` key `1zw.v3.preferences.v2`, containing language, theme, Sound Effects enabled/volume and Haptics enabled. Obsolete BGM preference fields are ignored.
- **Music Player preferences:** separate localStorage key `1zw.v3.music-player.settings`, containing volume, shuffle and repeat mode only.
- **Music Player tracks:** page memory only. File Blobs and object URLs are not written to localStorage, IndexedDB, GitHub or a server. A refresh clears the selected local tracks.
- **Legacy V2 records:** existing V2 database is read-only during migration. Do not delete or modify it. The obsolete `1zw-v3-local-audio` database, if present from earlier testing, is not opened, changed or deleted by this revision.

## 4. User experience

### 4.1 Home and game navigation

- Home is the first view at launch and after refresh.
- Show the seven active game cards and indicate which games have saved progress.
- Selecting a saved game opens its per-game Resume / Start New decision. Resume preserves that game's state; Start New resets only that game.
- Selecting a new game opens that game's setup page with Basic / Medium / High. Rules are shown before entering its foundation/game screen.
- A saved Session remains intact while the user is on Home. The app must not silently start a game or change the saved active Game ID.
- Settings gear is visible only on Home, at the top-right. Its centered modal contains Language, Theme, Sound Effects, Haptics, and related tests.
- No global Game Defaults, difficulty selector, Background Music toggle, or Background Music volume control appears in Settings.

### 4.2 Independent Music Player

- The Music Player is a floating control available across Home and game pages.
- Local file input supports multiple MP3 tracks and advertises only the `.mp3` extension. On iPhone, the native file chooser may still show system source actions such as Photo Library or camera/video alongside Choose File; these options are owned by iOS/WebKit and cannot be removed by the web app. Add an in-app hint to choose “Choose File” and then select the MP3 from Files. A folder input is offered where supported by the browser; present a clear fallback message.
- Selecting local MP3 tracks creates temporary object URLs for playback. Do not persist files or URLs; they are cleared on refresh/unmount and the user selects tracks again.
- Read supported embedded ID3 album art asynchronously after adding each local track. Show the cover beside the current track and in the track list; use the default music-note artwork when the file has no supported embedded cover. Revoke artwork object URLs on removal, clear, and unmount.
- Keep playback controls inside the player: Play/Pause, previous/next, seek, volume, shuffle and repeat-off/repeat-all/repeat-one.
- Player volume never changes the Sound Effects volume. Settings' Sound Effects volume never changes player volume.
- Playlist URL input accepts HTTPS links. Show an embedded player only for providers and URLs that support it; otherwise show an external link. Playback may be subject to provider login, ads, subscription and embed rules. Use provider-owned volume controls for embedded playback.
- Music Player keeps its own volume/shuffle/repeat preferences in a distinct localStorage namespace. It does not remember the actual local audio files or a selected folder.

### 4.3 Sound Effects, Haptics and Full Screen

- Sound Effects has an independent On/Off toggle and volume slider. Game sound events use the shared audio service and their game-specific sound profiles.
- Haptics has an On/Off toggle. When enabled, send vibration patterns only where supported and use visual feedback when the browser cannot provide vibration. Never use sound as a substitute for vibration.
- When a browser accepts a vibration request, the web app still cannot prove that a physical actuator exists or that a user felt it. Provide neutral capability wording and a visual companion.
- Full Screen has a dedicated button on Home and on the game page. The Home button is visible before selecting a game; both buttons attempt fullscreen from the user's direct tap. Also attempt it on the Start/Resume gesture when supported, and report unsupported/failure accurately.
- iOS Safari tab mode shows Add to Home Screen guidance. Standalone Mode is recognized as already using the app-style display. Warn that Safari and installed-app Session storage may be separate.

## 5. Out of scope for R1

- Actual prompt/card/command gameplay and full content packs for G1/G2/G3/G4/G7/G8/G9.
- Game-specific audio timing for gameplay reveal/action/result events beyond the shared service and preview.
- 18+ confirmation and game-specific category/context selectors.
- G7 live multi-touch round mechanics.
- G8 card shuffle/draw and final V3 house-rule mapping.
- G4 mode-specific gameplay screens.
- G9 context/depth selectors.
- G5 Quiz and G6 Charades reactivation.
- Accounts, cloud, backend, rooms, cross-device sync or online multiplayer.

## 6. Manual UAT checklist

1. Open or refresh the app. Verify Home appears; an existing Session is restored without forcing navigation into the last game. Before selecting a game, verify the Full Screen button is visible and can be tapped from Home. Confirm no visible vertical scrollbar appears in normal or Full Screen mode; verify overflowing content can still be reached using wheel, touchpad, swipe or keyboard.
2. Verify exactly seven active game cards appear. G5 and G6 are absent.
3. Verify Settings gear appears on Home only and is absent on the game page.
4. Open Settings. Verify language and all six themes are available; changing them updates the app and persists after refresh.
5. Verify no global difficulty, Game Defaults, Background Music toggle, Background Music volume, genre picker, or old local audio library exists in Settings.
6. Verify Sound Effects On/Off and volume are independent. Change effects volume and verify the Music Player's volume is unchanged.
7. Verify Haptics On/Off and test behavior. On unsupported browsers, the visual pulse must appear; where the Vibration API exists, wording must not claim physical vibration is confirmed.
8. Open the Music Player on Home and on a game page. Verify the floating player is available on both.
9. Select multiple local MP3 files and verify Play/Pause, previous/next, seek, shuffle and repeat modes. On iPhone, verify the picker filters to MP3 where supported and the on-screen hint directs the user to Choose File; native iOS source actions may still be visible. For MP3s with embedded cover art, verify the cover appears beside the current track and in the track list; for MP3s without cover art, verify the music-note fallback appears. Verify selected files disappear after browser refresh and must be reselected.
10. Select a folder in a supported browser and verify MP3s in nested folders are listed; on unsupported browsers, show the folder-selection fallback message.
11. Add a YouTube, Spotify or SoundCloud URL. Verify the embedded player appears only where supported; verify unsupported links can be opened externally. Confirm provider-owned volume controls are used and the app does not claim to control cross-origin playback volume.
12. Change Music Player volume and verify Sound Effects volume is unchanged; change Sound Effects volume and verify Music Player volume is unchanged.
13. Select G1, choose a difficulty, press Start and acknowledge the rules. Verify the app attempts Full Screen from that user action when supported.
14. Return Home and select a saved game. Verify Resume preserves state and Start New resets only that selected game's state/history.
15. Refresh with a game active. Verify the app returns to Home and keeps the same saved Party Session and game state.
16. Verify New Party Session is a separate game-page control and resets all V3 game states only after confirmation. Verify legacy V2 data is not deleted.

## 7. Automated validation

- `npm run typecheck`
- `npm run build`
- GitHub Actions must pass TypeScript typecheck and production build.
- No merge or release tag until the product owner completes manual UAT and explicitly accepts R1.
