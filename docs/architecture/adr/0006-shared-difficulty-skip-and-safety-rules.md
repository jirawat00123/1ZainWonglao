# ADR 0006: Shared difficulty, skip quota, scoring, and safety rules

- Status: Accepted product direction; implementation in progress
- Date: 2026-12-03

## Context

The nine games need one consistent difficulty and safety model without collapsing each game's unique interaction model. The product owner approved a single player-facing difficulty choice (Basic/Medium/High), with all content intensity and challenge conditions following that selection. Categories, including 18+, remain independent and can be combined.

The existing engine persists a local Party Session and a GameRun but does not yet have a shared quota/skip ledger, acknowledgement record, or difficulty-change history.

## Decision

1. Use one selected difficulty for all game content, task complexity, time pressure, and penalties. Do not add a separate intensity selector.
2. Treat 18+ as a category, not a difficulty level. The selected difficulty determines 18+ content intensity. Show a clear warning when that category is selected; do not introduce age-verification steps unless the owner changes the requirement.
3. Merge eligible content from all selected categories for random selection, while retaining game/category/difficulty metadata for filtering and no-repeat behavior.
4. Basic Skip is unlimited and does not award completion points for the skipped task.
5. Medium Skip is unlimited and deducts one in-game point per skip.
6. High Skip uses a per-game quota, tracked by player in Individual Mode and by team in Team Mode. Quota values are configured centrally per game.
7. Key quota usage by game ID, difficulty, and actor ID. Changing difficulty must not reset the prior level's quota.
8. When High quota is exhausted, normal Skip is disabled. Refusal routes to an eligible random punishment.
9. Safety Stop is a separate control. It is always available, costs no points, uses no quota, and triggers a safe replacement. Any activity involving another person or physical contact requires consent from everyone involved.
10. If a task does not fit the real player count or situation, replace it without score or quota penalty.
11. Put per-game policy in one shared module. Game-specific gameplay components consume the shared policy rather than duplicating values.
12. Show a blocking pre-game acknowledgement modal. Organizer and all participants acknowledge game rules, difficulty, scoring, skip/quota and (when applicable) the 18+ warning, one topic at a time.
13. A mid-game difficulty change is requested by the organizer, announced to everyone, acknowledged before play resumes, and takes effect at the next round. Keep prior quota usage for every difficulty.
14. Persist rule state in GameRun within the current Party Session in IndexedDB. Keep the new rule object optional when reading old stored GameRuns for backwards compatibility.

## Consequences

- Per-game quotas and penalties can be tuned in one file.
- Difficulty semantics remain consistent while individual games retain different mechanics.
- Modal acknowledgements are visible and auditable per organizer/player for the current GameRun.
- A New Party Session remains the reset boundary.
- The implementation can be delivered incrementally: shared state/policy first, then wire Skip/Safety Stop/score/summary into each game, then add complete 18+ content during Phase 3E.
- There is still no backend, account system, or cross-device synchronization.
