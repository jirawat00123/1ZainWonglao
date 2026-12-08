# Phase R4 — G4 Truth or Dare Product Specification

- Project: 1ZainWonglao
- Baseline: Product Scope V3.1 + accepted R3 contract
- Phase: R4
- Game: G4 Truth or Dare
- Branch: `feature/v3-phase-r4-g4-truth-or-dare`
- Owner decisions: confirmed 2026-12-08
- Sample status: approved with editorial amendments confirmed 2026-12-08
- Implementation status: 600 bilingual content records and typed static registry authored; gameplay not implemented; semantic editorial review, owner approval and UAT remain pending
- Release model: local-first, single-device, bilingual Thai / English

## 1. Objective

Deliver the fully playable G4 Truth or Dare game using the accepted V3 single-device Party Session architecture and the shared General / Adult content contract introduced in R3.

The experience must feel like drawing a real party-game card: choose the game configuration, draw one card, watch it flip, read the Truth prompt or Dare instructions, and draw the next card. G4 owns separate Truth and Dare content pools and histories.

## 2. Product boundaries

- One shared device presents the game for people physically present.
- Do not add player names, player profiles, teams, turns, in-app selection of a target, voting, scoring, ranking, Skip buttons, or penalty tracking.
- People decide in person who answers or performs a Dare. The app does not assign a participant.
- No in-app penalty is applied when someone declines. The group may decide how to continue outside the app.
- G1, G2 and G3 are accepted and must not be changed as part of R4 except for a strictly necessary shared utility fix approved in the implementation review.
- G5 Quiz, G6 Charades and G7 Reaction Test remain inactive / hidden.
- G8 and G9 remain outside R4.

## 3. Setup sequence — owner approved

The Setup screen follows this exact order:

1. Content mode: General / Exclusive 18+ (Adult).
2. Difficulty: Basic / Medium / High.
3. Play style: Truth Only / Dare Only / Random Mix.
4. Category selection.
5. Start Game.

The Start Game control remains disabled until all required selections are valid. No participant roster or name field is shown.

## 4. Content modes and age gate

### General

- General is selected by default.
- Only General records and the selected General category IDs may enter the eligible pool.
- Truth and Dare have distinct category selectors.
- General categories are never mixed with Adult records.
- General Dare prompts never show a task-specific note/footer. The Setup rules acknowledgement carries the general participation / contact reminder; any real-world interaction remains voluntary and cannot assume another person's agreement.

### Adult / Exclusive 18+

- The UI label is “18+” / “Adult”, but all participants must affirm that they are at least 20 years old, following the accepted R3 rule.
- Display an Adult content warning and explicit 20+ confirmation before Adult content can be revealed.
- Do not display General category selectors while Adult is active.
- Adult Truth automatically combines all five Adult Truth categories.
- Adult Dare automatically combines all five Adult Dare categories.
- No Adult subcategory selector is displayed.
- Adult acknowledgement is not blanket consent to answer, disclose information or perform a physical activity.

## 5. Play styles

### Truth Only

- Draw only from the eligible Truth pool for the selected mode, difficulty and category selection.
- The Truth history is independent from Dare history.

### Dare Only

- Draw only from the eligible Dare pool for the selected mode, difficulty and category selection.
- The Dare history is independent from Truth history.

### Random Mix

- When both eligible pools have unused records, select the next type with an equal 50:50 chance, regardless of the relative pool sizes.
- After selecting the type, select one unused record uniformly from that type's eligible pool.
- Truth and Dare histories remain separate.
- Do not use a combined count-weighted pool; the type chance must remain 50:50 while both types have available records.

### Random Mix — one type exhausted

When one pool has no unused eligible records while the other still has records, immediately show a type-specific exhaustion dialog.

Example when Truth is exhausted:
- **Restart Truth cycle** — clear only Truth's used IDs, increment only the Truth cycle, and resume balanced 50:50 Random Mix.
- **Continue Dare only** — continue drawing from the remaining Dare pool without drawing from Truth during this continuation.

If the remaining pool later exhausts, show its exhaustion dialog. Never silently repeat a record. The owner can restart the exhausted type or exit the game according to the available state.

For Truth Only or Dare Only, exhaustion uses the V3 standard: Start this type's content cycle again or Exit game. Resetting one type must never clear the other type's history.

## 6. Category catalogs

### General Truth — six categories

1. `self-thoughts` — Self & Thoughts
2. `life-experiences` — Life Experiences
3. `secrets` — Secrets
4. `love` — Love
5. `feelings` — Feelings
6. `friends-social` — Friends & Social

### General Dare — six categories

1. `performance-gestures` — Performance & Gestures
2. `funny-challenges` — Funny Challenges
3. `group-interaction` — Group Interaction
4. `creativity` — Creativity
5. `party-challenges` — Party Challenges
6. `social-mobile` — Social & Mobile

### Adult Truth — five dedicated categories

1. `bedroom-intimacy` — เรื่องบนเตียง / Bedroom & Intimacy
2. `spicy-confessions` — ความลับแซ่บ ๆ / Spicy Confessions
3. `exes-flings` — แฟนเก่าและคนคุย / Exes & Flings
4. `secret-experiences` — ประสบการณ์ลับ / Secret Experiences
5. `sexual-fantasies` — จินตนาการทางเพศ / Sexual Fantasies

### Adult Dare — five dedicated categories

1. `touch-tease` — ใกล้ชิดและสัมผัส / Touch & Tease
2. `seduction-bold-moves` — ยั่วยวนและเร้าอารมณ์ / Seduction & Bold Moves
3. `wild-party-dares` — ปาร์ตี้สุดเหวี่ยง / Wild Party Dares
4. `exposure-boldness` — เปิดเผยและกล้าแสดงออก / Exposure & Boldness
5. `group-partner-dares` — เล่นกับคนในวง / Group & Partner Dares

General Truth, General Dare, Adult Truth and Adult Dare have separate catalog IDs. Never reuse a mode/type category ID as a wildcard for another pool.

## 7. Category selection

- In General Truth Only, show only General Truth categories.
- In General Dare Only, show only General Dare categories.
- In General Random Mix, show separate Truth and Dare category groups. The user selects at least one category in each group.
- Multi-category selection forms the union of selected categories within that type.
- The Truth selection must not filter the Dare pool, and the Dare selection must not filter the Truth pool.
- Adult hides all category selectors and automatically combines all five categories for the selected type; Random Mix combines all five Adult Truth categories and all five Adult Dare categories independently.
- Do not show a Start action if any required General type pool has zero selected categories.

## 8. Content quantities

The approved target is **600 bilingual records**:

| Mode | Type | Records / difficulty | Difficulties | Total |
|---|---|---:|---:|---:|
| General | Truth | 50 | 3 | 150 |
| General | Dare | 50 | 3 | 150 |
| Adult | Truth | 50 | 3 | 150 |
| Adult | Dare | 50 | 3 | 150 |
| **Total** | | | | **600 records** |

Each record contains both Thai and English fields. This is 600 records, not 600 records per language.

General's 50 records per type / difficulty are balanced across six categories (8 or 9 records per category, with the extra records rotated so each category receives 25 records across the three difficulties). Adult uses 10 records per category / difficulty across five categories.

## 9. Difficulty and editorial tone

Use the same language standard accepted in R3:
- Conversational Thai and natural party-game English.
- Short, direct prompts that can be read aloud in one breath.
- No formal wording, literal translation, filler qualifiers or repetitive sentence structures.
- Thai and English preserve the same meaning and intensity without requiring word-for-word translation.

### General

- Basic: light, funny, easy questions and playful, low-pressure dares.
- Medium: more personal, cheeky, revealing or socially challenging.
- High: bold, more revealing, emotionally or socially daring, while remaining within General boundaries.

### Adult

- Adult Basic is clearly adult content from its first item; it is not General content with a new label.
- Adult Medium is more direct about adult relationships, sexual experience, preferences and intimate situations.
- Adult High is the strongest level: direct, specific, vivid wording about sexual preferences, erogenous zones, ONS/FWB experiences, fantasies and consensual intimate dares. Avoid vague phrases when a concrete scenario is appropriate.
- Adult includes couple-oriented Romantic, Intimate and Sensual content for consenting adults. For G4, include these records within the existing five Adult Truth / Dare categories and their normal Adult pools; do not add a Couple mode or extra category selector.
- Couple-oriented content is included in the approved 600-record total, not added on top of it.
- Adult High does not authorize coercive, non-consensual, exploitative, graphic or privacy-violating tasks.

## 10. Dare presentation and consent-note rules

Dare cards contain:
- Task title.
- Main instruction.
- Short method/detail when needed.
- Duration only when the task has a real time limit.
- One short consent note only for Adult Dare records that involve direct physical contact, intimate touch or disrobing / exposure.

Editorial and participation rules:
- Do not write “คนที่ยินยอม” / “someone who agrees” in the main instruction. Use a natural positional target such as “คนทางซ้าย”, “คนที่นั่งตรงข้าม” or “อีกฝ่าย”.
- Keep the main instruction short. If a task needs a contact reminder, place it in its separate consentNote field.
- General Dare records never have a note/footer. General Dare content must not presume physical contact or another person's agreement.
- Truth records never have consent notes.
- Adult Dare records with no direct physical contact, intimate touch or disrobing/exposure have no consent note.
- A consent note is a reminder, not a substitute for affirmative, specific and ongoing agreement from every person directly involved.
- Anyone may decline, pause or stop without being pressured, shamed or penalized. Do not start intimate/physical tasks with someone who is incapacitated or too impaired to make a clear decision.
- No prompt may require non-consensual contact, coercion, secret recording, distribution of intimate material, blackmail, outing, exploitation or disclosure of another person's private information.

## 11. Alcohol-related content

Voluntary, moderate alcohol-related party prompts are allowed where they fit the G4 mechanic. Suitable examples include an optional sip, one agreed ordinary shot, a paired toast / drink, or one appropriately sized individual serving when the participant is comfortable.

Rules:
- The app may display the prompt normally, but the activity remains voluntary. A participant may choose a non-alcoholic option, water, pause or a different prompt.
- Declining alcohol never creates an in-app penalty, score deduction, negative label or requirement to explain.
- Do not author forced consumption, chugging, rapid consumption, repeated / rapid shots, drinking races or competitions.
- Do not require finishing a bottle, pitcher, oversized container or an unspecified large quantity.
- Do not require continuous drinking, intoxication, dangerous quantities or drinking until another person stops.
- Do not make alcohol the only way to avoid a penalty or complete a Dare.
- The app does not track, verify, reward or punish consumption. The group cannot use the app's prompt to override a participant's choice.

## 12. Real-device and Social / Mobile challenges

G4 may include real-device challenges involving a photo library, LINE, Instagram, Facebook, TikTok or another service. Simulation is not mandatory, but every action remains under the device/account owner's control.

- The owner opens the service and selects the exact photo, chat excerpt or content to reveal.
- The owner reviews the material and personally decides whether to show it to the group.
- For a message challenge, a friend may suggest or type a draft only with the account owner's permission; the owner must review the exact text and personally press Send.
- Do not automatically open, scrape, enumerate, copy or store private photos, chats, contacts or account data.
- Permission from the device owner does not automatically permit exposing another person's private messages, photos or sensitive information. Choose, obscure or omit third-party material unless the relevant person has also agreed.
- Never secretly photograph, record, screenshot or distribute private / intimate material.
- Do not prompt harassment, threats, impersonation, repeated unwanted contact, or contact with someone who has blocked the participant or clearly requested no contact. Former partners are not an exception.
- The participant may decline to reveal content or send a message and choose a different prompt without pressure.

## 12. Card interaction

- Use a single card-flip presentation for Truth and Dare.
- The first card interaction draws and reveals one record with a flip animation and game-specific SFX.
- After the card is fully displayed, the same card surface (or a clearly visible card action) draws the next record.
- Rapid repeated taps during a reveal animation must not skip records.
- Persist the selected record before or atomically with the reveal transition so refresh does not draw a different record.
- Dare details must fit mobile portrait and landscape layouts without making the card cluttered.
- The interface has no Skip button, participant controls, score, answer capture or penalty tracker.

## 13. Persistence and compatibility

- Keep G4 state inside the existing V3 Party Session; do not create a new database.
- Persist mode, difficulty, play style, separate category selections, current card snapshot, Truth and Dare used IDs, separate cycle numbers, active pool and Mix continuation state.
- Keep Truth / Dare histories independent and scoped to this G4 Party Session.
- Changing display language keeps the same current record ID.
- Resume restores the same card and correct phase.
- Start New resets only G4 state and history; it must not reset G1, G2, G3, G8 or G9.
- Introduce a G4 content-pack version. An incompatible G4 pack update clears only G4's stale card snapshot and G4 history, returns G4 to Setup and preserves unrelated game state.
- No broad IndexedDB reset or Party Session schema reset is allowed.

## 14. Release / acceptance boundary

R4 is accepted only after:
- 600 records pass structural and editorial validation.
- General / Adult and Truth / Dare pools are strictly isolated.
- 50:50 Random Mix behavior and partial-pool exhaustion behavior pass UAT.
- Card flip, SFX / Haptics preferences and rapid-tap protection pass.
- Refresh / Resume / Start New and per-game data isolation pass.
- Windows Chrome and iPhone Safari portrait / landscape UAT pass.
- Product owner explicitly accepts the final implementation before Merge.
