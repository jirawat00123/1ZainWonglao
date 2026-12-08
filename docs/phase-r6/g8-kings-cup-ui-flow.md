# G8 King's Cup — UI / Interaction Flow

- **Phase:** R6
- **Status:** Draft for owner review
- **Device model:** One shared device; people coordinate turns in person
- **Layout targets:** Windows Chrome and iPhone Safari, portrait and landscape

## 1. Home and setup entry

Selecting the G8 King's Cup tile opens its setup route.

When a saved G8 game exists, present:
- **Resume game** — restore the same mode, difficulty, shuffled order, drawn history, current card, King count and final-screen state.
- **Start a new game** — confirm, then reset only G8.

When no saved game exists, go directly to setup.

## 2. Setup screen

Order:
1. Mode: General / Adult.
2. Difficulty: Basic / Medium / High.
3. Centered rules explanation for the exact selection.
4. In Adult mode, a separate blocking 20+ acknowledgement.
5. Start Game.

There is no category selector and no player-count/name field.

The selected mode/difficulty determines one complete 52-card pack. The screen must state:
- Full deck: 52 cards.
- One card per draw, no repeats within this deck.
- Aces, 4, 7, 8, J, Q and K follow the published G8 core mappings.
- Adult content is hidden until every participant is confirmed 20+ by the device-level acknowledgement.

## 3. Playing screen

Persistent elements:
- Mode and difficulty label.
- Current playing card, with rank and suit clearly visible.
- One prominent **Draw Card** control.
- Remaining-card counter in the format **51/52 remaining** immediately after the first draw; show remaining first and keep the denominator fixed at 52.
- King count (0/4 through 4/4).
- Optional help/rules control that can be opened without drawing.
- Shared SFX / Haptics follow app settings.

Card draw:
1. Disable Draw Card immediately on activation.
2. Play a short shuffle animation / sound profile.
3. Select exactly the next ID from the persisted shuffled `deckOrder`.
4. Flip/reveal one card with rank and suit.
5. Show the matching Thai or English text without changing the selected card when language changes.
6. Persist the drawn ID, current snapshot, King count and phase before or consistently with the reveal transition.
7. Re-enable Draw Card only after the reveal completes.

Rapid repeated taps must never consume additional cards.

## 4. Card presentation

### Core-rule cards
Display:
- Rank and suit.
- Short rule title (Waterfall, Floor, Heaven, Mate, Rule, Question Master or King's Cup).
- One direct main instruction.
- Separate `consentNote` only where the G8 content policy requires it.

The four suits of a core rank use the same rule text and `contentKey`, but the card frame still identifies the exact physical suit/card.

### Prompt cards (2, 3, 5, 6, 9, 10)
Display:
- Rank and suit.
- Optional short archetype title.
- One prompt / task / category / chain instruction.
- Optional duration only when it materially improves clarity.
- A separate consent note only for applicable Adult physical/intimate actions.

Do not display another game's prompt or a fallback from a different mode/difficulty.

## 5. Special card behaviors

### A — Waterfall
Show a short group cue. Any drink remains optional and modest; a person may stop at any time. Do not show a forced sequence, timer, drinking race or completion indicator.

### 4 — Floor
Show an accessible "point to the floor or touch it if comfortable" instruction. Never animate a command to run, dive or jump.

### 7 — Heaven
Show a clear hand-raise cue. No unsafe reaching or climbing.

### 8 — Mate
The participants choose a temporary pair in person by mutual agreement. The app does not select, name or remember a partner. The paired prompt ends with this card.

### J — Rule
Show a concise instruction to propose one harmless short-lived house rule. The group may accept/reject it. The app does not enforce or record custom house-rule text.

### Q — Question Master
The person who drew Q is the temporary Question Master until a new Q appears. The role is coordinated in person; no identity is recorded. Participants may answer or decline without a penalty.

### K — King's Cup
- King 1–3: show a non-blocking or easily dismissed notification such as **King 2/4**. Keep the counter visible on the playing screen.
- King 4: do not return to ordinary draw. Open the Final King's Cup / Final Challenge screen.

## 6. Final King's Cup / Final Challenge screen

The screen must include:
- Title: **Final King's Cup / Final Challenge**.
- State: **4/4 Kings — Deck complete**.
- A short explanation that the group decides in person.
- Two clear routes:
  - **King's Cup** — an optional shared-cup house rule. Alcohol-free drink or no drink is acceptable; no one is required to finish a cup or unknown/large mixture.
  - **Final Challenge** — reveal the localized closing challenge attached to the K rule for this mode/difficulty.
- **End Deck / Back to Games** action after the group finishes or declines the closing activity.

The final choice is not a player vote and must not collect individual answers. If a final route is selected, store only its route ID and the ended state. A group may end without either activity.

## 7. Exhaustion and end state

The fourth King ends the deck even if one or more non-King cards remain undrawn. This is the intended King's Cup end condition; the remaining counter must explain that the deck ended by Final King rather than falsely implying all 52 were drawn.

If all 52 cards are exhausted without a fourth King (a defensive/inconsistent state), display a clear deck-complete message. Never silently reshuffle. Offer a new deck only through an explicit Start New action.

## 8. Responsive, accessibility and motion

- Desktop: centered card with generous margins; controls remain close to the card.
- Mobile portrait: keep the card, counter and Draw Card control visible without the Music Player covering the primary action.
- Mobile landscape: compact the header and card while preserving legible text and tap targets.
- Respect reduced-motion preferences; provide a short fade/reveal fallback.
- Do not rely on animation alone to communicate rank, suit or card result.
- Prevent double draws during animation, tab backgrounding, app resume or reduced-motion transitions.
- Card content and current state must remain readable after language changes.
- The card face must fit long Thai and English text without clipping. Scroll the content area if needed while keeping the draw action available.
