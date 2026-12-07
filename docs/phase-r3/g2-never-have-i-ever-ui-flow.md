# G2 — Never Have I Ever: UI / Interaction Flow

- Phase: R3
- Game ID: `never-have-i-ever`
- Baseline: Phase R3 owner decisions confirmed 2026-12-07
- Status: Approved design specification; implementation pending

## 1. Setup

1. Open G2 from the Home game catalog.
2. If a saved G2 run exists, offer Resume / Start New before replacing its state.
3. Select one content mode:
   - General (default)
   - Exclusive 18+
4. For Exclusive 18+, show the blocking 20+ self-confirmation and adult-content warning before allowing Start. Do not fetch or display adult prompts before confirmation.
5. Select Basic / Medium / High. The difficulty explanation must reflect the approved party tone.
6. Select one or more of the six G2 categories. Provide Select All and clear category selected-state styling. General categories are selected by default for a new General run.
7. Show the selected mode, difficulty, categories, content-intensity explanation and concise rules.
8. The first entry / changed configuration uses the existing centered rules acknowledgement modal. Adult acknowledgement is separate and must not be treated as consent to every statement.
9. Start opens the card gameplay screen.

## 2. Card gameplay screen

Primary visual hierarchy:
- Large central card as the dominant control.
- Category icon and category label.
- Difficulty label.
- One large bilingual statement in the selected app language.
- A compact house-rule note below the card.
- No progress, used-content or remaining-content counter.

Card states:
- **Face down / ready:** show the card back and a clear Tap to reveal hint.
- **Transitioning:** play the card flip / reveal animation. Prevent double-tap from selecting two records during the transition.
- **Revealed:** show the selected statement. Tapping the card or accessible Next button draws the next unused eligible statement.

## 3. Interaction details

- First tap selects one record from the current eligible pool and reveals it.
- Every later tap selects the next unused record and transitions to it.
- The selected content ID and Thai/English snapshot are saved before the next interaction becomes available.
- Language switching renders the other language of the same ID; it does not count as a new draw.
- No “I have done this” / “I have never done this” buttons exist.
- No response, name, drink choice, sip or shot is recorded by the app.
- If a person has done the statement, they may voluntarily take a sip / one agreed shot under the group's rules. The note must state that drinking is optional and declining is allowed.
- If a tap happens during animation, ignore it or queue only one subsequent action; never skip multiple records unexpectedly.

## 4. Suggested screen copy

Thai:
- Card back: “แตะเพื่อเปิดการ์ด”
- Next hint: “แตะการ์ดเพื่อไปต่อ”
- House rule: “ใครที่เคยทำ อาจจิบหรือรับ 1 ช็อตตามข้อตกลงของวง ใครไม่สะดวกข้ามได้”
- Pool exhausted: “คำถามในชุดนี้หมดแล้ว”
- Restart cycle: “เริ่มชุดคำถามใหม่”
- Exit: “ออกจากเกม”

English:
- Card back: “Tap to reveal”
- Next hint: “Tap the card for the next one”
- House rule: “If you’ve done it, you may take a sip or one agreed shot. Anyone can pass.”
- Pool exhausted: “You’ve reached the end of this set”
- Restart cycle: “Start a fresh cycle”
- Exit: “Exit game”

## 5. Accessibility and responsive behavior

- Card and Next action must be keyboard-operable and expose an accessible button role/name.
- Do not rely on color alone for selected category or mode.
- Statement text must remain readable in narrow portrait screens and large desktop layouts.
- Long statements wrap naturally and must not be clipped by the card.
- Respect reduced-motion preference by shortening or simplifying the card animation without changing the draw result.
- Touch targets must be comfortably tappable on iPhone.
- The floating Music Player remains available and does not overlap the central card or the primary Next affordance.

## 6. Resume behavior

- Resume restores the last selected mode, difficulty, categories, exact statement ID and snapshot.
- If refresh occurs during a flip animation, restore the already selected statement and complete/reduce the transition; do not select another record.
- Resume does not reset used-content history.
- Start New resets only G2 and only after the user confirms the action.
