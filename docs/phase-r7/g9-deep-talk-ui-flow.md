# G9 Deep Talk — UI / Interaction Flow

- **Phase:** R7
- **Game ID:** `deep-talk-couples`
- **Languages:** Thai / English
- **Status:** Initial flow prepared for owner review

## 1. Entry

Home game card → G9 setup.

When an existing G9 run is saved, show **Resume game** and **Start a new game**. Resume restores the exact prompt and every setup dimension. Start New resets only G9's content history and current prompt.

## 2. Setup order

The setup page presents five independent groups:

1. **Content mode:** General / Adult.
2. **Conversation context:** Couples / Dating & Crush / Friends / Friend Group / Open to All.
3. **Difficulty:** Basic / Medium / High.
4. **Conversation depth:** Getting to Know You / Reflective / Deep / Intimate.
5. **Categories:** multi-select from the selected mode's own category catalog.

The selected difficulty and selected depth have separate explanatory text. The UI must not display them as one control.

### General mode

- Show only General categories.
- Hide 18+.
- All General questions remain non-adult, including High + Intimate.

### Adult mode

- Show the 20+ explanation and explicit confirmation before any Adult content can load, preview or reveal.
- Show only Adult categories.
- Display the 18+ category as a separate opt-in category.
- Selecting 18+ opens a dedicated warning and requires an additional acknowledgement before its content can be revealed.
- The acknowledgement applies only to opening the 18+ category in this G9 setup; it is not consent to answer any prompt.

### Validation

Start Game is enabled only when:
- a valid context is selected;
- one difficulty and one depth are selected;
- at least one category is selected;
- the exact content pool has eligible records;
- Adult acknowledgement is complete for Adult mode; and
- 18+ acknowledgement is complete when 18+ is selected.

Do not silently change filters to make Start Game available.

## 3. Pre-game explanation

Before play, show a centered modal with:
- selected mode and its content boundary;
- selected context;
- selected difficulty and its explanation;
- selected depth and its separate explanation;
- selected categories and their record count;
- voluntary-answer and privacy reminder;
- separate 20+ / 18+ acknowledgement state where applicable.

The modal has one primary action: **I understand — Start game**. It does not ask participants to acknowledge one by one.

## 4. Gameplay screen

- One prompt is shown per screen/card.
- Use a subtle entrance/reveal animation with reduced-motion support.
- Display the prompt in the currently selected interface language.
- Display the category and depth as small contextual metadata, not as competing headlines.
- Primary action: **Next question**.
- Secondary actions: **Exit game** / back to Home using the existing shared navigation.
- Do not show player names, response buttons, answer fields, votes, timers, scores or skip penalties.
- Anyone may choose not to answer. The app does not detect or store that choice.

## 5. Pool exhaustion

When no unused record remains for the exact active configuration:
- show a clear **No questions left in this selection** state;
- offer **Start this content cycle again** and **Exit game**;
- restarting resets only G9 used IDs for the new cycle;
- do not silently widen context, depth, difficulty, mode or category selection;
- do not repeat an item automatically.

## 6. Persistence and language

- Persist mode, context, difficulty, depth, selected categories, age/category acknowledgement, current prompt snapshot, used IDs and cycle number.
- Language switching re-localizes the same prompt ID; it does not draw a new prompt or change history.
- Refresh during an active run returns to the exact current prompt.
- A content-pack version change invalidates only G9 stale content and returns G9 to Setup.
