# Phase R7 — G9 Deep Talk Specification

- **Status:** The 24 bilingual sample prompts were approved on 2026-12-08 and embedded into the runtime packs; 300 bilingual records, initial G9 engine/session/UI integration and automated tests are on the feature branch; final QA and UAT are pending.
- **Branch:** `feature/v3-phase-r7-g9-deep-talk`
- **Base:** `main` after Phase R6 / PR #15 merge
- **Game:** G9 — Deep Talk
- **Product baseline:** V3.0 + V3.1; Master Safety & Editorial Standard 1.2
- **Languages:** Thai and English

## 1. Goal

Deliver G9 as a meaningful conversation game for couples, people dating or getting to know each other, friends, friend groups, and open groups. It presents one prompt at a time. Everyone present may answer freely; the app never asks for names, collects answers, or judges the relationship.

G9 must feel distinct from G2 Never Have I Ever (past-experience statements), G3 Most Likely To (group judgement / pointing), and G4 Truth or Dare (questions plus actions). G9 is conversation-led: reflection, values, connection, feelings, perspective and, in Adult content, direct mature relationship and intimacy questions.

## 2. Existing V3 foundation to preserve

- Keep the existing `deep-talk-couples` GameId and active catalogue entry.
- Extend the existing `GameSessionState`, `GameInteractionState`, Party Session and IndexedDB repository; do not introduce another database or a separate session system.
- G9 owns its own current prompt, settings, used-content history, content-pack version and cycle number.
- All G9 changes must leave G1, G2, G3, G4 and G8 state and histories unchanged.
- The old V2 Couples-only player-count assumptions do not apply to V3. V3 supports all approved relationship contexts and has no player roster or fixed player-count validation.

## 3. Setup dimensions

Setup keeps the following dimensions separate. They must not be collapsed into one slider or inferred from one another.

### 3.1 Content mode

- **General:** non-adult conversation content.
- **Adult:** dedicated adult-only content. The familiar UI label may include `18+`, but every participant must explicitly confirm being at least **20 years old** before any Adult content is loaded, previewed or revealed.
- General and Adult content IDs, category catalogs and eligible pools are strictly separate. No fallback between modes.
- Adult Basic is unmistakably adult from its first prompt. It is not a mild General pool.

### 3.2 Conversation context

Choose one context before the first prompt:

1. **Couples** — people in an established romantic relationship.
2. **Dating / Crush** — people dating, interested in each other, or getting to know one another romantically.
3. **Friends** — a one-to-one conversation between friends.
4. **Friend Group** — a group of friends.
5. **Open to All** — a mixed group or people whose relationship context does not fit the other choices.

Context filters prompts using explicit supported-context metadata. It never asks for a name, assigns a partner, enforces exactly two participants, or exposes a participant identity.

### 3.3 Difficulty

Difficulty remains the game's Basic / Medium / High setting:

- **Basic:** easy entry, accessible wording and questions that are comfortable to answer aloud.
- **Medium:** more personal reflection, values, relationship patterns and meaningful stories.
- **High:** direct, challenging and emotionally revealing questions. High remains non-humiliating and does not pressure disclosure.

Difficulty is independent of conversation depth. For example, Basic + Deep can be an accessible question about a meaningful life experience, while High + Getting to Know You can be unusually direct but still an introductory topic.

### 3.4 Depth track

Depth is a separate four-step selector:

1. **Getting to Know You** — openers, preferences and everyday stories.
2. **Reflective** — values, choices, identity and lessons learned.
3. **Deep** — emotions, trust, conflict, vulnerability and important relationships.
4. **Intimate** — closeness, romance and sensitive personal topics. In General, this remains non-adult and non-sexual; in Adult, it can address mature intimacy without graphic description.

Changing depth does not change difficulty. Changing difficulty does not move the selected depth.

### 3.5 Categories

Multiple categories may be selected and combined into one random pool. Each record belongs to one category and can support one or more contexts and one depth.

The 12 approved category concepts are:
- Getting to Know You
- Memories & Experiences
- Identity & Values
- Inner Feelings
- Love & Relationships
- Trust & Communication
- Past & Learning
- Future & Dreams
- Conflict & Forgiveness
- Hypotheticals
- Romance & Intimacy
- 18+

Each mode has its own category catalog and category IDs. General category content stays non-adult. Adult category records are separately authored and use Adult IDs; same wording or concept never makes a General ID interchangeable with an Adult ID.

The **18+** category is a content category, not a difficulty level. It is available only inside Adult mode and requires an additional explicit category acknowledgement before any record from that category may be revealed. The Adult 20+ gate remains required even when the 18+ category is not selected.

For Adult mode, the 18+ category is an optional subset; it is not automatically included merely because Adult mode was selected. Other Adult categories can still contain mature, non-graphic Adult conversation content.

## 4. Content selection and interaction

1. The player chooses mode, context, difficulty, depth and one or more categories.
2. The application explains the selected difficulty and depth in a centered modal before play.
3. For Adult mode, confirm that every participant is at least 20.
4. If the 18+ category is selected, show a separate 18+ warning and require an explicit confirmation before revealing that category's content.
5. Start the game and select one eligible prompt from the exact mode + context + difficulty + depth + selected-category pool.
6. Reveal the Thai or English version according to the current interface language.
7. The user advances manually to the next unused prompt. No timer, vote, player order or answer collection is added.
8. When the eligible pool is exhausted, offer **Start this game's content cycle again** or **Exit game**. Never repeat silently.
9. Resume restores the exact current prompt and settings. Changing configuration during an active run requires **Start New** and resets only G9.

A participant may remain silent, decline to answer or pause without being pressured or penalized. The app has no Skip button, skip counter, penalty or response tracking; moving to the next prompt is a normal conversation control, not a recorded skip event.

## 5. Category / mode selection contract

- General setup shows only the General category catalog. The 18+ category is not shown.
- Adult setup is blocked until the 20+ acknowledgement. It shows only the separate Adult category catalog.
- The Adult 18+ category is opt-in and requires its own acknowledgement.
- Multiple selected categories are unioned into a single eligible pool.
- Context, difficulty and depth are exact filters. Do not silently broaden a filter to fill an empty pool.
- A category is not selectable for a context/depth/difficulty combination unless eligible content exists for that combination.
- Mode, context, difficulty, depth and category changes after gameplay begins require Start New.

## 6. Content quantity and versioning

- The Master Requirements target of at least 50 items per active game per difficulty remains the minimum.
- R7 must provide at least 50 eligible prompts for each mode/difficulty overall, subject to the registered context, depth and category metadata.
- Every supported context × depth combination must have eligible records in each mode/difficulty pack. A validator must check coverage so no supported setup produces an empty pool at game start.
- The sample set is reviewed before the full content pack is locked.
- Store a per-game content-pack version. A version mismatch clears only stale G9 current prompt/history and returns G9 to Setup; unrelated game state is preserved.
- Every record has a stable ID, mode, difficulty, category, depth, supported contexts and both Thai/English text.

## 7. Safety and editorial boundaries

- The app facilitates conversation only. No physical Dare, drinking penalty, social-media exposure, ex-partner call, message/photo access, public posting or forced disclosure.
- All questions are voluntary. Never require proof, a detailed explanation or a private record.
- Do not write prompts intended to provoke conflict, humiliate someone, expose another person's private information, trigger retaliation or pressure a relationship decision.
- General content must remain non-adult at every difficulty and depth.
- Adult content requires the explicit 20+ acknowledgement for every participant. Age confirmation is not consent to answer.
- Adult Basic is adult-specific; Adult Medium is more direct; Adult High uses the strongest direct, specific and unsoftened wording appropriate to conversation while remaining non-graphic and non-coercive.
- The 18+ category must be clearly labelled and separately confirmed.
- Do not assume heterosexuality, monogamy, marriage, sexual experience, relationship status or a shared future.
- Thai must be natural, concise and suitable to read aloud. English must be idiomatic and equivalent in meaning and intensity.

## 8. Out of scope

- Player roster, names, identity assignment, team mode, fixed participant count or turn order.
- In-app answers, votes, scoring, rankings, participant history or relationship evaluation.
- Physical tasks, drinking prompts or skip penalties.
- Accounts, rooms, backend, multiplayer, cloud sync or cross-device play.
- Admin content authoring dashboard or user-created prompts.

## 9. Acceptance gates

- [ ] Owner approves the complete R7 setup model, 5 contexts, separate difficulty/depth dimensions and the mode/category contract.
- [x] Owner approves the 24 bilingual sample prompts and Adult sample progression on 2026-12-08.
- [ ] General / Adult / 18+ isolation and all exact filters pass automated validation.
- [ ] Minimum content quantity and context/depth coverage pass.
- [ ] Duplicate ID, exact duplicate and semantic near-duplicate reviews pass.
- [ ] Thai / English equivalence and safety review pass.
- [ ] No-repeat, explicit exhaustion, Resume and G9-only migration tests pass.
- [ ] Typecheck and production build pass.
- [ ] Windows Chrome and iPhone Safari portrait / landscape UAT pass.
- [ ] Cross-game regression preserves G1, G2, G3, G4 and G8.
- [ ] Product owner explicitly accepts Phase R7 before merge.
- [ ] Release tag remains a separate approval.


## 10. Owner-approved sample baseline

The product owner approved 24 bilingual sample prompts on 2026-12-08. The exact Thai/English texts, contexts, categories and depth metadata from those samples are embedded in the first four records of each corresponding mode/difficulty pack. The remaining content records remain subject to full editorial, duplicate and safety review.


## 11. Automated validation record

GitHub Actions Push run #1103 and Pull Request run #1104 both passed on 2026-12-08 on implementation commit `d5a5749c76962e45e1e8225e155e20c78a5f9902`: 29/29 automated tests, Typecheck and Production Build. Later commits only updated tracking documentation. This validates the current automated registry/engine/session suite; it does not replace semantic near-duplicate review, full bilingual editorial/safety review or device UAT.
