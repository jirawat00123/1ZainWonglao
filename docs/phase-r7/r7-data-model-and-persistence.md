# Phase R7 — G9 Data Model & Persistence

- **Database:** existing V3 IndexedDB `1zw-v3-party-data`
- **Session:** existing `PartySessionV3.games["deep-talk-couples"]`
- **Content pack:** `R7_CONTENT_PACK_VERSION = 1` (proposed)
- **Status:** implementation contract

## 1. Content record

```ts
type R7Mode = "general" | "adult";
type R7Context = "couples" | "dating" | "friends" | "friend-group" | "open-to-all";
type R7Depth = "getting-to-know-you" | "reflective" | "deep" | "intimate";

interface R7DeepTalkRecord {
  id: string;
  gameId: "deep-talk-couples";
  mode: R7Mode;
  difficulty: "basic" | "medium" | "high";
  categoryId: string;
  depth: R7Depth;
  contexts: R7Context[];
  text: { th: string; en: string };
  requiresAdultConfirmation: boolean;
}
```

The record uses one exact mode, difficulty, category and depth. Context is an explicit allow-list. No wildcard context is inferred by the engine.

## 2. Interaction state

Extend the existing G9 interaction rather than create a new GameId:

```ts
interface DeepTalkInteraction {
  kind: "deep-talk-couples";
  mode: "general" | "adult";
  context: R7Context;
  depth: R7Depth;
  revealState: "hidden" | "revealed";
  adult18PlusAcknowledged: boolean;
}
```

Use the existing GameSessionState fields for:
- `difficulty`
- `selectedCategories`
- `currentContentId`
- `currentContentSnapshot`
- `usedContentIds`
- `cycleNumber`
- `firstEntryAcknowledged` / `acknowledgedDifficulty`
- `adultModeAcknowledged` (20+ gate)
- `contentPackVersion`

Do not duplicate these values in another store or localStorage.

## 3. Eligibility

A record is eligible only when all filters match exactly:
- `gameId === "deep-talk-couples"`
- exact selected mode
- exact selected difficulty
- exact selected context is included in the record's `contexts`
- exact selected depth
- record category is included in `selectedCategories`

The engine excludes all `usedContentIds` from the active G9 cycle. It never falls back to General, Adult, another difficulty, another depth or another context.

The UI must block Adult selection until `adultModeAcknowledged === true`. If any selected category is `g9-adult-18-plus`, the UI must also require `adult18PlusAcknowledged === true` before any 18+ record is loaded or revealed.

## 4. Persistence contract

Persist:
- all setup dimensions;
- age and 18+ acknowledgements;
- current prompt ID and full bilingual text snapshot;
- used content IDs;
- cycle number;
- reveal state and timestamps needed for deterministic Resume.

Language switching changes only which field of the current snapshot is displayed. It does not draw a new prompt or change history.

## 5. Version migration

- Normalize only `deep-talk-couples`.
- When the saved G9 pack version differs from R7 version 1, clear G9 current prompt, snapshot and used IDs; reset cycle number and G9 acknowledgement state; return G9 to Setup.
- Preserve the selected context / difficulty / depth / categories only if each remains valid in the new catalog.
- Preserve every other game state and the Party Session ID.
- Keep legacy V2 database content untouched.

## 6. Engine API

The initial implementation should provide pure functions:
- `getR7EligibleRecords(configuration)`
- `drawR7NextRecord(configuration, usedIds, random?)`
- `isR7RecordValid(record)`
- `validateR7Content(records)`

Draw outcomes should distinguish `drawn` from `exhausted`; no silent reset is permitted.
