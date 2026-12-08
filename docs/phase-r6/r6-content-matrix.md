# Phase R6 — G8 Content Matrix & QA Contract

- **Status:** Six 52-card bilingual packs (312 physical records) are registered; 78 bilingual samples were owner-approved on 2026-12-08; the registry is aligned to the approved Adult progression and Standard 1.2; structural/CI rerun, semantic near-duplicate and full bilingual review remain open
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
| 8 | ♠ ♥ ♦ ♣ | 4 | Shared Mate rule within each pack; paired action varies by mode/difficulty and is identical across all four suits |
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
| 8 | Mate | Temporary mutually agreed pair + pack-specific paired prompt; Adult Basic = flirty whisper, Adult Medium = 10-second lap-sit, Adult High = 5-second neck-to-collarbone kiss |
| 9 | Word / Association Chain | Seed word/topic + chain rule |
| 10 | Group Challenge | One short collective challenge; no app-managed order |
| J | Rule | Harmless rule proposal + expiry point |
| Q | Question Master | Temporary role rule ending at next Q |
| K | King's Cup | King tally + shared-cup reminder + Final Challenge payload |

The product owner approved the 13-rank Hybrid mapping and 78 bilingual sample cards on 2026-12-08. The ♠ examples in the sample file are the editorial baseline for the corresponding pack/rank records.

## 4. Suit uniqueness and core reuse

- Core ranks remain shared within the four suits of each pack. A mode/difficulty may define its own pack-level core text, but all four suits of that rank must reuse the same `contentKey`, instruction and `consentNote`.
- G8 Adult Mate (rank 8) is difficulty-specific at pack level: Adult Basic uses a flirty whisper by the partner's ear (no touch); Adult Medium uses 10-second lap-sitting; Adult High uses a neck-to-collarbone kiss. Medium and High require `consentNote` on every suit card because rank 8 is a shared core rule.
- A/4/7 retain the shared Waterfall / Floor / Heaven mechanics; their presence in an Adult deck is not cross-mode content fallback.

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
| Adult Basic | Adult-specific prompts start with first-kiss experiences, adult attraction, kissing preferences, cheek/forehead kisses, flirty whispers and seductive eye contact; no General-style prompt fallback |
| Adult Medium | Direct bedroom topics: neck/ear kisses, shoulder massage, lap-sitting, sexting, suggestive-photo boundaries, adult toys, ONS/FWB and adult relationship preferences |
| Adult High | Strongest direct and unsoftened mature content: lap dance, French kiss, neck-to-collarbone kisses, one outer clothing layer removal, preferred positions, orgasm preferences and private fantasies; non-graphic and non-coercive |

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
- V3 Master Safety & Editorial Standard 1.2.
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
