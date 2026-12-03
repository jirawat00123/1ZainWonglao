# 1ZainWonglao

**Product baseline: Product Scope V3.0 — approved 2026-12-03**

A local-first, single-device party-game web app. One shared device presents randomized prompts, commands, cards, and timed interactions while people coordinate and participate in person.

## V3 active product scope

- Active games: G1 Random Wheel, G2 Never Have I Ever, G3 Most Likely To, G4 Truth or Dare, G7 Reaction Test, G8 King's Cup, and G9 Deep Talk.
- Temporarily disabled: G5 Quiz and G6 Charades.
- One Party Session can contain multiple games. Each game retains its own difficulty, current displayed content, interaction state, and no-repeat history.
- No player roster, player/team turns, team mode, in-app voting, scores, rankings, Skip controls, or player-specific results.
- Thai and English content are stored together on every content item.
- Local-first persistence on the same browser profile/device. No accounts, backend, rooms, or cross-device synchronization.
- Content ships in versioned repository-owned packs. No Admin Dashboard or user-created content editor is included.
- A new Party Session clears per-game states and used-content history. An exhausted game pool is reset only after an explicit choice for that game.

## V3 active game list

| ID | Game | Status |
|---|---|---|
| G1 | Random Wheel | Active |
| G2 | Never Have I Ever | Active |
| G3 | Most Likely To | Active |
| G4 | Truth or Dare | Active |
| G5 | Quiz | Temporarily disabled |
| G6 | Charades | Temporarily disabled |
| G7 | Reaction Test | Active |
| G8 | King's Cup | Active |
| G9 | Deep Talk | Active |

## Repository and delivery status

- `main` is the last V2 implementation baseline (current main snapshot was audited in Phase R0).
- Phase R0 architecture revision is being documented on `feature/v3-phase-r0-architecture-revision`.
- Legacy PR #7 (V2 shared skip/quota/scoring rules) remains Draft and must not be merged as-is because its behavior conflicts with V3.
- V3 implementation starts only after the Phase R0 architecture/scope review is accepted.
- The V2 source code is retained during architecture review; no legacy player/session data is deleted by R0.

## Development environment

- Node.js 22.12 or newer
- npm 10 or newer

## Run locally

    npm install
    npm run dev

## Validate

    npm run typecheck
    npm run build

## Current implementation notes

The existing `main` branch still contains V2 player/team/GameRun implementation. V3 requirements are not yet implemented in runtime code. See:

- `docs/product/master-requirements-v3.md`
- `docs/architecture/adr/0007-multi-game-session-state.md`
- `docs/architecture/adr/0008-game-specific-content-and-interactions.md`
- `docs/phase-r0/phase-r0-architecture-revision.md`

The product owner performs browser UAT. Each implementation Phase is merged only after manual acceptance and successful CI.
