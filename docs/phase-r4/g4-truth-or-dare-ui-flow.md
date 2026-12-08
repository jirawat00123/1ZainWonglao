# G4 Truth or Dare — UI / Interaction Flow

- Phase: R4
- Owner-confirmed setup and content decisions: 2026-12-08
- Primary interaction: physical-feeling card flip

## 1. Navigation

Home → G4 Truth or Dare → Resume / Start New (when a saved G4 game exists) → Setup → Rules / Age Confirmation where applicable → Card Table.

G4 is a single-device game. Do not show participant names, player order, teams or target assignment.

## 2. Setup sequence

Render controls in this order, top to bottom:

1. **Mode**
   - General (default)
   - Exclusive 18+ / Adult
2. **Difficulty**
   - Basic (default)
   - Medium
   - High
3. **Play style**
   - Truth Only
   - Dare Only
   - Random Mix
4. **Category selection**
   - Depends on selected mode and play style.
5. **Start Game**

Changing a selection must update the eligible pool preview / category controls without drawing or consuming any record.

## 3. General category controls

- Truth Only: show six General Truth categories with multi-select.
- Dare Only: show six General Dare categories with multi-select.
- Random Mix: show two clearly separated groups: Truth categories and Dare categories. Multi-select independently in each group.
- At least one category must remain selected in every pool required by the chosen play style.
- If Random Mix has no selected Truth category or no selected Dare category, disable Start and explain which group needs a selection.
- Use Select All / Deselect All per group, not one combined control.

## 4. Adult category controls

- Selecting Adult invokes a blocking 20+ warning / confirmation.
- After confirmation, hide all General category selectors.
- Display a concise hint that all Adult Truth categories or all Adult Dare categories are combined automatically.
- Adult couple-oriented Romantic, Intimate and Sensual records are included inside the existing Adult pools; do not add a Couple selector or category.
- Random Mix uses the complete Adult Truth catalog and complete Adult Dare catalog as separate pools.
- Do not preview Adult item text before confirmation.

## 5. Rules acknowledgement

Show the standard blocking game rules modal on first entry / new setup, following the V3 pattern. It should explain:
- Truth and Dare are drawn from separate pools.
- Random Mix is balanced 50:50 while both pools have unused content.
- The app does not pick a person; people around the device decide in person.
- There is no Skip button or app-side penalty tracking. Anyone may decline and the group decides how to continue.
- Dare involving direct physical contact, intimate touch or disrobing / exposure requires specific agreement from everyone involved; anyone may stop at any time.
- Drink-related prompts may offer a voluntary sip, one agreed ordinary shot, paired toast/drink or one appropriately sized serving. A non-alcoholic alternative, water, pause or different prompt is acceptable.
- Do not include forced consumption, chugging, rapid/repeated shots, drinking competitions, oversized-container completion, dangerous quantities or intoxication goals.
- Real-device tasks may use actual apps / photos. The owner opens the service, selects the exact content and personally confirms the reveal / send action; do not access private content automatically or expose another person's private information without permission.
- For Adult, repeat the 20+ and content-separation summary; the Adult age confirmation is a separate action.

Do not insert repeated consent boilerplate into Truth records or General Dare cards.

## 6. Card table

### Initial state

- Show one face-down card.
- Show the selected game mode / difficulty as compact metadata.
- The card face is the primary interaction surface.

### Draw and reveal

- First tap: select one eligible record, persist its ID/snapshot/history and start the flip animation.
- Do not reveal the content until the flip reaches the reveal half.
- Play the card-draw / flip SFX through the shared sound-effects preference.
- Optional haptic feedback uses the shared Haptics preference and gracefully falls back to visual feedback.
- During the flip transition, ignore additional taps.
- Once the card is fully displayed, the next-card affordance becomes available on the same card surface or an obvious, adjacent action.
- Next tap draws exactly one new record and flips it into view.

### Truth card layout

- Type label: TRUTH / จริง
- Category label.
- Main prompt (Thai or English according to app language).
- Card footer indicating the user can tap to draw the next card.

Truth cards have no separate note or response capture.

### Dare card layout

- Type label: DARE / กล้า
- Category label.
- Task title.
- Main instruction.
- Optional short method/detail.
- Duration only when present in the record.
- Optional consent note only when supplied by an eligible Adult Dare record.
- No note/footer for General Dare.
- No response buttons, player selection, completion score or Skip action.

## 7. Random Mix selection

When both pools have unused items:
1. Select Truth or Dare with probability 0.5 each.
2. Draw uniformly from the selected type's unused eligible records.
3. Persist the selected item before reveal.
4. Keep each pool's history isolated.

When one pool exhausts:
- Freeze new draws and show a modal identifying the exhausted type.
- Option A resets only that type's cycle and resumes balanced 50:50.
- Option B continues only from the other type's remaining unused records.
- Preserve the remaining type's existing used history.
- If the remaining type later exhausts, show its own exhaustion modal; never silently repeat.

## 8. Resume, refresh and Start New

- Refresh returns the app to Home under the existing V3 navigation contract.
- Resume restores the exact current G4 card and current phase.
- If refresh happens during a flip, restore the same card and complete / shorten the transition; do not draw again.
- Start New resets only G4: its current card, Truth history, Dare history and cycle counters. Other game states remain unchanged.
- Language switching shows the other language of the same record ID.

## 9. Responsive and media behavior

- Windows / desktop: central or wide card with readable text and clear tap affordance.
- iPhone portrait: card fits the screen without the Music Player obscuring the content or next-card action.
- iPhone landscape: preserve readable prompt and details without clipping.
- Long Dare detail text may scroll within the card region, but the main instruction remains visually dominant.
- SFX volume is independent from Music Player volume.
- Disable SFX cleanly when the shared preference is off.
- Respect reduced-motion settings and provide a no-flip / short transition fallback.
