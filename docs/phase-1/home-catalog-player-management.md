# Phase 1 — Home, Game Catalog & Player Management

**Project:** 1ZainWonglao  
**Product baseline:** Product Scope V2.2  
**Branch:** feature/v2-phase-1-home-catalog-player-management  
**Status:** Initial implementation — awaiting owner testing.

## Goal

Deliver the first useful entry flow for V2: users open the app, discover one of nine games, search/filter/browse the catalogue, choose a game, and prepare a persistent player roster on the same device.

This phase is limited to Home, Game Catalog, game selection, and Player Management. It does not implement game rules, question packs, game settings, scoring, results, teams, no-repeat gameplay, 18+ activation, Admin, Service Worker, or offline cache.

## In-scope functions

### Home
- Responsive app shell.
- Featured game panel.
- Random game picker.
- Personal language and theme preferences.
- Navigation to Home and Player Management.

### Game Catalog
- All nine approved games displayed.
- Games grouped by broad discovery categories: Party & Social, Conversation, Knowledge & Quiz, Skills & Challenges, Couples & Relationships.
- Search matches Thai and English game names and descriptions.
- Category filters.
- Grid/card and list view.
- Game cards open a preparation page with the selected game's description.

### Player Management
- Set the participant count before entering names.
- Add and remove participants without a product-level minimum or maximum.
- Edit names.
- Change player order using accessible move-up/move-down controls.
- Validate that at least one participant exists and all names are filled before confirming.
- Player roster is stored locally in IndexedDB and restored after page refresh, closing the tab, or restarting the browser in the same browser profile.
- Duplicate display names are allowed at this phase; IDs remain unique.

### Preparation boundary
- Selecting a game opens a pre-game player preparation screen.
- The player roster can be reviewed and confirmed.
- Confirmation reports readiness for the later game-setup phase; it does not start gameplay in Phase 1.

## Persistence

- Preferences: localStorage (language and personal theme).
- Player roster: IndexedDB store players, with stable local IDs, timestamps, and explicit ordering.
- The roster persists across browser restarts in the same browser profile.
- Clearing site data can erase this local roster.
- No server, user account, cloud backup, or cross-device synchronization.

## Supported game catalogue

| ID | Game | Discovery category |
|---|---|---|
| G1 | Random Wheel | Party & Social |
| G2 | Never Have I Ever | Party & Social |
| G3 | Most Likely To | Conversation |
| G4 | Truth or Dare | Party & Social |
| G5 | Quiz | Knowledge & Quiz |
| G6 | Charades | Skills & Challenges |
| G7 | Reaction Test | Skills & Challenges |
| G8 | King's Cup | Party & Social |
| G9 | Deep Talk Couples | Couples & Relationships |

Discovery categories are for browsing only. They do not replace the game-specific content categories defined in Product Scope V2.2.

## Acceptance checklist

### Home and catalogue
- [ ] Home opens without room creation, join-room, room code, or account controls.
- [ ] All nine games appear in the catalogue.
- [ ] Featured game can be selected.
- [ ] Random selection opens a game from the currently visible filtered results.
- [ ] Search finds games by Thai and English name/description.
- [ ] Category filters return the correct games.
- [ ] Grid and list views both work.
- [ ] Empty search results display a useful message and reset action.
- [ ] Selecting a game opens its preparation page with the correct title, summary, and category.

### Player management
- [ ] Participant count can be increased and decreased.
- [ ] No product-level minimum or maximum participant count is hard-coded in this phase.
- [ ] Names can be added, edited, and removed.
- [ ] Player order can be changed.
- [ ] Blank names and an empty roster cannot be confirmed.
- [ ] Duplicate display names do not collide because each roster item has its own ID.
- [ ] Names and order are saved in IndexedDB.
- [ ] Refresh restores the roster.
- [ ] Closing and reopening the browser in the same profile restores the roster.
- [ ] The roster can be managed directly from Home without selecting a game.

### Preferences and responsive layout
- [ ] Six personal themes are available and affect all Phase 1 pages.
- [ ] Thai/English language switch updates the current page.
- [ ] Theme and language preferences persist after browser restart.
- [ ] Test phone portrait/landscape, tablet, desktop, and wide desktop.
- [ ] Keyboard focus and visible focus indicators work on all interactive controls.

### Scope guard
- [ ] No game actually starts in this phase.
- [ ] No question/card/mission pack is loaded.
- [ ] No scoring or results are created.
- [ ] No room, lobby, account, backend, or multiplayer controls appear.

## User Acceptance Testing

The product owner tests the app personally in a browser on mobile portrait/landscape, tablet, desktop/laptop, and wide-screen display.

Acceptance is required before merge/tag and Phase 2. Defects in an in-scope requirement are fixed within this phase. New ideas outside this boundary go to backlog.

## Future phases

- Phase 2: Game Engine, game lifecycle, game settings, turn/round controls.
- Phase 3: G1–G9 gameplay and approved content packs, delivered in a manageable order.
- Later phases: score ledger and rankings, content safety, PWA/offline install/cache, integration/release.
- Future modules: Room & Multiplayer and Expense Management.
