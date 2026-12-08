# Phase R3 — G2 / G3 Bilingual Content Matrix

- Baseline: Product-owner decisions confirmed 2026-12-08
- Status: New 780-record bilingual packs authored on the R3 feature branch; code-level registry checks are being completed; owner editorial approval and device UAT remain pending
- Target: 780 unique records, each containing concise Thai and natural English copy

## 1. Quantity formula

General and Adult have separate category catalogs. Keep the approved game totals by using a mode-specific number of records per category:

| Game | Mode | Categories | Records / category / difficulty | Total per difficulty | Mode total |
|---|---|---:|---:|---:|---:|
| G2 Never Have I Ever | General | 6 | 10 | 60 | 180 |
| G2 Never Have I Ever | Adult | 5 | 12 | 60 | 180 |
| G3 Most Likely To | General | 7 | 10 | 70 | 210 |
| G3 Most Likely To | Adult | 5 | 14 | 70 | 210 |

Each mode has three difficulty levels: Basic, Medium and High.

| Game | General total | Adult total | Game total |
|---|---:|---:|---:|
| G2 Never Have I Ever | 180 | 180 | 360 |
| G3 Most Likely To | 210 | 210 | 420 |
| **Total** | **390** | **390** | **780** |

## 2. G2 — Never Have I Ever

### General categories

- \`life-experiences\` — ประสบการณ์ชีวิต / Life Experiences
- \`love-relationships\` — ความรักและความสัมพันธ์ / Love & Relationships
- \`friends-social\` — เพื่อนและสังคม / Friends & Social
- \`party-lifestyle\` — ปาร์ตี้และไลฟ์สไตล์ / Party & Lifestyle
- \`funny-embarrassing\` — เรื่องตลกและน่าอาย / Funny & Embarrassing
- \`secrets-personal-stories\` — ความลับและเรื่องส่วนตัว / Secrets & Personal Stories

### Adult categories

- \`bedroom-intimacy\` — เรื่องบนเตียง / Bedroom & Intimacy
- \`spicy-confessions\` — ความลับแซ่บ ๆ / Spicy Confessions
- \`exes-flings\` — แฟนเก่าและคนคุย / Exes & Flings
- \`wild-party\` — ปาร์ตี้สุดเหวี่ยง / Wild Party
- \`secret-fantasies\` — จินตนาการลับ / Secret Fantasies

### Quantity

- General: 10 records per category × difficulty = 60 per difficulty.
- Adult: 12 records per category × difficulty = 60 per difficulty.
- Total: 180 General + 180 Adult = 360 bilingual records.

## 3. G3 — Most Likely To

### General categories

- \`personality\` — นิสัยและบุคลิก / Personality
- \`everyday-behavior\` — พฤติกรรมประจำวัน / Everyday Behavior
- \`friends-social\` — เพื่อนและสังคม / Friends & Social
- \`love-crushes\` — ความรักและคนที่แอบชอบ / Love & Crushes
- \`funny-situations\` — สถานการณ์ตลก / Funny Situations
- \`hypotheticals\` — สถานการณ์สมมติ / Hypotheticals
- \`party\` — ปาร์ตี้ / Party

### Adult categories

- \`bedroom-intimacy\` — เรื่องบนเตียง / Bedroom & Intimacy
- \`spicy-confessions\` — ความลับแซ่บ ๆ / Spicy Confessions
- \`exes-flings\` — แฟนเก่าและคนคุย / Exes & Flings
- \`wild-party\` — ปาร์ตี้สุดเหวี่ยง / Wild Party
- \`secret-fantasies\` — จินตนาการลับ / Secret Fantasies

### Quantity

- General: 10 records per category × difficulty = 70 per difficulty.
- Adult: 14 records per category × difficulty = 70 per difficulty.
- Total: 210 General + 210 Adult = 420 bilingual records.

## 4. Content authoring standards

### Bilingual quality and pacing

- Every record has a stable unique ID, game ID, mode, difficulty, category, Thai text and English text.
- Keep each prompt short, direct and natural — one breath to read aloud.
- Remove unnecessary qualifiers and formal wording. Write like close friends talking during a party.
- Thai and English must carry the same meaning and intensity, but English must sound like natural party-game copy rather than a literal translation.
- Do not repeat an idea across categories, difficulties, modes or games.
- Do not inflate quantity by changing only a noun or name.
- G2 uses first-person “ฉันไม่เคย…” / “I've never…” statements.
- G3 uses “ใครมีโอกาสมากที่สุดที่จะ…” / “Who is most likely to…” prompts and English questions end with a question mark.

### General difficulty

- Basic: funny everyday behavior, harmless chaos and light party stories.
- Medium: personal stories, secrets, relationships and mischievous moments.
- High: bolder truths, revealing experiences and situations that give the group something real to react to.
- Keep General content non-adult at every difficulty.

### Adult difficulty

- Adult Basic is already mature 18+ material. It must not fall back to General-style everyday or lifestyle prompts.
- Adult Medium is more direct about sex, bodies, preferences, toys, hookups and personal experience.
- Adult High names the behavior or scenario directly: ONS, FWB, threesomes, lap dances, bedroom preferences, spicy parties and sexual fantasies.
- Do not use vague filler such as “something wild” when a specific, relevant scenario can be named.
- Adult prompts may use casual slang, cheeky wording and profanity where natural, in both Thai and English. Avoid formal or translated-sounding sentences.
- Keep sexual content non-graphic. Only adult participants and consensual situations may be described.
- Never encourage non-consensual recording, sharing intimate images without permission, coercion, exploitation, outing or exposure of another person's private information.

### Consent and participation

- G2 and G3 are questions / group-vote prompts, not physical Dare tasks. Do not append consent disclaimers to each G2 or G3 prompt.
- Show the 20+ and adult-content overview once when the user selects Adult in Setup. This acknowledgement is not consent to perform any activity.
- Every participant may skip a question without giving a reason. Do not shame or pressure anyone.
- For games with real-world Dare tasks, add a short, task-specific consent note only when the Dare involves physical contact or another person.
- No prompt may require drinking, chugging, repeated consumption or a dangerous amount. Any drink-related house rule remains voluntary.

## 5. Stable ID convention

Use deterministic IDs:

- G2: \`g2-{mode}-{difficulty}-{category}-{nn}\`
- G3: \`g3-{mode}-{difficulty}-{category}-{nn}\`

Mode values: \`general\`, \`adult\`.
Difficulty values: \`basic\`, \`medium\`, \`high\`.

Sequence number by mode:
- General: \`01\` through \`10\` within every category + difficulty.
- G2 Adult: \`01\` through \`12\` within every Adult category + difficulty.
- G3 Adult: \`01\` through \`14\` within every Adult category + difficulty.

Examples:
- \`g2-general-basic-life-experiences-01\`
- \`g2-adult-high-secret-fantasies-12\`
- \`g3-general-medium-personality-04\`
- \`g3-adult-high-wild-party-14\`

## 6. Registry validation

At content-registry load / CI, verify:

- Exactly 360 G2 records and 420 G3 records.
- Exactly 180 General and 180 Adult records in G2.
- Exactly 210 General and 210 Adult records in G3.
- Each G2 General category/difficulty has 10 records; each G2 Adult category/difficulty has 12.
- Each G3 General category/difficulty has 10 records; each G3 Adult category/difficulty has 14.
- IDs are unique globally and match their game, mode, difficulty, category and sequence.
- Thai and English fields are non-empty.
- Thai and English exact duplicates are rejected within each game.
- Mode and category catalogs match: General records can use only General category IDs; Adult records can use only Adult category IDs.
- Pool selection requires an exact match for game + mode + difficulty. There is no cross-mode fallback.
- General pool selection is restricted to selected General categories.
- Adult pool selection combines all Adult categories of the selected game and difficulty; it never uses a General category or record.
- G2 and G3 histories remain isolated.
- Multi-category General pools are a union of selected categories with no duplicate IDs.

## 7. QA tracking

- [x] G2 General — 180 records (10 per category/difficulty)
- [x] G2 Adult — 180 records (12 per category/difficulty)
- [x] G3 General — 210 records (10 per category/difficulty)
- [x] G3 Adult — 210 records (14 per category/difficulty)
- [x] Runtime registry validates totals, metadata, category separation, unique IDs, bilingual fields and exact duplicate text.
- [ ] Product-owner editorial approval of all 780 records.
- [ ] Final semantic review for category fit, intensity, natural TH/EN wording and safe adult boundaries.
- [ ] Browser/device UAT and final acceptance.

## 8. Implementation note

The branch stores G2 and G3 prompt packs separately in \`src/v3/games/r3PromptG2.ts\` and \`src/v3/games/r3PromptG3.ts\`. \`r3PromptContent.ts\` builds the typed registry, provides mode-specific category catalogs and constructs strict mode-specific pools. The code validator checks structural correctness and exact duplicates; it cannot replace the product owner's semantic editorial review.
