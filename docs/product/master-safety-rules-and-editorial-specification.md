# Master Safety Rules & Editorial Specification

- Project: 1ZainWonglao
- Standard: V3 Master Safety & Editorial Standard
- Version: 1.2
- Owner decisions: 2026-12-08; Adult intensity, concise main instructions and G8 close-out amendment: 2026-12-08
- Repository status: amended project standard; effective in the repository after review and merge
- Scope: active V3 games G1, G2, G3, G4, G8 and G9, plus future games formally added to the active catalogue
- Language standard: Thai and English
- Product model: local-first, single-device party game

## 1. Purpose and authority

This document is the project-wide authority for safety boundaries and editorial principles. It replaces earlier project-wide safety/editorial wording only where that wording conflicts with the owner-approved decisions recorded on 2026-12-08. It does not silently change a game's architecture, release status, gameplay model, or previously accepted UAT.

The project uses three documentation levels:

1. **Master Safety Rules & Editorial Specification** — this document; mandatory safety and editorial rules for every active and future game.
2. **Game-specific Editorial Rules** — docs/product/game-specific-editorial-rules.md; game-shaped content rules for G1, G2, G3, G4, G8 and G9.
3. **Content Safety & QA Checklist** — docs/product/content-safety-qa-checklist.md; the release gate used to validate every content pack and relevant gameplay behavior.

A game-specific document may add stricter safeguards or explain how a master rule applies to its mechanics. It may not weaken or override the Master Safety Rules. Historical phase documents remain useful records of decisions and UAT; where an older editorial sentence conflicts with this standard, use this standard for new work and update the affected phase document before its next release.

This standard does not reactivate G5 Quiz, G6 Charades or G7 Reaction Test. Those games remain paused/hidden unless separately approved.

## 2. Non-negotiable product boundaries

- V3 remains a local-first, single-device party-game application.
- The app presents prompts, outcomes, cards and timers; people decide in person how to participate.
- Do not add accounts, rooms, backend services, cloud sync, cross-device multiplayer, participant registration, player/team turns, in-app voting, score ledgers, rankings or player-specific results unless a separate product decision changes V3 scope.
- Do not infer consent from a game selection, age confirmation, relationship, silence, previous participation or a group's decision.
- A person may decline, pause or stop a real-world activity without being shamed, threatened, exposed or penalized by the app.
- The application must not claim that it can verify that someone drank, performed an activity, gave consent or physically felt a haptic effect.

## 3. Alcohol-related content

Anything goes when it comes to drinking games—whether it’s sipping, clinking glasses, downing 1–3 shots, finishing the whole glass, drinking in pairs (for couples), keeping the chain going, setting rules for the entire group, concocting special drink recipes, or even imposing intense, high-stakes penalties to keep the excitement level as high as you want.
## 4. Real-device, privacy and social-media challenges

Real use of a device or social-media app is permitted. Simulation is not mandatory. However, the app must leave control with the person who owns the device, account or information.

### 4.1 Owner-controlled actions

A real-device challenge may involve a photo library, LINE, Instagram, Facebook, TikTok or another service only when:

1. The owner of the device/account chooses to participate.
2. The owner opens the app or content themselves.
3. The owner selects the exact photo, conversation, profile or information to show.
4. The owner can review the exact material before showing or sending it.
5. The owner personally performs the final reveal, post or send action.

The game app must not automatically open private content, scrape messages, enumerate photos, read contacts, access credentials, send messages, post content or perform account actions in the background.

### 4.2 Third-party privacy and messaging

- A device owner's permission does not automatically authorize disclosure of another person's private messages, images, contact details or sensitive information. Obtain permission from identifiable people whose private content would be exposed, or choose/obscure different content.
- Never create a challenge to secretly photograph, record or distribute private or intimate material.
- A message challenge may be real, but the account owner must write/review the exact text and press Send themselves.
- Messages must not be threatening, sexually coercive, impersonating, harassing, repeated after refusal, or intended to expose private information.
- Do not prompt contact with a person who has blocked the participant or clearly requested no contact. A former partner is not an exception to this rule.
- The participant may choose not to reveal a photo/message or send a message and may change the prompt without pressure.

### 4.3 Security and data handling

- Never ask a participant to disclose a password, PIN, recovery code or authentication token.
- Do not bypass device locks, app privacy controls, account permissions or provider safeguards.
- Do not copy or persist private photos/messages in the Party Session, application storage, logs or repository.
- Any task that cannot meet these conditions must be rewritten as a safe alternative.

## 5. Adult mode, age gate and mature content
There is no need for age-gating or censorship, as the game is intended for private play among adults (couples and close friends).

It is completely unrestricted and open to 18+ content, including in-depth questions about sex and relationships, provocative or intimate challenges for couples, dark humor, profanity, and all manner of adult-oriented prompts.
## 6. Core safeguards

All restrictions typical of public platforms are removed—feel free to engage in sharp banter, dig up secrets, tease one another, or explore sensitive topics and satirical humor.
The only boundaries that remain are those concerning real-life safety:
No stunts that pose a risk of death or serious physical injury.
No coercion to commit serious illegal acts or cause harm to people outside the group.
The principle of consent applies: if a challenge exceeds an individual’s personal comfort level, players may always choose to "drink instead" or skip the task.
## 7. General / Adult isolation and content integrity

- General and Adult are separate content modes, not intensity labels that can be blended.
- A content lookup must match the exact game, mode, difficulty and eligible category/type dimensions.
- Never use General records to fill an Adult pool or Adult records to fill a General pool.
- Never use another game's records as fallback.
- Never silently change difficulty when a pool is empty.
- Never reveal or preview Adult content before the 20+ confirmation.
- If a pool is empty or exhausted, show an explicit state and wait for the user's choice.
- Every record must have stable metadata and Thai/English text with equivalent meaning and intensity.
- Adult Basic is already adult in subject matter. It must not silently fall back to General-style content.
- Difficulty and intensity must be appropriate to the individual game's mechanics; Adult High does not authorize a game to become a different kind of game.

## 8. Editorial standard

### 8.1 Thai and English

- Thai must sound natural, conversational, concise and appropriate for a real group of friends or consenting adults.
- Do not use the pronoun **"คุณ"** in Thai content. Omit the subject when natural or rewrite the sentence so it remains clear and conversational.
- Do not add polite ending particles such as "ครับ", "ค่ะ" or "คะ", and remove unnecessary honorific wording and excessive softening/adjectives. Use direct, everyday phrasing.
- Keep prompts short enough to understand when read aloud, usually one breath.
- Do not remove words that communicate a real safety choice, such as the right to decline, pause, stop, use water/non-alcoholic alternatives, or keep private information private.
- English must be idiomatic, concise and equivalent in intent, intensity, target and action.
- Avoid literal translation, stiff language, repetitive sentence patterns, vague filler and unnecessary disclaimers.
- Slang and profanity may be used when natural and appropriate to the selected mode, without targeting protected traits or turning into abuse.
- The Thai and English versions must preserve the same consent boundaries and safety meaning.

### 8.2 Difficulty

- **General Basic / Medium / High:** retain the game's approved General progression and non-adult boundaries.
- **Adult Basic:** clearly adult from the first record; never use General questions, generic party prompts or non-adult filler.
- **Adult Medium:** direct bedroom/intimacy themes, including kissing, massage, sexting, suggestive-photo boundaries, adult-toy preferences, ONS/FWB and consensual close-contact actions where the game supports them.
- **Adult High:** use the strongest directness and specificity permitted for the individual game, without softening the content into mild romance or generic party filler. For G4/G8 this may include a 10–15-second lap dance, French kiss, neck-to-collarbone kisses, one outer clothing layer removal, and frank questions about taking the lead/being led, preferred positions, what brings a person to orgasm more readily, sexting, adult-toy preferences and private fantasies. G8 Adult High should make this intensity unmistakable from the sample cards onward. Keep all wording non-graphic, voluntary, consensual and safe.

### 8.3 Content quality

- Each record must match its category, type, game, mode and difficulty.
- Avoid exact duplicates, semantic near-duplicates and simple noun-swapped copies.
- Do not inflate counts with repeated ideas.
- Use stable unique IDs and versioned repository-owned content packs.
- Validate structure programmatically and review meaning, tone, safety and category fit editorially.

## 9. Change control and release gate

- These rules apply to G1 Random Wheel, G2 Never Have I Ever, G3 Most Likely To, G4 Truth or Dare, G8 King's Cup and G9 Deep Talk.
- Any future game added to the active catalogue inherits this standard and must receive a game-specific editorial section before content authoring.
- G5, G6 and G7 remain paused/hidden. Do not change their code or reactivate them as part of this documentation update.
- A content pack is not release-ready until it passes the structural, editorial, safety and game-specific checks in docs/product/content-safety-qa-checklist.md.
- A game must also pass its own automated validation, typecheck/build, device UAT and cross-game regression before merge.
- If a new game mechanic creates a safety question not covered here, pause that part of authoring and record an explicit owner decision; do not infer a waiver.

## 10. Related standards

- Game-specific rules: docs/product/game-specific-editorial-rules.md
- QA release checklist: docs/product/content-safety-qa-checklist.md
- Product baseline: docs/product/master-requirements-v3.md
