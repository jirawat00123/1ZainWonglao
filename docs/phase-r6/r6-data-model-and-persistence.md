# Phase R6 — G8 Data Model & Persistence Contract

- **Status:** Draft for implementation planning
- **Existing base:** V3 Party Session / IndexedDB; additive G8-only extension preferred
- **Game ID:** `kings-cup`

## 1. Existing repository baseline

At the current `main`:
- `src/v3/model.ts` already reserves `GameInteractionState` variant `kind: "kings-cup"`.
- The current minimal shape is `deckOrder: string[]`, `drawnCardIds: string[]`, `currentCardId: string | null`, and `phase: "deck-ready" | "card-revealed"`.
- `createDefaultInteraction("kings-cup")` returns the empty deck-ready shape.
- G8 is in `ACTIVE_GAME_IDS`, but the current generic component list does not yet include a dedicated King's Cup gameplay component.
- The V3 session already contains shared game fields such as difficulty, status, content snapshots, cycle number, first-entry acknowledgement and Adult 20+ acknowledgement.

R6 should extend the existing G8 variant and repository normalizer. Do not rewrite the V3 Party Session, create another database or affect unrelated games.

## 2. Proposed content registry contract

A physical card record has a unique `cardId`, pack metadata, rank, suit and localized content. Core-rank suits intentionally reuse one rank-level `contentKey`; prompt cards use independent content keys.

Conceptual types:

```ts
type R6Mode = "general" | "adult";
type R6Suit = "spades" | "hearts" | "diamonds" | "clubs";
type R6Rank = "A" | "2" | "3" | "4" | "5" | "6" | "7" |
  "8" | "9" | "10" | "J" | "Q" | "K";
type R6Archetype =
  | "waterfall" | "secret-question" | "quick-dare" | "floor"
  | "categories" | "this-or-that" | "heaven" | "mate"
  | "word-chain" | "group-challenge" | "rule"
  | "question-master" | "kings-cup";

interface R6CardRecord {
  cardId: string;
  packId: string;
  mode: R6Mode;
  difficulty: Difficulty;
  rank: R6Rank;
  suit: R6Suit;
  contentKey: string;
  archetype: R6Archetype;
  title?: LocalizedText;
  instruction: LocalizedText;
  details?: LocalizedText;
  durationSeconds?: number;
  consentNote?: LocalizedText;
  finalChallenge?: LocalizedText; // K rule only; not an extra physical card
}
```

Implementation may refine TypeScript property names to fit current conventions, but it must preserve the invariants in the R6 specification and content matrix.

## 3. Proposed persisted G8 interaction

Extend `kind: "kings-cup"` with at least:

- `contentPackVersion`: current G8 content registry version.
- `mode`: `general` or `adult`.
- `difficulty`: `basic`, `medium` or `high` (may reuse the enclosing GameSessionState difficulty, but the active deck must be validated against it).
- `phase`: `deck-ready | shuffling | revealing | card-revealed | final-king | deck-complete`.
- `deckOrder`: all 52 physical card IDs in the exact shuffled order.
- `drawnCardIds`: ordered list of cards already consumed from this deck.
- `currentCardId`: current physical card ID, or null before first draw / after exit.
- `currentCardSnapshot`: complete localized current-card content needed for safe Resume.
- `remainingCount`: derivable from deck order and drawn history; store only if needed and validate against the derived value.
- `kingCount`: 0–4; derive from drawn King IDs during normalization and verify stored value.
- `questionMasterActive`: boolean deck-level effect; false initially and after the next Q clears the prior role / transfers it.
- `finalRoute`: null, `kings-cup` or `final-challenge`.
- `deckCycle`: integer cycle number.
- `shuffleStartedAt` / `revealStartedAt`: optional transition timestamps if animation needs time-based Resume.

No user/participant identity, drink totals, custom rule text, scores, answer history or completion claims may be stored.

The final challenge belongs to the pack's K content record; it is not a 53rd card.

## 4. Deck creation and draw invariants

- Filter exactly one 52-card pack by mode + difficulty.
- Build a physical ID list with 13 ranks × 4 suits; validate exact cardinality and no duplicate rank/suit pair.
- Shuffle all 52 IDs with a reliable unbiased Fisher–Yates shuffle.
- Persist the full shuffled order before enabling Draw Card.
- Draw only the first not-yet-drawn ID in `deckOrder`; do not select a random card independently on every click.
- Add each drawn ID exactly once to ordered `drawnCardIds`.
- A card ID cannot repeat in a deck cycle.
- `remainingCount = 52 - drawnCardIds.length`; display it consistently.
- A, 4, 7, 8, J, Q and K use their prescribed core content.
- When Q is drawn, set / transfer Question Master activity. It ends or transfers when the next Q is drawn; no identity is persisted.
- When K is drawn, increment King count. If count is 1–3, continue the deck. If count is 4, set `phase: "final-king"` and disable further draws.
- The final route selection ends the deck. No 53rd card is drawn.
- Defensive normalization must reject invalid card IDs, duplicate drawn IDs, mismatched packs, impossible counts and illegal phase transitions.

## 5. Persistence and Resume

- Reuse the existing V3 Party Session and IndexedDB store.
- Persist the shuffled order, drawn order, current snapshot, King count, Question Master flag, final-route state and transition phase consistently.
- A refresh during shuffle/reveal must resume the same card and remaining deck; it must not draw another card or replay completed haptics/sounds in a burst.
- Changing display language re-localizes the same card snapshot / ID; it must not consume another card.
- Resume restores the exact mode, difficulty, deck order, remaining count, King count and final screen.
- Start New resets only G8 and creates a newly shuffled deck. G1/G2/G3/G4/G9 state and histories remain unchanged.
- Keep the existing G8 data within the V3 database. An incompatible G8 content-pack update resets only G8 to Setup and clears its stale deck order, current snapshot, draw history, King state and final-route state.
- Do not delete the whole Party Session, re-run the V2 migration, or clear any other game's history.

## 6. Adult acknowledgement

- Adult content must not be read into the playable card view, sampled, preloaded into UI text or used as a fallback before the explicit 20+ acknowledgement.
- A valid Adult game retains its acknowledgement only while the same Adult setup/session remains valid.
- Switching to General clears the Adult acknowledgement.
- Missing/invalid Adult acknowledgement normalizes the selected game back to Setup, clears any Adult current-card snapshot and prevents a reveal.
- Adult acknowledgement does not establish consent for any card activity.

## 7. Content-pack version

Use a dedicated G8 content-pack version. On an incompatible version change, reset only G8's stale deck state. Preserve the selected valid mode/difficulty where safe, but require the Adult age gate again when its validity cannot be established.

## 8. Automated tests required

At minimum:
1. Each of six mode/difficulty packs contains exactly the 52 valid rank/suit pairs.
2. Core-rank suit cards share their declared contentKey and exact localized rule; all prompt cards remain distinct.
3. General and Adult filters cannot cross.
4. Difficulty filter cannot cross.
5. Shuffled deck is a permutation of all 52 IDs.
6. No-repeat draw consumes exactly one next card and rejects double taps / stale concurrent state.
7. Remaining count matches the derived count after every draw.
8. King count is correct for Kings 1–4; the fourth King enters Final and disables further draws.
9. Final route persists / resumes and ends the deck; no 53rd draw.
10. Q Question Master flag activates and transfers / clears at the next Q.
11. Refresh / Resume restores the exact same card and deck order.
12. Content-pack version change resets G8 only.
13. Adult 20+ gate prevents revealing or serializing a playable Adult snapshot before acknowledgement.
14. Unrelated G1/G2/G3/G4/G9 session states remain unchanged.
