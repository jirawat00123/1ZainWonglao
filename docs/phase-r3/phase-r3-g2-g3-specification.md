# Phase R3 — G2 Never Have I Ever & G3 Most Likely To

- Project: 1ZainWonglao
- Product baseline: V3.0 + V3.1, with Phase R3 owner decisions confirmed 2026-12-08
- Branch: `feature/v3-phase-r3-g2-g3-gameplay`
- Scope: G2 and G3 gameplay, content packs, game-specific setup, interaction and persistence
- Delivery: One feature branch and one pull request; G2 and G3 have separate implementation and UAT gates
- Product model: Local-first, single-device, one shared device operated by people physically present
- Status: **Requirements approved; G2/G3 content and mode redesign implemented on the feature branch; CI, editorial sign-off and UAT pending**

## 1. Product boundaries inherited from V3

- One shared device displays the game. There are no accounts, rooms, server-side multiplayer, cloud sync or cross-device sessions.
- Do not add participant names, player profiles, teams, player turns, in-app votes, scores, rankings, leaderboards or player-specific results.
- People respond, point, count and agree on real-world outcomes themselves.
- Preserve the existing V3 Party Session, per-game state isolation, Home-after-refresh behavior, Resume / Start New flow, language preferences, six shared themes, Music Player, Sound Effects and Haptics services.
- G2 and G3 each maintain their own used-content history. Using content in one game must not consume content in the other.
- Content is bundled with the application. Do not add an admin dashboard or user-generated content editor.
- Every content record contains Thai and English text. Language switching changes the presentation of the same selected record; it never draws a different record.
- Difficulty is Basic / Medium / High, selected on that game's Setup page. There is no global difficulty setting.

## 2. Phase R3 scope

Deliver both active games together:

- **G2 — Never Have I Ever (ฉันไม่เคย...)**: statement cards, one at a time, with a tap-to-draw / tap-to-next interaction.
- **G3 — Most Likely To (ใครมีโอกาสมากที่สุด...)**: one scenario at a time, five-second reading window, visible three-to-one countdown, then a persistent POINT prompt.

The games may share typed content utilities, mode handling, pool construction, category selection, persistence helpers and common visual primitives. Their gameplay components and acceptance checks remain separate.

Out of scope:
- Activating G5 Quiz, G6 Charades or G7 Reaction Test; these games remain hidden from the active catalogue.
- Rewriting G1 Random Wheel, whose R2 implementation and content remain unchanged.
- Changing G4, G8 or G9 gameplay/content in this phase; this phase defines a shared content and mode contract for their future work only.
- Player roster, device-to-device voting, vote tallying, score calculation, player assignment or team logic.
- Backend, cloud sync, accounts, rooms or multiplayer.
- App-side enforcement of drinking, physical activity or disclosure.

## 3. Content modes and age gate

Each game has two mutually exclusive content modes:

1. **General** — selected by default.
2. **Exclusive 18+** — a separate content pool, never mixed with General.

The label is “18+” for product familiarity, but entry requires the user to affirm that every participant is **20 years of age or older**. The age step is an on-screen self-confirmation, not identity or legal-age verification.

When Exclusive 18+ is selected:
- Show a blocking, centered adult-content warning and explicit 20+ age confirmation before starting or revealing adult content.
- Do not sample, preview or reveal adult records before confirmation. The records are bundled with the app, but the UI must keep them undisclosed and ineligible until confirmation.
- State clearly that selecting the mode is not blanket consent to any individual prompt.
- Every participant may decline to answer or participate. No shame, pressure or in-app penalty may be applied for refusal.
- On Resume, preserve the already confirmed mode and session. Reconfirm if the user switches from General to Exclusive 18+, or starts a new game configuration that has not acknowledged the adult warning.
- General and Exclusive 18+ records must have separate mode metadata and stable IDs. There is no cross-mode fallback.

General and Adult have separate category catalogs. G2 and G3 keep their original General categories, while Adult uses five dedicated adult categories per game: Bedroom & Intimacy, Spicy Confessions, Exes & Flings, Wild Party, and Secret Fantasies. Adult category IDs and labels must never be reused by General. The Adult pool combines all five Adult categories for the selected game and difficulty.

## 4. Category catalog and content quantity

### G2 — General categories

1. Life Experiences
2. Love & Relationships
3. Friends & Social
4. Party & Lifestyle
5. Funny & Embarrassing
6. Secrets & Personal Stories

### G2 — Adult categories

1. Bedroom & Intimacy
2. Spicy Confessions
3. Exes & Flings
4. Wild Party
5. Secret Fantasies

### G3 — General categories

1. Personality
2. Everyday Behavior
3. Friends & Social
4. Love & Crushes
5. Funny Situations
6. Hypotheticals
7. Party

### G3 — Adult categories

1. Bedroom & Intimacy
2. Spicy Confessions
3. Exes & Flings
4. Wild Party
5. Secret Fantasies

### Required quantity

Keep the approved game totals while using the new five-category Adult catalogs:

| Game | Mode | Categories | Records / category / difficulty | Per difficulty | Mode total |
|---|---|---:|---:|---:|---:|
| G2 | General | 6 | 10 | 60 | 180 |
| G2 | Adult | 5 | 12 | 60 | 180 |
| G3 | General | 7 | 10 | 70 | 210 |
| G3 | Adult | 5 | 14 | 70 | 210 |

- G2 remains 360 bilingual records: 180 General + 180 Adult.
- G3 remains 420 bilingual records: 210 General + 210 Adult.
- Total remains 780 bilingual records. Each record contains both Thai and English text.

### Pool selection

- General requires at least one General category to be selected.
- General category selection supports multiple categories. The selected categories form one combined pool.
- General is the default mode and its General categories are selected by default.
- Adult Setup hides all General category selectors and displays: “โหมด 18+ สุ่มรวมทุกหมวดสุดแซ่บ”.
- Adult draws uniformly from the combined five-category Adult pool for the selected game and difficulty. There is no Adult subcategory selection.
- The Adult card shows its Adult category tag. The General card shows its General category tag.
- The selected game, mode and difficulty are mandatory pool dimensions. General and Adult must never mix or fall back to each other.
- A record may not repeat during the current Party Session in its own game, even if the user changes General category selection or returns to a previously used category.
- G2 and G3 histories are isolated from each other.
- If the current eligible pool has no unused records, show an exhaustion dialog with two choices: **Start this game's content cycle again** or **Exit game**. Reset only the selected game's used-content history. Never silently repeat a used record.
- No progress counter or used/remaining counter is shown on the G2 card. Do not show a remaining-content count as a gameplay mechanic in G3 either.

## 5. Difficulty and content tone

Difficulty must create a meaningful change in content intensity, not merely relabel equivalent statements. All prompts must be short, direct and natural to read aloud in one breath. Use close-friend party language in Thai and natural party-game English; avoid formal wording, translated phrasing and unnecessary qualifiers.

| Difficulty | Approved direction for both games |
|---|---|
| Basic | Funny, chaotic everyday life and party behavior, including light stories about how people act when tipsy. Keep the prompts easy to answer and playful. |
| Medium | More personal stories, secrets, relationships, bold decisions and memorable mischievous moments friends might tease each other about. |
| High | Private truths, revealing experiences and emotionally or socially daring scenarios that make the group think. Keep the prompt direct without humiliating or pressuring anyone. |

### Adult difficulty

- Basic is Adult from the first prompt. It may include direct experiences with kissing, sex, bedroom preferences, adult products and flirtation; it must not be General-style lifestyle content.
- Medium goes further into sexual experience, bodies, toys, sexting, ONS / FWB, and personal preferences.
- High names the behavior or situation directly, including threesomes, lap dances, ONS / FWB history, bedroom preferences, intimate recordings made by mutual agreement, and specific sexual fantasies.
- Adult High must not hide behind vague phrases such as “something wild” when a concrete, relevant scenario can be named.
- Use casual slang, cheeky wording and profanity naturally when it fits. Do not make sentences long merely to sound more intense.

Apply that intensity to each game’s own sentence structure:
- G2 asks about an experience in first-person “I have never…” form.
- G3 asks which person in the group is most likely to do or experience the described scenario.

### Exclusive 18+ tone

The 18+ packs may be frank and mature for adults aged 20+, including sexual experiences, sexual preferences, bedroom activities, toys, fantasies, spicy parties, ONS and FWB. Keep descriptions direct and specific without becoming graphically pornographic.

Every 18+ prompt must:
- Refer only to adults and situations that do not presume non-consensual activity.
- Avoid assuming that anyone has had a particular experience or has a particular orientation.
- Avoid outing, coercion, non-consensual acts, exploitation, threats, blackmail or disclosure of another person's private information.
- Make it easy for a participant to decline without explanation.
- Avoid treating age confirmation as consent to answer or perform an activity. G2/G3 are question games: do not append consent disclaimers to each prompt. Show the adult-mode overview at Setup; retain individual consent requirements for physical Dare tasks in games such as G4.

## 6. Safety and prohibited content

The user-approved high-energy party tone does not override these boundaries:

- No racism, disability-based insults, body-shaming or protected-trait harassment.
- No prompts that require unlocking a device, opening personal photos, messages, browser history, contacts, private accounts or other private data.
- No political or religious provocation.
- No forced drinking, chugging, drinking competitions, rapid consumption, high-volume consumption or instructions to continue drinking.
- No physical or sexual activity without affirmative consent from everyone involved.
- No humiliation, coercion, retaliation or pressure for declining.
- Do not create prompts that target, identify or expose a specific person’s private history.

Drinking-related text is advisory and voluntary. G2 may say that people who have done the statement may take a sip / one agreed shot if they choose. G3 may explain the group-agreed one-shot outcome for the person pointed to most. The app does not compel consumption, record who drank or attach an in-app penalty for refusal. A non-alcoholic alternative and taking a break remain valid.

## 7. G2 gameplay requirements

- Use a dedicated card-focused screen with a large, readable statement.
- Show the statement, category label, difficulty and category icon.
- Do not show a progress counter such as 1/60 or 1/70.
- A tap on the card (and an equivalent accessible Next action) draws and reveals the next unused eligible statement immediately after the card transition.
- On first entry with no current statement, show a card back / “Tap to reveal” affordance. The first tap selects and reveals the first statement.
- Subsequent card taps select and reveal the next statement. There is no answer button, response collection or participant tracking.
- Display the group rule: anyone who has done the statement may choose to sip / take one agreed shot, according to the group's agreement. No one is required to drink.
- Persist the selected record before or atomically with the reveal transition so refresh cannot accidentally draw a different record.
- When returning to the game, restore the exact last statement, mode, difficulty, selected categories and card state.

## 8. G3 gameplay requirements

The sequence for every new prompt is fixed:

1. Select and persist the next unused prompt.
2. Play the entry animation and show the full prompt.
3. Provide a **5-second reading period** after the prompt has finished entering.
4. Run a visible **3–2–1 countdown**, one second per number.
5. Show **“ชี้เลย! / POINT!”** and keep it visible until the user presses Next.
6. The group points at one another in person. The app does not collect or infer votes, names, targets or a winner.
7. If the group chooses to apply the house rule, the person pointed to most receives one agreed shot, subject to consent and the right to decline. A tie or no clear choice is decided by the group, not the app.
8. Pressing Next selects the next unused prompt and restarts the sequence.

Technical timing rules:
- The 5-second reading period begins after the prompt entry animation completes.
- Countdown values are 3, 2 and 1, each visible for one second.
- POINT remains until an explicit Next action.
- Do not auto-advance after POINT.
- Persist the current prompt, phase and phase start timestamp. On refresh or resume, calculate the correct remaining time from the saved timestamp rather than restarting the full timer.
- When a timed phase has elapsed while the app was closed/backgrounded, advance to the appropriate next phase without replaying an expired phase.
- A Next action during reading or countdown is not offered; the app advances only after POINT appears.

## 9. Session, persistence and navigation

- Reuse the existing V3 Party Session in IndexedDB database `1zw-v3-party-data`.
- Keep G2 and G3 state independent in `PartySessionV3.games`.
- Preserve `currentContentId`, `currentContentSnapshot`, `selectedCategories`, `usedContentIds`, `cycleNumber), mode, difficulty, age-gate acknowledgement and game-specific interaction phase.
- Use stable content IDs and store a content snapshot in the session so a selected prompt remains stable within the same content-pack version.
- When the R3 content-pack version changes, clear only the affected G2/G3 current prompt snapshot and used-content history, return that game to Setup, and keep its selected mode/difficulty/category settings. Never show a stale snapshot from a superseded content pack.
- Starting New for G2 resets only G2's state and used-content history. Starting New for G3 resets only G3. Other games and Music Player preferences remain unchanged.
- A new Party Session continues to follow the existing R1 contract and resets all V3 game states only after confirmation.
- Refresh always returns Home, restores the Party Session and does not automatically navigate into gameplay.
- When a saved game is selected, offer Resume / Start New as the existing app contract requires.
- Changing language must not draw a new record. Changing the selected mode, difficulty or categories during Setup must not silently change the current prompt of a saved run; the user must choose Start New to apply a different configuration.

## 10. Integration constraints

- Integrate G2/G3 through the active V3 app shell in `src/App.tsx`, the V3 catalog/model and the V3 Session repository.
- Create or extend dedicated V3 game components under `src/components/games/`.
- The old `src/components/GamePlayBoard.tsx` is the legacy V2 room/session implementation and must not be used as the active V3 gameplay engine.
- Do not alter G1 random wheel behavior or other games except for shared, backward-compatible type/model utilities that are required by R3.
- Keep Music Player volume/preferences independent from Sound Effects.
- Use the existing shared feedback service for game events; do not add duplicate notification channels.
- Do not remove or rewrite saved R1/R2 game data. If the V3 interaction union or GameSessionState needs a schema update, include a backward-compatible migration and tests proving unrelated game states survive.

## 11. Definition of Done

- G2 and G3 each work end-to-end on Windows Chrome and iPhone Safari.
- All 780 required bilingual records are present, unique and correctly tagged.
- General and Exclusive 18+ are isolated; Adult content cannot be exposed before the 20+ confirmation.
- Multi-category pooling and no-repeat behavior work across a Party Session, with separate histories per game.
- G2 has no progress counter and reliably advances one statement per tap.
- G3 uses the exact 5-second read, 3–2–1 countdown and persistent POINT stage.
- Refresh / Resume restores the same prompt and correct interaction phase.
- Pool exhaustion only resets the chosen game's cycle after explicit user choice.
- G1, G4, G8 and G9 state remains intact. Legacy G7 session data remains readable even though G7 is hidden from the active catalogue.
- Typecheck and Production Build pass on the latest PR head.
- Product owner completes separate G2 and G3 UAT and explicitly accepts Phase R3 before merge.


## 12. Owner-approved refinement — category behavior and timed feedback (2026-12-07)

### Setup and content pools

- General category selection has a toggle-all action: it selects all when not all are selected and clears all when all are selected.
- Clearing all is allowed temporarily in Setup, but General cannot start until at least one category is selected.
- The last General selection is retained while Exclusive 18+ is selected and restored when switching back to General.
- In Exclusive 18+, hide all General category controls and show **“โหมด 18+ สุ่มรวมทุกหมวดสุดแซ่บ”**.
- Each game has five dedicated Adult categories with category IDs and labels distinct from General. The gameplay card shows the correct Adult category tag.
- Exclusive 18+ samples uniformly from the combined five-category Adult pool for the selected game and difficulty. Adult and General records remain isolated.
- Content totals remain 780: General 390 and Adult 390. General has 10 records per category/difficulty; G2 Adult has 12 and G3 Adult has 14.

### G2 card reveal feedback

- The card is the only interaction surface for drawing the first and subsequent statements; remove the duplicate Next / “ข้อความถัดไป” button.
- Reveal sequence: shuffle motion, brief suspense pause with subtle shake, then card-flip reveal.
- A short dedicated shuffle/reveal sound and gentle haptic feedback accompany the animation when enabled and supported.

### G3 timed audio feedback

- The five-second reading period keeps the question visible without a displayed numeric countdown or progress meter. Play five soft ticks, one per second.
- The visible 3–2–1 countdown uses a separate sound cue set. The cue for 1 is stronger than 3 and 2.
- Play a distinct confirmation effect when POINT / ชี้เลย! appears. POINT remains until Next.
- All cues use the shared Sound Effects switch and volume; they do not affect the Music Player's independent volume.
- Timed cues use the persisted phase timestamp. On Resume, expired cues are not replayed in a burst.

## 13. Owner-approved content and mode refinement (2026-12-08)

- Keep every G2/G3 prompt short, direct and natural to read aloud in one breath in both Thai and English.
- General and Adult have separate category catalogs. An Adult record must never be displayed with a General category label.
- Adult Basic is mature Adult content from the first prompt; Medium is more direct about sexual experience and preferences; High names concrete behaviors and scenarios rather than using vague wording.
- Use conversational party language, natural English, slang and profanity where appropriate. Avoid formal or translated-sounding phrasing.
- G2 and G3 are question / group-vote games. Do not append consent disclaimers to individual G2/G3 questions.
- Present the Adult / 20+ overview at the point Adult is selected in Setup. Mode acknowledgement is not blanket consent to answer or perform an activity.
- For physical Dare games such as G4, add a short, task-specific consent reminder only when the Dare involves physical contact or another person.
- Adult Setup hides General category selectors and displays **“โหมด 18+ สุ่มรวมทุกหมวดสุดแซ่บ”**.
- The G2/G3 registry has a content-pack version. A stale pre-version G2/G3 session is returned to Setup with only that game's prompt snapshot and no-repeat history reset. Other game state is preserved.
