# ADR 0004: Reusable game-run lifecycle and persistent Party Session

- Status: Accepted as the Phase 2 implementation direction; awaiting product-owner UAT.
- Date: 2026-12-02

## Context

Product Scope V2.2 requires a single-device game flow with reusable difficulty settings, round/turn control, and a Party Session that survives refreshes and browser restarts in the same browser profile. The player roster and personal preferences must remain available when a new Party Session is started.

## Decision

1. Keep game configuration and lifecycle rules in pure TypeScript modules, separate from React presentation.
2. Represent one active game with a serializable GameRun snapshot: game ID, difficulty, amount, participants, teams, turn order, current round, current turn, and lifecycle status.
3. Persist the active Party Session in a dedicated IndexedDB database named `1zw-v2-party-data`. Keep the existing Phase 1 roster database unchanged to avoid a blocked version upgrade caused by two independently opened database connections.
4. Store the active GameRun, score ledger, and used-content IDs under one active Party Session record. Score and content-selection behavior will be implemented in later phases.
5. Require explicit confirmation before creating a new Party Session. A new session clears its game run, score ledger, and used-content history; it does not clear player roster or local preferences.
6. Use a generic player/team turn sequence for Phase 2. Add game-specific turn and advancement policies during Phase 3 without coupling them to the persistence layer.

## Consequences

- Game state is local to the current browser profile and device; there is no server or cross-device synchronization.
- A saved game can be resumed after browser restart.
- Teams are stored as part of the GameRun snapshot and cannot be modified while that run is active.
- Clearing browser site data can remove the Party Session.
- Score calculation, ranking, and no-repeat selection remain separate future concerns.
