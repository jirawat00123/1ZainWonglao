# 1ZainWonglao

**Product Scope V2.2 — approved**

1ZainWonglao is a local-first party-game web app. Players share one device, select a game, set up participants, and play together without creating rooms, accounts, or multiplayer sessions.

## First Release boundaries

- Nine games: Random Wheel, Never Have I Ever, Most Likely To, Truth or Dare, Quiz, Charades, Reaction Test, King's Cup, and Deep Talk Couples.
- One shared device; no room, account, server-side multiplayer, or cross-device synchronization.
- Thai and English UI/content, with six personal themes.
- Player roster, Party Session, results, and no-repeat history persist in the same browser profile until the user starts a new Party Session or clears site data.
- Offline play for all nine games after first installation and all required content packs are downloaded.
- No Admin Dashboard in First Release. Content is shipped with the app as typed JSON packs.
- Room & Multiplayer and Expense Management remain future modules.

## Repository strategy

- main: stable release branch.
- feature/v2-phase-0-foundation: clean V2 foundation, created from main.
- feature/phase-1-home-room-foundation: V1 Room System prototype, retained as a future module. Its Draft PR #1 is intentionally not merged.

## Development environment

- Node.js 22.12 or newer
- npm 10 or newer

## Run locally

    npm install
    npm run dev

## Validate

    npm run typecheck
    npm run build

## Current phase

Phase 0 — Project Foundation & V2 Reset. This phase establishes the clean project shell, design tokens, architecture and data-model proposals. Game catalogue and gameplay features begin in later phases.
