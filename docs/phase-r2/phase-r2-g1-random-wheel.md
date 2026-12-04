# Phase R2 — G1 Random Wheel

- **Project:** 1ZainWonglao
- **Approved product baseline:** V3.0 with V3.1 amendment
- **Phase:** R2 — G1 Random Wheel
- **Branch:** `feature/v3-phase-r2-g1-random-wheel`
- **Base:** `main` after R1 merge `4b906a991232819c76f4004a708b7ffea37722c6`
- **Status:** In development; owner UAT required before merge
- **Delivery rule:** Keep the R2 pull request Draft until CI passes and the product owner completes real-device UAT.

## 1. Objective

Deliver the first fully playable V3 game. Replace the G1 foundation/status placeholder with a real Random Wheel that presents individual-targeted commands for the selected difficulty, saves the current result and no-repeat history in the existing Party Session, and resumes safely after refresh.

## 2. G1 product behavior

1. Do not ask for player names, select a participant, create teams, or expose a category picker.
2. Use a versioned bilingual (Thai/English) content pack. The initial R2 pack contains 12 commands for Basic, 12 for Medium, and 12 for High.
3. The wheel displays exactly the commands that remain unused for the selected difficulty. Its segment count decreases by one after each completed spin.
4. Select uniformly from the unused pool. Do not repeat a command during the current G1 content cycle.
5. The wheel spins several fast rotations and decelerates smoothly to place the selected segment under the fixed pointer. The complete command is shown only when the wheel stops.
6. A tap on the central wheel starts a spin. After a result is shown, another tap starts the next spin.
7. Spin, tick and stop effects use the shared Sound Effects preference and independent Sound Effects volume. The Music Player remains independent.
8. Haptics respect the Haptics preference and feature detection. A visual pulse accompanies the result; the app does not claim it can verify physical vibration.
9. Persist the selected outcome ID, bilingual content snapshot, wheel rotation, used IDs and cycle number in G1's existing `GameSessionState`.
10. After refresh, the app opens Home as before. Selecting G1 and resuming restores the last displayed command and used-content history without auto-entering a game.
11. When the pool is exhausted, show an explicit choice: start a new G1 content cycle or exit G1. Never repeat automatically. Starting a new cycle clears only G1's used IDs and increments its cycle number.
12. Starting a new G1 game resets only G1 state; other game states and the Party Session remain intact.

## 3. Initial content inventory

| Difficulty | Commands | Notes |
|---|---:|---|
| Basic | 12 | Light, easy-to-follow commands |
| Medium | 12 | More involved participation and creativity |
| High | 12 | Expressive and quick-thinking commands |
| **Total** | **36** | Thai and English text stored together |

The content is written as voluntary party activities. The wheel does not assign a participant or enforce an activity.

## 4. Technical design

- Content: `src/v3/games/randomWheelContent.ts`
- Pure selection/rotation helpers: `src/v3/games/randomWheel.ts`
- UI: `src/components/games/RandomWheelGame.tsx`
- Persistence: reuse `src/v3/model.ts` and the existing Party Session repository; do not create a second storage system.
- The existing `random-wheel` interaction state stores `currentOutcomeId`, `rotation`, and the result phase.
- The existing `currentContentId`, `currentContentSnapshot`, `usedContentIds`, and `cycleNumber` remain the source of resumable state.
- No backend, network request, account, external randomization service, or additional media library is introduced.

## 5. Manual UAT checklist

1. Create a new G1 game, select Basic, start and acknowledge the rules.
2. Verify the wheel starts with 12 segments for Basic; verify no player/team/category selector exists.
3. Spin repeatedly. Verify the wheel visibly accelerates/decelerates, the selected outcome lands under the pointer, and the full prompt appears only after the wheel stops.
4. Verify the count goes 12 → 11 → 10 and the same outcome does not appear again within the cycle.
5. Complete all 12 commands. Verify an exhaustion dialog appears with only the explicit **Start new cycle** and **Exit game** choices; no command repeats automatically.
6. Start a new cycle. Verify the count returns to 12, the cycle number increments, and only G1 history resets.
7. Exit G1 and open another game. Verify its saved state and content history remain unchanged.
8. Switch language after a result. Verify the same result appears in the other language and is not rerolled.
9. Refresh after one or more spins. Verify Home appears; select G1, choose Resume, and confirm the last result, wheel rotation and used-content count are restored.
10. Choose Start New for G1. Verify only G1 resets.
11. Turn Sound Effects off and verify spin/tick/stop effects are silent. Turn them on and verify the effects use the configured volume.
12. Verify Haptics on/off behavior and visual feedback where vibration is unsupported.
13. Test the wheel in desktop, phone portrait, phone landscape and Full Screen. Verify no visible scrollbar appears and all controls/result text remain reachable.
14. Verify Music Player playback and volume are not affected by G1 Sound Effects.

## 6. Automated validation

- `npm run build` (TypeScript typecheck and production build).
- GitHub Actions validation must pass on the R2 head commit.
- **CI PASS** on branch head `32be498cf0808ff84c12adb5ec1cb4740b06281d`: run [47291781858](https://github.com/jirawat00123/1ZainWonglao/actions/runs/47291781858), Frontend typecheck and build succeeded.
- The product owner performs manual gameplay UAT; CI does not replace real-device testing.
- Do not merge R2 until all UAT items pass and the owner explicitly accepts the phase.

## 7. Out of scope

- G2 Never Have I Ever, G3 Most Likely To, G4 Truth or Dare, G7 Reaction Test, G8 King's Cup, and G9 Deep Talk gameplay.
- Player roster, participant assignment, team mode, votes, scores, leaderboards, skip controls, and player-specific results.
- Backend, login, rooms, cloud sync, and online multiplayer.
