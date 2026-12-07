# G1 Random Wheel — UI Flow and Interaction Map

This document records the owner-approved G1 flow and the current implementation contract for Phase R2. Gameplay implementation is in progress; manual UAT remains pending.

## Flow

```mermaid
flowchart TD
    A[Home] --> B[Select G1 Random Wheel]
    B --> C{Saved G1 run?}
    C -->|Yes| D[Resume / Start New]
    C -->|No| E[Game Setup]
    D -->|Start New| E
    D -->|Resume| P[Gameplay]
    E --> F[Choose Basic / Medium / High]
    F --> G[Choose style A / B / C]
    G --> H{Include 18+?}
    H -->|No| J[General pool]
    H -->|Yes| I[18+ warning and consent]
    I -->|Decline| J
    I -->|Confirm| K[General + 18+ mixed pool]
    J --> L[Start and acknowledge rules]
    K --> L
    L --> P
    P --> Q[Tap centre to spin]
    Q --> R[10-second spin]
    R -->|One tap during spin| S[Accelerated deceleration ~1.5s]
    S --> T[Selected segment stops and glows]
    R --> T
    T --> U[Wait 1 second]
    U --> V[Reveal result card + particle / SFX / Haptics]
    V --> W[Return to wheel interaction]
    W --> Q
    P --> X[Style icon A / B / C]
    X --> P
    P --> Y[Exit game]
    Y --> Z{Confirm exit?}
    Z -->|No| P
    Z -->|Yes| A
    T --> AA{All eligible items drawn once?}
    AA -->|No| W
    AA -->|Yes| AB[Auto-shuffle a new cycle]
    AB --> W
```

## Layout behavior

| Viewport | Wheel | Result |
|---|---|---|
| Desktop / wide | Large wheel on left | Large persistent result panel on right |
| iPhone / narrow portrait | Centre aligned, use available height | Centre overlay card, dim backdrop, wheel/pointer visible behind |
| Tablet / landscape | Adapt between split and stacked layout using available width | Keep result readable without shrinking the wheel excessively |

## Interaction contracts

- Tap the wheel centre when idle/result-ready to spin.
- One tap while spinning requests early deceleration; it never rerolls the selected item.
- Ignore additional early-deceleration taps during the same spin.
- The chosen result is hidden until the wheel has stopped and the 1-second reveal delay has elapsed.
- After reveal, the Desktop result remains in the right-side panel. On iPhone, tap the result overlay to dismiss it; stop propagation and block the underlying wheel tap. A separate second tap on the centre starts the next spin.
- Changing style is cosmetic; it must not reset the current outcome or draw bag.
- The selected segment stays visible at all times. The same eligible pool is shown even after items are drawn; there are no used markers or counts.
- After the final eligible item in a draw cycle, automatically start a new shuffle cycle, with no end-of-pool modal. The previous cycle's last item is excluded from the first draw when possible.
