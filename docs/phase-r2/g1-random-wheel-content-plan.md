# G1 Random Wheel — Content Creation and QA Plan

## Status

- G1 Specification approved by product owner on 2026-12-07.
- Content quantity and wheel segment-label strategy remain pending owner decision.
- No proposed prompt text is approved for production.

The product owner asked the assistant to propose a new G1 content collection and submit it for approval before implementation. No content in this plan is approved prompt text. Do not copy the old 36 generated samples into production data.

## 1. Quantity

- Final target count is deferred by the product owner.
- V3.0 Master Requirements currently specify at least 50 G1 commands per difficulty. Keep this as the provisional floor until the product owner explicitly approves a change.
- The count of 18+ commands is not yet specified.
- Do not generate/commit a production pack against an assumed count.

## 2. Content families

Every proposal should be assigned one primary family and optional authoring tags:

| Code | Family | Content intent |
|---|---|---|
| A | Challenge / Action | Immediate, easy-to-understand action or reaction |
| B | Performance / Creativity | Singing, dancing, improvisation, entertaining or creating |
| C | Question | Personal stories, conversation starters and questions |
| D | Humour | Funny behaviour, impressions, voices and playful moments |
| E | Friends / Relationships | Compliments and friendly interactions |
| F | Special / Random Events | Safe chance-based events, special rules, reroll or escape outcomes |

These are internal authoring tags only. G1 has no category picker.

## 3. Difficulty matrix

| Level | Desired experience |
|---|---|
| Basic | Easy, relaxed, low embarrassment |
| Medium | More thought/action and a stronger challenge |
| High | More expressive, bold and entertaining, while remaining voluntary and safe |

Difficulty describes challenge/intensity, not permission to cross safety boundaries.

## 4. 18+ pool

- Keep 18+ as a separate content flag/pool, not a difficulty.
- It is off by default and is included only after the setup warning/confirmation.
- When enabled, it is mixed into the regular difficulty pool; there is no 18+-only game mode.
- The exact number of 18+ records is TBD.
- 18+ consent is not blanket consent to every prompt.

## 5. Required content record fields

Each proposed record should carry:

- Stable unique ID.
- Game ID = G1.
- Difficulty = Basic / Medium / High.
- Content family A–F (internal tag).
- Content maturity flag = General or 18+.
- Thai short title / Thai full instruction.
- English short title / English full instruction.
- Optional compact wheel label or icon key (pending segment-label decision).
- Safety/editorial notes for reviewer.
- Content-pack version.

## 6. Content review workflow

1. Prepare a complete proposal for one difficulty at a time, including its General and separately marked 18+ candidates where appropriate.
2. Present the full Thai/English text in a review table.
3. Check for semantic duplicates and overly similar prompts.
4. Check that every task is individual-targeted; no team/participant assignment is required by the app.
5. Review language for natural Thai party tone and idiomatic English.
6. Review difficulty consistency and the balance across families A–F.
7. Review safety, privacy and consent requirements.
8. Receive explicit product-owner approval before adding any record to the production code/content pack.
9. Update content version and automated QA tests only after approval.

## 7. Non-negotiable editorial guardrails from V3.0

Reject or rewrite proposals that:

- Require finishing a drink, multiple shots, chugging, waterfall or continued drinking.
- Pressure or compel someone to drink alcohol or specify an unsafe quantity.
- Require physical contact without everyone involved consenting.
- Require access to another person's private data, phone contents, account, messages or social posts without permission.
- Make sharing private material or posting publicly a condition of success.
- Present 18+ selection as consent to every subsequent individual activity.

Prefer a safe alternative or simulated version while retaining the party-game tone.

## 8. Approval record

| Pack | Proposed count | Owner decision | Status |
|---|---:|---|---|
| Basic General | TBD | Pending | Not authored |
| Basic 18+ | TBD | Pending | Not authored |
| Medium General | TBD | Pending | Not authored |
| Medium 18+ | TBD | Pending | Not authored |
| High General | TBD | Pending | Not authored |
| High 18+ | TBD | Pending | Not authored |
