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
- feature/v2-phase-3-gameplay-content-packs: accepted Phase 3A; merged into main.
- feature/v2-phase-3b-truth-dare-quiz: accepted Phase 3B; merged into main.
- feature/v2-phase-3-foundation-shared-rules: Phase 3 Foundation shared difficulty, categories, skip/quota, scoring, acknowledgement, and safety rules; implementation/UAT in progress.
- feature/phase-1-home-room-foundation: retained V1 Room prototype; Draft PR #1 is intentionally not merged.

## Current implementation status

- Phase 0: accepted and merged.
- Phase 1: accepted and merged — Home, bilingual catalogue, player management.
- Phase 2: accepted and merged — game settings, generic GameRun lifecycle, persistent Party Session.
- Phase 3A: accepted and merged — G1 Random Wheel, G2 Never Have I Ever, and G3 Most Likely To. Starter packs are smaller than full release targets.
- Phase 3B: accepted and merged — G4 Truth or Dare and G5 Quiz. Starter packs remain smaller than approved full-release quantities.
- Phase 3 Foundation: shared rules implementation in progress. Current branch includes central per-game policy, persisted rule state, pre-game acknowledgement modal, G1–G5 Skip/quota controls, Safety Stop and unsuitable-task replacement, live quota status, organizer difficulty-change acknowledgement, G3 follow-up task, and completed-game rule summary. Extend controls to G6–G9 as those gameplay screens are implemented; adult content packs remain in Phase 3E.
- Phase 3C: G6 Charades, G7 Reaction Test, and G8 King's Cup are next after Foundation acceptance.
- Phase 3D: G9 Deep Talk Couples.
- Phase 3E: full content-pack expansion, 18+ content packs, and end-to-end integration/UAT.

## Development environment

- Node.js 22.12 or newer
- npm 10 or newer

## Run locally

    npm install
    npm run dev

## Validate

    npm run typecheck
    npm run build
