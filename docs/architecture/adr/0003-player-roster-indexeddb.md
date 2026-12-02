# ADR 0003: Persist player roster in IndexedDB

- Status: Accepted for Phase 1
- Date: 2026-12-02

## Context

The approved requirement says that the player roster remains available after refresh, closing the tab, and restarting the browser in the same browser profile. The app is local-first, single-device, and has no account or backend.

## Decision

Store player roster records in IndexedDB. Each participant receives a stable local ID, name, created/updated timestamps, and an explicit sort order. Keep display preferences in localStorage.

## Consequences

- Player IDs remain unique even when two people use the same display name.
- Reordering is persisted.
- Browser/site-data clearing can remove the roster.
- No cloud backup or cross-device sync is provided.
- Future schema changes must use versioned IndexedDB migrations.
