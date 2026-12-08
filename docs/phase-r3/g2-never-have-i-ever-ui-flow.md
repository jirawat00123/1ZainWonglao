# G2 — Never Have I Ever: UI / Interaction Flow

- Phase: R3
- Game ID: `never-have-i-ever`
- Baseline: Phase R3 owner decisions confirmed 2026-12-08
- Status: Implemented on the Phase R3 feature branch; manual UAT pending

## 1. Setup

1. Open G2 from the Home game catalog.
2. If a saved G2 run exists, offer Resume / Start New before replacing its state.
3. Select one content mode:
   - General (default)
   - Exclusive 18+
4. For Exclusive 18+, show the blocking 20+ self-confirmation and adult-content warning before allowing Start. Do not fetch or display adult prompts before confirmation.
5. Select Basic / Medium / High. The difficulty explanation must reflect the approved party tone.
6. In General, select one or more of the six G2 categories. Select All toggles between selecting every category and clearing all. Clearing all temporarily is allowed, but Start remains disabled until at least one category is selected.
7. In Exclusive 18+, hide all General category selectors and show “โหมด 18+ สุ่มรวมทุกหมวดสุดแซ่บ”. The Adult pool combines all five dedicated G2 Adult categories; switching back to General restores the previous General selection.
8. Show the selected mode, difficulty, content-intensity explanation and concise rules.
9. The first entry / changed configuration uses the existing centered rules acknowledgement modal. Adult acknowledgement is separate and must not be treated as consent to every statement.
10. Start opens the card gameplay screen.

## 2. Card gameplay screen

Primary visual hierarchy:
- Large central card as the dominant control.
- Category icon and category label from the current mode's category catalog (General or Adult).
- Difficulty label.
- One large bilingual statement in the selected app language.
- A compact house-rule note below the card.
- No progress, used-content or remaining-content counter.

Card states:
- **Face down / ready:** show the card back and a clear Tap to reveal hint.
- **Transitioning:** shuffle motion, short suspense pause with a subtle shake, then a card-flip reveal. Prevent double-tap from selecting two records during the transition.
- **Revealed:** show the selected statement. Tapping the card is the only draw/next interaction and draws the next unused eligible statement.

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

- The card button must be keyboard-operable and expose an accessible button role/name.
- Do not rely on color alone for selected category or mode.
- Statement text must remain readable in narrow portrait screens and large desktop layouts.
- Long statements wrap naturally and must not be clipped by the card.
- Respect reduced-motion preference by shortening or simplifying the card animation without changing the draw result.
- Touch targets must be comfortably tappable on iPhone.
- The floating Music Player remains available and does not overlap the central card or its tap hint.

## 6. Resume behavior

- The current R3 content-pack version is stored with G2 Session state. When an older version is loaded, return G2 to Setup and clear only G2's stale prompt snapshot and used-content history.

- Resume restores the last selected mode, difficulty, categories, exact statement ID and snapshot.
- If refresh occurs during a flip animation, restore the already selected statement and complete/reduce the transition; do not select another record.
- Resume does not reset used-content history.
- Start New resets only G2 and only after the user confirms the action.
