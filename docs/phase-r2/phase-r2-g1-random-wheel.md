# G1 Random Wheel — Updated Game Specification

- Project: 1ZainWonglao
- Product baseline: V3.0 Approved Master Requirements + V3.1 Home/Settings/Media amendment
- Game: G1 Random Wheel
- Phase: R2
- Implementation branch: `feature/v3-phase-r2-g1-random-wheel`
- Specification and content status: **G1 specification and all three bilingual content packs approved by product owner on 2026-12-07**
- Important: Existing R2 game code and the previous 36 sample prompts are not accepted as final G1 gameplay or approved content.

## 1. Product intent

G1 is a one-device party wheel whose primary purpose is to keep the group active through immediate challenges, creative performance, questions, humour, social interactions and special/random events. Each spin produces one individual-targeted content item.

G1 does not manage participant identities, teams, turns, votes, scores or rankings. It does not ask users to select a player or a content category.

## 2. Content and difficulty

### 2.1 Content families

The authoring plan covers these six content families. These are content-design directions, not approved prompt records:

| Family | Intent |
|---|---|
| A. Challenges / Action | Immediate actions and reactions that keep the group engaged |
| B. Performance / Creativity | Singing, dancing, entertaining, improvisation or creating something |
| C. Questions | Conversation starters, personal stories and questions |
| D. Humour | Funny acting, impressions, voices and playful social moments |
| E. Friends / Relationships | Compliments, friendly interactions and positive group connection |
| F. Special / Random Events | Safe luck-based outcomes, special rules, reroll or escape outcomes |

The user's examples are reference ideas only. They must not be copied into the production content pack without content review. Any alcohol-related example that conflicts with the safety limits below must be rejected or redesigned.

### 2.2 Difficulty

The product owner approved the following progression:

- Basic: easy, relaxed and not too embarrassing.
- Medium: requires more thought or action and has a higher challenge.
- High: more challenging, expressive and entertaining.

Difficulty changes content intensity, task complexity and challenge level. It does not change the underlying consent and safety boundaries.

### 2.3 Language

- Every content record stores Thai and English together.
- Thai should sound natural, casual, playful and a little cheeky.
- English should use natural party-game phrasing with equivalent intent and energy, not awkward literal translation.
- Language changes must not reroll the wheel or change the current outcome.

### 2.4 Approved quantity

The product owner approved **50 General + 20 18+ records for each difficulty** (70 records per difficulty when Include 18+ is enabled).

| Difficulty | General | 18+ | Total when enabled |
|---|---:|---:|---:|
| Basic | 50 | 20 | 70 |
| Medium | 50 | 20 | 70 |
| High | 50 | 20 | 70 |

All 210 unique bilingual records (150 General + 60 18+) are approved and stored in the three content-pack documents.

### 2.5 18+ content

- 18+ is a separate content flag/pool, not a fourth difficulty.
- An **Include 18+** toggle is shown during G1 setup and is off by default.
- Turning it on opens a clear consent/warning dialog before any 18+ item can be eligible.
- After confirmation, eligible 18+ items are mixed with the General items on the same wheel; they are not a separate 18+-only mode.
- If confirmation is cancelled or declined, the toggle returns to off and only General content is eligible.
- The 18+ option is a setup-time choice for that G1 run. Do not silently add 18+ prompts during an already-running game.
- Confirming the 18+ pool does not mean every participant consents to every individual action. Individual activities involving a person's body, private information or social account still require the relevant person's consent.

### 2.6 Content safety constraints

Follow the V3.0 master requirements:

- Do not create commands that compel alcohol consumption.
- Do not include finishing a whole glass, multiple shots, chugging, waterfall or continued drinking as required outcomes.
- Do not assign drinking quantities or pressure someone to consume alcohol.
- Physical interaction requires everyone's consent and must avoid unsafe acts.
- Private data, phone contents, messages, calls or social posts must not be exposed or performed without the owner's permission. Prefer simulated versions.
- Keep real-world activities voluntary; 18+ consent is not blanket consent for all prompts.
- Do not add an in-app Skip or Safety Stop control as a substitute for responsible content authoring.

## 3. Wheel segments and randomization

### 3.1 Persistent wheel layout

- The wheel keeps its eligible segments visible; a selected segment does not disappear.
- Do not dim, cross out, check-mark or otherwise mark previously selected segments.
- Do not show remaining/used numerical counters or progress numbers.
- Wheel segments show **family symbol + color only**; no long text labels are displayed on the wheel. The selected content title and instruction are shown only in the result card.
- General items are eligible by default. When Include 18+ is confirmed, eligible 18+ items are added to the same wheel and visually mixed with General items.
- No player, team or selectable content-category control is shown.
- The implementation's **first-pass** family mapping is A ⚡, B ⭐, C 💬, D 😂, E ❤️ and F 🎲. It is a visual proposal for UAT, not a separately approved icon-to-family mapping. The implementation also adds a 🔞 marker to 18+ segments; confirm its readability and placement during UAT.

### 3.2 Fair-use cycle / shuffle-bag rule

The user's approved rule is **B: repeat is allowed, but other eligible commands get their chance first**.

Implement this as a no-repeat draw bag per G1 cycle:

1. At the start of a cycle, create a shuffled draw order containing every eligible content ID for the selected difficulty and Include 18+ setting.
2. Each spin takes the next item from that order. The selected segment remains visible on the wheel.
3. Do not draw an item again while any other eligible item remains undrawn in the current cycle.
4. Once every eligible item has been drawn once, automatically begin a new shuffled cycle without showing a pool-exhausted dialog or interrupting play.
5. Avoid repeating the final item of the previous cycle as the first item of the next cycle when at least two eligible items exist.
6. The next draw is always drawn from the current cycle's remaining order; changing wheel style does not reset the order or draw history.
7. Save the draw order/position or an equivalent deterministic cycle state so refresh/resume cannot silently repeat or skip an item.

This is not unrestricted random selection. It is random order without replacement inside each cycle, with automatic cycle rollover.

### 3.3 Content pool changes

- Difficulty is selected before starting and stays fixed for the current G1 run.
- Include 18+ is selected and confirmed during setup; its eligible content pool is fixed for that run.
- Starting a new G1 run may rebuild its pool according to the newly selected difficulty and 18+ setting.
- A wheel-style change never alters the content pool, current result, draw position or cycle.

## 4. Spin interaction and timing

### 4.1 Normal spin

- The user taps the circular centre hub to start a spin.
- Default spin duration is exactly 10 seconds on Windows and iPhone.
- Start at high speed and progressively decelerate until the selected segment stops beneath the pointer.
- The result is not shown before the animation actually reaches its final position.
- Wait exactly 1 second after the wheel stops before revealing the result card.
- OS/browser reduced-motion settings must not accidentally shorten the logical spin to an almost immediate result. Secondary decorative effects may be reduced where accessibility requires, but the normal spin timing remains 10 seconds unless the user taps to accelerate.

### 4.2 Tap to Skip / accelerate

- One tap anywhere on the wheel interaction surface during a spin triggers the accelerated-deceleration phase.
- The wheel then stops in approximately 1.5 seconds from that tap.
- The already selected target remains unchanged. This action must not reroll the content.
- Ignore subsequent taps until the wheel stops; do not stack multiple acceleration requests.
- The 1-second reveal delay still applies after the accelerated spin stops.

### 4.3 Pointer and tick physics

- The fixed pointer must react physically as each segment boundary passes: visible, brief deflection/bounce, then return.
- Tick timing follows actual segment passages, not a fixed high-frequency interval. Tick spacing becomes wider as the wheel slows.
- The final selected segment receives a distinct visual glow as the wheel stops.
- Desktop and phone timing and target logic must be driven by the same elapsed-time rule.

## 5. Reveal experience

### 5.1 Result card

- The full result appears 1 second after the wheel stops.
- Show the task/title prominently at very large size, with supporting instructions below at a smaller but readable size.
- Use a card that pops into view over a subtly dimmed background.
- Add controlled confetti/particle effects and a reveal/victory sound.
- The full prompt must be readable from the expected shared-device viewing distance.
- The result remains the current saved result until the next draw.

### 5.2 Responsive placement

**Desktop / wide landscape**
- Wheel is large on the left.
- Result card and latest-result information are displayed in a dedicated right-side panel.
- Do not put a blocking modal over the wheel on desktop.

**iPhone / narrow portrait**
- Wheel remains centered and as large as the available viewport safely permits.
- Show a large centered overlay card with a translucent/dim backdrop; the wheel and pointer should remain faintly visible behind it.
- The result presentation must not make the wheel too small or truncate its title/instructions.

The same result-card visual language is used across devices; its placement adapts to the viewport.

### 5.3 Next spin after reveal

- The game remains ready for the next spin after the result is shown.
- The intended primary interaction remains tapping the centre of the wheel.
- **Approved iPhone interaction:** tap the result card to dismiss it. The dismissal tap must stop propagation and must not pass through to the wheel. A separate second tap on the centre hub starts the next spin. No extra Next button is added.

## 6. Wheel visual styles

The user selects one of three styles during G1 setup and can change it at any time during gameplay from a compact style control/icon in a top corner:

| Style | Visual direction |
|---|---|
| A. Carnival / Game Show | Bright segments, game-show lights and festive details |
| B. Casino Premium | Dark premium surface, refined gold accents and casino-inspired lighting |
| C. Mobile Party Game | Vibrant gradients/neon accents, glow and modern mobile-game effects |

Style selection is cosmetic only. Changing style during a spin or after a result must not change the target, draw cycle, current result, used history or saved session.

## 7. Audio and haptics

- Spin sound begins as the wheel starts.
- Tick/click sound is synchronized with pointer/segment passage and naturally becomes less frequent during deceleration.
- A distinct stop/victory sound plays when the wheel stops.
- A reveal sound plays with the result card.
- All effects use the existing Sound Effects On/Off and independent SFX volume. They must never change Music Player volume.
- If Haptics is enabled and supported, deliver light impacts on pointer ticks and a stronger impact when the wheel stops/reveals.
- If vibration is unavailable or the browser rejects it, use the existing visual feedback fallback. Do not add sound as a substitute for unavailable haptics.
- Haptics and Sound Effects remain independently controlled by their existing preferences.

## 8. Setup, navigation and persistence

### 8.1 Setup options

- Difficulty: Basic / Medium / High.
- Include 18+: Off by default; warning and explicit confirmation required before enabling.
- Wheel style: A / B / C, with preview.
- Do not show a category picker or player/ team selection.

### 8.2 Style control during play

- A compact style icon/control is available in a top corner of the G1 gameplay screen.
- It opens A / B / C style choices.
- Changing the style does not reset any game state or history.

### 8.3 Full Screen placement

- Full Screen control belongs on Home at the top-right, immediately to the left of Settings.
- Remove every Full Screen control from the G1/game page.
- The app continues in Full Screen after navigation into G1 when the browser permits it. Starting or resuming a game does not independently toggle Full Screen.

### 8.4 Exit and resume

- Leaving G1 mid-cycle requires an exit-confirmation dialog.
- Confirming exit returns Home and preserves the current result, draw bag/position, style and selected setup for resume.
- Cancelling exit stays in G1.
- Refresh always returns Home. Selecting G1 offers Resume or Start New when a saved run exists.
- Resume restores the exact result and draw position; Start New resets only G1.
- Other games' state and history are untouched.

## 9. UI flow

1. Home → choose G1.
2. If an existing G1 run exists: choose Resume or Start New.
3. Setup: choose difficulty, choose wheel style A/B/C, and optionally enable Include 18+.
4. If Include 18+ is enabled: show warning and confirmation. Decline returns the toggle to off.
5. Start → show the existing game rules/difficulty acknowledgement modal.
6. Gameplay → tap centre hub to spin.
7. Spin for 10 seconds, or tap once during spin to accelerate the same outcome and stop in about 1.5 seconds.
8. Pointer ticks/deflects; selected segment glows at stop.
9. Wait 1 second → reveal result card and particles/sound/haptics.
10. Tap/return to wheel interaction → next spin.
11. After all eligible items have appeared once, automatically shuffle a new cycle without a dialog.
12. Style icon → switch A/B/C at any time without resetting gameplay state.
13. Exit → confirmation → Home, preserving resumable G1 state.

## 10. Acceptance criteria

### Content
- [x] All 210 prompts (150 General + 60 18+) across Basic/Medium/High are owner-approved bilingual records and have been added to the G1 content source.
- [x] Final quantity approved: 50 General + 20 18+ for each difficulty.
- [x] Every approved record contains Thai and English text; final visual/wording UAT remains part of owner gameplay review.
- [ ] Basic / Medium / High progression is demonstrable and consistent.
- [ ] The six approved content families are represented appropriately; no unapproved categories or team-target outcomes.
- [ ] 18+ is separate from difficulty and only enters the mixed pool after explicit setup confirmation.
- [ ] No prompt violates the drinking, privacy, physical-contact or consent guardrails.

### Wheel and randomization
- [ ] Every eligible segment remains visible after selection; no used-state marker or count is displayed.
- [ ] No content repeats until every eligible item has appeared once in that cycle.
- [ ] On the next spin after the final item in a cycle, the next shuffled cycle begins automatically without a modal or pause.
- [ ] No immediate same-result repeat occurs across a cycle boundary when at least two eligible items exist.
- [ ] Style changes do not alter the draw order or result.

### Motion and reveal
- [ ] Normal spin duration is 10 seconds on Windows and iPhone.
- [ ] One in-spin tap accelerates the same outcome and stops in approximately 1.5 seconds.
- [ ] The 1-second post-stop delay is consistent across platforms.
- [ ] Answer cannot appear before the actual visual stop.
- [ ] Pointer deflection/ticks align with segment boundaries and decelerate naturally.
- [ ] Selected segment glows; result card is prominent; controlled particles/confetti and reveal audio play.
- [ ] Reduced-motion settings do not collapse the normal 10-second timing.

### Responsive UX
- [ ] Desktop shows large wheel left and result panel right.
- [ ] iPhone shows centred wheel and a readable overlay card with the wheel/pointer visible behind it.
- [ ] Portrait, landscape and Full Screen layouts work without cutting off controls or content.
- [ ] G1 has no duplicate Full Screen button.
- [ ] Home Full Screen button is next to Settings on its left.

### State, audio and accessibility
- [ ] Sound Effects remain independent from Music Player volume and obey SFX preferences.
- [ ] Haptics obey the preference; unavailable vibration has a visual fallback.
- [ ] Style A/B/C can be selected at setup and changed during play without resetting history.
- [ ] Include 18+ confirmation is required; cancellation leaves it off.
- [ ] Exit confirmation, resume, refresh and Start New all preserve/reset only the specified G1 state.
- [ ] Other game sessions remain unchanged.

## 11. Decisions confirmed on 2026-12-07

1. **Quantity:** 50 General + 20 18+ items per difficulty (70 total when Include 18+ is enabled).
2. **Wheel wedges:** symbol + color only; no long text labels. Exact family icon/color pairing and the 18+ marker treatment are first-pass implementation choices to validate during UAT.
3. **iPhone result overlay:** tap the result card to dismiss it. The dismissal tap must not pass through to the wheel; a separate second tap on the centre starts the next spin.
4. **Content wording:** Basic, Medium and High packs were all approved by the product owner on 2026-12-07; each contains 50 General + 20 18+ bilingual records.

## 12. Implementation gate

All specification and content approval gates are complete. G1 implementation may proceed on the R2 branch. This does **not** mean R2 gameplay has been accepted. Do not mark the PR ready or merge until:
1. Typecheck and production build pass on the latest branch head.
2. The owner completes manual gameplay UAT on Windows and iPhone against the acceptance criteria, including normal/accelerated timing, auto-cycle, Include 18+, overlay touch isolation, themes, audio/haptics, exit/resume and Full Screen placement.
3. Any UAT findings are fixed and retested by the owner.
