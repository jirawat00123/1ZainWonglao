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
| R2 | G1 Random Wheel | Accepted; owner manual UAT passed; CI passed; merged via PR #11 on 2026-12-07 |
| R3 | G2 Never Have I Ever and G3 Most Likely To | Accepted; full owner UAT and CI passed; merged via PR #12 on 2026-12-08; release tag `v3.0-r3` |
| R4 | G4 Truth or Dare | Accepted; 600 bilingual records, implementation, automated tests and owner-reported Windows/iPhone UAT passed; merged via PR #13 on 2026-12-08 |
| R5 | G7 Reaction Test | Paused / hidden from the active catalogue |
| R6 | G8 King's Cup | Accepted; owner confirmed 312-card review, semantic review, local tests / typecheck / build and real-gameplay UAT passed; merged via PR #15 on 2026-12-08. Latest GitHub Actions attempt stopped at npm install on a Vite tarball E404; no release tag created |
| R7 | G9 Deep Talk | In progress on `feature/v3-phase-r7-g9-deep-talk`; 24 bilingual samples approved; 300 bilingual records, strict filtering/no-repeat engine, G9-only persistence migration and initial responsive setup/gameplay UI implemented; automated QA and device UAT pending |
| R8 | Content completion and integration | Planned |



## Phase R3 — G2 & G3

Phase R3 is accepted and merged into `main`. G2 and G3 deliver 780 bilingual prompts (360 G2 + 420 G3), separate General / Adult pools, dedicated Adult category catalogs, strict filtering, no-repeat history and content-pack version migration. The product owner confirmed full UAT acceptance on 2026-12-08. PR #12 was merged on 2026-12-08 and release tag `v3.0-r3` was created and verified.

- Specification: `docs/phase-r3/phase-r3-g2-g3-specification.md`
- G2 UI / interaction flow: `docs/phase-r3/g2-never-have-i-ever-ui-flow.md`
- G3 UI / interaction flow: `docs/phase-r3/g3-most-likely-to-ui-flow.md`
- Content matrix: `docs/phase-r3/r3-content-matrix.md`
- Data model / persistence: `docs/phase-r3/r3-data-model-and-persistence.md`
- Shared General / Adult schema contract: `docs/phase-r3/r3-shared-content-schema-and-mode-contract.md`
- Implementation plan / UAT: `docs/phase-r3/r3-implementation-plan-and-uat.md`

## Phase R4 — G4 Truth or Dare

Phase R4 was accepted by the product owner and merged into `main` on 2026-12-08 through PR #13. The release contains the approved 600-record bilingual pack (v2), dedicated Setup and Card Flip gameplay, balanced Random Mix, separate Truth / Dare no-repeat histories, Adult 20+ confirmation, G4-only persistence normalization and eight automated unit tests. The product owner reported Windows Chrome, iPhone Safari portrait / landscape and cross-game regression as PASS. GitHub Actions passed all eight tests, Typecheck and Production Build before merge. Merge commit: `2a9e003185cb7a81718005022d0141f5318adebc`. Phase acceptance does not itself authorize a release tag.

- Product specification: `docs/phase-r4/phase-r4-g4-truth-or-dare-specification.md`
- Content matrix and QA: `docs/phase-r4/r4-content-matrix.md`
- UI / interaction flow: `docs/phase-r4/g4-truth-or-dare-ui-flow.md`
- Data model / persistence: `docs/phase-r4/r4-data-model-and-persistence.md`
- Implementation plan / UAT: `docs/phase-r4/r4-implementation-plan-and-uat.md`
- Merged PR: https://github.com/jirawat00123/1ZainWonglao/pull/13
- Merge commit: https://github.com/jirawat00123/1ZainWonglao/commit/2a9e003185cb7a81718005022d0141f5318adebc


## Phase R6 — G8 King's Cup

Phase R6 was accepted by the product owner on 2026-12-08 and merged into `main` through PR #15 using Squash Merge. The release includes six bilingual 52-card packs (General / Adult × Basic / Medium / High; 312 physical card records), the Hybrid rank mapping, Fisher–Yates shuffle, sequential no-repeat draw, King 1–4 handling, Final King's Cup / Final Challenge close-out, Adult 20+ gating, responsive gameplay and G8-only persistence normalization. The owner confirmed the 78 samples, full 312-card review, semantic review, local automated tests, typecheck, production build and real-gameplay UAT passed. The latest GitHub Actions attempt stopped at `npm install` with an npm `E404` for the Vite tarball before tests ran; this is documented as a registry/install issue, not a green CI run. No release tag was created.

- Specification: `docs/phase-r6/phase-r6-g8-kings-cup-specification.md`
- UI / interaction flow: `docs/phase-r6/g8-kings-cup-ui-flow.md`
- Content matrix: `docs/phase-r6/r6-content-matrix.md`
- Data model / persistence: `docs/phase-r6/r6-data-model-and-persistence.md`
- Sample cards: `docs/phase-r6/r6-sample-cards-for-owner-review.md`
- Implementation plan / UAT: `docs/phase-r6/r6-implementation-plan-and-uat.md`
- Draft PR: https://github.com/jirawat00123/1ZainWonglao/pull/15


## Phase R7 — G9 Deep Talk

Phase R7 is in progress on `feature/v3-phase-r7-g9-deep-talk`. The product owner approved the 24 bilingual sample prompts on 2026-12-08; those exact samples are embedded into six 50-record packs (300 bilingual records total). The branch contains the G9 specification, UI flow, content matrix, data/persistence contract, strict selection/no-repeat engine, G9-only Session normalization and initial responsive setup/gameplay UI. Automated validation, semantic review, local tests/typecheck/build and device UAT remain pending. The implementation retains the existing G9 Session foundation and keeps five conversation contexts, three independent difficulty levels, four independent depth levels, separate General / Adult pools and the optional 18+ category with its own acknowledgement.

- Specification: `docs/phase-r7/phase-r7-g9-deep-talk-specification.md`
- UI / interaction flow: `docs/phase-r7/g9-deep-talk-ui-flow.md`
- Content matrix: `docs/phase-r7/r7-content-matrix.md`
- Data model / persistence: `docs/phase-r7/r7-data-model-and-persistence.md`
- Sample prompts: `docs/phase-r7/r7-sample-prompts-for-owner-review.md`
- Implementation plan / UAT: `docs/phase-r7/r7-implementation-plan-and-uat.md`

## Safety & Editorial Standards

The owner-approved V3 Master Safety & Editorial Standard 1.2 is maintained in three levels:

1. Master rules: `docs/product/master-safety-rules-and-editorial-specification.md`
2. Game-specific rules for G1, G2, G3, G4, G8 and G9: `docs/product/game-specific-editorial-rules.md`
3. Release QA gate: `docs/product/content-safety-qa-checklist.md`

The standard permits voluntary, moderate alcohol-related party prompts and real-device/social-media challenges controlled by the device/account owner. It retains safeguards against dangerous or pressured drinking, privacy violations, non-consensual activities, harassment and unsafe tasks. Adult content requires an explicit 20+ confirmation for all participants. General and Adult content pools remain strictly isolated. Future active games inherit the master rules and require their own game-specific editorial section.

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

R1 provides the shared single-device foundation. G1 R2 has a revised owner-approved specification: six fixed category slices, independent category and task RNG, repeat-allowed draws, and fully separate General / Adult modes. All six G1 content packs—General Basic, General Medium, General High, Adult Basic, Adult Medium and Adult High—are approved (60 bilingual records each). The R2 branch includes the fixed six-slice wheel, independent category/task RNG with repeats allowed, separate General / Adult modes, registry validation, and G1-only legacy-state reset. GitHub Actions Typecheck and Production Build passed on the final feature-branch head `73f379ab5acd2b4f424ac4ec61f92d4894e87180`; the product owner confirmed Phase R2 manual UAT passed on 2026-12-07. PR #11 was merged into `main` on 2026-12-07 with merge commit `321158751e07517658472cf3f6d0febf6e616126`. The former 210-item mixed-pool content and old G1 implementation are superseded and must not be treated as the new G1 production behavior. See `docs/phase-r2/phase-r2-g1-random-wheel.md`, `g1-random-wheel-ui-flow.md`, `g1-random-wheel-content-plan.md`, and `g1-rework-implementation-plan.md`, `general-basic-approved-content-pack.md`, and `general-medium-approved-content-pack.md`, and `general-high-approved-content-pack.md`, and `adult-basic-approved-content-pack.md`, and `adult-medium-approved-content-pack.md`, and `adult-high-approved-content-pack.md`. Remaining active-game work continues in R6 (G8 King's Cup), R7 (G9 Deep Talk) and R8 (content completion and integration).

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
- Drinking-related prompts may be included as voluntary, moderate options; dangerous, forced, rapid or competitive drinking mechanics remain prohibited.
- Real-device and social-media challenges may be performed in the actual service only under the device/account owner's direct control and confirmation.
- Physical/intimate activities require specific, ongoing consent from everyone involved.
- General and Adult content remain strictly isolated; Adult requires explicit 20+ confirmation from all participants.
- R2 applied the revised implementation to G1 only. G2/G3 are accepted in R3; R4/R6/R7 cover G4/G8/G9. G5/G6/G7 remain inactive / hidden.
