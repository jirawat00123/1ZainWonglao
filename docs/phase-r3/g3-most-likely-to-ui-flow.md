# G3 — Most Likely To: UI / Interaction Flow

- Phase: R3
- Game ID: `most-likely-to`
- Baseline: Phase R3 owner decisions confirmed 2026-12-08
- Status: Implemented on the Phase R3 feature branch; manual UAT pending

## 1. Setup

1. Open G3 from the Home game catalog.
2. If a saved G3 run exists, offer Resume / Start New.
3. Select General or Exclusive 18+. General is the default.
4. Selecting Exclusive 18+ requires a blocking 20+ self-confirmation and adult-content warning before Start. No adult text may appear before confirmation.
5. Select Basic / Medium / High.
6. In General, select one or more of the seven G3 categories. Select All toggles between selecting all and clearing all; at least one General category is required to start.
7. In Exclusive 18+, hide all General category selectors and show “โหมด 18+ สุ่มรวมทุกหมวดสุดแซ่บ”. The Adult pool combines all five dedicated G3 Adult categories, and switching back to General restores the earlier General selection.
8. Show the selected mode, difficulty, concise rules and difficulty description in the existing centered acknowledgement flow.
9. Start opens the G3 gameplay screen.

## 2. Six-stage round flow

### Stage 1 — Prompt entry
- Draw one unused prompt using exact game + mode + difficulty filtering. General uses the selected General categories; Adult combines all five G3 Adult categories.
- Persist prompt ID and the bilingual content snapshot.
- Run a short, polished entry animation. Do not begin the five-second reading clock until the animation has completed.

### Stage 2 — Reading window (5 seconds)
- Keep the complete prompt visible for five seconds without a numeric counter or visual progress meter.
- Play five soft ticks, one per second, during this reading window.
- Do not show POINT yet.
- Do not offer Next during the reading window.

### Stage 3 — Countdown
- Show large, unmistakable digits: 3, 2, 1.
- Each digit remains visible for one second.
- Play separate sound cues for 3, 2 and 1; the final 1 cue is stronger.
- Use the shared Sound Effects setting and volume.
- Avoid flashing or motion that makes the prompt unreadable.

### Stage 4 — POINT
- Show a high-contrast “ชี้เลย! / POINT!” callout.
- Play a distinct POINT cue when the callout appears.
- Keep the callout visible until the user presses Next.
- Do not auto-advance and do not collect taps/gestures that might be interpreted as votes.
- The group points at one another in person.

### Stage 5 — Group outcome (outside app)
- The app does not know who received the most points and must not ask the user to identify that person.
- The group may apply its house rule: the person pointed to most receives one agreed shot, according to the group's agreement.
- A tie or unclear result is settled by the group. No app-based tie-break or recount is provided.
- Drinking is voluntary. Anyone may decline or choose a non-alcoholic alternative or take a break. The application does not record the outcome.

### Stage 6 — Next
- The user taps Next.
- Select and persist the next unused prompt.
- Restart at Stage 1.

## 3. Timing and persistence contract

- Reading duration: exactly 5,000 ms after the entry animation completes.
- Countdown: 3,000 ms total, split into 3 → 2 → 1 at one second each.
- POINT stage has no automatic timeout.
- Store a phase identifier and ISO timestamp for the beginning of the timed phase. On resume, derive elapsed / remaining time from the timestamp; do not restart five seconds or the entire countdown after refresh.
- If the app is reopened after the five-second reading period, it must resume at the correct countdown digit or POINT stage. If the countdown has elapsed, show POINT.
- Use one timer source of truth; avoid competing animation callbacks and independent timers that can reveal POINT too early.
- Persist the current prompt before starting its animation so a refresh cannot consume a second prompt accidentally.
- Pause/visibility behavior must be based on saved wall-clock timestamps, not on an in-memory interval alone.

## 4. Suggested screen copy

Thai:
- Countdown: “3” → “2” → “1”
- POINT: “ชี้เลย!”
- Instruction: “ทุกคนชี้พร้อมกัน คนที่ถูกชี้มากที่สุดรับ 1 ช็อตตามข้อตกลงของวง ใครไม่สะดวกสามารถปฏิเสธได้”
- Next: “คำถามถัดไป”
- Pool exhausted: “คำถามในชุดนี้หมดแล้ว”

English:
- Countdown: “3” → “2” → “1”
- POINT: “POINT!”
- Instruction: “Everyone points at once. The person with the most votes gets one agreed shot under your group's rules. Anyone can pass.”
- Next: “Next prompt”
- Pool exhausted: “You’ve reached the end of this set”

## 5. Visual and accessibility requirements

- The prompt must remain the primary focus during reading and countdown.
- Countdown numerals are large enough to read across a table.
- POINT callout must be visually distinct and persist.
- Provide a distinct Next button only in POINT stage.
- Do not infer a vote from taps or use the screen as a vote surface.
- Support portrait and landscape on iPhone, tablet and desktop.
- Keep the Music Player floating control clear of the prompt, countdown and Next button.
- Respect reduced-motion preference.
- Sound Effects and Haptics are optional according to existing app settings; visual countdown remains sufficient without sound or vibration.

## 6. Resume behavior

- The current R3 content-pack version is stored with G3 Session state. When an older version is loaded, return G3 to Setup and clear only G3's stale prompt snapshot and used-content history.

- Restore exact current prompt and mode/difficulty/category configuration.
- Restore the exact phase:
  - entry animation may finish immediately if it was interrupted;
  - reading uses the saved start timestamp to calculate remaining time;
  - countdown resumes at the correct number;
  - POINT stays until Next.
- Resume never rerolls the current prompt and never records people, votes or outcomes.
- Start New resets only G3 after confirmation.
