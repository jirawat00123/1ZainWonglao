# Master Requirements V3.0 — 1ZainWonglao

- **Product baseline:** Approved on 2026-12-03
- **Document status:** Approved product direction; detailed implementation contracts are defined in Phase R0
- **Application model:** Local-first, single-device party-game web application
- **Languages:** Thai and English
- **Active game scope:** G1, G2, G3, G4, G7, G8, G9
- **Temporarily disabled:** G5 Quiz and G6 Charades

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
- Changing the language changes the display language of the same content item; it must not select a different item.
- Support portrait and landscape layouts.
- Support phones, tablets, and desktop browsers. Multi-touch gameplay is optimized for touch-screen devices.
- Keep six existing personal theme tokens as legacy design options only if they remain useful; V3 game screens may have their own game-specific visual identity within one shared design system.
- Keep app-wide settings behind a gear button in the top-right corner. Open a centered Settings modal; do not show a large settings panel on the home screen.
- Store lightweight preferences such as language, theme, background music, sound effects, and haptics locally. Do not include global difficulty in this modal.
- Full Screen and New Party Session are separate controls on the game page, not items in the Settings modal.

### 2.8 Audio, haptics, notifications, and fullscreen

- Provide separate controls for background music, sound effects, and their volume levels.
- Background music is enabled by default and continues across app pages while enabled. Start audible playback after the first real user interaction when the browser's autoplay policy allows it.
- Allow the user to choose one of three background-music genres: Chill Lounge / Party Café, Upbeat Party, or R&B Couples.
- Within each genre, provide a Thai or International collection.
- Provide a Local Audio Upload control that accepts multiple user-selected audio files (MP3, M4A, AAC, WAV, OGG, OPUS) and assigns them to the currently selected genre/collection. Limit each individual file to 100 MB; total storage is subject to the browser/device quota.
- Store file Blobs in a separate local IndexedDB database named `1zw-v3-local-audio`. Files are private to the current browser profile/device and must never be uploaded to the GitHub repository, a backend, or a third-party service.
- Play tracks in their added order, advance automatically after each track, and loop to the first track after the final track. When only one file exists, replay it after it ends. Provide Play/Pause controls and respect the global background music toggle/volume.
- Keep the local audio library separate from Party Session data; starting a new Party Session must not delete local audio files.
- Allow one HTTPS external playlist URL per genre/collection, stored in local preferences. An Open Playlist link opens the original provider in a new tab. Do not scrape, extract, proxy, download, or autoplay audio from arbitrary playlist URLs; do not claim an external URL is being played by the app.
- Sound effects are enabled by default and use a distinct sound identity/profile for each game.
- Haptics are enabled by default and each game may define its own vibration patterns; the app-wide Settings modal provides a master haptics toggle.
- Detect Vibration API support before sending a vibration request. When unsupported, state this clearly and use a subtle visual pulse as the equivalent feedback while the master feedback setting is enabled. Never report visual feedback as physical vibration.
- Provide a centered Settings modal, opened by a gear button, for language, themes, background music, sound effects, and haptics. Include volume sliders for music and effects.
- Provide a separate Full Screen button on the game page and attempt fullscreen only when the browser exposes support. Explain unsupported cases instead of reporting false success.
- Detect iOS browser-tab mode versus Home Screen Standalone Mode using `navigator.standalone` and/or `(display-mode: standalone)`. In a Safari tab, show Share → Add to Home Screen guidance; when launched from the Home Screen, recognize Standalone Mode as already active and do not report fullscreen as unsupported.
- Warn before installation that Safari and an iOS Home Screen web app may use separate local storage. A Party Session stored in Safari may not be visible in the installed app; never imply automatic migration.
- Provide a separate New Party Session button on the game page; confirmation resets all V3 game states and histories.
- Provide one in-app feedback event per triggering event. Do not duplicate the same event through multiple notification channels.
- Browser/system notifications are not required by default.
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
- Social/mobile challenges that access personal accounts or private data must be simulated by default or require the account owner’s affirmative consent before any real action.
- Do not reuse social/mobile provocation challenges in G9.

### G5 — Quiz (temporarily disabled)

- Do not expose as playable in the V3 active catalogue.
- Retain legacy source/data during R0; do not delete it as part of architecture analysis.
- Revisit as a separate future product decision.

### G6 — Charades (temporarily disabled)

- Do not expose as playable in the V3 active catalogue.
- Retain legacy source/data during R0; do not delete it as part of architecture analysis.
- Revisit as a separate future product decision.

### G7 — Reaction Test (active)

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

- The product is intended for adults and may retain a mature party theme.
- The app must not coerce people into drinking or participating in physical/social activities.
- Do not provide or encode tasks that require rapid or excessive alcohol consumption, chugging, repeated shots, drinking competitions, or continuing to consume until someone else stops.
- Drink-related prompts must not specify dangerous quantities, require intoxication, or remove a person’s ability to decline. No penalty is attached to declining a real-world activity.
- Tasks involving bodily contact require affirmative consent from everyone involved.
- Access to private photos, messages, search history, contacts, calls, or social accounts must never be automatic. Use a simulated challenge or require the account owner’s explicit consent.
- Do not include social-media or ex-partner provocation content in G9.
- 18+ content requires a warning and explicit category confirmation. Participation remains voluntary at the level of each activity.

## 6. Out of scope for V3 active scope

- G5 Quiz gameplay activation.
- G6 Charades gameplay activation.
- Player/team roster, scores, ranking, or voting.
- Accounts, backend, rooms, multiplayer, and cross-device synchronization.
- Admin Dashboard or in-app user-created content.
- Cloud backup/sync.

## 7. Product decisions intentionally deferred

- The exact visual styling of the home page and Settings modal remains subject to iterative UI review; the required navigation and settings entry points are defined in Product Scope V3.0.
- The final G8 house-rule text mapping is to be fixed in the G8 implementation specification before content authoring.
- Detailed G7 false-start, simultaneous-release tie, touch-cancel, and round-timeout presentation is to be finalized in the G7 implementation specification and UAT.
- Final per-game category enablement beyond the proposed lists is to be reviewed with each game's content pack before a category is exposed.
