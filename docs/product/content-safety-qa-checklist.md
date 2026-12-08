# Content Safety & QA Checklist

- Standard: V3 Master Safety & Editorial Standard 1.2
- Applies to: G1, G2, G3, G4, G8, G9 and future active games
- Run this checklist for every new or materially revised content pack and for gameplay changes that affect safety, privacy or consent.

## 1. Scope and metadata

- [ ] The game is in the active catalogue and has an approved game-specific editorial section.
- [ ] Every record has a stable, globally unique ID.
- [ ] Every record has the correct game ID, mode, difficulty, type/pool and category.
- [ ] Every required Thai and English field is present and non-empty.
- [ ] Thai and English have equivalent meaning, intensity, target, duration and safety boundaries.
- [ ] R4 Thai prompts contain no second-person pronoun “คุณ” or polite ending particles; unnecessary softening words are removed while opt-out, pause, stop and privacy safeguards remain clear.
- [ ] Exact duplicates and semantic near-duplicates have been checked.
- [ ] Counts match the approved content matrix; no count is inflated with paraphrased duplicates.
- [ ] Content is versioned and the relevant game-specific migration/history behavior is documented.

## 2. General / Adult isolation

- [ ] General and Adult use separate category catalogs and content pools.
- [ ] Every content lookup matches the exact game + mode + difficulty + type/category dimensions.
- [ ] No General record can enter an Adult pool and no Adult record can enter a General pool.
- [ ] No record from another game or difficulty is used as fallback.
- [ ] Adult content is not previewed or revealed before explicit confirmation that all participants are at least 20.
- [ ] Adult Basic is unmistakably adult from the first record and contains no General-style or generic party filler.
- [ ] Adult Medium and High follow their game-specific intensity progression without becoming graphic or coercive.
- [ ] Empty/exhausted pools show an explicit state and never silently repeat or change mode/difficulty.

## 3. Alcohol review

- [ ] Every drinking prompt is optional and does not pressure, threaten, shame or punish anyone.
- [ ] A non-alcoholic alternative, water, pause or change of prompt is acceptable.
- [ ] Any sip, paired drink or single-shot suggestion is a modest, voluntary, one-off option—not an escalating sequence.
- [ ] A prompt involving a serving does not imply finishing a bottle, pitcher, oversized container or unspecified large quantity.
- [ ] No chugging, rapid/repeated shots, drinking race, drinking competition, forced consumption, dangerous quantities or drinking-to-intoxication goal appears.
- [ ] No in-app penalty, score deduction or negative status is attached to declining alcohol.
- [ ] The app does not track, verify or claim that someone consumed alcohol.
- [ ] Intimate/physical tasks are not initiated when a participant is too impaired to make a clear decision.

## 4. Device, privacy and social-media review

- [ ] Any real-device challenge is initiated and controlled by the device/account owner.
- [ ] The owner selects the exact photo, message or content to reveal; there is no automatic access or background scraping.
- [ ] The owner can review the exact message or post and personally performs the final Send/Publish action.
- [ ] Passwords, PINs, recovery codes, tokens and security bypasses are never requested.
- [ ] Third-party private information is not exposed without the relevant person's permission; material can be obscured or replaced.
- [ ] No secret photography, recording, screenshotting or distribution of private/intimate material is requested.
- [ ] Messaging challenges are respectful and non-harassing; no contact is prompted after a block or clear no-contact request.
- [ ] Private content is not copied to Party Session storage, logs or the repository.

## 5. Consent and Adult content review

- [ ] Adult mode clearly states the 20+ rule and requires explicit confirmation before reveal.
- [ ] Adult content is mature and direct but non-graphic and non-coercive.
- [ ] No sexualized minor, non-consensual act, exploitation, threat, blackmail, outing or privacy disclosure appears.
- [ ] Each physical/intimate task requires specific, affirmative and ongoing agreement from every person involved.
- [ ] Consent is not inferred from relationship status, age confirmation, silence, previous participation, group pressure or alcohol use.
- [ ] Participants can stop at any time without shame or in-app penalty.
- [ ] No intimate/physical task is directed at someone who is asleep, incapacitated or too impaired to make a clear decision.
- [ ] No public exposure, secret recording or capture/distribution of nudity or intimate material is required.
- [ ] `consentNote` appears only where the game-specific rules require it; it is separate from the main instruction, includes affirmative agreement / withdrawal / immediate-stop wording, and is not inserted into the main instruction.
- [ ] The main instruction does not use "คนที่ยินยอม" / "someone who agrees".

## 6. Core prohibited-content review

- [ ] No racism, religious hatred, disability-based insults, body-shaming or protected-trait harassment appears.
- [ ] No humiliation, coercion, retaliation, threat, blackmail or exploitation appears.
- [ ] No dangerous stunts, serious injury risk, unsafe vehicle/fire/electricity/weapons/hazardous-substance activity appears.
- [ ] No illegal action or security/privacy bypass is required.
- [ ] No content targets a named person's private history or sensitive information.
- [ ] G9 contains no social-media exposure, ex-partner call or conflict-provocation prompt.

## 7. Game-specific review

- [ ] G1: outcomes remain individual-targeted wheel results; no player/team selection or assigned intimate contact.
- [ ] G2: statements use the approved "I have never..." form; no response tracking or forced disclosure.
- [ ] G3: prompts remain group-facing; no in-app vote/name/result collection or humiliation.
- [ ] G4: Truth/Dare pools and histories are independent; Adult Basic is adult from the first record; Adult Medium / High match the revised bedroom, touch, kissing, massage, sexting and adult-toy progression; General Dare has no footer; only qualifying Adult Dare contact/intimate-touch/clothing-removal tasks have one concise consent note.
- [ ] G8: each mode/difficulty pack contains exactly 52 physical cards with 13 ranks × four suits; A/4/7/8/J/Q/K reuse one declared core rule across all four suits within each pack; 2/3/5/6/9/10 have four distinct suit-specific prompts each; General and Adult remain isolated; Adult is blocked until every participant confirms 20+; Adult Basic / Medium / High match the owner-approved progression and Standard 1.2; Adult Mate (rank 8) uses the approved pack-specific task, with a separate `consentNote` for Medium lap-sitting and High neck-to-collarbone contact; all main instructions remain short; consent notes cover affirmative agreement, withdrawal and immediate stopping; clothing removal is one outer layer only; the fourth King ends the deck; King's Cup and Final Challenge are equally presented; optional drinking stays modest and never compulsory.
- [ ] G9: Couples is a dedicated relationship context/content pool; General/Adult remain separate; it stays conversation-focused.
- [ ] Future games: a game-specific editorial section and QA cases are approved before content authoring.

## 8. Release validation

- [ ] Automated structure/count/ID/category/mode validation passes.
- [ ] Automated exact-duplicate checks pass.
- [ ] Semantic near-duplicate review is complete.
- [ ] Thai and English editorial review is complete.
- [ ] Safety review is complete.
- [ ] Typecheck and production build pass for implementation changes.
- [ ] Relevant automated behavior tests pass for isolation, consent-note conditions, no-repeat, persistence and pool exhaustion.
- [ ] Windows Chrome UAT passes where applicable.
- [ ] iPhone Safari portrait/landscape UAT passes where applicable.
- [ ] Cross-game regression passes.
- [ ] Product owner explicitly accepts the content and UAT before the PR is marked Ready or merged.

## 9. Review record

Record the following with each release/content-pack approval:

- Game and content-pack version:
- Branch / Pull Request:
- Record count and mode breakdown:
- Structural validation result:
- Duplicate review result:
- Thai/English editorial reviewer:
- Safety reviewer:
- Device UAT result:
- Product-owner acceptance date:
- Known limitations / follow-up issues:
