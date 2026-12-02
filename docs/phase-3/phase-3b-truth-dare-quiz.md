# Phase 3B — Truth or Dare & Quiz

**Project:** 1ZainWonglao  
**Product baseline:** Product Scope V2.2  
**Branch:** feature/v2-phase-3b-truth-dare-quiz  
**Status:** Implemented; owner UAT pending.

## Phase 3B scope

Implement playable G4 Truth or Dare and G5 Quiz using the common multi-category selection contract introduced in Phase 3A.

## G4 — Truth or Dare

- The setup screen lists only categories that have Truth or Dare content for this game.
- Select one or more categories. At least one category must stay selected.
- Minimum rounds = difficulty default × number of selected categories: Basic 5, Medium 10, High 15 per selected category. The user may increase but may not reduce the amount below this minimum.
- At the start of each round, the current player chooses Truth or Dare.
- The app randomly selects a prompt from the chosen type and the selected categories, applying the selected difficulty.
- The prompt displays its source category and type.
- After the player finishes or chooses Skip, the next participant takes a turn. Skip is always allowed and carries no penalty.
- Truth and Dare use separate no-repeat history per category. Prompts are not repeated until that chosen type's eligible pack for the selected categories has been exhausted.
- Prompts are designed to be voluntary and safe; no forced alcohol, dangerous stunts, nudity, humiliation, or illegal activity.

## G5 — Quiz

- The setup screen lists the available knowledge categories and supports selecting one or multiple categories.
- Minimum questions = difficulty default × number of selected categories: Basic 10, Medium 15, High 20 per selected category. The user may increase but may not reduce the amount below this minimum.
- Questions are randomly mixed from the combined selected categories. The actual source category appears with each question.
- Each question has four answer choices and one correct answer.
- In Individual mode, the current participant answers. In Team mode, the current team answers; team membership stays locked for the session.
- After one answer is selected, the app shows whether it is correct, the selected answer, the correct answer, and a short explanation.
- Correct answers earn one point for the current player or team. Incorrect answers earn zero. The session score is saved and shown in the final summary.
- After the answer is revealed, Next Question advances to the next player/team. The question counter counts questions, not full rotations of every player/team.
- Used question IDs persist by category and do not repeat until the selected categories' eligible quiz pool is exhausted.

## Multi-category amount contract

The shared setup flow multiplies the difficulty's base amount by the number of selected categories.

| Game | Basic per category | Medium per category | High per category |
|---|---:|---:|---:|
| G4 Truth or Dare | 5 rounds | 10 rounds | 15 rounds |
| G5 Quiz | 10 questions | 15 questions | 20 questions |

Selecting 3 categories produces minimum amounts of 15/30/45 for G4 and 30/45/60 for G5.

## Starter pack vs approved target

The content in this branch is a starter pack for validating gameplay; it does not meet the approved full-release quantities yet.

- G4: 5 Truth prompts and 5 Dare prompts per category (General, Friends, Love, Humor, Secrets): 50 entries total. Approved full target: 60 Truth and 60 Dare prompts per category.
- G5: 5 Quiz questions per category across General, Science, History, Geography, Technology, and Entertainment: 30 entries total. Approved full target: 60 questions per knowledge category.
- The starter content uses Basic, Medium, and High difficulty metadata, but it is smaller than the minimum session amounts for some configurations. The no-repeat system begins a new cycle only when the eligible starter pack is exhausted. Full pack expansion remains in Phase 3E.

## Persistence

- Selected categories, current prompt/question, prompt type, question choices, correct answer, selected answer, reveal state, and quiz scores are stored in the active GameRun.
- No-repeat history is stored in PartySession.usedContentIds by game/category.
- Truth and Dare history use separate keys so using a Truth prompt does not consume its matching Dare pack.
- Quiz scores are keyed by participant ID in Individual mode and team ID in Team mode.
- Party Session and no-repeat state remain local to the same browser profile/device; there is no backend or cloud sync.

## Frontend / backend

- Frontend: React + TypeScript game screens for G4 and G5; bilingual Thai/English content.
- Backend: none.
- Content: versioned TypeScript content packs in the repository.
- Persistence: local IndexedDB Party Session.

## Files added or changed

- `src/data/gameplayContent.ts` — G4 Truth/Dare and G5 Quiz starter packs, categories, options, answers, and explanations.
- `src/data/gameplayRuntime.ts` — type-specific prompt selection and no-repeat history.
- `src/data/gameEngine.ts` — persisted Truth/Dare and Quiz runtime state.
- `src/components/GamePlayBoard.tsx` — G4 and G5 gameplay UI.
- `src/components/GameSessionFlow.tsx` — route G4/G5 to gameplay and show final Quiz scores.
- `src/styles.css` — Truth/Dare and Quiz responsive styles.
- `docs/phase-3/phase-3b-truth-dare-quiz.md` — Phase 3B design and UAT.

## User Acceptance Testing

### When each behavior occurs

| Test | When it occurs | Expected behavior |
|---|---|---|
| Category selection | Before Start, on Game Settings | Multiple categories can be selected; at least one remains selected. |
| Amount multiplication | Immediately after changing difficulty or selected categories | Minimum updates live as base amount × selected category count. |
| G4 Truth/Dare choice | At the beginning of each round | Current player is shown and can choose Truth or Dare. |
| G4 prompt display | Immediately after choosing Truth or Dare | One prompt appears from the chosen type and selected category pool. |
| G4 Skip / Done | After the prompt appears | Both actions advance to the next player; Skip has no penalty. |
| G4 no-repeat | When a type/category prompt is requested | Previously used prompts from that type/category are skipped until its eligible pack is exhausted. |
| G5 question | At the start of the game and after each Next Question | A question is randomly drawn from the combined selected categories. |
| G5 answer reveal | Immediately after selecting one of four options | Correct/incorrect feedback, selected answer, correct answer, and explanation appear. |
| G5 turn rotation | After Next Question | Next player or team receives the next question; question count increments by one. |
| G5 score | After each answer and at the completed screen | Correct answer adds one point to the current player/team; final totals are shown. |
| Resume | After Refresh during G4/G5 | The same current prompt/question, answer state, scores, and used-content history are restored. |

### Detailed checklist

- [ ] G4 supports selecting multiple categories; at least one must remain selected.
- [ ] G4 minimum rounds multiply by category count (5/10/15 per category).
- [ ] G4 current player is shown before choosing Truth or Dare.
- [ ] G4 Truth choice loads a Truth prompt only.
- [ ] G4 Dare choice loads a Dare prompt only.
- [ ] G4 displays the category and prompt type.
- [ ] G4 Done advances to the next player.
- [ ] G4 Skip advances to the next player without penalty.
- [ ] G4 does not repeat Truth prompts until the selected Truth pack is exhausted.
- [ ] G4 does not repeat Dare prompts until the selected Dare pack is exhausted.
- [ ] G4 current prompt and used history survive Refresh/resume.
- [ ] G5 supports selecting multiple knowledge categories.
- [ ] G5 minimum questions multiply by category count (10/15/20 per category).
- [ ] G5 mixes questions from selected categories and labels the source category.
- [ ] G5 displays four choices for each question.
- [ ] G5 does not reveal the answer before an option is selected.
- [ ] G5 reveals selected answer, correctness, correct answer, and explanation after submission.
- [ ] G5 awards one point only for a correct answer.
- [ ] G5 Individual mode rotates between participants.
- [ ] G5 Team mode rotates between locked teams and tracks team scores.
- [ ] G5 Next Question increments the question count by one.
- [ ] G5 final score summary shows all participants/teams in score order.
- [ ] G5 question, answer reveal state, scores, and used history survive Refresh/resume.
- [ ] Thai/English UI, prompts, choices, and explanations display correctly.
- [ ] Test mobile, tablet, and desktop layouts.
- [ ] Confirm G1–G3 continue to work after these shared gameplay changes.

## Remaining Phase 3 batches

- Phase 3C: G6 Charades, G7 Reaction Test, and G8 King's Cup.
- Phase 3D: G9 Deep Talk Couples.
- Phase 3E: Expand all content packs to approved quantities, implement 18+ consent/safety, and complete end-to-end integration/UAT.
