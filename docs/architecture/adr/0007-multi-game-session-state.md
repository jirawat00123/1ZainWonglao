# ADR 0007: Multi-game Party Session and per-game resumable state

- **Status:** Proposed architecture for Product Scope V3.0; Phase R0 review
- **Date:** 2026-12-03
- **Supersedes:** The V2 single-current-GameRun and player/team turn-state assumptions in ADR 0002–0004 where they conflict with V3.0
- **Does not delete:** Existing legacy roster and V2 session data during the R0 analysis phase

## Context

The current main branch stores one active `currentGame` in a `PartySession`, along with a score ledger and a shared used-content map. A `GameRun` contains participants, teams, turn order, current player/team turn, and a fixed round amount. This model cannot directly meet V3.0 requirements:

- One Party Session contains multiple games.
- Each game retains its own difficulty, current displayed content, interaction state, and no-repeat history.
- Returning to a game restores exactly what was last displayed.
- The application does not use player or team identities, scoring, ranking, turn order, or Skip.
- Refresh/browser restart must restore the same game state on the same browser profile/device.

## Decision

### 1. Session aggregate

Use a single local active Party Session with a versioned schema and an independent state record per game.

Proposed conceptual shape:

```ts
type GameId =
  | "random-wheel"
  | "never-have-i-ever"
  | "most-likely-to"
  | "truth-or-dare"
  | "reaction-test"
  | "kings-cup"
  | "deep-talk-couples";

interface PartySessionV3 {
  id: string;
  schemaVersion: 3;
  createdAt: string;
  updatedAt: string;
  activeGameId: GameId | null;
  games: Partial<Record<GameId, GameSessionState>>;
}

interface GameSessionState {
  gameId: GameId;
  difficulty: "basic" | "medium" | "high";
  status: "not-started" | "ready" | "playing";
  selectedCategories?: string[];
  currentContentId?: string | null;
  currentContentSnapshot?: LocalizedText | null;
  usedContentIds: string[];
  cycleNumber: number;
  firstEntryAcknowledged: boolean;
  acknowledgedDifficulty?: "basic" | "medium" | "high";
  interaction: GameInteractionState;
  createdAt: string;
  updatedAt: string;
}
```

The exact TypeScript implementation may normalize shared fields into typed subinterfaces, but the persisted contract must preserve this behavior.

### 2. Game-specific interaction state

Use a discriminated union keyed by game ID rather than a generic player-turn object.

- G1: current wheel spin/result, wheel animation phase where safe to resume, and current command snapshot.
- G2: current statement and card/reveal state.
- G3: current prompt, reveal timestamp/phase, three-second lead-in and countdown phase.
- G4: selected mode (Truth, Dare, Random Mix), current prompt type, prompt and reveal state.
- G7: round state, generated signal type, signal start timestamp, and the visible result. Live pointer IDs and active touches are transient browser input and must not be persisted as if they can survive a reload.
- G8: deck order/seed, drawn-card IDs, current card, and card reveal/rule state.
- G9: chosen conversation context, selected categories, depth track, current prompt, and reveal state.

### 3. Navigation and resume

- Store `activeGameId` for the game most recently opened.
- Store every initialized game state under `games[gameId]`.
- Switching games updates `activeGameId` but does not delete or reset other game states.
- Returning to an initialized game restores its current prompt/card/result and controls.
- If a game has not been initialized in this Party Session, show its pre-game setup and rules flow.
- Refresh/browser restart restores the same Party Session and last active game.
- A new Party Session is an explicit action; it creates a new ID and empty `games` map.

### 4. Per-game content history

- Used IDs belong to the corresponding `GameSessionState`, not a global player/category history.
- Where a game has internal sub-pools (e.g. G4 Truth and Dare), history is partitioned by that game's content type.
- Category changes do not make an already-used item eligible again within the same game cycle.
- When no unused eligible item remains, pause the content request and show the explicit exhausted-pool choice.
- Resetting a content cycle clears only that game's history and increments its `cycleNumber`.
- Do not automatically reset the cycle and silently show repeated content.

### 5. Difficulty and settings

- Do not define a global default-difficulty preference.
- When the user selects a game card, open that game's setup screen and show Basic, Medium, and High. Basic is selected initially for a new game.
- Save the selected difficulty only in that game's `GameSessionState`; a change in one game never changes another game's difficulty.
- The user must press Start game before the rules modal appears. A single device acknowledgement starts the game and is saved with that game's state.
- If a game has an in-progress saved state, selecting its card offers Resume game or Start a new game. Resume preserves the existing state; Start a new game resets only the selected game's state/history.
- Changes to difficulty are allowed only before that game starts. The rules modal is required when the selected difficulty changes before starting.
- Game-specific settings (e.g. G4 mode, G9 context, categories) are persisted in that game's state.

### 6. Persistence technology

- Retain local-first persistence; no backend or account service is introduced.
- Keep IndexedDB as the authoritative store for the active Party Session.
- Add a `schemaVersion` to the session payload and a pure migration/normalization function.
- A database object-store version bump is required only if the physical IndexedDB stores/indexes change. A record-shape migration alone can be performed in application code within the existing object store; the implementation must document the chosen version.
- Continue to store language/theme/background-music/sound-effect/haptic preferences in localStorage (or a small preference store) rather than duplicating global preferences in every game state. There is no global difficulty preference.

### 7. Legacy compatibility and migration

- Do not delete the separate V2 player-roster IndexedDB database during R0 or the first V3 migration.
- Stop reading or rendering the player roster in the V3 application flow.
- Preserve the old records untouched initially so rollback and verification remain possible.
- Convert the V2 active session into a V3 session only through a tested, idempotent migration path.
- Map the old active game's saved difficulty and current content snapshot where possible.
- Preserve eligible used-content IDs by game namespace.
- Do not migrate player/team turn order, score ledger, vote records, or player-targeted wheel state into active V3 behavior.
- If old G1 state contains only a selected player/team and no command outcome, initialize G1 V3 at its pre-spin state rather than inventing a command result.
- Keep a backup copy or recoverable snapshot of the legacy session until migration succeeds and the V3 state can be loaded.
- If migration encounters malformed/incomplete old data, keep the legacy record unchanged and offer a safe start-new-session path; never silently overwrite the only copy.

## Consequences

- The session model becomes a container for several independent game states rather than a single game run.
- Game components become smaller and game-specific; generic player/team/turn concepts are no longer required in V3.
- No-repeat behavior becomes explicit and predictable per game.
- The app can resume a game after switching between games or refreshing.
- G7's active touch contacts cannot be restored across a browser reload; its state must resume at a safe pre-signal/retry boundary, with no fabricated touch result.
- V2 data can remain available while V3 migration is validated.
- PR #7's shared score/skip/player-acknowledgement state is not compatible with this ADR and must not be merged as-is.
