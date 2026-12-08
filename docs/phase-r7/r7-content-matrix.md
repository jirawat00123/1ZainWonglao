# Phase R7 — G9 Content Matrix

- **Game:** G9 Deep Talk
- **Content standard:** V3 Master Safety & Editorial Standard 1.2
- **Pack version:** R7 v1 (proposed)
- **Status:** Matrix for authoring and review

## 1. Dimensions

| Dimension | Values | Purpose |
|---|---|---|
| Mode | General / Adult | Strict content isolation |
| Difficulty | Basic / Medium / High | Directness and challenge |
| Depth | Getting to Know You / Reflective / Deep / Intimate | Conversation progression |
| Context | Couples / Dating & Crush / Friends / Friend Group / Open to All | Relationship fit |
| Category | Mode-specific catalog; Adult also has 18+ | Topic selection |

Difficulty and depth are independent. A record always has one difficulty, one depth, one category, and one or more supported contexts.

## 2. Category catalog

### General category IDs

| ID | English label | Thai label | Editorial boundary |
|---|---|---|---|
| `g9-general-getting-to-know-you` | Getting to Know You | ทำความรู้จัก | Preferences, routines and easy openers |
| `g9-general-memories-experiences` | Memories & Experiences | ความทรงจำและประสบการณ์ | Everyday experiences; no forced disclosure |
| `g9-general-identity-values` | Identity & Values | ตัวตนและคุณค่า | Character, values and self-understanding |
| `g9-general-inner-feelings` | Inner Feelings | ความรู้สึกภายใน | Emotions expressed at a non-adult level |
| `g9-general-love-relationships` | Love & Relationships | ความรักและความสัมพันธ์ | Non-sexual relationship reflection |
| `g9-general-trust-communication` | Trust & Communication | ความไว้ใจและการสื่อสาร | Listening, honesty, boundaries |
| `g9-general-past-learning` | Past & Learning | อดีตและบทเรียน | Learning and growth without demanded confession |
| `g9-general-future-dreams` | Future & Dreams | อนาคตและความฝัน | Hopes, goals and uncertainty |
| `g9-general-conflict-forgiveness` | Conflict & Forgiveness | ความขัดแย้งและการให้อภัย | Repair and perspective; never provoke a fight |
| `g9-general-hypotheticals` | Hypotheticals | สถานการณ์สมมติ | Safe imagined choices and perspectives |
| `g9-general-romance-intimacy` | Romance & Intimacy | ความโรแมนติกและความใกล้ชิด | Affection and emotional closeness; non-sexual |

### Adult category IDs

Adult uses distinct IDs and separately authored records, even where the topic concept matches a General category.

| ID | English label | Thai label | Editorial boundary |
|---|---|---|---|
| `g9-adult-getting-to-know-you` | Getting to Know You | ทำความรู้จัก | Adult-specific attraction and relationship preferences from Basic |
| `g9-adult-memories-experiences` | Memories & Experiences | ความทรงจำและประสบการณ์ | Adult relationship experiences, voluntarily shared |
| `g9-adult-identity-values` | Identity & Values | ตัวตนและคุณค่า | Adult identity, desire and boundaries |
| `g9-adult-inner-feelings` | Inner Feelings | ความรู้สึกภายใน | Adult vulnerability and emotional intimacy |
| `g9-adult-love-relationships` | Love & Relationships | ความรักและความสัมพันธ์ | Direct adult relationship questions |
| `g9-adult-trust-communication` | Trust & Communication | ความไว้ใจและการสื่อสาร | Desire, boundaries, consent and honest communication |
| `g9-adult-past-learning` | Past & Learning | อดีตและบทเรียน | Adult relationship lessons without identifying another person |
| `g9-adult-future-dreams` | Future & Dreams | อนาคตและความฝัน | Adult intimacy and relationship hopes |
| `g9-adult-conflict-forgiveness` | Conflict & Forgiveness | ความขัดแย้งและการให้อภัย | Respectful repair; no coercion or conflict provocation |
| `g9-adult-hypotheticals` | Hypotheticals | สถานการณ์สมมติ | Adult, non-graphic imagined scenarios |
| `g9-adult-romance-intimacy` | Romance & Intimacy | ความโรแมนติกและความใกล้ชิด | Direct mature closeness and intimacy conversation |
| `g9-adult-18-plus` | 18+ | 18+ | The strongest direct, specific, non-graphic mature topics; separately acknowledged |

General and Adult IDs are never interchangeable. The 18+ category is an optional category within Adult, not a difficulty or a substitute for the all-participant 20+ gate.

## 3. Context tags

| ID | Context | Eligible audiences |
|---|---|---|
| `couples` | Couples | People in a romantic relationship |
| `dating` | Dating / Crush | Dating, mutual interest or getting to know each other romantically |
| `friends` | Friends | One-to-one friends |
| `friend-group` | Friend Group | Groups of friends |
| `open-to-all` | Open to All | Mixed / unspecified interpersonal groups |

A record may support multiple compatible contexts. Do not put Couples-only or Dating-only prompts into Friends, Friend Group or Open to All.

## 4. Depth tracks

| ID | English | Thai | Progression |
|---|---|---|---|
| `getting-to-know-you` | Getting to Know You | ทำความรู้จัก | Openers and everyday stories |
| `reflective` | Reflective | ชวนสะท้อนความคิด | Values, choices and lessons |
| `deep` | Deep | ลึกซึ้ง | Feelings, trust, vulnerability and relationships |
| `intimate` | Intimate | ใกล้ชิด | Sensitive emotional / romantic topics; Adult may be mature but non-graphic |

Depth is not an intensity slider. General Intimate prompts remain non-adult and non-sexual. Adult Intimate prompts may ask direct mature questions.

## 5. Difficulty progression

| Difficulty | General | Adult |
|---|---|---|
| Basic | Accessible, easy to answer, warm opening questions | Clearly adult from the first prompt; attraction, adult dating and intimacy preferences |
| Medium | More personal reflection, values and relationship patterns | Direct mature relationship, desire, boundaries and intimacy topics |
| High | Bold, specific and emotionally challenging without humiliation | Strongest direct, specific and unsoftened mature conversation wording; non-graphic and non-coercive |

## 6. Quantity targets and coverage

- Minimum: at least 50 eligible records per mode × difficulty pack (6 packs, minimum 300 records).
- The quantity target is a floor, not an instruction to duplicate prompts across contexts or depths.
- Every supported context × depth combination must have at least one eligible record in each mode × difficulty pack.
- The content validator must verify that every selectable combination of context, depth and one or more categories yields a non-empty eligible pool.
- The release target may exceed 300 records if category/context coverage requires it.
- Each record has Thai and English text with equivalent meaning, intent and intensity.

## 7. QA

- Unique stable IDs.
- Valid mode-specific category.
- Valid difficulty, depth and context set.
- No empty text, placeholders or unlocalized content.
- No exact duplicates within a mode/difficulty pack.
- Semantic-near-duplicate review across Thai and English.
- No category/context mismatches.
- Strict mode isolation and 20+ / 18+ gates.
- No prompt requires proof, names, votes, public posting, private-media access, drinking, physical action or forced disclosure.
