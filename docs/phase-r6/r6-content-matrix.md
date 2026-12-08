# Phase R6 — G8 Content Matrix & QA Contract

- **Status:** Six 52-card bilingual packs authored and registered; structural validator and CI tests pass; manual semantic-near-duplicate and final owner editorial review remain open
- **Total:** 6 packs × 52 physical card records = 312 card records
- **Every record:** Thai + English
- **Modes:** General / Adult
- **Difficulties:** Basic / Medium / High

## 1. Pack inventory

| Pack ID | Mode | Difficulty | Physical card records |
|---|---|---|---:|
| `r6-general-basic` | General | Basic | 52 |
| `r6-general-medium` | General | Medium | 52 |
| `r6-general-high` | General | High | 52 |
| `r6-adult-basic` | Adult | Basic | 52 |
| `r6-adult-medium` | Adult | Medium | 52 |
| `r6-adult-high` | Adult | High | 52 |
| **Total** | | | **312** |

## 2. Physical card inventory per pack

Each pack has four suits for every rank.

| Rank | Suits | Physical cards | Record treatment |
|---|---|---:|---|
| A | ♠ ♥ ♦ ♣ | 4 | Shared Waterfall core rule |
| 2 | ♠ ♥ ♦ ♣ | 4 | Four distinct Secret Question prompts |
| 3 | ♠ ♥ ♦ ♣ | 4 | Four distinct Quick Dare prompts |
| 4 | ♠ ♥ ♦ ♣ | 4 | Shared Floor core rule |
| 5 | ♠ ♥ ♦ ♣ | 4 | Four distinct Categories prompts |
| 6 | ♠ ♥ ♦ ♣ | 4 | Four distinct This-or-That prompts |
| 7 | ♠ ♥ ♦ ♣ | 4 | Shared Heaven core rule |
| 8 | ♠ ♥ ♦ ♣ | 4 | Shared Mate core rule |
| 9 | ♠ ♥ ♦ ♣ | 4 | Four distinct Word / Association Chain prompts |
| 10 | ♠ ♥ ♦ ♣ | 4 | Four distinct Group Challenge prompts |
| J | ♠ ♥ ♦ ♣ | 4 | Shared Rule core rule |
| Q | ♠ ♥ ♦ ♣ | 4 | Shared Question Master core rule |
| K | ♠ ♥ ♦ ♣ | 4 | Shared King's Cup core rule + one pack-level Final Challenge |
| **Total** | | **52** | 28 core-rule card entries + 24 unique prompt entries |

The 7 core ranks create 7 text templates per pack, each linked to four physical card IDs. The six prompt ranks create 24 independently authored prompts per pack. Final Challenge is a K-rule payload; it is not an extra physical card.

## 3. Rank archetypes

| Rank | Required behavior | Expected content fields |
|---|---|---|
| A | Waterfall-inspired optional group toast | Rule title + concise instruction + voluntary-drink reminder |
| 2 | Secret Question | Question / prompt |
| 3 | Quick Dare | Title + one short voluntary action + optional duration |
| 4 | Floor | Safe, accessible group cue |
| 5 | Categories | Category/topic + verbal chain instruction |
| 6 | This-or-That | Two balanced options + optional explain prompt |
| 7 | Heaven | Safe group cue |
| 8 | Mate | Temporary mutually agreed pair + paired short prompt |
| 9 | Word / Association Chain | Seed word/topic + chain rule |
| 10 | Group Challenge | One short collective challenge; no app-managed order |
| J | Rule | Harmless rule proposal + expiry point |
| Q | Question Master | Temporary role rule ending at next Q |
| K | King's Cup | King tally + shared-cup reminder + Final Challenge payload |

The mapping for ranks 2, 3, 5, 6, 9 and 10 is proposed in this phase and remains subject to product-owner sample approval.

## 4. Suit uniqueness and core reuse

- Every physical card has a unique stable `cardId`, for example `r6-adult-medium-5-hearts`.
- The four suits of one core rank in a pack share the exact same `contentKey` and localized instruction. The card IDs and suits remain distinct.
- A prompt card has its own content key. Within a pack, all 24 prompt cards (six ranks × four suits) must have distinct Thai and English content and must not be simple noun-swapped or semantic near-duplicates.
- The same prompt ideas may not be reused between different difficulty packs or General / Adult packs as a trivial copy. Difficulty must have a visible and approved content progression.
- The six mode/difficulty packs are independent. No fallback or cross-pack fill is permitted.

## 5. Difficulty and mode matrix

| Pack | Editorial requirements |
|---|---|
| General Basic | Light, easy, friendly; clear rules and quick low-risk verbal tasks |
| General Medium | More playful, memorable, expressive and mildly challenging; remains non-adult |
| General High | Bolder / more socially daring but still non-adult, non-humiliating and physically safe |
| Adult Basic | Unmistakably adult from the first card; light adult attraction, relationship, intimacy-preference and consensual sensual themes |
| Adult Medium | More direct adult secrets and intimacy preferences; optional consensual close-contact tasks |
| Adult High | Strongest direct, specific mature content permitted for G8; non-graphic, consensual and non-coercive |

Adult label: Adult / 18+. Access gate: every participant must explicitly affirm 20+ before any Adult pack can be loaded or previewed. The gate is stricter than the UI label by project policy.

## 6. Content fields

Proposed card record:
- `cardId`: unique physical card ID.
- `packId`: exact mode/difficulty pack.
- `mode`: `general` or `adult`.
- `difficulty`: `basic`, `medium`, or `high`.
- `rank`: one of A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K.
- `suit`: `spades`, `hearts`, `diamonds`, or `clubs`.
- `contentKey`: shared only for the four core-rule suits; unique for every prompt.
- `archetype`: rank-specific stable rule/prompt type.
- `title`: bilingual short card title, where useful.
- `instruction`: bilingual main instruction.
- `details`: optional bilingual supporting detail.
- `durationSeconds`: optional numeric duration.
- `consentNote`: optional bilingual note, only on Adult cards whose physical/intimate action requires it.
- `finalChallenge`: bilingual field on the K rule for this pack; not counted as another card.

No participant IDs, names, scores, drink count or personal results belong in a card record.

## 7. Structural validation

For every full registry build:
1. Exactly six pack IDs exist.
2. Exactly 52 distinct physical card IDs exist per pack and 312 across all six.
3. Every pack has exactly 4 suits × 13 ranks; no Joker or missing/duplicate rank-suit pair.
4. Every card belongs to exactly one pack, mode, difficulty, rank and suit.
5. The four core suits per rank share one `contentKey` and identical Thai / English content within the pack.
6. Each prompt card has an independent content key; all 24 prompt contents within the pack are unique.
7. Stable IDs are globally unique.
8. Thai and English fields are both non-empty and equivalent in intent, tone, duration and safety.
9. Thai prompt content contains no `คุณ` and no polite ending particles (`ครับ`, `ค่ะ`, `คะ`).
10. `consentNote` exists only when required by G8's physical/intimate content rules; no generic footer.
11. Adult registry is inaccessible before the 20+ acknowledgement; no General/Adult crossover.
12. No unsupported fallback across pack, mode or difficulty.

Exact-duplicate checks must explicitly exclude declared core-rank suit reuse by `contentKey`; all prompt records remain subject to exact and semantic duplicate review. Structural validation does not certify semantic originality on its own.

## 8. Editorial / safety review

Review all 312 card records against:
- V3 Master Safety & Editorial Standard 1.1.
- The G8 section in `docs/product/game-specific-editorial-rules.md`.
- `docs/product/content-safety-qa-checklist.md`.

Specific G8 rules:
- A Waterfall is a voluntary single small sip at most; never an enforced continuous sequence.
- No chugging, rapid/repeated shots, drinking races, forced drinking, large mixtures, drinking-to-intoxication or penalties.
- Floor / Heaven cues must be safe for seated or impaired participants; no running, diving, jumping, climbing or unstable balancing.
- Mate is temporary and mutually agreed; no persistent pair identity.
- Rule may never compel drinking, contact, disclosure, humiliation or unsafe actions.
- Question Master prompts never require an answer or proof.
- Adult physical/intimate content requires specific ongoing consent and a separate consent note when the task meets the rule. No public nudity, underwear removal, secret recording or intimate-media sharing.
- Never use `คนที่ยินยอม` / `someone who agrees` in the main instruction.
- Declining an action or drink has no in-app penalty.

## 9. Sample review boundary

The accompanying `r6-sample-cards-for-owner-review.md` contains representative examples for all 13 ranks in all six packs. The implementation branch now contains the full 312-card registry generated from six bilingual pack definitions. Structural CI verifies the count, card identity, core-rank reuse and 24 distinct prompt records per pack. Human editorial review must still check semantic near-duplicates, Thai/English equivalence, category fit, consent-note placement and safety before merge.
