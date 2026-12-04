# 1ZainWonglao

**Product baseline: Product Scope V3.0 — approved 2026-12-03**

A local-first, single-device party-game web app. One shared device presents randomized prompts, commands, cards, and timed interactions while people coordinate and participate in person.

## V3 active product scope

- Active games: G1 Random Wheel, G2 Never Have I Ever, G3 Most Likely To, G4 Truth or Dare, G7 Reaction Test, G8 King's Cup, and G9 Deep Talk.
- Temporarily disabled: G5 Quiz and G6 Charades. Disabled games are not included in the V3 playable catalogue.
- One Party Session can contain multiple games. Each game retains independent difficulty, current content, interaction state, and no-repeat history.
- No accounts, login, rooms, backend, cloud sync, cross-device multiplayer, player roster, player/team turns, in-app voting, scores, rankings, Skip controls, or player-specific results.
- Thai and English content are stored together on every content item.
- Local-first persistence on the same browser profile/device. Legacy V2 records are preserved and are not deleted by the V3 migration.
- Content ships in versioned repository-owned packs. No Admin dashboard or user-generated content is included.

## Phase status

| Phase | Scope | Status |
|---|---|---|
| R0 | Requirement and architecture revision | Accepted and merged to `main` |
| R1 | Single-device foundation | In UAT on `feature/v3-phase-r1-single-device-foundation` |
| R2 | G1 Random Wheel | Planned |
| R3 | G2 Never Have I Ever and G3 Most Likely To | Planned |
| R4 | G4 Truth or Dare | Planned |
| R5 | G7 Reaction Test | Planned |
| R6 | G8 King's Cup | Planned |
| R7 | G9 Deep Talk | Planned |
| R8 | Content completion and integration | Planned |

## V3 implementation baseline

Phase R1 provides:
- A versioned V3 Party Session with an independent state map for each active game.
- A V3 IndexedDB database separate from the V2 database.
- Read-only inspection and backup of the V2 active session before a safe, limited migration.
- Per-game difficulty, current bilingual content snapshot, no-repeat history, cycle number, and game-specific interaction state.
- A per-game setup flow with difficulty selection and a Resume / Start New choice when that game already has saved state.
- A settings gear with a centered modal for language, themes, music, effects, and haptics; background music, effects, and haptics are enabled by default.
- An audio unlock service, UI sound test, and per-game sound preview profiles. Background music supports user-selected local audio files (MP3, M4A, AAC, WAV, OGG, OPUS), grouped by Chill Lounge / Party Café, Upbeat Party, or R&B Couples and Thai / International collections. The app stores files in a separate browser IndexedDB library, plays tracks in sequence, and loops the collection. No audio files are committed to GitHub.
- Users may save an HTTPS playlist link per music genre/collection; it opens the original music service in a new tab. The app does not extract or autoplay audio from external playlist URLs.
- Haptics are feature-detected. The app cannot verify whether a physical vibration actuator exists even when the browser accepts a Vibration API request, so it also shows a subtle visual pulse and never claims that vibration was physically felt.
- iOS detects Safari versus Home Screen Standalone Mode, displays Add to Home Screen guidance in Safari, and warns that locally saved Party Session data may be separated from the installed app.

The R1 game screen is a foundation/status view. Game-specific playable interfaces and full content packs are intentionally added in R2–R7.

## Browser media notes

- Browsers may require a real user interaction before Web Audio can play.
- iPhone Safari does not support the standard Vibration API or arbitrary-element Fullscreen API. The app reports these capabilities instead of displaying false success.
- Windows Chrome may expose a vibration method even when no vibration motor is present.
- An iOS Home Screen web app uses Standalone display when launched from its icon. Safari and the installed web app may have separate local storage, so a saved Party Session may not carry across.
- Local audio files remain in the browser profile where they were imported. They do not sync to GitHub, other browsers, other devices, or a newly installed iOS Home Screen app whose storage is separate.
- Each selected local audio file is limited to 100 MB; actual storage capacity depends on the browser/device. MP3 and M4A are the recommended formats for cross-browser playback.

## Development environment

- Node.js 22.12 or newer
- npm 10 or newer

## Run locally

    npm install
    npm run dev

## Validate

    npm run typecheck
    npm run build

The product owner performs browser UAT. Each implementation Phase uses its own feature branch and PR, and is merged only after successful CI and explicit manual acceptance.
