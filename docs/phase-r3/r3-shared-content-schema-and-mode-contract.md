# V3 Shared Content Schema & General / Adult Mode Contract

- Project: 1ZainWonglao
- Baseline: V3.1
- Prepared with Phase R3 owner decisions confirmed 2026-12-08
- Immediate implementation scope: G2 Never Have I Ever and G3 Most Likely To
- Future adoption scope: G4 Truth or Dare, G8 King's Cup and G9 Deep Talk
- G1 Random Wheel remains on its accepted R2 implementation and is not modified by this contract.
- G5 Quiz, G6 Charades and G7 Reaction Test remain hidden / inactive in the V3 active catalogue.

## 1. Purpose

This document defines a reusable content and mode contract so later games do not invent incompatible General / Adult structures.

The shared contract covers:
- strict mode isolation;
- stable content dimensions and IDs;
- game-owned category catalogs, including separate Adult categories;
- mode-aware filtering and no cross-mode fallback;
- bilingual authoring quality;
- Adult age acknowledgement and the boundary between question prompts and physical Dare tasks;
- per-game history and content-pack versioning.

This document does not implement new G4, G8 or G9 gameplay or content packs. Those games adopt the contract in their own approved phases.

## 2. Shared content record

Conceptual record (TypeScript-style shape):

    type ContentMode = "general" | "adult";
    type ContentDifficulty = "basic" | "medium" | "high";

    interface LocalizedPrompt {
      th: string;
      en: string;
    }

    interface GameContentRecord {
      id: string;
      gameId: string;
      mode: ContentMode;
      difficulty: ContentDifficulty;
      category: string;
      text: LocalizedPrompt;
    }

Game-specific fields may extend this structure where required, for example:
- G4: prompt type (truth or dare), optional action metadata and whether physical contact is involved;
- G8: card / rule mapping, card rank and suit;
- G9: conversation context and depth.

The common mode dimensions remain mandatory for every content-driven game that offers General and Adult.

## 3. Strict General / Adult isolation

The reusable implementation helper lives in src/v3/games/sharedContent.ts. R3's getR3PromptPool delegates to filterStrictContentPool, and future category-based games should reuse the same helper rather than writing independent mode filters.

Every content lookup must require the exact tuple:

gameId + mode + difficulty

The category dimension then depends on the mode.

### General

- Use only records whose mode is general.
- Use only category IDs registered in that game's General category catalog.
- If the game supports category selection, combine only the General categories the user selected.
- A selected category set of zero records is an empty pool; do not silently use another category or mode.

### Adult

- Use only records whose mode is adult.
- Use only category IDs registered in that game's Adult category catalog.
- By default, combine the complete Adult category set for the selected game and difficulty unless the game's owner-approved specification explicitly adds Adult subcategory selection.
- The G2/G3 Adult setup hides General category selectors and shows “โหมด 18+ สุ่มรวมทุกหมวดสุดแซ่บ”.
- Adult category labels shown during gameplay must come from the Adult catalog for the record's game and mode.

### Forbidden fallback behavior

Never:
- use General records to fill an Adult pool;
- use Adult records to fill a General pool;
- switch difficulty when the chosen pool is empty;
- use another game's records;
- use an unknown category as a wildcard;
- reveal or preview Adult records before the 20+ age acknowledgement.

If a pool is empty or exhausted, show an explicit empty / exhaustion state and wait for the user's choice.

## 4. Category catalog contract

Category IDs belong to a game and a mode. The same visible phrase or concept does not make category IDs interchangeable across modes.

For G2 / G3:
- General keeps each game's original General categories.
- Adult uses five dedicated categories:
  - bedroom-intimacy — Bedroom & Intimacy
  - spicy-confessions — Spicy Confessions
  - exes-flings — Exes & Flings
  - wild-party — Wild Party
  - secret-fantasies — Secret Fantasies

The user-facing category label and icon are looked up using all three fields: gameId + mode + category. A component must not call a mode-blind category lookup for an Adult record.

Future G4 / G8 / G9 may define a different number and naming of categories. Their Adult catalog must still be distinct from their own General catalog where those games support Adult mode.

## 5. Difficulty and authoring standards

Every mode has Basic / Medium / High where approved for that game.

### General

- Basic: funny, immediate, simple and easy for a party group to understand.
- Medium: more personal, cheeky or revealing, but not adult by default.
- High: bolder, more revealing or more challenging within General boundaries.

### Adult

- Adult Basic is still Adult content from the first record; it is not a soft General pool.
- Adult Medium is more direct about adult relationships, sexual experiences, preferences or the specific game's equivalent adult subject.
- Adult High names concrete behaviors and scenarios rather than hiding behind vague words.
- Do not add length or unnecessary qualifiers merely to make a prompt sound more intense.

### Thai and English copy

- Use conversational Thai and natural party-game English.
- Keep each prompt short enough to read aloud in one breath.
- Remove formal wording and literal translated phrasing.
- Thai and English must retain the same meaning and intensity, but do not translate word for word.
- Slang, cheeky language and profanity may be used where appropriate to the selected mode and intended audience.
- Avoid repetitive structures, semantic duplicates and noun-swapped copies.

## 6. Adult age gate, consent and privacy

- Adult mode is labelled 18+ for familiarity but requires all participants to affirm they are at least 20 years old.
- Present the adult content overview and age confirmation when Adult is selected in Setup.
- Mode acknowledgement is not blanket consent to answer, disclose information or perform an activity.
- Every participant may skip a question or pause without being pressured, shamed or penalized in-app.
- G2 and G3 are question / group-vote games. Do not append a consent disclaimer to each question.
- For G4 Truth or Dare and other physical Dare games, show a short task-specific consent reminder only when a task involves physical contact or another person.
- Do not create prompts requiring non-consensual contact, secret recording, distribution of intimate material, coercion, exploitation, blackmail, outing or disclosure of another person's private information.
- Do not require users to open devices, photos, messages, social accounts or other private information.
- Do not compel alcohol use, rapid drinking or dangerous consumption. Drink-related house rules must remain voluntary and permit a non-alcoholic alternative or a pause.

## 7. Registry validation contract

For each content pack, automated registry validation should check:
- expected total record count;
- expected count per game / mode / difficulty / category;
- valid game ID, mode, difficulty and mode-specific category ID;
- globally unique, stable IDs whose encoded dimensions match record metadata;
- non-empty Thai and English text;
- required game-specific sentence structure;
- no exact duplicate Thai or English prompts within a game;
- no General / Adult cross-mode leakage from the pool builder;
- no records from another game or difficulty in a returned pool.

Exact duplicate checks do not detect semantic near-duplicates or unsuitable category fit. Those require editorial review.

## 8. Selection, history and content-pack versioning

- Each game owns its own used-content history.
- Selecting from one game must not consume another game's records.
- General multi-category selection is a union of selected General category pools.
- Adult uses the full registered Adult pool unless a future product specification explicitly permits Adult subcategory selection.
- No prompt repeats in the same game's Party Session until the eligible pool is exhausted.
- A category change must not make previously used IDs eligible again.
- Pool exhaustion must offer an explicit new-cycle or exit choice; never repeat silently.
- Keep a per-game content-pack version where a prompt snapshot is persisted.
- If a game’s content-pack version changes incompatibly, clear only that game's stale prompt snapshot and used-content history and return it to Setup. Preserve its settings where still valid and preserve every unrelated game's session state.

## 9. Adoption boundaries by active game

| Game | Current status | Shared contract application |
|---|---|---|
| G1 Random Wheel | R2 accepted; unchanged in R3 | Keep its existing approved General / Adult catalog and behavior. Do not migrate or rewrite it in this phase. |
| G2 Never Have I Ever | Implemented in R3 branch | Apply strict mode filters, 6 General / 5 Adult categories and the new bilingual packs. |
| G3 Most Likely To | Implemented in R3 branch | Apply strict mode filters, 7 General / 5 Adult categories and the new bilingual packs. |
| G4 Truth or Dare | Active; future phase | Reuse the mode/schema contract when content packs are authored; apply task-specific consent copy to physical Dare tasks involving contact. |
| G8 King's Cup | Active; future phase | Adopt General / Adult metadata for any content-driven card rules; keep the existing 52-card gameplay model unless its own approved scope changes it. |
| G9 Deep Talk | Active; future phase | Adopt separate General / Adult prompt pools and age gate when its approved content scope is implemented. |
| G5 Quiz | Inactive / hidden | Do not include in current active catalogue. |
| G6 Charades | Inactive / hidden | Do not include in current active catalogue. |
| G7 Reaction Test | Inactive / hidden | Do not include in current active catalogue; retain legacy session typing so old data remains readable. |

## 10. Phase boundary

Phase R3 delivers the G2/G3 implementation and defines this shared contract.

It does not:
- modify accepted G1 R2 behavior or content;
- implement new General / Adult content for G4, G8 or G9;
- reactivate G5, G6 or G7;
- add account, room, backend, cloud sync or multiplayer systems.

G4, G8 and G9 adopt this contract when their own scope and content packs are approved.
