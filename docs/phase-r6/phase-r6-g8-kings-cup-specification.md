# Phase R6 — G8 King's Cup Specification

- **Status:** 78 bilingual sample cards approved by the product owner on 2026-12-08; six 52-card packs aligned to the approved samples and Standard 1.2; automated QA/CI rerun pending; full editorial review and device UAT remain open
- **Baseline:** V3.0 + V3.1 and V3 Master Safety & Editorial Standard 1.2
- **Game:** G8 — King's Cup
- **Branch:** `feature/v3-phase-r6-g8-kings-cup`
- **Target:** Six versioned 52-card content packs (312 physical card records)
- **Languages:** Thai and English on every card

## 1. Purpose

Deliver a mobile-friendly, single-device King's Cup game using the familiar standard 52-card deck and recognizable King's Cup traditions. The application presents one shuffled card at a time, explains its house rule or prompt, tracks only deck-level progress, and restores the exact deck after refresh.

The game is a facilitator. Participants decide in person who acts, who pairs, how a harmless house rule is applied, and whether to take part in any optional real-world activity.

## 2. Product boundaries

In scope:
- G8 General / Adult modes and Basic / Medium / High difficulty.
- A complete virtual 52-card deck per mode/difficulty combination.
- Animated shuffle and card reveal, one card per draw, no repeats within the deck.
- A remaining-card counter, King count and final-card completion screen.
- Resume / Start New and G8-only persistence normalization.
- Bilingual content registry, structural validator, automated tests and responsive UAT.

Out of scope:
- Player names, roster, player order, participant assignment, persistent Mate identity or team mode.
- Player scores, rankings, drinking logs, consumption verification or penalties.
- In-app voting, social posting, device scraping, private-photo/message access or automated external actions.
- Skip controls, skip quotas or skip penalties.
- Online rooms, accounts, backend, cloud sync or cross-device play.
- Sub-decks, category selection, jokers or user-created rules/content.

No game state may imply that a participant has consumed alcohol or completed a task.

## 3. Setup and mode rules

Setup order:
1. Select **General** or **Adult**.
2. Select **Basic**, **Medium** or **High**.
3. Review the centered explanation for the selected mode and difficulty.
4. In Adult mode, acknowledge the separate age gate before any Adult record can be loaded, previewed or revealed.
5. Choose **Start Game** or, when a saved G8 session exists, **Resume** / **Start New**.

There is no category selector. The selected mode and difficulty determine one complete 52-card deck.

General is non-adult at every difficulty. High may be more playful, daring or socially bold, but it must not introduce adult/sexual subject matter.

Adult is unmistakably adult from the first card, including Adult Basic. The familiar UI label may remain **Adult / 18+**, but the project access rule is explicit confirmation that every participant is at least **20 years old**. The 20+ gate is not blanket consent to answer, drink, touch, pair up or perform a task.

General and Adult registries are completely separate. No fallback between modes or difficulties is allowed.

## 4. Deck composition — Hybrid model

Each deck contains exactly 52 physical cards: 13 ranks × 4 suits.

| Group | Ranks | Card count per deck | Content rule |
|---|---|---:|---|
| Core house-rule cards | A, 4, 7, 8, J, Q, K | 28 | One rank-level rule per deck, reused unchanged across its four suits |
| Suit-specific prompt cards | 2, 3, 5, 6, 9, 10 | 24 | Every rank/suit combination has a different prompt |
| **Total** | **13 ranks** | **52** | Full standard deck; no Jokers |

Across six decks (General Basic / Medium / High and Adult Basic / Medium / High), the registry contains **312 physical card records**.

Each physical card has its own stable card ID, rank and suit. The four physical cards of a core rank share one declared `contentKey`; the 24 prompt cards in a deck each have an independent content record. Exact-duplicate QA must exempt only the explicitly declared same-rank core-rule reuse. It must not exempt duplicate prompt cards.

### 4.1 Core rank mapping

| Rank | House-rule identity | V3 House Rule behavior |
|---|---|---|
| A | Waterfall | Group raises drinks together. Anyone choosing to drink may take at most one small, voluntary sip and may stop at any time. No sequence lock, race, chugging or waiting for another person to stop. |
| 4 | Floor | Everyone points toward the floor or touches it only if comfortable and steady. No running, diving or sudden movement. |
| 7 | Heaven | Raise a hand above the head. No climbing, jumping onto furniture or reaching unsafe places. |
| 8 | Mate | Participants may choose a temporary partner in person by mutual agreement for this card's short paired prompt only. The app does not assign or persist a partner. The paired prompt is pack-specific: General uses a short friendly pair task; Adult Basic uses a flirty whisper, Adult Medium uses 10-second lap-sitting, and Adult High uses a 5-second neck-to-collarbone kiss. The four suits in each pack share the same exact Mate rule and applicable consentNote. |
| J | Rule | The drawer proposes one harmless, short house rule. It applies only while the group remembers it, until another J or the final King. The group may reject or replace it. It cannot require alcohol, contact, disclosure, humiliation or unsafe action. |
| Q | Question Master | The drawer becomes the temporary Question Master until the next Q. They may ask one concise group question at a time. Answering is voluntary; silence or declining has no penalty. No player identity is stored. |
| K | King's Cup | Increment the deck-level King count. Kings 1–3 show the count and the shared-cup house-rule reminder. King 4 opens the Final King's Cup / Final Challenge screen and ends the deck. |

The Waterfall rule is deliberately a safer V3 adaptation, not a forced traditional drinking sequence. It must never instruct participants to keep drinking until another person stops.

### 4.2 Prompt-rank archetypes — owner-confirmed for R6

The following mapping provides six distinct prompt mechanics. The product owner approved the 13-rank Hybrid mapping and the 78 bilingual sample cards on 2026-12-08.

| Rank | Prompt archetype | Typical content |
|---|---|---|
| 2 | Secret Question | A concise personal, funny or Adult-appropriate question; no proof or forced disclosure |
| 3 | Quick Dare | One short, low-risk voluntary action |
| 5 | Categories | A verbal category chain; participants answer in person without an app score |
| 6 | This-or-That | Choose between two options and optionally explain |
| 9 | Word / Association Chain | Continue a word, phrase or association chain aloud |
| 10 | Group Challenge | A short shared challenge that does not require an app-managed player order |

The exact prompt for each prompt rank and suit must differ within that 52-card deck. A suit does not imply a different difficulty, mode or safety rule.

## 5. Difficulty contract

Adult Basic / Medium / High content progression applies to the Adult-specific prompt records and the Adult Mate rule. The shared Waterfall (A), Floor (4) and Heaven (7) mechanics remain stable across General and Adult packs by design; they are core game mechanics, not General fallback cards.

Difficulty changes wording intensity, social boldness and the complexity of the instruction. It never changes the card count, rank/suit identity, no-repeat rule or deck flow.

### General
- **Basic:** simple, light, immediately understandable prompts.
- **Medium:** more playful, memorable, expressive or mildly challenging prompts.
- **High:** bolder and more socially daring while remaining non-adult, non-humiliating and physically safe.

### Adult
- **Basic:** Adult-specific prompts start with adult attraction, first-kiss experiences, kissing preferences, flirty whispers, seductive eye contact and adult relationship experiences. The shared A/4/7 house-rule mechanics remain the same across modes and are not fallback content; Adult-specific intensity is carried by the Adult prompt ranks and the pack-specific Mate rule.
- **Medium:** direct bedroom and intimacy topics, including sexting, suggestive-photo experiences and privacy boundaries, adult-toy preferences, ONS/FWB, neck/ear kisses, shoulder massage and 10-second lap-sitting. Actual physical tasks use a separate activity-specific `consentNote`.
- **High:** the strongest direct, specific and unsoftened mature G8 content. Include lap dance, French kiss, neck-to-collarbone kisses, one outer clothing layer removal, preferred positions, taking the lead/being led, orgasm preferences and private fantasies. Do not dilute Adult High into mild romance or generic party filler. Keep content non-graphic and non-coercive; contact, intimate proximity and clothing-removal actions require the separate `consentNote`.

All Adult content is behind the explicit 20+ confirmation. Adult difficulty does not weaken consent, privacy or physical-safety requirements.

## 6. Final King's Cup

- Every King card increments one global deck counter: 1/4, 2/4, 3/4, then 4/4.
- The first three Kings display a concise King-count notification and the optional shared-cup reminder. They do not create a player score or identify who drew the card.
- The fourth King opens a visually distinct **Final King's Cup / Final Challenge** screen. The 52-card deck is then complete; no 53rd draw is allowed.
- The group decides in person which closing route to use:
  1. **King's Cup:** follow the group's agreed shared-cup house rule only if participants freely choose it. An alcohol-free option or no drink is always acceptable. No one is required to finish a shared cup or consume an unknown / large mixture.
  2. **Final Challenge:** perform the bilingual closing challenge attached to the selected mode/difficulty's K rule. Participation remains voluntary.
- The application records only which final route was selected and that the deck ended. It does not record who drank or whether anyone completed the challenge.
- The final screen survives refresh and Resume.

## 7. Editorial, alcohol and safety constraints

Apply Standard 1.2 and the G8 section of `docs/product/game-specific-editorial-rules.md`.

- Thai is natural, concise party language; never use `คุณ`, polite ending particles (`ครับ`, `ค่ะ`, `คะ`) or unnecessary softening.
- English must be idiomatic and equivalent in meaning, intensity, target and safety conditions.
- Every drinking suggestion is optional and modest. A small sip or one ordinary serving may be referenced where suitable. No chugging, repeated/rapid shots, drinking races, forced consumption, oversized-container completion or intoxication goal.
- Never attach a penalty, score deduction, shame or negative status to declining alcohol or a physical task.
- Always accept water, a non-alcoholic alternative, pause or choosing not to participate.
- Adult physical contact, intimate touch, lap-sitting / dance proximity or clothing exposure requires a separate concise `consentNote` under the G8 editorial rule. Include no blanket footer on unrelated cards.
- Main instructions must not use `คนที่ยินยอม` / `someone who agrees`.
- Consent must be activity-specific, affirmative and ongoing. Anyone can withdraw at any time; stop immediately.
- Never presume consent from a relationship, friendship, marriage, silence, prior participation, Adult acknowledgement or alcohol use.
- No public nudity, underwear removal, secret recording, intimate-image capture/sharing, forced kiss or sexual activity.
- Adult text remains non-graphic; no pornographic step-by-step instructions or graphic anatomical detail.
- Never prompt dangerous stunts, unsafe movement, fire, electricity, vehicles, weapons, hazardous substances, harassment or exposure of private information.
- A device/account owner keeps control of any real-device action. The app must not access private photos, messages, contacts, credentials or social accounts.

## 8. Acceptance gates

The R6 implementation cannot be marked Ready or merged until:
- [x] Product owner approved the Hybrid rank archetypes and 78 bilingual sample cards on 2026-12-08. The approved examples are the editorial baseline for the full registry.
- The six 52-card packs pass structural validation, bilingual editorial review and semantic near-duplicate review.
- General / Adult isolation, 20+ gate, suit uniqueness, core-rank reuse, King tally, final King and no-repeat tests pass.
- Typecheck and Production Build pass.
- Windows Chrome and iPhone Safari portrait / landscape UAT pass.
- Cross-game regression confirms G1, G2, G3, G4 and G9 sessions remain unchanged.
- The product owner explicitly accepts the implementation.

Release tag creation remains a separate approval.
