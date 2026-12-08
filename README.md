# 1ZainWonglao

**Product baseline: Product Scope V3.0 with V3.1 amendment — approved 2026-12-04**

A local-first, single-device party-game web app. One shared device presents randomized prompts, commands, cards, and timed interactions while people coordinate and participate in person.

## V3 active product scope

- Active games: G1 Random Wheel, G2 Never Have I Ever, G3 Most Likely To, G4 Truth or Dare, G8 King's Cup, and G9 Deep Talk.
- Temporarily hidden / inactive: G5 Quiz, G6 Charades, and G7 Reaction Test. They are not included in the active V3 catalogue; legacy G7 session typing remains so older local data stays readable.
- One Party Session can contain multiple games. Each game retains independent difficulty, current content and interaction state. G1 uses independent category/task random draws and allows repeats; it does not use no-repeat history.
- No accounts, login, rooms, backend, cloud sync, cross-device multiplayer, player roster, player/team turns, in-app voting, scores, rankings, Skip controls, or player-specific results.
- Thai and English content are stored together on every content item.
- Local-first persistence on the same browser profile/device. Legacy V2 records are preserved and are not deleted by the V3 migration.
- Content ships in versioned repository-owned packs. No Admin dashboard or user-generated content is included.

## Phase status

| Phase | Scope | Status |
|---|---|---|
| R0 | Requirement and architecture revision | Accepted and merged to `main` |
| R1 | Single-device foundation | Accepted, UAT passed, merged to `main` |
| R2 | G1 Random Wheel | Accepted; owner manual UAT passed; CI passed; merged to `main` via PR #11 on 2026-12-07 (`32115875…`) |
| R3 | G2 Never Have I Ever and G3 Most Likely To | Revised 780-record bilingual packs and separate General/Adult catalogs authored on the feature branch; CI and owner UAT pending |
| R4 | G4 Truth or Dare | Planned; will adopt the shared General/Adult content contract |
| R5 | G7 Reaction Test | Paused / hidden from the active catalogue |
| R6 | G8 King's Cup | Planned; will adopt the shared content contract where applicable |
| R7 | G9 Deep Talk | Planned; will adopt separate General/Adult prompt pools |
| R8 | Content completion and integration | Planned |



## Phase R3 — G2 & G3

The Phase R3 content and mode decisions were updated and confirmed on 2026-12-08. G2 and G3 are developed together in one branch / PR, while their implementations and UAT remain independently verifiable. Both games use strictly isolated General and Adult pools (20+ confirmation), dedicated Adult category catalogs, and Basic / Medium / High difficulty. General retains 10 prompts per category/difficulty; Adult uses 12 per category/difficulty in G2 and 14 in G3, preserving 780 total bilingual records (360 G2 + 420 G3). Adult Setup hides General category selectors and combines every Adult category into one pool.

- Product specification: `docs/phase-r3/phase-r3-g2-g3-specification.md`
- G2 UI / interaction flow: `docs/phase-r3/g2-never-have-i-ever-ui-flow.md`
- G3 UI / interaction flow: `docs/phase-r3/g3-most-likely-to-ui-flow.md`
- Content matrix and editorial QA: `docs/phase-r3/r3-content-matrix.md`
- Data model / persistence contract: `docs/phase-r3/r3-data-model-and-persistence.md`
- Shared General / Adult schema and future G4/G8/G9 contract: `docs/phase-r3/r3-shared-content-schema-and-mode-contract.md`
- Implementation plan / UAT: `docs/phase-r3/r3-implementation-plan-and-uat.md`

The Phase R3 feature branch now contains new bilingual prompt packs in `src/v3/games/r3PromptG2.ts` and `r3PromptG3.ts`, a typed registry with dedicated General / Adult category catalogs, strict mode/difficulty/game filtering, exact-duplicate and pack-count validation, G2/G3 Setup presentation changes, and a per-game content-pack version migration that clears only stale G2/G3 prompts/history. The new packs total G2 360 (180 General + 180 Adult) and G3 420 (210 General + 210 Adult). Adult counts are G2 12 and G3 14 per Adult category/difficulty; General remains 10. The shared schema contract for future G4/G8/G9 work is documented. The current PR head must pass fresh GitHub Actions Typecheck and Production Build; owner editorial acceptance and Windows/iPhone UAT are still pending.

## V3 implementation baseline

Phase R1 provides:
- A versioned V3 Party Session with an independent state map for each active game.
- A V3 IndexedDB database separate from the V2 database.
- Read-only inspection and backup of the V2 active session before a safe, limited migration.
- Per-game difficulty, current bilingual content snapshot, no-repeat history, cycle number, and game-specific interaction state.
- A per-game setup flow with difficulty selection and a Resume / Start New choice when that game already has saved state.
- The app opens on Home at launch and after refresh. Saved per-game state is restored without automatic navigation into the last game.
- A Settings gear appears on Home only and opens a centered modal for language, six themes, Sound Effects (On/Off and volume), Haptics (On/Off), and media tests. Difficulty remains in each game's setup page; there is no Game Defaults or global difficulty setting.
- Sound Effects use an independent audio channel and volume, with game-specific sound profiles.
- A separate floating Music Player is available across Home and game pages. It supports multi-file MP3 selection, folder selection where supported, playback controls, independent volume, shuffle and repeat. It reads embedded ID3 album artwork (APIC/PIC) from local MP3 files and shows a music-note fallback when no supported cover is embedded. Local audio and cover object URLs are held in page memory only and must be selected again after refresh; no audio is uploaded or persisted.
- HTTPS playlist URLs may be embedded for supported YouTube, Spotify and SoundCloud URLs; otherwise the player opens the source service externally. Provider playback controls and volume remain under provider control.
- Haptics are feature-detected. Unsupported vibration uses a visual pulse; even when the browser accepts a vibration request, physical vibration cannot be confirmed.
- Full Screen is available from Home only, next to Settings, and is attempted from the user's direct Home control. It is not shown on game pages. iOS detects Safari versus Home Screen Standalone Mode and warns that Party Session storage may be separated.
- Visible scrollbar tracks are hidden in normal and Full Screen views. Native scrolling remains available when content exceeds the viewport.

R1 provides the shared single-device foundation. G1 R2 has a revised owner-approved specification: six fixed category slices, independent category and task RNG, repeat-allowed draws, and fully separate General / Adult modes. All six G1 content packs—General Basic, General Medium, General High, Adult Basic, Adult Medium and Adult High—are approved (60 bilingual records each). The R2 branch includes the fixed six-slice wheel, independent category/task RNG with repeats allowed, separate General / Adult modes, registry validation, and G1-only legacy-state reset. GitHub Actions Typecheck and Production Build passed on the final feature-branch head `73f379ab5acd2b4f424ac4ec61f92d4894e87180`; the product owner confirmed Phase R2 manual UAT passed on 2026-12-07. PR #11 was merged into `main` on 2026-12-07 with merge commit `321158751e07517658472cf3f6d0febf6e616126`. The former 210-item mixed-pool content and old G1 implementation are superseded and must not be treated as the new G1 production behavior. See `docs/phase-r2/phase-r2-g1-random-wheel.md`, `g1-random-wheel-ui-flow.md`, `g1-random-wheel-content-plan.md`, and `g1-rework-implementation-plan.md`, `general-basic-approved-content-pack.md`, and `general-medium-approved-content-pack.md`, and `general-high-approved-content-pack.md`, and `adult-basic-approved-content-pack.md`, and `adult-medium-approved-content-pack.md`, and `adult-high-approved-content-pack.md`. Other game interfaces and content packs continue in R3–R7.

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


## V3-wide gameplay standards

- No teams in any V3 game.
- Drinking-related penalties use shots only, subject to each game's explicit limits, participant consent, and the right to decline or pause.
- R2 applied the revised implementation to G1 only. G2/G3 are handled separately in R3; future G4/G8/G9 work follows the shared contract. G5/G6/G7 remain inactive / hidden for now.
