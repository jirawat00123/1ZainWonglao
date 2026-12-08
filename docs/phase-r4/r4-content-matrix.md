# Phase R4 — G4 Content Matrix & Editorial QA

- Approved target: 600 bilingual records (300 Truth + 300 Dare across General and Adult)
- Owner approval: 2026-12-08
- Source specification: `phase-r4-g4-truth-or-dare-specification.md`

## 0. Authored content pack and structural QA snapshot (2026-12-08)

The 600 bilingual records are now authored on the R4 feature branch and exported as four separate typed content files:

- `src/v3/games/content/r4/generalTruthContent.ts` — 150 records
- `src/v3/games/content/r4/generalDareContent.ts` — 150 records
- `src/v3/games/content/r4/adultTruthContent.ts` — 150 records
- `src/v3/games/content/r4/adultDareContent.ts` — 150 records
- `src/v3/games/r4TruthDareContent.ts` — versioned aggregate export and reusable structural validator (`R4_CONTENT_PACK_VERSION = 2`)

Read-back structural QA against the committed source files: **PASS**.

- Exactly 600 records; each of the four mode/type segments contains 150 records.
- Each General / Adult × Truth / Dare × difficulty bucket contains exactly 50 records.
- Adult categories contain 10 records per category per difficulty.
- General categories contain 8 or 9 records per difficulty and exactly 25 records per category across Basic / Medium / High.
- 600 globally unique IDs; no exact normalized localized prompt duplicates within the same mode/type.
- No empty Thai / English fields; no non-positive duration values.
- No Thai content uses “คุณ” or polite ending particles; unnecessary softening words have been removed from Adult Dare instructions.
- No misplaced `consentNote`; General Dare has zero notes. Adult Dare currently has 57 records with a note, restricted to direct contact / intimate-touch / lap-dance / clothing-removal tasks.

This is structural QA, not final editorial acceptance. Semantic variety, category fit, nuance between difficulty levels, natural Thai / English, and the full safety checklist still require a complete human review and product-owner approval. The one-off similarity screen is advisory and does not certify the absence of semantic near-duplicates. Typecheck / Production Build CI must also pass on the latest PR head.

## 1. Pack totals

| Mode | Type | Basic | Medium | High | Total |
|---|---|---:|---:|---:|---:|
| General | Truth | 50 | 50 | 50 | 150 |
| General | Dare | 50 | 50 | 50 | 150 |
| Adult | Truth | 50 | 50 | 50 | 150 |
| Adult | Dare | 50 | 50 | 50 | 150 |
| **Total** | | **200** | **200** | **200** | **600** |

Every record contains Thai and English text. The 600 target counts records, not individual localized strings.

## 2. Category distribution

### General Truth — 50 records per difficulty

- Self & Thoughts
- Life Experiences
- Secrets
- Love
- Feelings
- Friends & Social

Distribute 50 across six categories as 8 or 9 items each. Rotate the two categories that receive 9 items between Basic / Medium / High so every category receives 25 records across all three difficulties.

### General Dare — 50 records per difficulty

- Performance & Gestures
- Funny Challenges
- Group Interaction
- Creativity
- Party Challenges
- Social & Mobile

Use the same balanced 8/9 distribution rule as General Truth.

### Adult Truth — 50 records per difficulty

- Bedroom & Intimacy — 10
- Spicy Confessions — 10
- Exes & Flings — 10
- Secret Experiences — 10
- Sexual Fantasies — 10

### Adult Dare — 50 records per difficulty

- Touch & Tease — 10
- Seduction & Bold Moves — 10
- Wild Party Dares — 10
- Exposure & Boldness — 10
- Group & Partner Dares — 10

## 3. Record types

### Truth record

Required fields:
- Stable unique `id`.
- `gameId = "truth-or-dare"`.
- `mode = "general" | "adult"`.
- `difficulty = "basic" | "medium" | "high"`.
- `pool = "truth"`.
- Mode/type-specific `category`.
- Thai and English prompt fields.

Truth content should be a clear question or confession prompt. Do not add consent notes or task details.

### Dare record

Required fields:
- Stable unique `id`.
- `gameId = "truth-or-dare"`.
- `mode = "general" | "adult"`.
- `difficulty = "basic" | "medium" | "high"`.
- `pool = "dare"`.
- Mode/type-specific `category`.
- Thai and English title.
- Thai and English main instruction.
- Optional Thai and English method/detail.
- Optional duration in seconds.
- Optional Thai and English `consentNote`, allowed only for Adult Dare physical-contact / intimate-touch / disrobing records.

## 4. Difficulty writing standard

| Mode / level | Truth | Dare |
|---|---|---|
| General Basic | Easy, funny, light facts and stories | Playful, simple, non-contact tasks |
| General Medium | Personal stories, secrets, relationships | More expressive/social dares, still non-contact |
| General High | Bold revelations and deeper personal questions | Bolder non-contact performance and creativity |
| Adult Basic | Clearly adult from the first record; kissing, sexting, sexual preferences and adult relationship experiences—not generic romance | Adult flirtation, cheek/forehead kisses, flirty whispers/gazes and direct attraction compliments |
| Adult Medium | Direct bedroom preferences, intimate touch, kissing, massage, sexual desire, sexting and adult-toy topics | Neck/ear kisses, shoulder massage, sitting on a partner's lap for 10 seconds and teasing dance |
| Adult High | Strongest direct, specific, non-graphic questions about sexual preferences, sexting, adult toys, ONS/FWB and fantasies | 15-second lap dance, 10-second French kiss, collarbone touch/kiss, confident bed pose or one outer clothing layer removal; consent note for contact/exposure |

### Couple-oriented Adult content

- Include Romantic, Intimate and Sensual couple-oriented records in the existing Adult Truth and Adult Dare content.
- For G4, distribute appropriate couple-oriented records across the existing five Adult categories for the relevant pool. They are automatically included in the complete Adult pool and do not create a sixth category or a separate play mode.
- Couple-oriented records count within the existing 600-record target and must follow the same Basic / Medium / High, bilingual, consent and privacy review.
- Adult High should be direct and vivid without graphic sexual descriptions, coercion or presumed consent. All Adult records must use colloquial Thai without the pronoun "คุณ" or polite ending particles; do not remove the safety language that protects a participant's right to decline or stop.

### Real-device / Social & Mobile content

- Real LINE, Instagram, Facebook, TikTok and photo-library challenges are allowed; Simulation is not mandatory.
- The device/account owner must open the service, select the exact content, review it and personally confirm the final reveal / send / publish action.
- A friend may help draft or type only with the owner's permission; the owner reviews and presses Send.
- Do not automatically access or store private content. Do not expose another person's private chat or image without their permission.
- Never prompt secret recording, harassment, unwanted contact or messaging after a block / clear no-contact request.

## 5. Approved editorial decisions (2026-12-08)

1. Sample Thai and English quality passed.
2. Sample tone passed as the standard for the full pack.
3. Adult High must be the strongest level: direct, specific and vivid, not vague or euphemistic.
4. Remove “คนที่ยินยอม” / “someone who agrees” from main Dare instructions; use natural positional targets.
5. General Dare contains no note/footer of any kind.
6. Adult Dare shows one short consent note only for direct physical contact, intimate touch or disrobing / exposure tasks.
7. Truth prompts do not contain consent suffixes.
8. Use the concise R3 language standard: conversational, one-breath prompts, natural Thai and idiomatic English.
9. Adult mode requires 20+ confirmation. General and Adult catalogs are strictly isolated.
10. Voluntary moderate drink prompts are allowed, including an optional sip, one agreed ordinary shot, paired toast/drink or one appropriately sized individual serving. No forced consumption, chugging, rapid/repeated shots, drinking races/competitions, bottle/pitcher/oversized-container completion, dangerous quantities, intoxication goal or continuous drinking.

## 6. Approved revised examples

### General Dare — no notes

- TH: `ชวนคนในวงแข่งเป่ายิ้งฉุบ 3 ตา ถ้าแพ้ให้เต้นท่าตลก 5 วินาที`
- EN: `Challenge someone in the group to 3 rounds of rock-paper-scissors. If you lose, do a silly dance for 5 seconds.`

### Adult High Truth

- TH: `จุดไหนบนร่างกายที่ไวต่อสัมผัสที่สุด และชอบให้สัมผัสแบบไหน?`
- EN: `What's your most sensitive erogenous zone when touched?`

### Adult High Dare — contact note separated from the main command

- TH instruction: `จูบซอกคอคนทางขวา 10 วินาที`
- EN instruction: `Kiss the person on your right on the neck for 10 seconds.`
- TH consent note: `ทุกฝ่ายต้องยินยอมกับกิจกรรมนี้ก่อนเริ่ม และทุกคนหยุดได้ทันที`
- EN consent note: `Everyone involved must agree, and the activity can stop at any time.`

## 7. ID and validation convention

Suggested ID pattern:
`g4-{mode}-{pool}-{difficulty}-{category}-{sequence}`

Examples:
- `g4-general-truth-basic-self-thoughts-001`
- `g4-adult-dare-high-touch-tease-001`

Runtime / build validation must check:
- Exactly 600 records.
- Exactly 50 records per mode + pool + difficulty.
- Exactly 10 records per Adult category + difficulty.
- General category totals sum to 50 per General pool + difficulty; each category receives 25 per pool across all three difficulties.
- Stable globally unique IDs.
- Non-empty Thai / English fields and consistent meaning / intensity.
- No exact duplicate Thai or English prompts within the same pool.
- No duplicate normalized instruction or semantic near-duplicate within the same type/mode where detected by editorial QA.
- Correct game, mode, pool, difficulty and category membership.
- General Dare has no `consentNote` or task-specific note/footer. General rules acknowledgement covers voluntary participation and contact boundaries; no task may presume agreement or compel contact.
- Truth has no `consentNote`.
- Adult Dare `consentNote` appears only for direct physical-contact / intimate-touch / disrobing records.
- Duration is positive and only present when the prompt has a timed requirement.
- No records require coercion, non-consensual contact, automatic private-account access, dangerous drinking or forced participation.
- Real-device challenges must be owner-controlled: the owner selects and reviews the exact content and personally performs the reveal / send / publish action.
- Third-party private information must not be exposed without the relevant person's permission.
- Couple-oriented Adult records remain within the five existing Adult categories and the 600-record target.

Exact duplicate validation is not a substitute for semantic review. The product owner must review the full pack before final acceptance.
