# 1ZainWonglao V4 — Phase 1.1 Specification (Revision 1)
## Global Controls, Mode Switching & Persistent Music Player

**Status:** Approved by Product Owner — 9 December 2026  
**Repository:** `jirawat00123/1ZainWonglao`  
**Implementation branch:** `feature/v4-phase-1-foundation`  
**Tracking PR:** #17 — remain Draft until the combined Phase 1 / Phase 1.1 UAT is accepted  
**Depends on:** `docs/v4/phase-1-specification-revision-1.md`  
**Scope:** UAT follow-up and global application controls before Phase 2

---

## 1. Purpose and owner decisions

The Product Owner completed Phase 1 UAT on 9 December 2026.

| UAT area | Owner result | Interpretation / required action |
|---|---|---|
| Enter app and choose mode | PASS | Keep the approved behavior |
| Games in Duo / Group Lobby | PASS | Keep the approved access matrix |
| Random Game | Concern only; not a functional defect | Keep it as a secondary action because it helps reduce decision time |
| Change Mode and popup | FAIL against expected UX | Change Lobby behavior to switch directly to the opposite mode |
| Language and storage | PASS | Preserve the existing language-only persistence rules |
| Mobile and desktop responsive | PASS | Preserve the current responsive baseline and add global-control-specific checks |

The Product Owner approved the following decisions:

1. Change Mode from a Lobby switches directly to the other mode. There are exactly two modes: Duo and Group.
2. Change Mode from Game Preview or active Gameplay asks for confirmation before leaving the current game.
3. Keep Random Game as a secondary action, visually subordinate to choosing a game directly.
4. Add Fullscreen control on every V4 screen, with an appropriate fallback on browsers/devices where the Fullscreen API is unavailable (including relevant iOS Safari cases).
5. Restore both Local Audio and user-provided Playlist URL playback.
6. Use a compact Mini Player that can expand into a control panel from every V4 screen.
7. Music continues across screen, route, game, and mode changes until the user pauses/stops it.
8. Provide easy-to-reach Pause and Mute controls on the Mini Player.
9. Restore only Fullscreen and Music Player in this scope. Do not restore Theme or Sound Effects.
10. Complete this foundation work before Phase 2 game implementation begins.
11. Arrange controls so they do not cover primary game controls, especially on mobile portrait layouts.
12. Keep music runtime state alive across route/screen changes; do not reset or recreate the active player during ordinary navigation.

This document supplements Phase 1 Revision 1. Where a Phase 1.1 behavior below differs from the earlier Phase 1 document, this approved Phase 1.1 behavior takes precedence for the affected feature only. All unrelated Phase 1 boundaries remain unchanged.

## 2. Product and technical boundaries

- V4 remains a single-device pass-and-play application.
- No accounts, rooms, backend, cloud sync, online multiplayer, or cross-device audio sharing.
- Duo remains two people; Group remains three or more people.
- Keep the existing V4 game availability matrix:
  - Duo: G1, G2, G4, G9.
  - Group: G1, G2, G3, G4, G8, G9.
  - G5, G6, G7 remain hidden/inactive.
- No real gameplay or production content packs are added by Phase 1.1.
- Do not add Theme, Sound Effects, haptics, player roster, or other settings not approved here.
- Do not add an Age Gate.
- Mode, route/screen, selected game, current music source, and music playback state remain in memory only unless this document explicitly states otherwise.
- V4 must not read, create, write, migrate, or resume V3 IndexedDB sessions. Existing V3 files and data remain untouched.
- No selected local audio file, audio bytes, or generated media file may be uploaded to the backend or committed to GitHub.

## 3. Change Mode behavior

### 3.1 From either Lobby

- Since only Duo and Group exist, the Change Mode action switches directly to the opposite mode.
- Duo Lobby -> Group Lobby.
- Group Lobby -> Duo Lobby.
- Do not return to Select Mode and do not require a second mode-selection click.
- The transition must update the in-memory active mode and display the destination Lobby.
- The destination Lobby must render only the games in the approved availability matrix.
- Do not preserve a selected-game Preview when switching from a Lobby; the Lobby is the destination.

### 3.2 From Game Preview or active Gameplay

- Show a confirmation dialog before changing mode.
- The dialog must explain that leaving the current game will discard its current in-memory selection/progress.
- Cancel: close the dialog and preserve the exact prior screen, active mode, selected game, and current game state.
- Confirm: discard the current game selection/progress, switch to the opposite mode, and open that mode's Lobby.
- Do not convert game state or scores between Duo and Group.
- Use the same reusable mode-switch confirmation behavior for future Gameplay screens; do not implement a separate inconsistent flow per game.
- Dialog buttons and all explanatory text must be available in Thai and English.

### 3.3 State safety

- Lobby switching must not accidentally open the wrong mode due to stale state or asynchronous updates.
- Confirm must calculate the destination as the opposite of the currently active mode at the moment of confirmation.
- Cancel must not mutate the active mode or selected game.
- Refresh behavior remains unchanged: app opens at Select Mode; mode/game state is not restored.

## 4. Random Game behavior and presentation

Random Game remains available in both Lobbies as a secondary action.

- Direct game selection remains the primary/most visually prominent Lobby interaction.
- Random Game must be visually subordinate (for example, a smaller secondary button or less prominent placement) while remaining easy to find.
- Duo random pool: G1, G2, G4, G9 only.
- Group random pool: G1, G2, G3, G4, G8, G9 only.
- G5, G6, G7 and any game not supported in the active mode must never be selected.
- Each eligible game has an equal probability of selection.
- Retain an injectable random source for deterministic automated tests.
- A selected random game follows the same destination flow as selecting its card directly (the Phase 1 Preview shell until gameplay is implemented).
- The Product Owner's UAT concern was that the catalog is still small; this was not a reported malfunction. Do not remove the control or misreport this UAT item as a code defect.
- No additional no-repeat or history rule is introduced in this phase.

## 5. Global Control Bar

### 5.1 Presence and composition

Create one V4 Global Control Bar owned by the persistent V4 application shell. It must remain available across:

- Select Mode
- Duo Lobby
- Group Lobby
- Game Preview
- Future Gameplay screens

The bar contains:
- Fullscreen / Exit Fullscreen control.
- A compact Music Icon Button only; no always-visible track title or transport-control strip.
- The Music Icon Button opens/closes the Music Player control panel. Its visual state clearly indicates active playback (for example, a small animated indicator).

The bar must not be implemented separately inside individual route/screen components. Individual screens must not mount duplicate Music Player instances or duplicate Fullscreen controls.

### 5.2 Layout and responsive behavior

- Use a compact, responsive layout that preserves the existing mobile-first design.
- Do not obscure, overlap, or intercept primary game buttons, card actions, dialogs, or navigation.
- Prefer reserving layout space for the control bar or applying a measured content inset over placing a fixed overlay on top of interactive content.
- On narrow portrait screens, allow wrapping or a compact arrangement while keeping Pause, Mute, and Fullscreen reachable.
- Respect device safe-area insets (including top/bottom safe areas where applicable).
- The expanded Music Player panel must fit within the viewport; it must not cover the primary action area without a usable close/collapse action.
- On landscape, tablet, and desktop layouts, controls should remain consistently discoverable without wasting substantial content space.
- Touch targets must be comfortably usable on phones; visible labels or accessible names are required for icon-only controls.
- All Global Control Bar text, state labels, tooltips, and accessibility labels must support Thai and English.
- Avoid layout shift that causes a game card or primary button to move unexpectedly when the music panel expands/collapses.

## 6. Fullscreen behavior

### 6.1 Supported Fullscreen API

- Display the Fullscreen control on every V4 screen.
- Enter Fullscreen only in response to an explicit user action.
- Feature-detect the browser's Fullscreen API and relevant element/document methods before calling them.
- Use the appropriate document/root application element so the V4 application, including its Global Control Bar, remains visible.
- Detect the actual fullscreen state using browser fullscreen state/events; do not infer it only from a local boolean.
- When Fullscreen is active, the control changes to Exit Fullscreen.
- Support exiting via the control and respect browser/user Escape behavior when available.
- Handle rejected requests and runtime errors without breaking the app; show a localized, non-blocking explanation or fallback option.

### 6.2 Immersive fallback

- The native Fullscreen root must explicitly paint the normal V4 background gradient and base background color, including the Fullscreen backdrop. The application must not become black because the Fullscreen element has a transparent background.
- If native Fullscreen is unavailable or the request is rejected on the current device/browser, offer an in-app Immersive Fallback.
- The fallback may adjust the V4 application layout to use the available viewport and reduce nonessential application chrome, but it must not claim to hide the browser's address bar, browser controls, or operating-system UI when the browser does not permit that.
- Clearly distinguish native Fullscreen from the in-app fallback in accessible state text where useful.
- Provide a clear way to exit the fallback and return to the normal layout.
- Do not automatically trigger fullscreen/fallback on page load.
- Do not assume that every iOS Safari version supports the Fullscreen API; use feature detection at runtime rather than user-agent-only assumptions.

## 7. Music Player

### 7.1 Persistent application-level runtime

- Mount the Music Player runtime at the persistent V4 application-shell level, above individual screen/route content.
- Keep the active media element/player instance alive when Select Mode, Lobby, Preview, Gameplay, or the expanded/collapsed Music panel changes.
- Keep provider iframe/controller mounts stable inside a React-owned host node; do not allow third-party iframe APIs to replace a React-owned node that React must later reconcile.
- Do not key, recreate, or unmount the active Local Audio element as a side effect of changing the mode or screen.
- Keep the active track/source, playback position, playing/paused state, and mute state in memory across ordinary V4 navigation.
- Changing Duo <-> Group, selecting a different game, returning to a Lobby, or opening/closing the expanded Music panel must not reset the current track or its playback position.
- Switching between Local Audio and Playlist URL is an explicit source change: stop/pause the previous source before activating the new one. Never play two Music Player sources simultaneously.
- Refresh/reopen starts a fresh app session. Do not promise that a selected local file, object URL, active track, or playback state survives refresh.
- Browser autoplay restrictions apply. Do not attempt to bypass them; provide an explicit Play action when playback is blocked or requires a user gesture.

### 7.2 Local Audio

- Allow the user to select an audio file from the current device through the browser file picker.
- Support MP3 as a required manual test format; other formats may be offered only when the target browser can decode them.
- Play the selected file locally using browser media playback.
- Loop/repeat the selected local audio track continuously until the user pauses, replaces, or clears it.
- The file must not be uploaded to any server, backend, cloud storage, analytics service, or GitHub repository.
- Local Audio is audible only on the device that selected and plays the file. It is not broadcast to other devices or participants.
- Show a useful track name when the browser exposes a filename; otherwise show a safe fallback label.
- Replacing the selected local file stops/releases the prior media source before using the new one.
- Keep one persistent audio element mounted and active for the lifetime of the V4 application shell; visually hide it without using `display: none` so playback is not disabled by its presentation.
- Create and revoke object URLs responsibly. Revoke stale object URLs when a track is replaced and when the Music Player runtime is finally disposed; do not revoke the active URL during route changes.
- Handle unsupported, unreadable, empty, or failed media files with a localized error state. Do not crash the V4 app.
- Do not automatically upload, persist, or serialize file bytes or object URLs.

### 7.3 Playlist URL

- Provide a text input for a user-supplied Playlist URL in the expanded Music Player panel.
- Recognize standard Spotify share links, Spotify `/embed/playlist` links, localized Spotify `/intl-xx/playlist` links, and Spotify playlist URI values. Render supported playlists using the official Spotify iFrame API or its official embed iframe fallback.
- Recognize standard YouTube playlist links, YouTube watch links carrying a list parameter, YouTube `/embed/videoseries` links, YouTube Music playlist links, and short youtu.be links carrying a list parameter. Render supported playlists using the official YouTube IFrame Player API or its official embed iframe fallback.
- Other safe HTTP(S) playlist URLs must display a clear unsupported-embed status and a working external-link action. They must not be misclassified as a supported Spotify/YouTube player.
- Spotify playlist embeds use a 352px-tall player layout so the full playlist and controls have room to render. The embed must be at least 280px wide.
- YouTube playlist embeds use numeric pixel dimensions computed from the available rendered width and must never be smaller than 200px by 200px.
- Wait for the provider's actual ready event before displaying the embedded source as ready or enabling Mini Player controls.
- If an official API loader or controller fails, try the provider's official embed iframe URL in the panel before falling back to opening the original URL externally.
- Embed/play a URL only when the source platform offers an allowed, supported embed/player integration.
- Do not bypass platform restrictions, scrape protected playback, proxy media, or attempt to extract protected audio streams.
- If the platform does not permit a supported embedded player, clearly indicate that embedded playback is unavailable and offer to open the original URL externally.
- Validate and safely handle the URL before embedding/opening it. Do not accept arbitrary executable schemes or inject raw user HTML.
- Use official/embed-supported player interfaces and respect their own playback controls and restrictions.
- A playlist URL that cannot be embedded must not be represented as playing within the app.
- Do not claim that every playlist provider is supported. Provider support depends on platform policy and the URL type.
- Where the embedded platform controls playback itself, keep the V4 Mini Player state truthful: distinguish an embedded player from native Local Audio and do not display a false playing state when the embed has not started.

### 7.4 Mini Player

When collapsed, the Global Control Bar shows only a Music Icon Button. The icon has a clear active-playback indicator when the current source is playing. It does not show a persistent track title or transport-control strip.

When the user presses the Music Icon Button, the expanded Music Player control panel opens. The button can close/collapse the panel. Collapsing the panel must not pause playback, destroy the media element, destroy the provider controller, or reset playback position.

The expanded panel provides:

- Local Audio file selection.
- Playlist URL entry and submit/open action.
- Current source and playback/error status.
- Play/Pause and Mute/Unmute controls.
- A clear collapse/close affordance.

Control behavior:
- Pause stops playback while retaining the current track and position.
- Play resumes the current source where browser/platform behavior permits.
- Mini Player Play/Pause controls are shown for Local Audio and for embedded sources after the provider API reports that the player is ready.
- Mini Player Mute/Unmute controls are shown for Local Audio and for embedded providers that expose a supported mute API.
- Spotify: use the official Spotify iFrame API for Play/Pause/Resume. The documented Embed API does not expose a volume/mute method, so the user changes Spotify volume using the Spotify player's own controls in the expanded panel; show this limitation clearly.
- YouTube: use the official YouTube IFrame Player API for Play/Pause and Mute/Unmute. Keep native YouTube controls available in the expanded panel as well.
- Mute silences only Music Player audio. It must not modify future game SFX or unrelated application audio.
- Pause and Mute are independent states. Muting must not pause playback; unmuting must not unexpectedly restart a paused track.
- Do not display disabled or misleading custom transport controls for an embedded source; explain provider-specific limitations instead.
- Changing screens or modes must not automatically pause, mute, restart, or replace the user's selected source.

### 7.5 Error and lifecycle behavior

- A media load or playback error must be visible but must not block navigation or game interaction.
- If an embed is blocked, unavailable, or removed by its provider, offer the external-link fallback.
- Clean up media listeners and object URLs when replacing/discarding a source or disposing the application runtime.
- Do not leave hidden duplicate audio elements playing.
- Avoid simultaneous playback from a previously active source after switching source type.
- The Music Player must not depend on any individual game's component lifecycle.

## 8. State, persistence, and compatibility

- Music source, Local Audio file selection, Playlist URL input/session, playback position, play/pause, mute, Fullscreen, and Immersive Fallback state are in-memory/session UI state only unless a later approved specification changes this.
- Do not write music file bytes, object URLs, audio playback state, or selected mode to LocalStorage/IndexedDB.
- Preserve the existing language-only V4 LocalStorage preference `1zw.v4.preferences`.
- Refresh returns the V4 app to Select Mode as defined by Phase 1 Revision 1. Music does not autoplay after refresh.
- Do not use, modify, migrate, or clear V3 IndexedDB data.
- Do not change V3 Music Player behavior or copy old V3 persistence semantics into V4 without an explicit approved requirement.
- No backend, upload endpoint, database table, server file, or cloud media storage is required for this scope.

## 9. Internationalization and accessibility

- All new user-visible text must have Thai and English translations.
- This includes Fullscreen states, fallback explanations, Mini Player labels, Play/Pause, Mute/Unmute, local-file errors, URL validation errors, unsupported embed messaging, and mode-switch confirmation.
- Buttons must have accessible names and expose their current state to assistive technology.
- Keyboard navigation and visible focus states must work for desktop users.
- Dialog focus must remain usable; Escape/cancel behavior must not accidentally confirm a mode change.
- Respect reduced-motion preferences for any new panel transitions.

## 10. Explicitly excluded

Do not implement in Phase 1.1:
- Themes, Theme selector, or custom visual themes.
- Sound Effects (SFX), game audio, haptics, vibration, or sound mixing settings.
- Automatic music playback on page load.
- Cross-device audio streaming, party-wide synchronized playback, or audio broadcasting.
- Uploading local audio to a server or GitHub.
- User accounts, rooms, backend, cloud sync, or saved music libraries.
- New game rules, gameplay, scores, player roster, content packs, or Adult consent flow.
- Automatic restoration of a local file or active playback after browser refresh.
- Any change to V3 IndexedDB, V3 data packs, or the separate V3 feature branch/PR #16.

## 11. Implementation guidance

The implementation may choose the exact component and state-management libraries, but it must satisfy these architectural constraints:

1. V4 application shell owns one Global Control Bar and one persistent Music Player runtime.
2. The active media element and its source state must not be owned by route-level/Lobby/game components.
3. Fullscreen state is synchronized with actual browser state/events.
4. Mode switching is driven by one shared opposite-mode transition helper, with confirmation only when leaving Preview/Gameplay.
5. Random Game uses the active mode's canonical eligible-game catalog and an injectable random source.
6. Local Audio and Playlist URL are mutually exclusive active music sources.
7. The control bar layout reserves space or insets content so it cannot cover game actions.
8. All state that is not explicitly approved for persistence remains in memory only.
9. Keep TypeScript strictness, runtime error handling, and test seams; do not use type assertions as a substitute for runtime checks.
10. Prefer extending/reusing safe V4 abstractions over copying legacy V3 components wholesale. Existing V3 source may be inspected as a reference, but must not be wired into the V4 lifecycle if it violates this specification.

## 12. Required automated tests

At minimum, add tests for:

### Change Mode
- Duo Lobby -> Group Lobby without showing Select Mode.
- Group Lobby -> Duo Lobby without showing Select Mode.
- Preview Cancel preserves mode, selected game, screen, and current in-memory state.
- Preview Confirm switches to the opposite mode and clears the selected game.
- Gameplay uses the same confirmation behavior once gameplay routes exist.
- Thai and English dialog text exists.

### Random Game
- Duo pool contains exactly G1, G2, G4, G9.
- Group pool contains exactly G1, G2, G3, G4, G8, G9.
- Unsupported/hidden games cannot be selected.
- Injected random values choose predictable eligible entries.
- Random Game is represented as a secondary action in the Lobby UI.

### Global Control Bar and Fullscreen
- Global Control Bar is present on every V4 screen without duplicate instances.
- Fullscreen feature detection chooses native API or fallback correctly.
- Native fullscreen state follows browser fullscreen events.
- Failed/unavailable native fullscreen does not crash the app.
- Fallback can be entered and exited.
- Control bar and expanded panel do not cover primary screen actions in responsive layout tests where measurable.

### Music Player lifecycle and controls
- Music runtime remains mounted when switching Select Mode, Duo/Group Lobby, and Preview screens.
- Route/mode changes preserve current source identity, playback position, play/pause state, and mute state.
- Pause and Mute are independent.
- Switching Local Audio <-> Playlist URL stops the previous source.
- Replacing a Local Audio source releases the prior object URL.
- Unmount/disposal revokes the active object URL and removes media listeners.
- Playback errors do not block navigation.
- Refresh does not restore local file bytes, object URL, or automatic playback.
- A non-embeddable URL produces an external-link fallback, not a false embedded-playing state.
- No duplicate hidden media element continues playing.

Use mocks/fakes for media and fullscreen APIs in automated tests; do not rely on CI having speakers, a real local MP3 file, iOS Safari, or an external playlist provider.

## 13. Required Product Owner UAT

The implementation is not complete when automated tests pass. The Product Owner must test:

1. **Change Mode:** both directions from Lobby; Preview Cancel/Confirm; verify mode, screen, and selected game.
2. **Random Game:** test both modes and verify the eligible catalog only; no need to judge the current game count as a defect.
3. **Fullscreen:** desktop Chrome enter/exit; mobile browser native support where available; fallback on a device/browser where native support is unavailable.
4. **Local Audio:** choose and play an MP3; Pause, Resume, Mute, Unmute; replace the file.
5. **Playlist URL:** test one platform-supported URL and one unsupported/non-embeddable URL; verify external fallback and truthful state.
6. **Continuity:** start music, navigate Lobby -> Preview -> Lobby, switch Duo <-> Group, expand/collapse the panel, and confirm the same source and position continue.
7. **Mobile layout:** portrait and landscape; verify Fullscreen, Pause, and Mute remain reachable and do not cover the primary game actions.
8. **Desktop/tablet layout:** ensure the bar does not consume excessive space or overlap dialogs/content.
9. **Refresh:** confirm app returns to Select Mode and does not automatically restore/play the previous local file.
10. **Regression:** confirm V3 source/data remains untouched and all existing V3/V4 automated checks pass.

## 14. Phase 1.1 acceptance checklist

- [ ] Lobby Change Mode switches directly to the opposite Lobby.
- [ ] Preview Change Mode requires confirmation; Cancel preserves state; Confirm switches and clears game selection.
- [ ] Random Game remains a secondary action and only selects eligible games.
- [ ] One Global Control Bar exists across all V4 screens.
- [ ] Fullscreen works where supported and shows the normal V4 background rather than a black surface; the in-app Immersive Fallback works where not supported.
- [ ] Native Fullscreen state remains synchronized with browser state.
- [ ] Local Audio MP3 selection and playback work without upload.
- [ ] Standard, embed, localized and URI Spotify playlist forms resolve and render as Spotify embeds.
- [ ] Standard, watch-page, embed/videoseries, YouTube Music and youtu.be playlist forms resolve and render as YouTube embeds.
- [ ] Playlist embeds remain mounted and continue playback when the panel is collapsed.
- [ ] Unsupported providers show an explicit status and a working external-link action.
- [ ] When collapsed, the Global Control Bar shows only the Music Icon Button; opening/closing the panel does not interrupt playback.
- [ ] Play/Pause and Mute/Unmute work independently where the source supports them.
- [ ] Music continues across mode/route/game changes without resetting the media element or playback position.
- [ ] Source replacement stops the previous source and cleans up its resources.
- [ ] Global controls do not obscure primary actions on mobile portrait or other target viewports.
- [ ] All new UI is bilingual and accessible.
- [ ] Automated tests, existing regression tests, typecheck, and production build pass.
- [ ] No prohibited V3 or persistence changes are present.
- [ ] Product Owner completes manual UAT and explicitly accepts Phase 1.1.

## 15. Phase gate

Phase 1.1 is a prerequisite to starting Phase 2.

Do not begin implementation of G1, G2, G3, or G8 gameplay/content packs until:
- Phase 1 Revision 1 requirements remain intact,
- Phase 1.1 requirements above are implemented,
- automated validation and Product Owner UAT pass, and
- the Product Owner explicitly accepts the combined foundation.

The existing requirement that the Product Owner defines each Phase 2 game's rules, safety, penalties/social rules, categories, bilingual samples, and final content-pack structure remains fully in force.


---

## UAT Polish Addendum — Header Controls, Vinyl Artwork and Provider Links

**Date:** 9 December 2026  
**Tracking:** PR #17, branch `feature/v4-phase-1-foundation`

- Remove the standalone horizontal control strip. Place the music-vinyl trigger and icon-only fullscreen control beside the mode and language controls in the top-right Header row.
- The music panel is a floating popover below the Header controls and must not consume a permanent row of vertical page space.
- Use equal compact circular control buttons. The music trigger displays a vinyl disc; the fullscreen control displays only its icon with an accessible title/label.
- The vinyl rotates continuously only while playback is active. Pause freezes the current rotation angle; resuming continues the animation.
- Show a medium vinyl graphic in the expanded player. Prefer embedded/remote cover artwork when available; otherwise use the application's music mark.
- Local MP3 artwork may be read from ID3v2.3/v2.4 APIC tags in the browser. Audio files remain local and are not uploaded.
- Spotify resource embeds include playlists, tracks, albums, artists, shows and episodes, including Spotify URI and localized/embed share URL forms.
- YouTube embeds include playlist links and individual video links, including youtu.be, watch, shorts, live and embed paths. A watch URL with a valid list parameter resolves as a playlist.
- Other safe HTTP(S) providers remain external links. Invalid schemes and URLs containing credentials remain rejected.
- Mobile portrait Header controls remain on a single line with compact sizing at 620px and 360px breakpoints. Actual device-width validation remains part of Product Owner UAT.


---

## UAT Follow-up — Audio-only Popover and First-party Media Controls

**Date:** 9 December 2026  
**Tracking:** PR #17, branch `feature/v4-phase-1-foundation`

- Do not display the YouTube or Spotify iframe/video box in the Popover. Keep the provider player/controller in a persistent off-screen host with real dimensions and without `display:none`, `visibility:hidden`, iframe destruction, or unmount when the Popover collapses.
- The Popover displays the full-bleed circular cover image, current title, app-owned Play/Pause, Mute/Unmute, Loop and Volume controls, local-file selection, and provider URL input.
- YouTube: use the official IFrame Player API for Play/Pause, Mute/Unmute, volume (0–100) and playlist Loop. A single video loops by seeking to zero and resuming when the player reports the ended state.
- Local Audio: control the HTML audio element's play/pause, muted, loop and volume properties. Local audio and files remain on-device.
- Spotify: use the official Embed API for Play/Pause/Resume/Restart and best-effort current-item Loop based on documented playback position/duration events. The Embed API does not expose a volume or mute command; show those controls disabled and explain the limitation rather than offering nonfunctional UI.
- Fetch YouTube current-video title/thumbnail from the IFrame API video data. Fetch Spotify title/thumbnail using Spotify oEmbed for the selected resource and current item where available.
- Album artwork fills the complete circular disc; the app's designed cover placeholder fills the same area when no artwork is returned. Both header and expanded-panel covers share playback animation state.
- API failures display a clear error and external open action while keeping the Popover free of visible video boxes.


## UAT Follow-up — Music Popover UI Polish and MP3 Artwork Reliability

- The header music launcher uses a clear vector music-note icon matching the fullscreen control size.
- Play, Loop and Mute are arranged as lightweight circular icon buttons; volume and source inputs use reduced borders and spacing.
- Vinyl artwork is driven by the actual local audio and YouTube playback states. Playing uses continuous rotation; pausing preserves the current angle. Reduced-motion mode uses a slower continuous turn while audio is playing so the playback indicator remains visible.
- MP3 artwork extraction supports ID3v2.2 `PIC`, ID3v2.3/v2.4 `APIC`, UTF-16 descriptions, front-cover preference, and unsynchronisation handling. The 1Z placeholder remains the fallback only when no usable embedded picture exists.
- The persistent off-screen provider runtime and local audio element remain outside the Popover visibility lifecycle so playback continues when the panel is collapsed.


## Final UAT Polish — Desktop / Mobile MP3 Artwork and YouTube Playback

- MP3 artwork extraction now reads the declared ID3 tag size rather than allocating a fixed scan buffer for every selected track. It supports ID3v2.2 PIC and ID3v2.3/v2.4 APIC, then checks APEv2 binary cover-art items as a fallback for desktop-tagged MP3 files. APEv2 `Cover Art (Front)` is preferred; the app placeholder is used only when no supported embedded picture is found.
- The local file picker now declares only audio extensions and audio MIME types (no broad `audio/*` wildcard) to avoid exposing image capture / gallery choices alongside file selection on phones. Actual chooser presentation remains controlled by the mobile OS.
- Circular artwork is explicitly constrained to the full disc box with 100% width/height and `object-fit: cover` at all breakpoints.
- Added an explicit `strict-origin-when-cross-origin` referrer policy in the HTML document and YouTube API script. The generated iframe is also assigned the same referrer policy, and the valid page origin is passed to the player. The existing `playsinline: 1` parameter remains enabled.
- YouTube player errors are now mapped to their documented error codes. Error 153 specifically reports missing HTTP Referer / API client identity; autoplay-blocked events are reported separately so a browser playback policy is not confused with a player-loading error.
- YouTube's API documents a minimum embedded-player viewport of 200×200px and the `playsinline` parameter for iOS inline playback. The existing hidden provider runtime retains a 320×352px mount and remains mounted independently of the Popover.
- No Popover layout, playback-state rotation, local audio persistence, source-replacement cleanup, or hidden-provider mount lifecycle was otherwise changed.

### Validation — Final UAT Polish
- Final commit: `017504dbc645bb465dc25d9f97a2e3ad85bd10b1`.
- **PASS — GitHub Actions Push run #1237 and Pull Request run #1238.**
- Automated tests: **72/72 passed** (0 failures).
- Typecheck: passed.
- Production build: passed.
- Device-specific UAT remains necessary to confirm real desktop MP3 APEv2 / ID3 tags, Android / iOS file picker presentation, and real YouTube playback on the Product Owner's mobile browser. A WebView that strips Referer at the native layer may still require native host configuration; a page-level referrer policy cannot override a native WebView that suppresses the request header.


## Product Owner Decision — Music Player Polish Deferred

- The Product Owner has chosen to defer further music-player polish so the project can move on to the next development work.
- For the current scope, the music player is expected to provide basic playback only. Perfect album-cover extraction/cropping and a simplified mobile file-picker presentation are not release blockers for the next work item.
- The previously reported YouTube-on-mobile playback failure remains an unresolved known issue if it still reproduces. Do not describe it as fixed or claim mobile playback UAT has passed.
- Current UAT state for the deferred music-player polish: **NOT ACCEPTED / DEFERRED**, not Passed.
- Keep this limitation visible for later follow-up. Do not spend additional implementation time on this polish unless the Product Owner brings it back into scope.
- Preserve the current Popover, playback continuity, and existing controls without unrelated changes. This decision does not authorize merging PR #17 or releasing a tag; the PR remains Draft pending the remaining Phase 1 acceptance work.
