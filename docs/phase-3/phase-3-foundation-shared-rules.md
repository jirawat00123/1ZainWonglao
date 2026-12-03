# Phase 3 Foundation — Shared Difficulty, Category, and Game Rules

**Project:** 1ZainWonglao  
**Product baseline:** Product Scope V2.2 + approved Game Rules Matrix (2026-12-03)  
**Branch:** `feature/v2-phase-3-foundation-shared-rules`  
**Status:** Implementation in progress; owner UAT pending  
**Frontend:** React + TypeScript  
**Backend:** None; Local-first / IndexedDB remains the persistence boundary

## Purpose

Build the shared rules foundation before Phase 3C (G6–G8). The foundation must be reusable by all nine games, preserve existing Phase 2/3 state, and avoid implementing nine unrelated versions of difficulty, skip, scoring, and safety behavior.

## Approved product decisions

### Difficulty and categories

- Every game uses exactly one difficulty selection: Basic, Medium, or High.
- Difficulty determines content intensity, task complexity, challenge conditions, time pressure, and related penalties. There is no separate player-facing intensity selector.
- Categories are independent of difficulty. Multiple categories may be selected together; their eligible content pools are combined for random selection.
- 18+ is a content category, not a difficulty or a second intensity selector. Its content intensity follows the selected difficulty.
- Category availability is game-specific. Do not show a category as playable until that game has eligible content for it.
- The accepted existing base amounts remain unchanged:
  - G1 Random Wheel: 5 / 10 / 15 rounds.
  - G2 Never Have I Ever: 10 / 15 / 20 prompts.
  - G3 Most Likely To: 10 / 15 / 20 prompts.
  - G4 Truth or Dare: 5 / 10 / 15 rounds.
  - G5 Quiz: 10 / 15 / 20 questions.
  - G6 Charades: 10 / 15 / 20 words.
  - G7 Reaction Test: 5 / 7 / 10 rounds.
  - G8 King's Cup: 13 / 26 / 52 cards.
  - G9 Deep Talk Couples: 8 / 12 / 16 questions.
- For content-driven games, the minimum amount remains base amount × selected category count. Games whose content is a fixed deck or uses a specialized round structure must use their game-specific amount rule.

### Skip, quota, score, and safety

- Basic: skip is unlimited; the skipped task/question earns no completion point.
- Medium: skip is unlimited; deduct 1 in-game point per skip.
- High: skip quota is limited per game and actor. The accepted quotas are:
  - G1: 1
  - G2: 2
  - G3: 1
  - G4: 2
  - G5: 1
  - G6: 1 per team in Team mode; otherwise per player
  - G7: 1
  - G8: 2
  - G9: 1 per player
- High quota is tracked separately by game, difficulty, and player/team ID. Changing difficulty does not reset quota. Quota lifetime/reset behavior is game-specific; this first foundation uses per-game-run tracking.
- When High quota is exhausted, normal Skip is unavailable. Refusing the task invokes a random penalty from that game's eligible difficulty/category pool.
- A task that cannot be performed because the prompt does not fit the actual player count or situation is replaced immediately. It does not deduct points or consume quota.
- Safety Stop is separate from Skip. It is always available, does not consume quota or deduct points, and moves to a safe replacement activity. Consent is required for any activity involving another participant or physical contact.
- Medium skip penalty is 1 point. Game-specific scoring is separate from Ranking Points.
- A completed eligible activity earns 1 in-game point where the game uses activity scoring. Quiz retains its existing score: correct = 1, incorrect = 0.
- Negative scores are allowed only in games whose rules support them.
- Game 3's top-voted participant receives a follow-up activity.
- Game 7 loser penalties apply only in Medium and High.
- Game 8 uses difficulty-specific card content and adds conditions at higher difficulty.
- Team Mode uses shared skip quota for the current team. Individual Mode uses the current player.

### Pre-game acknowledgement modal

- A centered blocking modal appears before every game starts.
- Acknowledgement is one topic at a time: game rules, difficulty, scoring, skip/quota, and (only when 18+ is selected) the adult-content warning.
- The organizer and every participant acknowledge all required topics before Start is enabled.
- The modal begins with a short summary and offers expandable details.
- The modal must not rely on small inline helper text.
- When difficulty changes during a game, everyone receives the updated rules notice and acknowledges it before play resumes.
- A requested mid-game difficulty change is scheduled for the next round. Historical quotas for all difficulty levels remain intact.
- The 18+ notice is a warning, not an age-verification workflow, per the product owner's latest decision. The warning must clearly state that choosing 18+ is not consent to every activity; consent is required per activity and Safety Stop remains available.

### Persistence

- Continue using the active local IndexedDB Party Session.
- Preserve old sessions that do not yet have the new `rules` object; fields are optional for backwards compatibility.
- Persist acknowledgement state, skip usage, in-game rule scores, skip events, punishment events, difficulty change history, and pending difficulty changes in GameRun.
- New Party Session is the existing reset boundary for game state, score ledger, and used-content history.

## Shared policy matrix

| Game | High skip quota | Medium skip penalty | Activity completion point | Special rule |
|---|---:|---:|---:|---|
| G1 Random Wheel | 1 | 1 | 1 | Player/team is selected before task |
| G2 Never Have I Ever | 2 | 1 | 1 | Prompt skip does not earn completion point |
| G3 Most Likely To | 1 | 1 | 1 | Top-voted participant receives follow-up task |
| G4 Truth or Dare | 2 | 1 | 1 | Truth and Dare histories remain separate |
| G5 Quiz | 1 | 1 | Existing Quiz score | Correct answer 1; incorrect answer 0 |
| G6 Charades | 1 | 1 | 1 | Team-shared quota in Team Mode |
| G7 Reaction Test | 1 | 1 | 1 | Loser penalty only in Medium/High |
| G8 King's Cup | 2 | 1 | 1 | Difficulty-specific card missions |
| G9 Deep Talk Couples | 1 | 1 | 1 | Exactly two players; quota per player |

The table above is the approved Game Rules Matrix. The initial values in `src/data/gameRules.ts` centralize the policy so the gameplay components do not hard-code their own copies.

## Implementation delivered in this branch so far

- `src/data/gameRules.ts`: centralized policy table for all nine games, per-game high skip quotas, medium skip penalties, Easy/Medium/High behavior, category-based random penalty selection, skip status, Safety Stop and unsuitable-task event recording, task-completion scoring, and bilingual difficulty descriptions.
- `src/data/gameEngine.ts`: optional backwards-compatible GameRulesState on GameRun, including skip usage, scores, acknowledgements, skip/punishment/safety/unsuitable/completion events, and difficulty-change history.
- `src/components/RuleAcknowledgementModal.tsx`: centered blocking acknowledgement flow. The organizer and every participant acknowledge each required topic in sequence; summaries can be expanded for details.
- `src/components/GameSessionFlow.tsx`: Start opens the acknowledgement modal; a GameRun is created only after all acknowledgements are completed.
- `src/components/GamePlayBoard.tsx`: G1–G5 use the shared Skip/quota behavior, Safety Stop, unsuitable-task reroll, live High quota display, organizer difficulty change with group acknowledgement and next-round activation, and G3 top-voted follow-up tasks.
- Completed-game summary: counts completed tasks, skips, penalties, Safety Stops, unsuitable-task rerolls, points deducted, and per-player/team rule scores.
- `src/styles.css`: responsive acknowledgement modal, live rule controls, punishment cards, and final summary styling.

## Remaining Phase 3 Foundation work

- Extend the same shared Skip/Safety Stop/unsuitable-task controls and quota display to G6–G9 when their gameplay screens are implemented in Phase 3C and 3D.
- Complete regression testing for all current G1–G5 flows, especially G3 ties/follow-up tasks, G4 Truth/Dare type-specific history, and Quiz's existing correct=1 / incorrect=0 score.
- Verify the summary for Individual and Team modes, including team-shared quotas.
- Add the actual 18+ content category and localized packs during Phase 3E. The acknowledgement modal already supports the adult-warning topic for an adult category, but an empty category must not be shown as playable.
- Complete browser UAT with the product owner. Do not merge this PR until the full Foundation scope passes.

## Files added or changed

- `src/data/gameRules.ts`
- `src/data/gameEngine.ts`
- `src/components/RuleAcknowledgementModal.tsx`
- `src/components/GameSessionFlow.tsx`
- `src/styles.css`
- `docs/phase-3/phase-3-foundation-shared-rules.md`
- `docs/architecture/adr/0006-shared-difficulty-skip-and-safety-rules.md`
- `README.md`

## UAT checklist

### Before starting

- [ ] Start each existing game G1–G5 and confirm that a blocking centered modal appears.
- [ ] Confirm the organizer sees each required topic in sequence.
- [ ] Confirm every participant must acknowledge each topic in sequence.
- [ ] Confirm Start is impossible until the organizer and all participants complete acknowledgement.
- [ ] Confirm "Read more" expands details without losing acknowledgement progress.
- [ ] Confirm Thai and English text display correctly.
- [ ] Confirm modal is usable on desktop, tablet, and mobile.
- [ ] Confirm cancel returns to Game Settings without creating/replacing a GameRun.

### Persistence and compatibility

- [ ] Start a game after acknowledging; inspect that acknowledgement records are stored in GameRun.
- [ ] Refresh the browser and confirm the existing session still resumes.
- [ ] Resume a saved GameRun created before Phase 3 Foundation; confirm missing `rules` data does not crash the app.
- [ ] Start New Party Session and confirm it resets the current run and rule state but retains the player roster.

### Shared policy behavior in G1–G5

- [ ] Easy Skip is unlimited and awards no completion point for the skipped item.
- [ ] Medium Skip is unlimited and deducts 1 game point.
- [ ] High Skip consumes only the configured per-game quota.
- [ ] High quota is tracked separately for each player/team and difficulty.
- [ ] Switching difficulty does not reset prior quota.
- [ ] Exhausted High quota routes refusal to a random eligible selected-category penalty.
- [ ] Safety Stop consumes no quota and causes no score deduction; a replacement is shown.
- [ ] Unsuitable tasks reroll without points or quota loss.
- [ ] Team Mode shares quota within the active team.
- [ ] G3 shows a follow-up activity for a randomly selected top-voted player when there is a tie.
- [ ] G4 keeps its existing Truth/Dare selection and no-repeat behavior.
- [ ] Quiz retains correct=1 / incorrect=0 scoring and uses the rule ledger for skip deductions.
- [ ] Organizer can request a difficulty change; all participants acknowledge, then the new level applies from the next round.
- [ ] Live High quota count is visible while the active task is displayed.
- [ ] Completed summary shows scores, skips, penalties, Safety Stops, unsuitable rerolls, and point deductions.
- [ ] All rule events and scores survive Refresh/resume.

### Regression

- [ ] G1–G5 gameplay and no-repeat behavior remain intact.
- [ ] Existing Quiz scores remain intact.
- [ ] Existing Party Session state and content history remain intact.
- [ ] TypeScript typecheck and production build pass in GitHub Actions.
- [ ] Owner performs browser UAT and explicitly accepts before merge.

## Acceptance and merge policy

- This branch is not approved for merge until GitHub Actions passes and the product owner completes browser UAT.
- Do not create or claim a Git tag unless it is actually created.
