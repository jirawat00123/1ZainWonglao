# G1 V4 — Content Pack Draft Manifest

- Status: Draft — generated after Product Owner approval of the 36 sample prompts on 9 December 2026.
- Branch: `feature/v4-phase-1-foundation`
- Pack version: 1
- Total candidate records: 360 (6 packs × 60 records)
- Each pack contains six categories × ten records.
- All records use the approved Option A classification: `isNSFW: false`.
- Duo category 4: `partner-challenge`.
- Group category 4: `neighbor-challenge`.
- All prompts have Thai and English text with matching intent.
- `timerSeconds` is included only where the prompt gives an explicit time limit.

## Pack files

| Pack | File | Records |
|---|---|---:|
| Duo Basic | `g1-duo-basic.json` | 60 |
| Duo Medium | `g1-duo-medium.json` | 60 |
| Duo High | `g1-duo-high.json` | 60 |
| Group Basic | `g1-group-basic.json` | 60 |
| Group Medium | `g1-group-medium.json` | 60 |
| Group High | `g1-group-high.json` | 60 |

## Editorial and product note

The approved examples establish G1's adult-party tone and task complexity. These candidate packs do not encode mandatory shot counts, forced drinking, chugging, or finish-the-glass penalties. Alcohol references, where later added, must remain an optional real-world choice and must not create an escalating or dangerous drinking sequence. The app does not enforce or record real-world activity.

## Validation status

- Generated record count: 360.
- Expected unique IDs: 360.
- Expected distribution: ten records per category in each pack.
- Expected mode mapping: Duo records only in Duo packs; Group records only in Group packs.
- All `isNSFW` values: false.
- JSON syntax and structural metadata are verified during generation.
- Product Owner editorial review of the complete 360-record set is still required.
- No gameplay code, schema, validator, or `src/v4/content/g1.json` was changed.
