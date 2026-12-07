# G1 Random Wheel — Revised Owner-Approved Specification

- Project: 1ZainWonglao
- Product baseline: V3.0 + V3.1, with G1 rework decisions approved 2026-12-07
- Game: G1 Random Wheel
- Phase: R2
- Implementation branch: `feature/v3-phase-r2-g1-random-wheel`
- Status: **Accepted; all six content packs approved; latest-head CI passed; owner manual UAT passed; merged to `main` via PR #11 on 2026-12-07**
- Content approval: **All six packs (60 records each) approved 2026-12-07: General Basic, General Medium, General High, Adult Basic, Adult Medium and Adult High.**
- Supersedes: The previous G1 design with 50 General + 20 mixed-pool 18+ records per difficulty, 210 total, many wheel slices, and no-repeat draw cycles. Those records and behaviors are legacy and must not be used as the new G1 production source.

## 1. Product intent and boundaries

G1 is a fast, chance-driven party game built around short mini-duels, quick reflex challenges, temporary chaotic rules, immediate neighbor challenges, shot-penalty outcomes and luck-based events.

G1 must feel distinct from:
- G2 Never Have I Ever and G9 Deep Talk, which own longer conversation and personal-story prompts.
- G3 Most Likely To, which owns group voting / group judgement.
- G4 Truth or Dare, which owns the broader truth-or-dare prompt format.

G1 emphasizes:
- 1v1 duels selected in person by the spinner.
- Fast challenges and mini-games, typically 5–10 seconds.
- Temporary behavior rules, generally around 15 seconds for the General Basic examples.
- Immediate chance-based outcomes and shot penalties.

G1 does not have:
- Teams.
- A player roster, player profiles, automated player selection or player turns.
- Group voting.
- Scores, rankings, or player-specific result tracking.
- Long-form conversation prompts as a core mechanic.

For a 1v1 challenge, the spinner chooses a willing opponent from the people physically present. The app does not collect names or maintain participant state.

## 2. Two-layer wheel architecture

### 2.1 Presentation layer — six fixed slices

The wheel always contains exactly six equal slices (60 degrees each). A slice represents a category, never an individual content record.

| Order | Category ID | Category | Symbol | Color |
|---:|---|---|---|---|
| 1 | `duel` | Duel | ⚔️ | Blue |
| 2 | `quick-reflex` | Quick Reflex | ⚡ | Yellow |
| 3 | `chaos-rule` | Chaos Rule | 🚫 | Purple |
| 4 | `neighbor-challenge` | Neighbor Challenge | 👉 | Green |
| 5 | `shot-penalty` | Shot Penalty | 🥃 | Orange |
| 6 | `luck-wildcard` | Luck / Wildcard | 🎲 | Pink |

- Category symbols must be large and visually clear.
- Keep the six category colors and their positions stable across themes.
- The wheel must never render 60 task records as 60 slices.
- No numerical content counts, used-state marks, or remaining-content indicators appear on the wheel.

### 2.2 Data / RNG layer — two independent draws

1. Category RNG independently selects one of the six categories.
2. Task RNG selects one record from the ten records in the chosen mode + difficulty + category pool. Lock the category/task pair before animation begins.
3. Animate the wheel to the slice corresponding to the locked category. Keep the task hidden during the spin.
4. Reveal the preselected task in the result card only after the wheel visibly stops and the reveal delay completes.

Repeat behavior is explicitly unrestricted:
- The same category may be selected consecutively.
- The same task may be selected consecutively.
- There is no no-repeat rule, shuffle bag, used-ID filter, draw cycle, pool-exhaustion dialog, or automatic cycle reset for G1.
- Do not persist or display used/remaining counters for G1.

Category RNG and task RNG must be independent. A repeated category is not required to result in a different task.

## 3. Modes, difficulty and approved content quantity

### 3.1 Separate modes

General and Adult are two distinct modes. Adult is not a toggle that mixes extra entries into General.

- **General Mode:** only General records are eligible.
- **Adult Mode:** only Adult records are eligible; intended for participants aged 20 and above.
- Never mix General and Adult tasks on the same draw.
- Setup explicitly chooses one mode, then one difficulty.
- Adult setup must show a 20+ confirmation / content warning before play.

### 3.2 Difficulty

Both modes have the same three distinct difficulty levels:
- Basic
- Medium
- High

Difficulty changes the challenge intensity and penalty allowance, while consent, refusal and pause rights remain in force.

### 3.3 Quantity and pack approval

Each of the six packs contains 60 records, exactly ten per category.

| Mode | Difficulty | Records per category | Total | Approval |
|---|---|---:|---:|---|
| General | Basic | 10 | 60 | **Approved 2026-12-07** |
| General | Medium | 10 | 60 | **Approved 2026-12-07** |
| General | High | 10 | 60 | **Approved 2026-12-07** |
| Adult (20+) | Basic | 10 | 60 | **Approved 2026-12-07** |
| Adult (20+) | Medium | 10 | 60 | **Approved 2026-12-07** |
| Adult (20+) | High | 10 | 60 | **Approved 2026-12-07** |
| **Total planned** |  |  | **360** | **All six packs approved** |

Sources of truth for the approved General and Adult packs:
- `docs/phase-r2/general-basic-approved-content-pack.md`
- `docs/phase-r2/general-medium-approved-content-pack.md`
- `docs/phase-r2/general-high-approved-content-pack.md`
- `docs/phase-r2/adult-basic-approved-content-pack.md`
- `docs/phase-r2/adult-medium-approved-content-pack.md`
- `docs/phase-r2/adult-high-approved-content-pack.md`

Do not promote legacy content into the new packs without fresh review. Approval of one pack does not approve any other pack.

## 4. Content design by category

| Category | Intended gameplay |
|---|---|
| Duel | Short 1v1 competitions: rock-paper-scissors, staring, imitation, rhythm, quick word duels |
| Quick Reflex | Fast recall, timed categories, rapid naming, reaction and attention challenges |
| Chaos Rule | Temporary group-wide behavior constraints; use both speech and physical-behavior rules, not only banned words |
| Neighbor Challenge | Spinner picks the person on their left/right for an immediate mini-challenge |
| Shot Penalty | Direct shot outcomes with a clearly defined recipient |
| Luck / Wildcard | Lucky escape, group outcome, extra spin, dealer's choice, shield and re-spin events |

The G1 content must not become a long personal-question deck, a whole-group voting game, or a team activity.

## 5. Shot rules, consent and responsible play

### 5.1 Approved penalty intensity

| Pack | Shot penalty rule |
|---|---|
| General Basic | 1 shot when a task specifies a shot penalty |
| General Medium | 1–2 shots according to the task |
| General High | Maximum 2 shots per result |
| Adult (all difficulties) | Maximum 2 shots per result |

Additional rules:
- Maximum two shots per affected person from one result.
- A group-wide penalty is one shot per person.
- A 1v1 loss applies the task's stated shot penalty to the loser.
- A direct Shot Penalty result must identify who receives the penalty.
- Extra-spin outcomes resolve as separate draws; their result cards follow the same per-result limit.
- No task may stack more than two shots per person for a single result.

### 5.2 Consent and safety

- Agree on a standard shot size together before starting.
- Drinking is never compulsory. Anyone may decline, substitute, or take a break at any time.
- No chugging, finishing a whole glass or bottle, waterfall drinking, forced drinking, or instructions to consume rapidly.
- No team assignments.
- Consent to start Adult Mode is not blanket consent to every individual activity.
- Any physical or intimate interaction requires consent from every person involved.
- If an involved person is uncomfortable, stop that activity immediately. Do not pressure, shame, or negotiate against their refusal.

### 5.3 Adult-mode mandatory per-task wording

Every Adult task must include a clear Thai and English consent clause, equivalent to:

- TH: **ทุกฝ่ายต้องยินยอม หากไม่สะดวกสามารถเลือกรับช็อตแทนได้ทันที**
- EN: **Everyone involved must consent. Anyone who is uncomfortable may choose the shot alternative immediately.**

This line must appear in each Adult task record / result card, not only in the mode-level warning.

Adult content may include consensual, light physical closeness such as linking arms, close eye contact, whispering near someone's ear, or feeding a snack/drink. The content must not assume consent from an Adult Mode selection.

## 6. Pre-game notice

Show this notice in G1 setup / rules acknowledgement before starting:

> **ตกลงขนาดช็อตมาตรฐานร่วมกันก่อนเริ่ม และสามารถปฏิเสธหรือหยุดพักได้ทุกเมื่อ**

English equivalent:

> **Agree on a standard shot size before starting. Anyone may decline or take a break at any time.**

For Adult mode, also show the 20+ content warning and explain that each physical or intimate task requires separate consent.

## 7. Spin timing and animation

- Normal spin duration: exactly 10 seconds.
- One tap during a spin may accelerate deceleration, stopping in approximately 1.5 seconds from that tap.
- The selected category is fixed before animation begins; acceleration never rerolls it.
- Ignore additional acceleration taps until the wheel stops.
- Wait exactly 1 second after the visible wheel stop before revealing the task.
- Do not use an independent timer that can reveal the task before the visible animation finishes.
- Windows Desktop and iPhone must share one elapsed-time animation model and identical normal / accelerated timing rules.
- Pointer/tick effects must correspond to real category-boundary crossings and slow down with the wheel.
- Normal spin must not collapse into a near-instant result on Windows.

## 8. Responsive result presentation

- Desktop / wide landscape: large wheel on the left and a dedicated result card/panel on the right.
- iPhone / narrow portrait: centred wheel with a readable overlay result card, translucent dim backdrop and the wheel visible behind.
- The result card dismissal tap on iPhone must not propagate to the wheel. A separate subsequent tap starts another spin.
- Result card shows the chosen category, task title, full prompt, time limit and shot penalty.
- Adult result cards display the per-task consent clause.
- Preserve appropriate SFX and Haptics settings, independent from Music Player volume.

## 9. Three distinct visual themes

Retain the theme names but redesign the wheel composition and components so themes are not just color changes.

### Carnival
- Carnival / game-show silhouette and marquee bulbs.
- Layered rim, stage-inspired centre hub and bouncy festive effects.

### Casino Premium
- Roulette-inspired form, layered brass / metal trim and premium surfaces.
- Refined pointer, controlled highlights and precise movement.

### Mobile Party Game
- Modern mobile arcade silhouette, dimensional frame and neon edge lighting.
- Bold centre control and energetic digital particle effects.

The themes share the same six category positions, icons, category colors, RNG mapping and timing. Switching a theme must not change a pending result.

## 10. Persistence, migration and navigation

- Save the selected mode, difficulty, wheel theme, current category/task, rotation and safe-to-resume interaction phase.
- Do not store or use G1 no-repeat history, used task IDs, draw bags or cycle numbers.
- Replace the old Include 18+ switch with General / Adult mode selection.
- Existing saved G1 runs from the previous mixed-pool / no-repeat implementation are incompatible. Reset or migrate only G1 data safely and require a new G1 setup.
- Preserve Party Session data and state for G2–G9 during any G1 migration.
- Refresh returns Home under the existing V3 navigation contract.
- Keep exit confirmation and resume behavior, but resume only a state compatible with the new G1 data model.

## 11. V3-wide standards and current phase scope

The product owner approved these as shared V3 standards:
- No teams in any V3 game.
- Drinking-related penalties are expressed as shots and must follow explicit consent / pause rights and game-specific caps.

This R2 change set implements G1 only. Do not rewrite G2–G9 code or content during the G1 rework. Apply the shared standard when those game phases are revised.

## 12. Acceptance criteria

### Specification / content
- [x] Six fixed wheel categories and two-layer RNG approved.
- [x] Repeated category and repeated task are allowed.
- [x] General / Adult modes are separate; each has Basic / Medium / High.
- [x] Six packs, 60 records each and ten per category, approved as the content target.
- [x] General Basic 60-record bilingual content pack approved and documented.
- [x] General Medium 60-record bilingual content pack approved and documented.
- [x] General High 60-record bilingual content pack approved and documented.
- [x] Adult Basic 60-record bilingual content pack approved and documented.
- [x] Adult Medium 60-record bilingual content pack approved and documented.
- [x] Adult High 60-record bilingual content pack approved and documented.
- [x] All Adult records contain explicit per-task consent and shot alternative wording.

### Wheel / RNG
- [x] Exactly six equal visual slices on every screen/theme (implemented; owner manual UAT passed 2026-12-07).
- [x] Wheel stops at the category selected by the category RNG (implemented; awaiting device UAT).
- [x] Task RNG samples only the selected mode + difficulty + category pool.
- [x] Repeated categories and tasks are allowed, including immediately.
- [x] No used-counts, shuffle bags, no-repeat behavior, or cycle state remains in G1.

### Timing / visuals / state
- [x] Normal spin is implemented as 10 seconds; owner manual UAT passed 2026-12-07.
- [x] One tap accelerates the same category and stops in about 1.5 seconds (owner manual UAT passed 2026-12-07).
- [x] Result reveal is scheduled one second after the animation completion (awaiting device UAT).
- [x] Carnival, Casino Premium and Mobile Party Game have distinct wheel-frame geometry / materials / pointer / effects.
- [x] Desktop side-by-side and iPhone overlay result layouts are implemented (owner manual UAT passed 2026-12-07).
- [x] Legacy G1 state is selectively reset to the new model; other game entries in the Party Session are preserved by the migration function.

### Safety / validation
- [x] Pre-game shot-size / refusal / pause notice is displayed in G1 rules acknowledgement.
- [x] Adult mode has a 20+ confirmation/warning and the approved packs carry per-task consent wording.
- [x] Approved registry contains shot allowances capped at two per affected person per result; pack validation runs when the registry loads.
- [x] Typecheck and production build pass on the latest verified branch head `73f379ab5acd2b4f424ac4ec61f92d4894e87180` (GitHub Actions: typecheck + production build succeeded).
- [x] Product owner confirmed Phase R2 manual UAT passed on 2026-12-07.
- [x] Owner UAT acceptance received on 2026-12-07; PR may be marked ready and merged after latest-head CI verification.

## 13. Approval record — 2026-12-07

1. Six fixed categories and two-layer RNG approved.
2. Category RNG mode A approved: categories are drawn independently; repeats allowed.
3. Task RNG repeats allowed. No no-repeat filtering per category or task.
4. General and Adult are separate modes, each with Basic / Medium / High.
5. For 1v1, spinner selects an opponent in person; no app player roster.
6. Six packs of 60 records each; ten records per category; 360 total target.
7. Shot limits, group-wide one-shot outcome, shot-size notice, refusal and pause rules approved.
8. Chaos Rule must include speech rules and behavior rules.
9. Adult 20+ mode may include consensual light intimate/physical tasks; every task must say all parties consent and an uncomfortable person may choose the shot alternative immediately.
10. Three existing theme names retained but wheel geometry and visual design must be distinctly redesigned.
11. No teams and shot penalties approved as V3-wide standards. R2 code/content changes remain G1-only.
12. General Basic, General Medium and General High (60 records each) explicitly approved.
13. Adult Basic (60 bilingual records, ten per category) explicitly approved on 2026-12-07.
14. Adult Medium (60 bilingual records, ten per category) explicitly approved on 2026-12-07.
15. Adult High (60 bilingual records, ten per category) explicitly approved on 2026-12-07. All six planned G1 content packs are now approved.

## 14. Manual UAT acceptance — 2026-12-07

The product owner reported that Phase R2 testing passed. This closes the manual UAT acceptance gate for PR #11. The recorded latest-head GitHub Actions Typecheck and Production Build run passed on `73f379ab5acd2b4f424ac4ec61f92d4894e87180`. PR #11 merged to `main` on 2026-12-07 with merge commit `321158751e07517658472cf3f6d0febf6e616126`.
