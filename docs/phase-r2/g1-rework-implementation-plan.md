# G1 Rework — Engineering Implementation Plan

- Project: 1ZainWonglao
- Game: G1 Random Wheel
- Branch: `feature/v3-phase-r2-g1-random-wheel`
- Decision baseline: product-owner approvals on 2026-12-07
- Status: **Accepted; latest-head Typecheck and Production Build passed; product owner confirmed manual UAT passed on 2026-12-07; PR #11 merged to `main`**
- Scope: G1 only. The no-team / shot-penalty policy is recorded as a V3-wide standard for future game phases, but this change set must not refactor G2–G9.

## 1. Target architecture

### 1.1 Two-layer random selection

The wheel UI is a fixed presentation layer of six equal 60-degree slices. The content layer is independent and is not rendered as wheel geometry.

1. The category RNG chooses one of six categories: Duel, Quick Reflex, Chaos Rule, Neighbor Challenge, Shot Penalty, Luck / Wildcard.
2. Once the category is fixed, the task RNG chooses one record from the selected mode + difficulty + category pool. Lock this pair before starting the animation.
3. Animate the wheel to the chosen category slice while keeping the selected task hidden.
4. Reveal the locked task in the result card only after the wheel visibly stops and the reveal delay completes. The task does not change the number or geometry of wheel slices.

Both RNG stages allow repeats, including an immediate repeat of the previous category or task. Do not retain shuffle bags, used IDs, cycle positions, no-repeat filters, or pool-exhaustion flows for G1.

### 1.2 Content registry

Use the following dimensions as the only selectors for a G1 content pool:

- Mode: `general` or `adult`
- Difficulty: `basic`, `medium`, or `high`
- Category: one of the six category IDs

Target pack matrix:

| Mode | Basic | Medium | High | Total |
|---|---:|---:|---:|---:|
| General | 60 | 60 | 60 | 180 |
| Adult (20+) | 60 | 60 | 60 | 180 |
| **Total** | **120** | **120** | **120** | **360** |

Each pack contains exactly ten records per category. All six approved packs—General Basic, General Medium, General High, Adult Basic, Adult Medium and Adult High—are stored in their respective approved-content-pack files.

Suggested TypeScript model:

```ts
type RandomWheelMode = "general" | "adult";
type RandomWheelDifficulty = "basic" | "medium" | "high";
type RandomWheelCategory =
  | "duel"
  | "quick-reflex"
  | "chaos-rule"
  | "neighbor-challenge"
  | "shot-penalty"
  | "luck-wildcard";

interface RandomWheelTask {
  id: string;
  mode: RandomWheelMode;
  difficulty: RandomWheelDifficulty;
  category: RandomWheelCategory;
  title: LocalizedText;
  prompt: LocalizedText;
  durationSeconds?: number;
  penaltyShots: 0 | 1 | 2;
}
```

Implementation notes:
- Keep Thai and English in the same record.
- Validate IDs are unique.
- Validate exactly ten records per category in each completed pack.
- Validate category/mode/difficulty metadata matches the file/registry that contains each record.
- Validate `penaltyShots` follows the approved pack rules; one result must never exceed two shots per affected person.
- For Adult-mode records, validate every prompt explicitly states that all involved parties must consent and that anyone uncomfortable may choose the shot alternative immediately.
- Do not allow Adult records into a General pool or the reverse.

### 1.3 Category presentation

Use the approved category identity:

| Order around the wheel | Category | Symbol | Color |
|---:|---|---|---|
| 1 | Duel | ⚔️ | Blue |
| 2 | Quick Reflex | ⚡ | Yellow |
| 3 | Chaos Rule | 🚫 | Purple |
| 4 | Neighbor Challenge | 👉 | Green |
| 5 | Shot Penalty | 🥃 | Orange |
| 6 | Luck / Wildcard | 🎲 | Pink |

- Six stable SVG sectors, each 60 degrees.
- Symbols must remain large, centred and visually distinct.
- Use the same category order, symbols and category colors across all three wheel themes.
- Do not draw one slice per task and do not show task counts, used counts or no-repeat markers.
- Keep the category selected by RNG and the visual slice selected by the animation driven from the same category ID, so the pointer cannot reveal a different category.

## 2. Interaction and animation

### 2.1 Single source of timing truth

Replace the current CSS-transition-plus-independent-timeout control with a single elapsed-time animation controller (requestAnimationFrame or the project's animation utility, subject to source review).

Required behavior:
- Normal spin: 10,000 ms.
- One in-spin tap: transition the same selected category into accelerated deceleration and stop in approximately 1,500 ms from the tap.
- Additional taps during acceleration are ignored.
- Result reveal: 1,000 ms after the visual rotation reaches its final position.
- Never reveal by a timer that can fire while the rotor is still visibly moving.
- Normal and accelerated timing use the same timing model on Windows Chrome and iPhone Safari.
- Respect component unmount, route exit, refresh/resume and reduced-motion preferences without accidentally resolving the result early.

### 2.2 Draw lifecycle

1. On spin start, choose and persist the category + task pair once. Do not reroll during animation.
2. Animate toward the selected category slice.
3. At actual animation completion, persist the final rotation and stop state.
4. Wait 1,000 ms, then reveal the preselected task.
5. Next spin may repeat the same category and task.

The category RNG and task RNG must be pure/testable functions with injectable random source for unit tests. Production random selection should use unbiased crypto randomness where available, with a controlled fallback.

### 2.3 Result card

Show:
- Category icon/name.
- Task title and full instruction in the selected language.
- Any time limit (e.g. 5–10 seconds or 15-second temporary rule).
- Penalty details and number of shots, when applicable.
- For Adult mode: clear consent line and the shot alternative on every task card.

No player-name lookup is required. "Choose an opponent" means players choose someone physically present themselves.

## 3. Setup and session state

Setup must replace the legacy Include 18+ switch with separate mode selection:
- General
- Adult — for participants aged 20+

Both modes provide Basic / Medium / High. The Adult mode setup must show a clear 20+ acknowledgement and content warning before starting.

The following choices are saved in the G1 session:
- mode
- difficulty
- wheel theme
- current category/task
- current rotation and animation/reveal phase where safe to resume

Do not save or consult used task IDs, draw bags, cycle numbers or no-repeat history for G1.

Migration:
- Old G1 state used an Include 18+ mixed-pool boolean and old content IDs. It is incompatible with the new two-mode/two-layer contract.
- On app upgrade, safely invalidate/reset only the legacy G1 run and require new setup. Preserve the Party Session and every other game's state/data.
- Do not silently translate a mixed old adult/general pool into the new separate Adult mode.
- Add migration tests proving G2–G9 state remains untouched.

## 4. Shot rules and V3-wide product standard

G1 implementation rules:
- Basic: one shot when the task specifies a penalty.
- Medium: one or two shots according to the task.
- High: no more than two shots per result.
- Adult: no more than two shots per result at any Adult difficulty.
- Group-wide outcome: one shot per person.
- Maximum: two shots per affected person per single result.
- Agree on a standard shot size before play. Refusal or taking a break is always allowed.
- Never instruct chugging, finishing a whole glass/bottle, or forced drinking.

Every Adult task must explicitly include: **all involved parties must consent; anyone uncomfortable may choose the shot alternative immediately**. The mode-level consent notice does not replace this per-task line.

V3-wide standard for future game phases:
- No teams in any V3 game.
- Any drinking penalty is expressed as a shot, within the game-specific approved limits and consent rules.
- This R2 implementation work changes G1 only; do not edit other game behavior/content in this change set.

## 5. Three distinct wheel themes

Retain names and deliver distinct physical designs, not color skins:

### Carnival
- Game-show / carnival wheel silhouette.
- Marquee bulbs around the rim, layered outer trim, stage-like centre hub.
- Bouncy but controlled pointer and celebratory lighting.

### Casino Premium
- Roulette-inspired circular frame with layered metal / brass detailing.
- Refined pointer, restrained highlights, premium centre hub and dark surface treatment.
- Smooth, precise motion and subtle glints rather than confetti-heavy visuals.

### Mobile Party Game
- Modern arcade / mobile-game silhouette with dimensional frame.
- Neon edge lighting, bold centre button, energetic but readable particle accents.
- More digital motion language and high-contrast icon treatment.

Wheel category positions, RNG mapping, timing, and task data must remain identical across themes. Switching theme must not change a selected category or task.

## 6. Implementation sequence

### R2-A — Freeze revised product specification
- [x] Owner-approved six categories and two-layer architecture.
- [x] Owner-approved independent category RNG with repeats allowed.
- [x] Owner-approved independent task RNG with repeats allowed.
- [x] Owner-approved General / Adult separation and three difficulties each.
- [x] Owner-approved 60 records per pack and ten per category.
- [x] Owner-approved General Basic content pack (60).
- [x] Owner-approved General Medium content pack (60).
- [x] Owner-approved General High content pack (60).
- [x] Owner-approved Adult Basic content pack (60).
- [x] Owner-approved Adult Medium content pack (60).
- [x] Owner-approved Adult High content pack (60).

### R2-B — Content registry and validation
- [x] Replace legacy 210-item source data with the six-pack registry; the registry loads all 360 approved records.
- [x] Add registry validation for total size, unique IDs, bilingual fields, six-pack/category balance, and allowed penaltyShots values.
- [x] Add per-record Adult consent-line validation at registry load.

### R2-C — Two-layer wheel and session-state refactor
- [x] Replace content-sized wheel slices with six fixed category slices.
- [x] Add independent category RNG followed by task RNG restricted to the chosen category pool.
- [x] Remove G1 no-repeat selection and cycle-reset logic; repeats are allowed.
- [x] Replace Include 18+ with separate General / Adult (20+) mode selection.
- [x] Add G1-only legacy-state migration/reset while retaining the Party Session and G2–G9 state.

### R2-D — Animation and visual themes
- [x] Refactor to a requestAnimationFrame elapsed-time animation controller.
- [x] Implement 10,000 ms normal spin, 1,500 ms acceleration and 1,000 ms reveal delay from animation completion.
- [x] Redesign Carnival, Casino Premium and Mobile Party Game as separate wheel-frame compositions.
- [x] Implement desktop side-by-side and iPhone overlay result layouts; preserve existing SFX/Haptics preference integration. Product owner confirmed Phase R2 manual UAT passed on 2026-12-07.

### R2-E — Validation and owner UAT
- [ ] Unit test category selection, task selection, allowed repeats and category-to-slice alignment.
- [ ] Unit test all six pack metadata and penalty constraints.
- [ ] Unit test old G1 migration without losing other games.
- [x] Run Typecheck and Production Build on the latest branch head (`73f379ab5acd2b4f424ac4ec61f92d4894e87180`); GitHub Actions passed.
- [x] Product owner confirmed Phase R2 manual UAT passed on 2026-12-07.
- [x] Product owner accepted Phase R2 after manual UAT; no additional blocking changes were requested.
- [x] Owner UAT acceptance received on 2026-12-07; latest-head CI passed; PR #11 merged to `main` with merge commit `321158751e07517658472cf3f6d0febf6e616126`.

## 7. Out of scope for this change set

- Implementing new gameplay/content for G2–G9.
- Creating a player roster, player database, team system, turns, voting, scores or rankings.
- Changing G2–G9 or introducing new G1 content beyond the six approved packs.
- Prematurely merging the PR or marking it ready before Windows/iPhone UAT passes.
