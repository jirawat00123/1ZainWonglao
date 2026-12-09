# 1ZainWonglao V4 — G1 Random Wheel Specification (Revision 1)

- Status: Draft for Product Owner review
- Owner-approved direction: 9 December 2026
- Repository: `jirawat00123/1ZainWonglao`
- Implementation branch: `feature/v4-phase-1-foundation`
- Tracking PR: #17 (keep Draft; no merge or release tag)
- Master reference: `docs/product/master-safety-rules-and-editorial-specification.md` — Product Owner-approved revision at commit `45b4d96bd5598473697a434c666993bcadb42da4`
- Scope: G1 gameplay specification, wheel interaction, six bilingual sample packs, and owner review gate

## 1. Product outcome

G1 Random Wheel is a single-device, pass-and-play wheel game for a private adult party. The game presents one randomized task at a time. The people playing decide in person how to carry out the prompt and any real-world drinking rule.

The V4 G1 entry flow is:

1. The user enters G1 from the Duo or Group Lobby.
2. G1 uses the active Lobby mode; no player names, roster, account, team setup, or participant registration is collected.
3. The user chooses Basic, Medium, or High.
4. G1 loads only the matching mode + difficulty content pack.
5. The user taps the wheel centre to begin a spin.
6. The category is selected first; one task from that category is locked before the animation begins.
7. The wheel spins for 10 seconds, unless the user taps once during the spin to request an accelerated stop of approximately 1.5 seconds.
8. After the visible wheel stop, wait 1 second and reveal the locked task.
9. If the task has a `timerSeconds` value, show a countdown while the task is displayed. When it reaches zero, show only a time-up notification. Do not declare a winner, loser, pass, fail, or completion in the app.
10. Once the task is displayed, tapping the wheel starts the next round. The app never records whether anyone carried out the task or drank.

There is no in-app age-confirmation screen for G1 V4, by Product Owner decision. The game is intended for private play among adults. Do not add a site-wide Age Gate or an additional G1 age modal.

## 2. Owner-approved game structure

### 2.1 Modes and category names

Both modes use the same wheel layout and six-category structure. The fourth category has a mode-specific name and content identity.

| Position | Category ID | Duo label | Group label |
|---:|---|---|---|
| 1 | `duel` | Duel | Duel |
| 2 | `quick-reflex` | Quick Reflex | Quick Reflex |
| 3 | `chaos-rule` | Chaos Rule | Chaos Rule |
| 4 | mode-specific | Partner Challenge | Neighbor Challenge |
| 5 | `solo-skill-challenge` | Solo Skill Challenge | Solo Skill Challenge |
| 6 | `luck-wildcard` | Luck / Wildcard | Luck / Wildcard |

**Duo — Partner Challenge:** prompts are designed around the two people playing together. No partner is selected by the app; the two participants are the only Duo pair.

**Group — Neighbor Challenge:** prompts use nearby people (for example, the person on the left or right) or a group-facing interaction. Players identify people in person; the app does not collect names or votes.

### 2.2 Content pack matrix

There are exactly six independent content packs:

| Pack | Mode | Difficulty | Total records | Records per category |
|---|---|---|---:|---:|
| Duo Basic | Duo | Basic | 60 | 10 |
| Duo Medium | Duo | Medium | 60 | 10 |
| Duo High | Duo | High | 60 | 10 |
| Group Basic | Group | Basic | 60 | 10 |
| Group Medium | Group | Medium | 60 | 10 |
| Group High | Group | High | 60 | 10 |
| **Total** | | | **360** | |

Each pack is self-contained and contains exactly ten records in each of its six eligible categories. Duo packs use Partner Challenge; Group packs use Neighbor Challenge. Do not put Duo records into Group pools or Group records into Duo pools.

### 2.3 Difficulty, tone, and drink-related wording

Difficulty is defined by task complexity, not by the amount of alcohol consumed:

| Difficulty | Task design |
|---|---|
| Basic | One simple rule; immediately understandable and easy to start |
| Medium | Stacked rules, remembered conditions, or time limits |
| High | Multi-step reasoning, continuing conditions, or a substantially challenging skill |

The Product Owner's approved 36 examples use the proposed reference stakes of Basic = 1 shot, Medium = 2 shots, and High = finish the glass. The generated 360-record candidate packs intentionally do not turn these quantities into required outcomes or penalties. They focus on the task itself. Optional, modest drink references may be considered only where they do not pressure anyone, escalate across rounds, or make alcohol the consequence for losing, making a mistake, or declining.

This is an implementation limitation on the candidate content created in this work; it does not silently rewrite the owner's reviewed sample document. Any change to the app's safety treatment or drinking-related mechanics must be evaluated separately before implementation.

The application displays the task only. It does not enforce drinking, verify consumption, determine who won or lost, or store any drinking/activity outcome. The real-world group decides how to handle the displayed prompt.

## 3. Random selection contract

### 3.1 Two independent selection steps

1. **Category RNG:** choose one of the six category IDs belonging to the current mode. All six categories have equal probability.
2. **Task RNG:** after the category is fixed, choose one record uniformly from the ten records in the current mode + difficulty + category pool.

Lock both the category and task before starting the visual animation. Never reroll either selection during the spin, acceleration, or reveal delay.

### 3.2 Repeat behavior

- Category repeats are allowed, including immediately after the previous category.
- Task repeats are allowed, including immediately after the previous task.
- Do not implement no-repeat history, shuffle bags, used-ID lists, cycle counts, exhaustion states, or remaining-item counters.
- Theme and display changes do not alter the locked category or task.
- Provide injectable random sources for deterministic tests. Production selection should use browser cryptographic randomness where available, with a documented fallback.

### 3.3 Category-to-wheel alignment

- Render exactly six equal 60-degree slices.
- Keep the same slice order and category-to-slice mapping for every mode and difficulty.
- Duo's fourth slice is Partner Challenge; Group's fourth slice is Neighbor Challenge.
- The pointer, selected category label, and category RNG result must use the same category ID.
- Task counts must not affect wheel geometry.

## 4. Spin timing and interaction

Use one elapsed-time animation controller as the source of timing truth. Do not combine a CSS transition with unrelated timeouts that can reveal a task before the wheel has visibly stopped.

| State/action | Required behavior |
|---|---|
| Ready | Tap the wheel centre to start a new spin |
| Normal spin | 10,000 ms |
| First tap while spinning | Request acceleration of the already-locked result; stop in approximately 1,500 ms from that tap |
| Further taps during acceleration | Ignore |
| Visible wheel stop | Persist the final rotation in the current in-memory round state |
| Reveal delay | 1,000 ms after actual visual stop |
| Task displayed | Show the locked bilingual task in the active language |
| Tap wheel while task is displayed | Start the next round immediately |
| Countdown reaches zero | Show a time-up notification only; keep the task visible until the next wheel tap |

A tap during the 1-second reveal delay must not start another round. Prevent accidental multi-spin input while the wheel is spinning or revealing. A tap on the wheel after the task has appeared is the deliberate next-round action.

The normal and accelerated animations use elapsed-time logic on desktop and mobile. Clean up animation frames and countdown intervals on unmount or route exit. Respect reduced-motion preferences without changing the selected result or shortening the reveal delay.

## 5. Task result and countdown

### 5.1 Result presentation

Display:
- Category icon and localized category name.
- The complete Thai or English task prompt.
- The stake instruction embedded in the task wording.
- A countdown timer only when the record has `timerSeconds`.
- A clear visual hint that tapping the wheel starts the next round.

Do not show:
- Complete / Fail / Skip / Agree / Decline buttons.
- Player names, player selection, teams, votes, winner or loser records.
- Scoring, rankings, task-completion history, drinking history, or proof collection.
- Remaining/used task counts or an exhaustion modal.

### 5.2 Countdown semantics

- Countdown begins only after the result card is fully revealed (after the 1-second reveal delay).
- The countdown starts at the record's `timerSeconds` value and decreases to zero.
- At zero, show a bilingual time-up notification. Do not automatically mark the task as failed or completed.
- Keep the result displayed after time-up; the next wheel tap starts another round.
- If the user taps the wheel to start the next round before the countdown ends, cancel the previous countdown without saving its outcome.
- Tasks without `timerSeconds` have no countdown.
- A countdown is a convenience display, not a referee. Real-world outcomes are decided by the players.

## 6. Visual and language direction

- Use one wheel design integrated with the V4 visual identity. Do not restore the three V3 wheel themes.
- Follow the current V4 dark foundation with neon accents and the established game-card identity.
- Use six visually distinct category icons/labels while keeping the same wheel geometry in Duo and Group.
- Mobile-first: wheel and result content must fit portrait screens without the result card covering the wheel's next-round tap area.
- Desktop may use a balanced wheel/result layout; mobile may use a result overlay or stacked layout, provided the wheel remains tappable after reveal.
- All interface text, category labels, countdown states, and time-up notices must have Thai and English copy.
- Content wording must be concise, lively, conversational, varied, and in a consistent adult-party tone across all six packs.

## 7. Session, persistence, and privacy

- G1 runs on the existing V4 single-device, pass-and-play foundation.
- No roster, login, rooms, online play, player/team turns, in-app voting, or cross-device session.
- Do not ask for or store participant names.
- Do not store whether a task was completed, refused, won, lost, or accompanied by drinking.
- Do not store drinking amount or participant-specific results.
- Keep only the current round's display/animation/countdown state in memory as necessary for the active screen.
- Refresh/reopen follows the approved V4 navigation contract and returns to Select Mode; do not persist the G1 gameplay run.
- Existing V3 IndexedDB sessions, records, and files remain untouched.

## 8. Content schema and implementation contract

### 8.1 Existing G1 baseline

The current V4 type is `G1ContentRecord`, with:
- `id`
- `mode` (`duo` or `group`, with shared base type also allowing `both`)
- `isNSFW`
- `th` and `en`
- `kind: "wheel-task"`
- `category`

The approved countdown behavior requires an optional `timerSeconds` field for G1 records. The implementation phase must add it to the G1 TypeScript type and validate that a supplied value is a positive finite number.

### 8.2 Product Owner decision — G1 content classification (Option A approved)

**Approved by the Product Owner on 9 December 2026: Option A.**

- All six G1 V4 packs are written for the intended private adult-party setting and use the approved adult-party tone and subject matter.
- Every G1 V4 record must keep `isNSFW: false`, matching the existing V4 G1 schema and validator.
- G1 has no separate General / Adult selector, no additional Adult content-pack dimension, and no in-app age-confirmation screen.
- The `isNSFW` value on G1 is a schema-compatibility value for this game and must not be interpreted as an audience-age assurance or used to reclassify the approved G1 pack as suitable for minors.
- Do not add `isNSFW: true` records to G1, do not introduce a seventh or additional set of packs, and do not change the existing G1 validator for this decision.
- This decision applies only to G1 V4. It does not change the adult-content handling of G4/G9 or the rules for other V3 games.
- The existing V4 Phase 1 specification and runtime validator remain the technical baseline for G1's `isNSFW` field unless the Product Owner separately changes that decision.

### 8.3 Proposed record extension

Subject to approval of the open item above, the implementation target is:

```ts
interface G1ContentRecord extends BaseContentRecord {
  kind: "wheel-task";
  category:
    | "duel"
    | "quick-reflex"
    | "chaos-rule"
    | "partner-challenge"
    | "neighbor-challenge"
    | "solo-skill-challenge"
    | "luck-wildcard";
  timerSeconds?: number;
}
```

The category catalog must validate mode compatibility:
- Duo: Duel, Quick Reflex, Chaos Rule, Partner Challenge, Solo Skill Challenge, Luck / Wildcard.
- Group: Duel, Quick Reflex, Chaos Rule, Neighbor Challenge, Solo Skill Challenge, Luck / Wildcard.

Each final pack must validate exactly 60 records, ten per eligible category, unique IDs, correct mode/difficulty/pack mapping, non-empty Thai and English text, and valid optional timer metadata.

## 9. Scope boundaries

Included:
- G1 mode/difficulty setup.
- Six-category wheel and two-stage random selection.
- 10-second spin, one-tap acceleration, 1-second reveal.
- Six bilingual 60-record content packs after the sample gate.
- Result display, optional countdown, time-up notification, tap-to-spin-next-round.
- Responsive V4-aligned wheel design and automated tests.

Not included:
- Other game implementations (G2, G3, G8).
- Player roster, turn assignment, in-app voting, scoreboards, history, or completion tracking.
- V3 feature/theme restoration.
- Accounts, rooms, backend, cloud sync, or cross-device multiplayer.
- Changes to Music Player scope.
- Any merge, release tag, or Phase 1 acceptance implied by this G1 work.

## 10. Sample and content approval gate

1. Product Owner reviews the 36 bilingual examples in `docs/v4/g1-v4-owner-sample-content-review.md`.
2. Product Owner confirms the open `isNSFW` / adult-record behavior in Section 8.2.
3. The owner-approved samples become the editorial and structural baseline for the six production packs.
4. Only after explicit sample approval may the remaining records be authored to reach 60 per pack.
5. The complete 360 records must pass count, metadata, duplicate, Thai/English, editorial, and safety QA before application integration.
6. G1 implementation and content integration remain on the existing V4 feature branch and PR #17; keep the PR Draft and do not merge or tag until the owner separately approves all required UAT and release gates.
