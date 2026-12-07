# G1 Random Wheel — Revised UI Flow and Interaction Contract

- Status: Revised G1 rework flow approved 2026-12-07.
- The old Include 18+ / mixed-pool flow and no-repeat cycle are superseded.
- Engineering plan: `g1-rework-implementation-plan.md`.

## Flow

```mermaid
flowchart TD
    A[Home] --> B[Select G1 Random Wheel]
    B --> C{Saved compatible G1 run?}
    C -->|Yes| D[Resume / Start New]
    C -->|No| E[Game Setup]
    D -->|Start New| E
    D -->|Resume| N[Gameplay]
    E --> F{Select mode}
    F -->|General| G[General Mode]
    F -->|Adult 20+| H[20+ warning and acknowledgement]
    H -->|Decline| E
    H -->|Confirm| I[Adult Mode]
    G --> J[Choose Basic / Medium / High]
    I --> J
    J --> K[Choose Carnival / Casino Premium / Mobile Party Game]
    K --> L[Show shot-size, consent, refusal and pause notice]
    L --> M[Rules acknowledgement]
    M --> N[Gameplay]
    N --> O[Tap wheel centre]
    O --> P[Category RNG: six fixed categories]
    P --> T[Task RNG: lock one task from selected mode / difficulty / category]
    T --> Q[10-second spin; keep task hidden]
    Q -->|One tap during spin| R[Accelerated stop about 1.5 seconds]
    Q --> S[Wheel stops on chosen category]
    R --> S
    S --> U[Wait 1 second]
    U --> V[Reveal locked result card]
    V --> W[Complete / agree / decline / pause]
    W --> O
    N --> X[Change visual theme]
    X --> N
    N --> Y[Exit game]
    Y --> Z{Confirm exit?}
    Z -->|No| N
    Z -->|Yes| A
```

## Setup

1. Choose exactly one mode: General or Adult.
2. Adult mode is intended only for people aged 20+ and must show an age/content warning and acknowledgement.
3. Choose Basic, Medium or High within the selected mode.
4. Choose one wheel theme: Carnival, Casino Premium or Mobile Party Game.
5. Show the shared shot-size / refusal / pause notice. Adult setup also explains that consent is required for every individual physical or intimate task.
6. Start after the rules acknowledgement.

There is no Include 18+ toggle, no mixed General + Adult pool, no category picker, and no player roster.

## Wheel and randomization

- Exactly six equal category slices are visible at all times.
- Order: Duel → Quick Reflex → Chaos Rule → Neighbor Challenge → Shot Penalty → Luck / Wildcard.
- Category RNG picks a category independently. A category may repeat on consecutive spins.
- The selected category is fixed before the animation starts.
- Once the category is selected, Task RNG locks one record from only the selected mode + difficulty + category pool before animation begins. Keep the task hidden until the reveal.
- A task may repeat, including immediately.
- No shuffle bag, no used IDs, no no-repeat filter, no content cycle, no remaining/used counter, and no pool-exhausted modal.
- Changing a theme never changes the selected/pending category or task.

## Timing

| Action | Required timing |
|---|---:|
| Normal spin | Exactly 10 seconds |
| Accelerated stop after one tap | Approximately 1.5 seconds |
| Reveal delay after visible stop | Exactly 1 second |

- One tap during a spin requests acceleration of the same category; it is not a reroll.
- Ignore additional acceleration taps until the wheel stops.
- The result must not appear while the wheel is still moving.
- Windows Desktop and iPhone use the same elapsed-time animation logic.

## Result card

- Display category icon/name, task title and full instruction.
- Show the time limit and any specified shot penalty.
- Adult cards must include the per-task consent statement: all involved parties must consent; anyone uncomfortable may choose the shot alternative immediately.
- Desktop: wheel at left, result panel at right.
- iPhone: centred wheel, result overlay with dim backdrop. The dismissal tap must not pass through to the wheel; a second separate tap starts another spin.

## Exit and resume

- Exit during play requires confirmation.
- Resume restores only a compatible new-format G1 session.
- A pre-rework saved G1 session uses old mixed-pool / no-repeat fields and is incompatible. Reset or migrate only G1; preserve all other game data.
- Refresh returns Home according to the V3 app navigation contract.

## Shared media behavior

- Sound effects use existing SFX enable/volume preferences and must not affect Music Player volume.
- Haptics use existing preferences and fall back to visual feedback when unsupported.
- Theme changes do not reset audio preferences or session state.

