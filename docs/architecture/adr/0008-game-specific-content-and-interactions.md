# ADR 0008: Game-specific content packs and interaction contracts for V3

- **Status:** Proposed architecture for Product Scope V3.0; Phase R0 review
- **Date:** 2026-12-03
- **Supersedes:** V2 content selection and interaction assumptions where they conflict with the V3 product requirements

## Context

V2 content records already store stable IDs and Thai/English text, and the runtime selects content from category packs. However, the current runtime automatically starts a new cycle when a pool is exhausted and the current G1 interaction selects a player/team. V3 requires game-specific content types, explicit exhaustion handling, no in-app participant identities, and distinct interaction patterns for seven active games.

## Decision

### 1. Versioned content packs

Ship content as repository-owned, versioned JSON-compatible TypeScript data. There is no content admin dashboard or user-created content editor in V3.

Common fields:

```ts
interface LocalizedText {
  th: string;
  en: string;
}

interface BaseContentItem {
  id: string;
  gameId: string;
  difficulty: "basic" | "medium" | "high";
  text: LocalizedText;
  categoryId?: string;
  tags?: string[];
  requiresAdultConfirmation?: boolean;
}
```

Each game extends this contract with its own structure:
- G1: wheel label + full command text + target type (individual only).
- G2/G3: statement/prompt text.
- G4: prompt type (truth/dare) + optional detail/explanation.
- G7: generated signal configuration and timing profile, not a prose question.
- G8: card identity + localized rule/instruction for each difficulty.
- G9: conversation prompt + supported context tags + depth track.

### 2. Difficulty pools

- Each content-driven game has separately authored Basic, Medium, and High items.
- The chosen difficulty selects its own eligible pool. Do not silently mix lower-difficulty items into a higher-difficulty pool unless a future product decision explicitly asks for that behavior.
- Every content item includes both Thai and English text.
- Changing interface language only switches the localized text field of the current content item; it does not trigger a new random selection.
- Difficulty is stored per game session.
- The content quantity target is defined in Master Requirements V3.0.

### 3. Categories

- Each applicable game has its own category registry and localized category labels.
- Multiple selected categories are unioned into one random pool.
- Category selection is not exposed for G1, G7, or G8 in the approved V3 interaction model.
- G2/G3/G4/G9 use the proposed game-specific category sets in Master Requirements V3.0.
- A category is not shown as selectable until its game pack has eligible content for the selected difficulty.
- 18+ is a separate category, never a difficulty.
- Before revealing 18+ content, show an adult-content warning and require an explicit confirmation for that category in the current game setup.

### 4. No-repeat and exhausted-pool contract

For each game:
1. Build the eligible pool from the selected difficulty, selected categories (if applicable), and selected G4 prompt mode.
2. Exclude all content IDs already used in the current game cycle.
3. Randomly choose from the remaining items.
4. Persist the selected item, its localized text snapshot, and its ID before presenting it.
5. Mark the item as used exactly once.
6. If the remaining pool is empty, do not automatically select from used content. Show an explicit dialog with **Start this game’s content cycle again** and **Exit game**.
7. Reset only that game’s used IDs when the user chooses to start a new cycle.

G4 keeps separate Truth and Dare sub-pools within the G4 game state, so a Truth selection does not consume an entry from the Dare pool.

### 5. Game interaction contracts

#### G1 Random Wheel

- Segment count equals the number of remaining eligible command items in the selected difficulty pool.
- Build the wheel from unused individual-target outcomes only.
- Use concise wheel labels and retain full localized text for the result display.
- The wheel center is the spin control.
- Use a fast-to-slow easing curve, segment tick feedback, stop sound, and a clear result state.
- A result item is consumed once at the end of a successful spin. Persist the selected item and wheel state before result presentation so refresh cannot roll a different result.
- If the pool is exhausted, invoke the common exhausted-pool dialog.

#### G2 Never Have I Ever

- Display one bilingual statement on a card.
- Card tap advances to the next unused G2 statement.
- No response state or participant identity is recorded.
- Persist the current card before revealing it.

#### G3 Most Likely To

- Play a prompt-entry animation.
- Reveal the prompt and wait for a three-second lead-in.
- Run a visible 3–2–1 countdown.
- Do not collect votes or names.
- Enable the next-prompt interaction after the countdown finishes.
- Persist the phase/timing state; after an interrupted reload, resume in a deterministic display state without replaying an unintended new prompt.

#### G4 Truth or Dare

- Before starting, choose Truth Only, Dare Only, or Random Mix.
- Select from the eligible selected type and category pool.
- Show the prompt and supporting detail together.
- Use a distinct reveal animation and audio treatment.
- Maintain independent no-repeat history for Truth and Dare.
- Real social account actions are never triggered by the app; use simulation by default or require explicit account-owner consent.

#### G7 Reaction Test

- Use browser Pointer Events to track multiple simultaneous touch contacts on supported devices.
- Record pointer ID, initial position, last-known position, and release timestamp for each active contact.
- Prevent browser gestures from interfering with the touch game while the round is active using an appropriately scoped touch-action setting.
- Wait for all participants to place a finger, then present a randomized visual/audio start signal after a randomized delay.
- The slowest valid release is the active pointer with the latest release timestamp after the signal.
- Highlight the last-known position of that pointer. Do not attach a name or player ID.
- A pointer released before the signal is a false start; the G7-specific specification must define whether the round is restarted or the early release is shown as a false-start marker.
- Handle pointercancel, lost pointer capture, app backgrounding, orientation changes, accidental screen gestures, and simultaneous/tied releases explicitly.
- A reload cannot preserve active physical contacts. Restore to a pre-signal retry boundary rather than treating lost pointer contacts as valid releases.
- Mouse-only desktop operation cannot support multiple simultaneous participants; show a device-compatibility explanation or a clearly labeled single-pointer preview.

#### G8 King’s Cup

- Use a standard 52-card deck with no Jokers.
- Store the shuffled deck order/seed and drawn card IDs in the G8 game state.
- Draw/flip interactions must be deterministic after persistence.
- Each of the 52 card identities appears once per deck.
- Store one rule variant per difficulty for every card identity.
- The selected house-rule mapping must be included in the G8 implementation specification before content is authored. King's Cup has multiple commonly used house-rule variants, so the application must call its own mapping the V3 house rules.
- On the final card, show the exhausted-deck dialog with **Start a new deck** or **Exit game**.

#### G9 Deep Talk

- Choose a conversation context (couples, dating/crush, friends, friend group, or open-to-all) before the first prompt.
- Use the G9 categories and depth progression in Master Requirements V3.0.
- Every prompt is open for everyone present to answer.
- Persist the current prompt, context, categories, and depth track.
- Do not include social-media exposure or ex-partner provocation in this game.

### 6. Quantity and data validation

- Use the minimum content quantities in Master Requirements V3.0.
- Add a content validation script/test to detect duplicate IDs, missing Thai/English text, invalid difficulty values, missing required G4 prompt types, category references that do not exist, and insufficient per-game/per-difficulty counts.
- For G8, validate 52 unique card identities and one localized instruction per difficulty per card.
- For G7, validate at least 50 distinct signal configurations per difficulty or an algorithmic generator whose possible configuration count and distribution are documented and testable.
- Do not expose categories or 18+ options whose eligible pack is empty.

## Consequences

- Game-specific content structures are explicit and strongly typed.
- Game interactions can be developed independently while sharing session persistence and no-repeat helpers.
- Exhausted content becomes a deliberate user decision instead of a silent repeat.
- Content authoring and validation become release acceptance requirements.
