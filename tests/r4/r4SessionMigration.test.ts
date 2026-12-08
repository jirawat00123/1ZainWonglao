import { describe, expect, it } from "vitest";
import {
  createDefaultGameState,
  createNewPartySession,
  type GameSessionState,
  type PartySessionV3
} from "../../src/v3/model";
import { normalizePartySession, normalizeR4GameState } from "../../src/v3/sessionRepository";
import { drawNextR4Card } from "../../src/v3/games/r4TruthDareEngine";
import { R4_CATEGORY_CATALOG } from "../../src/v3/games/r4TruthDareTypes";
import type { TruthOrDareInteraction } from "../../src/v3/games/r4TruthDareTypes";
import { R4_CONTENT_PACK_VERSION } from "../../src/v3/games/r4TruthDareContent";

function defaultR4Game(): { game: GameSessionState; interaction: TruthOrDareInteraction } {
  const game = createDefaultGameState("truth-or-dare", "basic");
  if (game.interaction.kind !== "truth-or-dare") throw new Error("Default G4 interaction is missing.");
  return { game, interaction: game.interaction };
}

function makeSession(
  r4Game: GameSessionState,
  otherGames: Partial<PartySessionV3["games"]> = {}
): PartySessionV3 {
  return {
    ...createNewPartySession(),
    activeGameId: "truth-or-dare",
    games: { ...otherGames, "truth-or-dare": r4Game }
  };
}

describe("R4 session migration and resume", () => {
  it("resets incompatible G4 content state while preserving valid setup choices", () => {
    const { game, interaction } = defaultR4Game();
    const legacyGame: GameSessionState = {
      ...game,
      contentPackVersion: 1,
      status: "playing",
      currentContentId: "legacy-card",
      currentContentSnapshot: { th: "legacy", en: "legacy" },
      usedContentIds: ["legacy-id"],
      usedContentByPool: { truth: ["legacy-truth"], dare: ["legacy-dare"] },
      interaction: {
        ...interaction,
        phase: "displayed",
        activePool: "truth",
        selectedCategoriesByPool: {
          truth: ["self-thoughts", "unknown-category"],
          dare: ["funny-challenges"]
        }
      }
    };
    const randomWheel = createDefaultGameState("random-wheel", "basic");
    const deepTalk = createDefaultGameState("deep-talk-couples", "medium");
    const normalized = normalizePartySession(makeSession(legacyGame, {
      "random-wheel": randomWheel,
      "deep-talk-couples": deepTalk
    }));

    const migrated = normalized.games["truth-or-dare"];
    expect(migrated?.contentPackVersion).toBe(R4_CONTENT_PACK_VERSION);
    expect(migrated?.status).toBe("setup");
    expect(migrated?.currentContentId).toBeNull();
    expect(migrated?.currentContentSnapshot).toBeNull();
    expect(migrated?.usedContentIds).toEqual([]);
    expect(migrated?.usedContentByPool).toEqual({ truth: [], dare: [] });
    if (migrated?.interaction.kind !== "truth-or-dare") throw new Error("Expected normalized G4 interaction.");
    expect(migrated.interaction.phase).toBe("ready");
    expect(migrated.interaction.currentCardSnapshot).toBeNull();
    expect(migrated.interaction.selectedCategoriesByPool.truth).toEqual(["self-thoughts"]);
    expect(migrated.interaction.selectedCategoriesByPool.dare).toEqual(["funny-challenges"]);

    expect(normalized.games["random-wheel"]).toBe(randomWheel);
    expect(normalized.games["deep-talk-couples"]).toBe(deepTalk);
  });

  it("restores a compatible saved G4 card and its independent histories", () => {
    const draw = drawNextR4Card({
      mode: "general",
      difficulty: "basic",
      playStyle: "truth-only",
      selectedCategoriesByPool: {
        truth: R4_CATEGORY_CATALOG.general.truth.map((category) => category.id),
        dare: R4_CATEGORY_CATALOG.general.dare.map((category) => category.id)
      },
      usedContentByPool: { truth: [], dare: [] },
      mixContinuation: null,
      randomIndex: () => 0
    });
    expect(draw.kind).toBe("drawn");
    if (draw.kind !== "drawn") throw new Error("Expected a card for the saved fixture.");

    const { game, interaction } = defaultR4Game();
    const savedGame: GameSessionState = {
      ...game,
      contentPackVersion: R4_CONTENT_PACK_VERSION,
      status: "playing",
      currentContentId: draw.card.id,
      usedContentByPool: { truth: [draw.card.id], dare: ["r4-dare-history"] },
      interaction: {
        ...interaction,
        phase: "displayed",
        activePool: "truth",
        currentCardSnapshot: draw.card,
        revealStartedAt: "2026-12-08T00:00:00.000Z"
      }
    };
    const restored = normalizePartySession(makeSession(savedGame)).games["truth-or-dare"];
    if (!restored || restored.interaction.kind !== "truth-or-dare") throw new Error("Expected restored G4 state.");

    expect(restored.status).toBe("playing");
    expect(restored.currentContentId).toBe(draw.card.id);
    expect(restored.interaction.phase).toBe("displayed");
    expect(restored.interaction.currentCardSnapshot).toEqual(draw.card);
    expect(restored.usedContentByPool).toEqual({ truth: [draw.card.id], dare: ["r4-dare-history"] });
  });

  it("blocks an Adult reveal without 20+ acknowledgement but keeps no-repeat history", () => {
    const draw = drawNextR4Card({
      mode: "adult",
      difficulty: "basic",
      playStyle: "truth-only",
      selectedCategoriesByPool: { truth: [], dare: [] },
      usedContentByPool: { truth: [], dare: [] },
      mixContinuation: null,
      randomIndex: () => 0
    });
    expect(draw.kind).toBe("drawn");
    if (draw.kind !== "drawn") throw new Error("Expected an Adult card.");

    const { game, interaction } = defaultR4Game();
    const unacknowledged: GameSessionState = {
      ...game,
      contentPackVersion: R4_CONTENT_PACK_VERSION,
      status: "playing",
      adultModeAcknowledged: false,
      usedContentByPool: { truth: [draw.card.id], dare: [] },
      interaction: {
        ...interaction,
        mode: "adult",
        phase: "displayed",
        activePool: "truth",
        currentCardSnapshot: draw.card
      }
    };
    const guarded = normalizeR4GameState(unacknowledged);
    expect(guarded.status).toBe("setup");
    expect(guarded.adultModeAcknowledged).toBe(false);
    expect(guarded.interaction.kind).toBe("truth-or-dare");
    if (guarded.interaction.kind !== "truth-or-dare") throw new Error("Expected guarded G4 state.");
    expect(guarded.interaction.phase).toBe("ready");
    expect(guarded.interaction.currentCardSnapshot).toBeNull();
    expect(guarded.usedContentByPool).toEqual({ truth: [draw.card.id], dare: [] });
  });
});
