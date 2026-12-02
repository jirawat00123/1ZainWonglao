# ADR 0001: Local-first single-device application

- Status: Accepted by Product Scope V2.2
- Date: 2026-12-02

## Context

First Release is designed for a group sharing one device. There are no user accounts, rooms, server, cross-device multiplayer, or cloud sync. All nine games must work offline after first installation and required content packs are downloaded.

## Decision

Build a client-only React + TypeScript application. Store small user preferences in localStorage and structured roster/session/game/result/history/content data in IndexedDB. Ship content as versioned JSON packs. Add PWA Service Worker and content caching in the dedicated Offline/PWA phase.

## Consequences

- The app must be usable without a backend.
- Data is scoped to one browser profile and device.
- Browser/site-data clearing can remove local data and must be explained to users.
- Offline updates must not overwrite or erase saved sessions and results.
- Room & Multiplayer and Expense Management are separate future modules.
