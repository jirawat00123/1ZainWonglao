# G1 Random Wheel — Revised Content Creation and QA Plan

## Status and approval record

- Revised G1 direction approved on 2026-12-07.
- Six fixed wheel categories and two-layer randomization approved.
- Category repetition and task repetition are allowed; no no-repeat logic.
- General and Adult are separate modes. Each has Basic / Medium / High.
- Target: six content packs × 60 records = **360 bilingual records**, exactly ten records per category in every pack.
- **General Basic: 60 records approved on 2026-12-07.**
- **General Medium: 60 records approved on 2026-12-07.**
- **General High: 60 records approved on 2026-12-07.**
- **Adult Basic: 60 records explicitly approved on 2026-12-07**; source: `adult-basic-approved-content-pack.md`.
- **Adult Medium: 60 records explicitly approved on 2026-12-07**; source: `adult-medium-approved-content-pack.md`.
- **Adult High: 60 records explicitly approved on 2026-12-07**; source: `adult-high-approved-content-pack.md`.
- Previous 210 records (50 General + 20 Adult/18+ per difficulty) are legacy content and are superseded. They are not approved for the new G1 production catalog.

## 1. Six category definitions

| Category ID | Name | Symbol | Color | Intent |
|---|---|---|---|---|
| duel | Duel | ⚔️ | Blue | Short individual 1v1 competitions |
| quick-reflex | Quick Reflex | ⚡ | Yellow | Fast recall, timed answers and reactions |
| chaos-rule | Chaos Rule | 🚫 | Purple | Temporary group behavior/speech constraints |
| neighbor-challenge | Neighbor Challenge | 👉 | Green | Immediate challenge assigned by spinner to left/right neighbor |
| shot-penalty | Shot Penalty | 🥃 | Orange | Direct shot outcomes with a clearly defined recipient |
| luck-wildcard | Luck / Wildcard | 🎲 | Pink | Lucky escape, group outcomes, extra spin, shield, dealer's choice and re-spin |

Every pack contains exactly ten items in each category. The wheel uses the six symbols/colors only; tasks remain in the data layer.

## 2. Six-pack content matrix

| Mode | Difficulty | General / Adult | Quantity | Status |
|---|---|---|---:|---|
| General | Basic | General Basic | 60 | **Approved** |
| General | Medium | General Medium | 60 | **Approved** |
| General | High | General High | 60 | **Approved** |
| Adult (20+) | Basic | Adult Basic | 60 | **Approved 2026-12-07** |
| Adult (20+) | Medium | Adult Medium | 60 | **Approved 2026-12-07** |
| Adult (20+) | High | Adult High | 60 | **Approved 2026-12-07** |
| **Total** |  |  | **360** | **All six packs approved** |

Source of truth:
- Approved: `general-basic-approved-content-pack.md`, `general-medium-approved-content-pack.md`, `general-high-approved-content-pack.md`, `adult-basic-approved-content-pack.md`, `adult-medium-approved-content-pack.md`, `adult-high-approved-content-pack.md`
- Engineering/spec: `phase-r2-g1-random-wheel.md`, `g1-rework-implementation-plan.md`

Do not use the previous Basic / Medium / High proposal files or the previous 210-record combined file as the new production catalog. They are archived/superseded reference material only.

## 3. G1 voice and gameplay

G1 must emphasize:
- Quick 5–10 second mini-games and duels.
- Fast reflex / quick-thinking actions.
- Immediate challenges to one neighboring person.
- Temporary rules with both speech-based and behavior-based constraints.
- Chance-based outcomes, including safe escape, dealer choice, double spin and group outcomes.
- Clear and immediate shot penalty when a task calls for one.

Avoid:
- Long personal storytelling and reflective conversation (G2 / G9 territory).
- Whole-group voting or "who is most likely" judgments (G3 territory).
- Generic broad Truth-or-Dare prompts (G4 territory).
- Teams, team names, team scoring or assigning a participant through an app roster.

Adult tone by difficulty:
- Adult Basic: light teasing, eye contact, compliments, linking arms and gentle party-style interaction.
- Adult Medium: **approved** — increase blush-inducing pressure through romance, light bedroom-themed questions, sensitive preferences, whispering and feeding a snack/drink.
- Adult High: stronger nerve-testing tasks and more daring consensual closeness; every activity still requires specific consent.
- Keep task instructions short, natural and energetic. Put mandatory consent wording only in the dedicated footer at the end of each card, not inside the task instruction.
- Do not add bonus challenges to increase a penalty. State the full shot amount immediately in the prompt.

Thai should sound natural, direct, playful and energetic. English should be idiomatic party-game language with equivalent meaning and timing.

## 4. Mode and difficulty

General and Adult are completely separate content pools. Adult is not a toggle that adds records into General.

Both modes have Basic / Medium / High:
- Basic: immediate, easy-to-understand mini-games, one-shot penalty where specified.
- Medium: more demanding timing / performance / competition; one or two shots according to the individual task.
- High: strongest intensity; maximum two shots per affected person per result.
- Adult (20+): maximum two shots per affected person per result at every Adult difficulty. Adult content may contain consensual light intimacy / physical closeness, but never assume consent.

## 5. Shot and consent rules

- Agree on one standard shot size before the session.
- Drinking is never compulsory. Any participant may decline, choose the permitted alternative, or pause at any time.
- Never instruct chugging, finishing a whole glass/bottle, waterfall drinking or rapid/forced consumption.
- Basic: one shot where a task specifies a shot penalty.
- Medium: one or two shots according to the task.
- High and all Adult packs: never more than two shots per affected person per result.
- Group-wide outcome: one shot per person.
- No teams.
- No result may exceed the global two-shot cap per affected person.

Required setup message:
- TH: "ตกลงขนาดช็อตมาตรฐานร่วมกันก่อนเริ่ม และสามารถปฏิเสธหรือหยุดพักได้ทุกเมื่อ"
- EN: "Agree on a standard shot size before starting. Anyone may decline or take a break at any time."

Adult pack mandatory per-record text:
- TH: "ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที"
- EN: "Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately."

The Adult line must be included in every Adult record's Thai and English prompt, even though the setup page also shows a mode-level consent warning. Consent may be withdrawn at any time.

## 6. Adult content boundaries

Adult mode is intended for players aged 20+ and may include light consensual closeness such as linking arms, close eye contact, whispering near an ear, feeding a snack/drink, or playful preference/weak-spot guessing.

Do not:
- Treat Adult mode selection as blanket consent.
- Require contact or proximity without every involved person's active consent.
- Make private disclosures, phone access, account access, messages or public posts a condition of success.
- Use pressure, humiliation or retaliation when someone refuses.
- Exceed two shots per affected person per result.

Reduce repetitive "say a pick-up line" prompts. Prefer blush-inducing, playful, flustering and heart-racing interactions with explicit consent and the immediate shot alternative.

## 7. Required record structure

Each content record should include:

- Stable unique ID.
- Game ID = G1.
- Mode = General / Adult.
- Difficulty = Basic / Medium / High.
- Category ID = one of six approved IDs.
- Thai title and full instruction.
- English title and full instruction.
- Optional time limit in seconds.
- Penalty shot count (0, 1 or 2) and clear recipient/condition.
- Adult-only per-task consent and shot-alternative clause.
- Pack version.

Validation must enforce:
1. Exactly 60 records in each completed pack.
2. Exactly ten records per category.
3. Unique IDs across all six packs.
4. Thai and English title/prompt present.
5. Mode, difficulty and category match pack metadata.
6. Shot limits are valid.
7. Every Adult task contains required consent language in both languages.
8. No team-based tasks or in-app player roster dependency.

## 8. Approval workflow

1. Present one complete 60-record pack at a time.
2. Keep 10 records per category.
3. Review Thai tone and idiomatic English together.
4. Check task clarity, duration, repeatability and distinction from G2/G3/G4/G9.
5. Check shot amount, recipient, per-result cap and consent language.
6. Check duplicates within and across previously approved packs.
7. Receive explicit owner approval before adding the pack to production code or marking it approved.
8. Run the pack validation before implementation.

## 9. Files

- `general-basic-approved-content-pack.md` — new approved General Basic 60-item source of truth.
- `general-medium-approved-content-pack.md` — approved General Medium 60-item bilingual source of truth.
- `general-medium-content-pack-proposal.md` — historical owner-review draft, retained as approval history.
- `general-high-approved-content-pack.md` — approved General High 60-item bilingual source of truth.
- `adult-basic-approved-content-pack.md` — approved Adult Basic 60-item bilingual source of truth.
- `adult-medium-approved-content-pack.md` — approved Adult Medium 60-item bilingual source of truth.
- `adult-high-approved-content-pack.md` — approved Adult High 60-item bilingual source of truth.
- `general-high-content-pack-proposal.md` — historical review draft, retained as approval history.
- `basic-content-pack-proposal.md`, `medium-content-pack-proposal.md`, `high-content-pack-proposal.md`, and `all-g1-approved-content-packs.md` — legacy / superseded records from the former 210-item mixed-pool plan. Do not use as the new production catalog.
- `g1-rework-implementation-plan.md` — technical implementation plan.

