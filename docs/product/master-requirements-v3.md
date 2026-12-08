# Master Requirements V3.0 with V3.1 Amendment — 1ZainWonglao

- **Product baseline:** V3.0 approved on 2026-12-03; V3.1 amendment approved on 2026-12-04
- **Document status:** Approved baseline and amendment; implementation contracts are defined in Phase R0/R1
- **Application model:** Local-first, single-device party-game web application
- **Languages:** Thai and English
- **Active game scope:** G1, G2, G3, G4, G8, G9
- **Temporarily disabled / hidden:** G5 Quiz, G6 Charades and G7 Reaction Test

## 1. Product vision

1ZainWonglao is a party-game application operated on one shared device. The application presents randomized prompts, wheel outcomes, cards, and timed interactions. People around the device decide and perform real-world activities themselves.

The app is a game facilitator and presentation surface. It is not a participant manager, team manager, scorekeeper, voting system, or referee.

## 2. Product-wide rules

### 2.1 Single-device operation

- One browser/device runs the session and displays all game content.
- No account, login, room, server-side multiplayer, cross-device synchronization, or player registration is part of this release.
- The app must not ask for participant names or show a "current player" identity.
- The app must not create or manage teams. G1 content must not contain team-targeted outcomes.
- Players coordinate turns and real-world participation themselves.

### 2.2 Removed product capabilities

The V3 product surface has no:
- Player roster, player turn, team setup, or team mode.
- In-app vote collection, player selection, or participant assignment.
- Score ledger, winner calculation, ranking, leaderboard, or player results.
- Skip button, skip quota, skip penalty, or Safety Stop button.
- Group acknowledgement workflow requiring multiple participants to use the device in sequence.
- Player-specific or team-specific history.

Removing a Skip control does not authorize the app to compel real-world participation. The application does not enforce drinking or physical actions.

### 2.3 Multi-game Session

- One Party Session can contain multiple games.
- The user can open another game and later return to a previously opened game.
- Each game has a separate persisted game state within the Party Session.
- Returning to an existing game restores its exact last displayed prompt/card/outcome and the state needed to continue.
- When a game has a saved in-progress state and the user selects its card, offer **Resume game** or **Start a new game**. Starting fresh resets only that game's state and history.
- A game’s used-content history is scoped to that game and lasts for the current Party Session.
- A new Party Session clears all game states and used-content histories from the previous session.
- There is no player-facing history page or score summary.

### 2.4 Content exhaustion and no-repeat

- An eligible content item is not selected again during the current game’s active content cycle.
- History is kept separately by game; using an item in one game does not consume content in another game.
- When the current game has no unused eligible content, show an in-game dialog with two choices: **Start this game’s content cycle again** or **Exit this game**.
- Starting a new content cycle resets only that game’s used-content history. It must not reset another game’s history or the whole Party Session.
- Never silently reshuffle or repeat content when the pool is exhausted.
- Content history and the current displayed item survive page refresh and browser restart in the same browser profile.

### 2.5 Difficulty and game settings

- Difficulty levels remain Basic, Medium, and High.
- Difficulty is selected independently for each game, on that game's setup screen after the user selects its game card.
- Do not show a global difficulty selector or a global default-difficulty setting on the home screen or in the app settings modal.
- A newly opened game starts with Basic selected; the user can choose Basic, Medium, or High before pressing Start game.
- Difficulty may be changed only before starting that game. It cannot be changed during active gameplay.
- When a game already has a saved in-progress state, selecting its card shows **Resume game** and **Start a new game**. Starting fresh resets only that game's state and content history; other games in the Party Session remain unchanged.
- Each game has its own Thai/English explanation for Basic, Medium, and High.
- Difficulty may affect content intensity, task complexity, time rules, game-specific rules, randomization behavior, and presentation effects as appropriate to that game.
- There is no separate intensity slider.

### 2.6 Pre-game acknowledgement

- Show a blocking, centered rules modal the first time a game is configured/entered in a Party Session.
- Show it again when the selected difficulty changes.
- Use one device-level action: **I understand — Start game**.
- Show a short summary and an expandable explanation of the game’s rules and selected difficulty.
- When an 18+ content category is enabled, show an additional adult-content warning and an explicit confirmation before presenting its content.
- Do not request player-by-player acknowledgements.

### 2.7 Language, layout, and preferences

- Every content record carries Thai and English text together.
- Changing language changes the display language of the same content item; it must not select a different item.
- Support portrait and landscape layouts on phones, tablets and desktop browsers.
- Hide visible native scrollbar tracks on the page in normal and Full Screen modes while preserving scrolling through mouse wheel, touchpad, touch gestures, and keyboard when content exceeds the viewport.
- Keep the six existing theme options within the shared design system where useful; individual games may use their own visual identity.
- Home is the default landing page on initial launch and after refresh. Restore the saved Party Session but do not automatically navigate into the last game.
- Show the Settings gear only at the top-right of Home. Open a centered Settings modal; do not display Settings controls on game pages.
- Move language and theme selection into the Settings modal.
- Settings contains Sound Effects (On/Off and independent volume), Haptics (On/Off), and relevant sound/haptics test controls.
- Do not include Game Defaults, global difficulty, Background Music controls, or a global background-music volume in Settings. Difficulty and game-specific options remain on each game's own setup page.
- Full Screen is available from both Home and the game page, so it can be activated before selecting a game or while playing. New Party Session remains a separate control on the game page; neither control belongs in Settings.

### 2.8 Audio, haptics, notifications, and fullscreen

- Music playback is provided by a separate floating Music Player available across Home and game pages. It replaces the former Background Music module; there is no Background Music setting in the Settings modal.
- The Music Player accepts multiple local MP3 files and folder selection where supported. It provides Play/Pause, previous/next, seek, independent volume, shuffle and repeat controls.
- Local files and object URLs stay in page memory only. Do not persist audio bytes, object URLs, or selected folders in localStorage or IndexedDB, and do not upload them to GitHub, a backend or any third party. Users must select local tracks again after refresh.
- The Music Player accepts HTTPS playlist URLs. Embed supported YouTube, Spotify or SoundCloud URLs only where the provider permits; otherwise show a safe external link to the source service. Provider ads, login, subscription and embed restrictions remain controlled by the source service.
- The Music Player's volume and preferences are independent from Sound Effects. Embedded cross-origin providers control their own volume; the application does not promise to control provider playback volume.
- Sound Effects have a separate On/Off setting and volume slider. Sound Effects are enabled by default and use game-specific sound identities/profiles.
- Haptics have an On/Off setting and are enabled by default. Use vibration only when the browser exposes the Vibration API and the preference is enabled. The app cannot confirm that a physical motor exists or that vibration was felt.
- When vibration is unavailable or a request fails, use a visual pulse as the fallback. A visual cue may accompany supported requests because the browser cannot verify physical vibration. Do not substitute sound for unavailable vibration.
- Provide a Full Screen button on both Home and the game page. It must be available before a game is selected; attempt fullscreen directly from the user's button press and from user-initiated Start/Resume actions when supported. Explain unsupported and failed cases honestly.
- Detect iOS browser-tab mode versus Home Screen Standalone Mode using `navigator.standalone` and/or `(display-mode: standalone)`. In Safari tab mode, show Share → Add to Home Screen guidance; recognize Standalone Mode when launched from the Home Screen.
- Warn that Safari and an iOS Home Screen web app may use separate local Session storage. Do not imply automatic migration between them.
- Provide a separate New Party Session button on the game page; confirmation resets all V3 game states and histories.
- Provide one in-app feedback event per triggering event. Do not duplicate the same event through multiple notification channels. Browser/system notifications are not required by default.
- Game events that may produce feedback include wheel stop, new content reveal, timer expiry, content-pool exhaustion, and game exit/end. An event is announced only once.

## 3. Game requirements

### G1 — Random Wheel (active)

- No player, team, or category selection.
- The wheel contains eligible, unused individual-target outcomes for the selected difficulty.
- The number of wheel segments equals the number of eligible unused outcomes currently in that difficulty pool.
- The wheel spins quickly and decelerates smoothly, with game-quality visual effects.
- Include spin/tick/stop audio, subject to the global sound setting.
- Short text may appear on a segment. If a label is too long, use a concise label on the wheel and show the full outcome after the wheel stops.
- Tap the central wheel to spin. After the result is shown, tapping the wheel starts the next spin.
- All outcomes are selected randomly from the remaining eligible pool; no outcome repeats before the pool is exhausted.
- Remove team-targeted outcomes. The V3 G1 content pack is for individual-targeted commands only.
- Do not expose a category picker for G1. Internal content tags may be used for authoring and balancing.

### G2 — Never Have I Ever (active)

- Reveal one bilingual statement at a time on a card with a reveal animation.
- Tap the card to reveal the next statement.
- There are no response buttons, participant records, or response tracking.
- The group responds in person.
- Prompts do not repeat within the current Party Session’s G2 history.
- Proposed G2 category set: Life Experiences; Love & Relationships; Friends & Social; Party & Lifestyle; Funny & Embarrassing; Secrets & Personal Stories; 18+.

### G3 — Most Likely To (active)

- Reveal one bilingual prompt with an entry animation.
- After the prompt appears, wait three seconds, then run a visible 3–2–1 countdown.
- Participants point/select each other in real life. The app does not collect votes, names, or results.
- After the countdown, the user can activate the next prompt control.
- Prompts do not repeat within the current Party Session’s G3 history.
- Proposed G3 categories: Personality; Everyday Behavior; Friends & Social; Love & Crushes; Funny Situations; Hypotheticals; Party; 18+.

### G4 — Truth or Dare (active)

- Before starting, choose Truth Only, Dare Only, or Random Mix.
- Present one Truth or Dare item at a time with sound and animation.
- Show useful task details below the main prompt; a separate details button is not required.
- Provide a game-specific next-content interaction.
- Maintain separate unused-content pools for Truth and Dare within G4 so consuming one type does not consume the other type’s entries.
- Proposed Truth categories: Self & Thoughts; Life Experiences; Secrets; Love; Feelings; Friends & Social; 18+.
- Proposed Dare categories: Performance & Gestures; Funny Challenges; Group Interaction; Creativity; Party Challenges; Social & Mobile; 18+.
- Real social/mobile challenges are allowed when the device/account owner opens and selects the exact content, reviews it, and personally confirms any final send/post action. The app must not access private content automatically.
- Do not reuse social/mobile provocation challenges in G9.

### G5 — Quiz (temporarily disabled)

- Do not expose as playable in the V3 active catalogue.
- Retain legacy source/data during R0; do not delete it as part of architecture analysis.
- Revisit as a separate future product decision.

### G6 — Charades (temporarily disabled)

- Do not expose as playable in the V3 active catalogue.
- Retain legacy source/data during R0; do not delete it as part of architecture analysis.
- Revisit as a separate future product decision.

### G7 — Reaction Test (temporarily disabled / hidden; legacy reference only)

The following requirements are retained for historical/legacy reference only. G7 is not exposed in the active V3 catalogue and is not part of current implementation work unless separately re-approved.

- Place one touch-screen device centrally. Multiple people place fingers on the screen at the same time.
- Show a visual marker at each active touch location. Do not ask for names.
- Randomize the start signal and its delay; support multiple signal styles (visual and/or audio).
- Record the release time and last-known position for each active touch pointer.
- The slowest release is the pointer with the latest valid release timestamp after the start signal. Highlight that location after all fingers are released.
- A release before the start signal is a false start and must be handled visibly by the round rules.
- No player ranking or identity is shown; only the slowest touch location is highlighted.
- Support touch-capable phones/tablets. A mouse-only desktop cannot reproduce true multi-person multi-touch gameplay and may show an explanatory limitation.
- Use an internal random delay/countdown for the signal. The full round must not depend on a fixed user-entered number of players.
- Proposed category picker: none; G7 is a signal/interaction game, not a prompt-category game.

### G8 — King’s Cup (active)

- Use a virtual standard 52-card deck, without Jokers.
- Render a full card-game experience with card draw/flip animation and audio.
- Use one documented V3 house-rule mapping for all card ranks; do not claim that a single mapping is the universal King’s Cup standard because house rules vary.
- Each card identity is drawn at most once per deck.
- When the deck is exhausted, offer **Start a new deck** or **Exit game**.
- Difficulty changes the card instruction/challenge variant, not the identities or count of the 52-card deck.
- Do not use forced-consumption, rapid-consumption, high-volume, or coercive drinking mechanics. A party/drink theme can remain, but real-world drink participation and amount are not enforced by the app.

### G9 — Deep Talk (active)

- Target all interpersonal contexts: couples, dating/crushes, friends, groups of friends, and other people who want to have meaningful conversations.
- Offer a context choice before play so the content can fit the relationship context; do not ask for names.
- Show one prompt at a time and provide a next-question interaction.
- Every prompt is open for all people present to answer freely.
- Use both the Basic/Medium/High difficulty system and a separate depth progression (e.g. Getting to Know You → Reflective → Deep → Intimate). The two dimensions must be explained clearly and must not be collapsed into one slider.
- Proposed categories: Getting to Know You; Memories & Experiences; Identity & Values; Inner Feelings; Love & Relationships; Trust & Communication; Past & Learning; Future & Dreams; Conflict & Forgiveness; Hypotheticals; Romance & Intimacy; 18+.
- Do not include social-media exposure, ex-partner calls, humiliating dares, or prompts designed to provoke conflict. Deep Talk content is conversation-focused.

## 4. Content model and quantities

- Content is shipped with the application as versioned repository-owned data packs. No content authoring dashboard is included.
- Every content item has a stable ID, game ID, Thai text, English text, difficulty, and any game-specific type/category metadata.
- Target at least 50 unique content items per active game per difficulty, subject to game-specific structures:
  - G1: 50 wheel outcomes per difficulty.
  - G2: 50 statements per difficulty.
  - G3: 50 prompts per difficulty.
  - G4: 50 Truth and 50 Dare entries per difficulty.
  - G7: at least 50 distinct generated signal configurations/challenge patterns per difficulty; these are configurations, not prose prompts.
  - G8: 52 card identities with a difficulty-specific rule variant for each identity.
  - G9: 50 prompts per difficulty across its approved categories and contexts.
- The minimum quantity is a release target; starter packs may be smaller during early implementation, but a game is not content-complete until its target is met.
- G5/G6 do not receive new V3 content while they are marked disabled.
- Multiple selected categories (where supported) are combined into a single random pool.
- 18+ is a separate category. Before its content is first revealed, show a clear warning and require an explicit confirmation. The confirmation is not consent to every individual activity.

## 5. Content and interaction boundaries

Project-wide safety and editorial details are governed by the owner-approved V3 Master Safety & Editorial Standard 1.0:

- Master rules: `docs/product/master-safety-rules-and-editorial-specification.md`
- Game-specific editorial rules: `docs/product/game-specific-editorial-rules.md`
- Release checklist: `docs/product/content-safety-qa-checklist.md`

The following baseline boundaries apply across active games and future games:

- Alcohol-related prompts are allowed as voluntary, moderate party-game options (for example, a sip, one agreed ordinary shot, a paired toast or one appropriately sized serving). A participant may choose a non-alcoholic alternative, water, pause or a different prompt without an in-app penalty.
- Do not author forced drinking, chugging, rapid/repeated shots, drinking races/competitions, bottle or oversized-container completion, dangerous quantities, continuous drinking or drinking-to-intoxication mechanics.
- Real-device and social-media tasks are allowed. The device/account owner must open the service, select the exact content, review it and personally confirm any reveal/send/post action. No automatic access, scraping, secret recording or exposure of third-party private information is allowed.
- Physical contact, intimate touch, exposure and couple activities require specific, affirmative and ongoing consent from every person directly involved. Anyone may stop without pressure or penalty. Age confirmation, relationship status, silence or alcohol use does not imply consent.
- Adult mode requires a warning and explicit confirmation that all participants are at least 20 years old before Adult content is revealed. The confirmation is not blanket consent.
- Do not include racism, religious hatred, disability-based insults, body-shaming, protected-trait harassment, coercion, blackmail, humiliation, retaliation, non-consensual activity or dangerous physical tasks.
- General and Adult content must remain strictly isolated. No cross-mode, cross-game or cross-difficulty fallback is allowed.
- The app is a facilitator only; it does not force, verify, track or punish real-world drinking or participation.

For game-shaped editorial details and release checks, follow the three documents above. These rules do not add player/team management, scores, a backend or cross-device functionality to V3.

## 6. Out of scope for V3 active scope

- G5 Quiz gameplay activation.
- G6 Charades gameplay activation.
- G7 Reaction Test reactivation (remains paused / hidden unless separately approved).
- Player/team roster, scores, ranking, or voting.
- Accounts, backend, rooms, multiplayer, and cross-device synchronization.
- Admin Dashboard or in-app user-created content.
- Cloud backup/sync.

## 7. Product decisions intentionally deferred

- The exact visual styling of the home page and Settings modal remains subject to iterative UI review; the required navigation and settings entry points are defined in Product Scope V3.0.
- The final G8 house-rule text mapping is to be fixed in the G8 implementation specification before content authoring.
- Detailed G7 false-start, simultaneous-release tie, touch-cancel, and round-timeout presentation is to be finalized in the G7 implementation specification and UAT.
- Final per-game category enablement beyond the proposed lists is to be reviewed with each game's content pack before a category is exposed.
