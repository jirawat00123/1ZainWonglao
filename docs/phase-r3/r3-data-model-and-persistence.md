# Phase R3 — Data Model & Persistence Contract

- Baseline: V3.0 / V3.1
- Scope: G2 and G3 only
- Status: Updated to match the G2/G3 implementation on the R3 feature branch

## 1. Content record

Use a shared typed content model for G2 and G3, while keeping game-specific prompt text and UI separate.

Conceptual contract:

```ts
type ContentMode = "general" | "adult";
type R3Difficulty = "basic" | "medium" | "high";

interface R3ContentRecord {
  id: string;
  gameId: "never-have-i-ever" | "most-likely-to";
  mode: ContentMode;
  difficulty: R3Difficulty;
  category: string;
  text: {
    th: string;
    en: string;
  };
}

interface GameSessionState {
  gameId: string;
  contentPackVersion?: number; // used for G2/G3 prompt-pack compatibility
  // existing per-game state fields...
}
```

The actual implementation may align names with existing V3 types, but must retain these semantic dimensions. Each game has a separate category catalog for General and Adult; category IDs must be valid only in their own mode. Content IDs are globally unique and stable.

## 2. Game state

Reuse the existing `GameSessionState` fields where possible:
- `gameId`
- `difficulty`
- `selectedCategories`
- `currentContentId`
- `currentContentSnapshot`
- `usedContentIds`
- `cycleNumber`
- `firstEntryAcknowledged`
- `acknowledgedDifficulty`
- timestamps

Add a persisted content mode for G2/G3, with General as the default for new sessions. Persist the adult 20+ acknowledgement as a distinct flag / timestamp in the relevant game state. It must not be conflated with ordinary rules acknowledgement or treated as per-prompt consent.

Keep the interaction union discriminated by the existing game ID:

### G2 interaction

Conceptual fields:
- `kind: "never-have-i-ever"`
- `phase: "ready" | "transitioning" | "displayed"`
- current card transition timestamp / sequence where needed
- selected mode may live in the common game state, but must be restored with the interaction

The exact prompt ID and bilingual snapshot remain on `GameSessionState`. A tap never changes the selected prompt until the next draw has been successfully selected and persisted.

### G3 interaction

Conceptual fields:
- `kind: "most-likely-to"`
- `phase: "idle" | "entering" | "reading" | "countdown" | "point"`
- `countdownValue: 3 | 2 | 1 | null`
- `phaseStartedAt: string | null` (ISO timestamp)
- `promptStartedAt: string | null` (ISO timestamp for the persisted prompt / lifecycle)

Persist the timestamp, not just a React interval counter. Calculate elapsed time after refresh/resume. Never persist vote targets, names, counts or result identity because the app does not collect those values.

## 3. Pool and no-repeat service

Pool dimensions:
- General: `gameId + general + difficulty + selectedCategories[]`
- Adult: `gameId + adult + difficulty + all Adult category IDs for that game` for General.

For Adult, the selected pool is `gameId + adult + difficulty + all Adult categories`; the caller must not pass General categories or use General records.

Selection:
1. Require an exact game ID, mode and difficulty match. For General, union only the selected General categories. For Adult, union every Adult category for that game and difficulty.
2. Filter out IDs in that game's `usedContentIds`.
3. Select one eligible record using unbiased randomness where available.
4. Persist the selected ID, content snapshot and updated used list before exposing the result.
5. When the eligible list is empty, show explicit exhaustion choices. Reset only that game's `usedContentIds` and increment only that game's cycle when the owner chooses a new cycle.

Important:
- Used IDs are maintained per game within the current Party Session, not per selected category.
- Changing a category selection does not make previously used records eligible again.
- G2 history does not consume G3 content and vice versa.
- A change of mode/difficulty/categories while a game is running requires Start New; do not mutate the active run's pool underneath its current prompt.
- New Party Session resets all game histories under the existing V3 behavior.

## 4. Age-gate and configuration persistence

- General is selected by default.
- Adult mode cannot start until the 20+ self-confirmation modal is accepted.
- Keep age acknowledgement separate from `firstEntryAcknowledged` and `acknowledgedDifficulty`.
- Do not persist names, identity proof, birth dates or participant lists. Only persist that the mode warning was acknowledged for the current game configuration / Party Session as required for Resume. The adult records are bundled in the application registry; they are not sampled or shown by the UI until acknowledgement.
- Switching to General removes adult content from the eligible pool immediately.
- Adult content must never be used as a fallback when General is empty, or vice versa.
- G2/G3 Adult Setup hides General category selectors and shows “โหมด 18+ สุ่มรวมทุกหมวดสุดแซ่บ”.

## 5. Timer and animation correctness

For G3:
- Entry animation completion establishes the start of the 5,000 ms reading window.
- Reading completion establishes the 3,000 ms countdown window.
- Countdown digits correspond to elapsed time: 3, 2, 1, each one second.
- The POINT phase has no timeout.
- Persist phase transitions and timestamps. Avoid duplicate timer sources.
- On Resume, reconcile expired timed phases immediately and persist the corrected phase. Do not re-select the prompt.

For G2:
- Persist prompt selection before or atomically with the reveal transition.
- On refresh during transition, restore the same prompt and complete or shorten the visual transition.
- Do not draw a new prompt simply because a component remounted.

## 6. Schema compatibility and migration

- The V3 model stores G2/G3 mode, complete interaction phases, adult acknowledgement, and an optional contentPackVersion. The current prompt registry version is 2.
- Extend the V3 types and add a defensive migration/defaulting path for existing Party Sessions created before R3.
- Do not discard G1, G4, G8 or G9 state. G7 Reaction Test is hidden from the active catalogue but its legacy session type remains readable.
- Preserve Party Session schema compatibility and avoid a broad destructive database reset.
- `GameSessionState.contentPackVersion` identifies the G2/G3 registry version. When a stored G2/G3 state does not match the current content-pack version, clear only that game's stale prompt snapshot and used-content history, return it to Setup, and preserve that game's mode, difficulty, General category selection and adult acknowledgement. Do not reset other game state.
- Add tests for old session records with missing new optional fields.
- If a schema version increment is required, document it and test the upgrade path from the currently released V3 shape.
- When a stored G2/G3 state has no current contentPackVersion (or a different version), normalize that game to Setup, clear only its current prompt ID/snapshot and usedContentIds, and reset that game's cycle. Keep its saved difficulty, General category selection, mode and Adult 20+ acknowledgement. Do not clear or rewrite other games' state.
