# ADR-001: Frontend foundation

- Date: 2026-12-02
- Status: Accepted for initial prototype; revisit before Backend implementation

## Context

The repository had only a README and no existing application framework or code to preserve. Phase 1 begins with Home, Create Room, Join Room, and Lobby user flows. The product must support responsive browser use and later add real-time multiplayer without binding the UI to a specific room transport.

## Decision

Start the UI prototype with:
- React 19
- TypeScript
- Vite 8
- Plain CSS in the first iteration (avoid introducing a styling framework before the visual system is approved)
- No browser storage for room state in the prototype

Use a small, typed room model in the UI. When the backend is designed, introduce a Room Service/API boundary and a real-time transport adapter rather than letting components own network logic.

## Runtime requirements

Vite 8 requires Node.js 20.19+ or 22.12+. This repository sets Node.js >=22.12.0 as its supported engine baseline.

## Why

- React provides reusable interactive screens and UI components.
- TypeScript makes room/player state and event contracts explicit.
- Vite provides a lean development server and production build.
- Plain CSS keeps initial dependencies small and allows the visual direction to be tested independently.

## Consequences and limitations

- The current implementation is only a local UI prototype.
- Room state exists in the current browser tab's React state.
- It is not a real multi-device room and is cleared on refresh.
- QR generation, invite deep links, server-side approvals, realtime presence, reconnection, host transfer, Redis TTL, and production deployment are not implemented yet.
- Backend framework, realtime transport, and runtime-state store remain architecture decisions for the next design step.

## References

- https://vite.dev/guide/
- https://vite.dev/releases
- https://react.dev/versions
