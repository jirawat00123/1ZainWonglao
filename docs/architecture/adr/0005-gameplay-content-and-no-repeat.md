# ADR 0005: Game-specific content packs and Party Session no-repeat history

- Status: Accepted implementation direction for Phase 3A; awaiting product-owner UAT.
- Date: 2026-12-02

## Context

The approved game scope needs bilingual content packs, category filtering, game-specific interactions, and no-repeat behavior that persists for the lifetime of a Party Session. Random Wheel has player-selection history rather than prompt history. Most Likely To needs private votes that remain hidden until all players submit.

## Decision

1. Keep starter content as typed, repository-owned data. No Admin Dashboard or content backend is introduced.
2. Identify each content entry with a stable ID and store both Thai and English text on the same record.
3. Use game ID and content category as the no-repeat history key. A run can select multiple categories; its eligible prompt pool is the union of the selected categories, while usage history remains tracked per category. Difficulty filters the eligible entries for a play run.
4. Persist selected content ID/text and game-specific interaction state inside GameRun so a resumed session displays the exact same prompt.
5. Persist used IDs in PartySession.usedContentIds. In a multi-category run, draw randomly from all still-unused eligible prompts across the selected categories. Start a new combined cycle only after every selected category's eligible prompts have been used.
6. Use a separate `random-wheel:players` history key for Random Wheel; a participant is not reselected until all participants have been selected.
7. Keep Most Likely To votes in GameRun but never render the vote totals until every participant has submitted a vote.
8. Truth and Dare prompts share the category-based selection runtime but use separate history namespaces for each prompt type, so consuming a Truth prompt does not consume the Dare pack.
9. Quiz questions carry four localized answer choices, a correct option index, and a localized explanation. The selected answer and reveal state are persisted before advancing the next turn.
10. Exclude 18+ starter content until the dedicated content-safety/consent flow is implemented.

## Consequences

- The starter packs can be expanded without changing the gameplay component contract.
- The shared setup flow can expose multi-category selection for any future game that registers category-based content packs. Games without category-based content do not show a category selector.
- The minimum content amount is the difficulty default multiplied by the number of selected categories.
- Quiz score totals are stored with the active GameRun and do not require a server-side score service.
- No-repeat behavior survives refresh and browser restart on the same device.
- Starting a New Party Session clears the used-ID history.
- The Phase 3A seed packs are intentionally smaller than the approved release targets; Phase 3 release cannot be considered content-complete until all target quantities are met.
- There is no cross-device sync, server, account, or remote content API.
