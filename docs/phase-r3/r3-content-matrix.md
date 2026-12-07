# Phase R3 — G2 / G3 Bilingual Content Matrix

- Baseline: Phase R3 decisions confirmed 2026-12-07
- Status: Approved structure; initial 780-record bilingual seed registry is implemented; editorial QA and final content acceptance pending
- Target: 780 unique records, each containing Thai and English copy

## 1. Quantity formula

For each game:

`total = category_count × 10 records × 3 difficulties × 2 modes`

| Game | Category count | Per category / mode / difficulty | General total | Exclusive 18+ total | Game total |
|---|---:|---:|---:|---:|---:|
| G2 Never Have I Ever | 6 | 10 | 180 | 180 | 360 |
| G3 Most Likely To | 7 | 10 | 210 | 210 | 420 |
| **Total** | **13** | **10** | **390** | **390** | **780** |

## 2. G2 matrix

Categories:
- `life-experiences` — Life Experiences
- `love-relationships` — Love & Relationships
- `friends-social` — Friends & Social
- `party-lifestyle` — Party & Lifestyle
- `funny-embarrassing` — Funny & Embarrassing
- `secrets-personal-stories` — Secrets & Personal Stories

Each category contains ten records in each cell below.

| Mode | Basic | Medium | High | Total |
|---|---:|---:|---:|---:|
| General | 60 | 60 | 60 | 180 |
| Exclusive 18+ (20+) | 60 | 60 | 60 | 180 |
| **Total** | **120** | **120** | **120** | **360** |

## 3. G3 matrix

Categories:
- `personality` — Personality
- `everyday-behavior` — Everyday Behavior
- `friends-social` — Friends & Social
- `love-crushes` — Love & Crushes
- `funny-situations` — Funny Situations
- `hypotheticals` — Hypotheticals
- `party` — Party

Each category contains ten records in each cell below.

| Mode | Basic | Medium | High | Total |
|---|---:|---:|---:|---:|
| General | 70 | 70 | 70 | 210 |
| Exclusive 18+ (20+) | 70 | 70 | 70 | 210 |
| **Total** | **140** | **140** | **140** | **420** |

## 4. Content authoring standards

### Bilingual quality
- Every record has a stable unique ID, game ID, mode, difficulty, category, Thai statement and English statement.
- Thai and English express the same meaning and intensity, but English should sound like native party-game copy rather than word-for-word translation.
- Avoid duplicate or near-duplicate prompts across categories, difficulties, modes and games.
- Do not use the same prompt with only a noun swapped to inflate quantities.
- Statements must be short enough to read aloud and display comfortably on a phone. Prefer one clear idea per record.
- G2 uses first-person “I have never…” structure. G3 uses a “Who is most likely to…” group scenario structure.

### Difficulty
- Basic: funny everyday behavior, harmless chaos and light party moments.
- Medium: personal stories, secrets, relationships and mischievous moments.
- High: revealing truths, bold experiences and thought-provoking scenarios.
- Ensure the difficulty changes content intensity, not merely vocabulary.

### Exclusive 18+
- All records belong to the Exclusive 18+ mode and carry `mode: "adult"` (or the final agreed enum equivalent); never place them in the General pool.
- Every participant must be 20+ before this mode can start.
- Prompts can be frank about adult relationships, consensual sexual experiences, preferences and intimacy, but should not be graphically pornographic.
- Avoid prompts that presume a person's sexual orientation, experience, relationship status or consent.
- No non-consensual acts, exploitation, blackmail, outing, coercive disclosure or third-party privacy violations.
- The user may decline any prompt without giving a reason. Adult-mode entry acknowledgement is not consent to individual questions.

### Alcohol and group safety
- G2 may state that anyone who has done the statement may voluntarily take a sip or one agreed shot.
- G3 may state the group's optional house rule that the person pointed to most receives one agreed shot.
- No prompt may require drinking, rapid drinking, chugging, repeated consumption or a dangerous amount.
- Declining, taking a break or choosing a non-alcoholic alternative must remain valid.

## 5. Stable ID convention

Use deterministic IDs:
- G2: `g2-{mode}-{difficulty}-{category}-{nn}`
- G3: `g3-{mode}-{difficulty}-{category}-{nn}`

Mode values: `general`, `adult`.
Difficulty values: `basic`, `medium`, `high`.
Sequence `nn`: `01` through `10` within every mode + difficulty + category pool.

Example IDs:
- `g2-general-basic-life-experiences-01`
- `g2-adult-high-secrets-personal-stories-10`
- `g3-general-medium-personality-04`
- `g3-adult-high-love-crushes-07`

## 6. Registry validation

At content-registry load / CI, verify:
- Exactly 360 G2 records and 420 G3 records.
- Every G2 mode/difficulty/category combination has exactly ten records.
- Every G3 mode/difficulty/category combination has exactly ten records.
- IDs are unique globally.
- Thai and English fields are non-empty.
- Mode, difficulty, category and game ID are valid.
- IDs match their metadata dimensions.
- No exact duplicate Thai or English prompts exist within the same game; flag likely near-duplicates for editorial review.
- Adult records contain the expected adult-mode metadata and do not leak into General pools.
- G2 and G3 pools are isolated.
- Every selected multi-category pool is a simple union of the selected categories and contains no duplicate IDs.

## 7. QA tracking checklist

- [x] G2 General Basic — 60 (initial seed draft; editorial review pending)
- [x] G2 General Medium — 60 (initial seed draft; editorial review pending)
- [x] G2 General High — 60 (initial seed draft; editorial review pending)
- [x] G2 Exclusive 18+ Basic — 60 (initial seed draft; editorial review pending)
- [x] G2 Exclusive 18+ Medium — 60 (initial seed draft; editorial review pending)
- [x] G2 Exclusive 18+ High — 60 (initial seed draft; editorial review pending)
- [x] G3 General Basic — 70 (initial seed draft; editorial review pending)
- [x] G3 General Medium — 70 (initial seed draft; editorial review pending)
- [x] G3 General High — 70 (initial seed draft; editorial review pending)
- [x] G3 Exclusive 18+ Basic — 70 (initial seed draft; editorial review pending)
- [x] G3 Exclusive 18+ Medium — 70 (initial seed draft; editorial review pending)
- [x] G3 Exclusive 18+ High — 70 (initial seed draft; editorial review pending)

## 8. Implementation note — initial seed registry

The feature branch contains `src/v3/games/r3PromptContent.ts`, which generates the target 780 bilingual records from per-game / mode / difficulty phrase banks and category-specific wording. It validates counts, metadata combinations, unique IDs, non-empty Thai/English text and exact duplicate text at module load. This is an initial seed dataset, not final editorial sign-off: category fit, phrasing variety, native-English tone, maturity balance and safety wording still require manual content review before acceptance.
