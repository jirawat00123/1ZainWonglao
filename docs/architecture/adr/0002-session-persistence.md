# ADR 0002: Persistent Party Session and reset boundary

- Status: Accepted by Product Scope V2.2
- Date: 2026-12-02

## Context

The approved requirement says that players, scores, and used-content history remain available after refresh, closing the tab, or restarting the browser in the same browser profile. The user also approved a Party Session-level no-repeat policy.

## Decision

Persist the active Party Session and its score ledger and used-content history in IndexedDB. Keep the player roster and personal preferences separately so they can be reused. Provide an explicit "New Party Session" action that starts a clean score/no-repeat history while retaining the roster and personal preferences.

## Consequences

- A browser restart does not implicitly create a new Party Session.
- A new Party Session is an explicit user action.
- Clearing site data can still erase the local records.
- No cross-device transfer or cloud backup is included in First Release.
