# 1ZainWonglao

**Product Scope V2.2 — approved**

A local-first party-game web app. Players share one device, select a game, set up participants, and play together without creating rooms, accounts, or multiplayer sessions.

## First Release boundaries

- Nine games: Random Wheel, Never Have I Ever, Most Likely To, Truth or Dare, Quiz, Charades, Reaction Test, King's Cup, and Deep Talk Couples.
- One shared device; no room, account, server-side multiplayer, or cross-device synchronization.
- Thai and English UI/content, with six personal themes.
- Player roster, Party Session, results, and no-repeat history persist in the same browser profile.
- Offline play for all nine games after first installation and all required content packs are downloaded.
- No Admin Dashboard in First Release. Content is shipped with the app as versioned JSON packs.
- Room & Multiplayer and Expense Management remain future modules.

## Repository strategy

- main: stable baseline.
- feature/v2-phase-0-foundation: accepted Phase 0 foundation.
- feature/v2-phase-1-home-catalog-player-management: accepted Phase 1.
- feature/v2-phase-2-game-engine-session-flow: accepted Phase 2.
- feature/v2-phase-3-gameplay-content-packs: Phase 3A first playable game batch; awaiting owner testing.
- feature/phase-1-home-room-foundation: retained V1 Room prototype; Draft PR #1 is intentionally not merged.

## Current implementation status

- Phase 0: accepted and merged.
- Phase 1: accepted and merged — Home, bilingual catalogue, player management.
- Phase 2: accepted and merged — game settings, generic GameRun lifecycle, persistent Party Session.
- Phase 3A: G1 Random Wheel, G2 Never Have I Ever, and G3 Most Likely To are implemented as the first playable batch. Starter packs are smaller than full release targets; G4–G9 and pack expansion remain in progress.

## Development environment

- Node.js 22.12 or newer
- npm 10 or newer

## Run locally

    npm install
    npm run dev

## Validate

    npm run typecheck
    npm run build
