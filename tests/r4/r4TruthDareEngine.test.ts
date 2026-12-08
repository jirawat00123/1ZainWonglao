import { describe, expect, it } from "vitest";
import { drawNextR4Card, getR4EligibleRecords } from "../../src/v3/games/r4TruthDareEngine";
import type { R4DrawInput } from "../../src/v3/games/r4TruthDareEngine";
import { R4_CATEGORY_CATALOG } from "../../src/v3/games/r4TruthDareTypes";
import type { R4Pool } from "../../src/v3/games/r4TruthDareTypes";
import { validateR4TruthDareContent } from "../../src/v3/games/r4TruthDareContent";

function makeInput(overrides: Partial<R4DrawInput> = {}): R4DrawInput {
  return {
    mode: "general",
    difficulty: "basic",
    playStyle: "random-mix",
    selectedCategoriesByPool: {
      truth: R4_CATEGORY_CATALOG.general.truth.map((category) => category.id),
      dare: R4_CATEGORY_CATALOG.general.dare.map((category) => category.id)
    },
    usedContentByPool: { truth: [], dare: [] },
    mixContinuation: "balanced",
    ...overrides
  };
}

describe("R4 Truth or Dare draw engine", () => {
  it("passes the structural validation for all 600 bilingual content records", () => {
    expect(validateR4TruthDareContent()).toEqual([]);
  });

  it("isolates General selections and automatically includes all Adult categories", () => {
    const generalTruth = getR4EligibleRecords("general", "truth", "basic", ["love"]);
    expect(generalTruth.length).toBeGreaterThan(0);
    expect(generalTruth.every((record) =>
      record.mode === "general" && record.pool === "truth" && record.category === "love"
    )).toBe(true);

    const adultDare = getR4EligibleRecords("adult", "dare", "basic", ["social-mobile"]);
    expect(adultDare.length).toBe(50);
    expect(adultDare.every((record) => record.mode === "adult" && record.pool === "dare")).toBe(true);
    expect(new Set(adultDare.map((record) => record.category)).size).toBe(5);
  });

  it("selects Truth and Dare 50:50 while both pools have cards, regardless of pool size", () => {
    const truthCategories = R4_CATEGORY_CATALOG.general.truth.map((category) => category.id);
    const dareCategories = [R4_CATEGORY_CATALOG.general.dare[0].id];
    const truthCount = getR4EligibleRecords("general", "truth", "basic", truthCategories).length;
    const dareCount = getR4EligibleRecords("general", "dare", "basic", dareCategories).length;

    expect(truthCount).toBeGreaterThan(dareCount);
    expect(dareCount).toBeGreaterThan(0);

    const targetPerPool = Math.min(truthCount, dareCount);
    const usedContentByPool: Record<R4Pool, string[]> = { truth: [], dare: [] };
    const selectedCounts: Record<R4Pool, number> = { truth: 0, dare: 0 };
    let drawNumber = 0;
    let callInDraw = 0;
    const deterministicIndex = (_length: number) => {
      if (callInDraw === 0) {
        callInDraw = 1;
        return drawNumber % 2;
      }
      callInDraw = 0;
      drawNumber += 1;
      return 0;
    };

    for (let index = 0; index < targetPerPool * 2; index += 1) {
      const result = drawNextR4Card(makeInput({
        selectedCategoriesByPool: { truth: truthCategories, dare: dareCategories },
        usedContentByPool,
        randomIndex: deterministicIndex
      }));
      expect(result.kind).toBe("drawn");
      if (result.kind !== "drawn") throw new Error("Expected a card while both pools still have unused content.");
      selectedCounts[result.pool] += 1;
      usedContentByPool[result.pool].push(result.card.id);
    }

    expect(selectedCounts).toEqual({ truth: targetPerPool, dare: targetPerPool });
  });

  it("keeps Truth and Dare no-repeat histories independent", () => {
    const history: Record<R4Pool, string[]> = { truth: [], dare: [] };

    const firstTruth = drawNextR4Card(makeInput({ playStyle: "truth-only", randomIndex: () => 0 }));
    expect(firstTruth.kind).toBe("drawn");
    if (firstTruth.kind !== "drawn") throw new Error("Expected a Truth card.");
    expect(firstTruth.pool).toBe("truth");
    history.truth.push(firstTruth.card.id);

    const firstDare = drawNextR4Card(makeInput({
      playStyle: "dare-only",
      usedContentByPool: history,
      randomIndex: () => 0
    }));
    expect(firstDare.kind).toBe("drawn");
    if (firstDare.kind !== "drawn") throw new Error("Expected a Dare card.");
    expect(firstDare.pool).toBe("dare");
    history.dare.push(firstDare.card.id);

    const secondTruth = drawNextR4Card(makeInput({
      playStyle: "truth-only",
      usedContentByPool: history,
      randomIndex: () => 0
    }));
    expect(secondTruth.kind).toBe("drawn");
    if (secondTruth.kind !== "drawn") throw new Error("Expected an unused Truth card.");
    expect(secondTruth.pool).toBe("truth");
    expect(secondTruth.card.id).not.toBe(firstTruth.card.id);

    const secondDare = drawNextR4Card(makeInput({
      playStyle: "dare-only",
      usedContentByPool: history,
      randomIndex: () => 0
    }));
    expect(secondDare.kind).toBe("drawn");
    if (secondDare.kind !== "drawn") throw new Error("Expected an unused Dare card.");
    expect(secondDare.pool).toBe("dare");
    expect(secondDare.card.id).not.toBe(firstDare.card.id);
  });

  it("reports partial exhaustion and continues only from the remaining pool", () => {
    const allTruthIds = getR4EligibleRecords(
      "general", "truth", "basic", R4_CATEGORY_CATALOG.general.truth.map((category) => category.id)
    ).map((record) => record.id);

    const history = { truth: allTruthIds, dare: [] };
    const exhausted = drawNextR4Card(makeInput({ usedContentByPool: history }));
    expect(exhausted).toEqual({
      kind: "exhausted",
      exhaustedPools: ["truth"],
      remainingPool: "dare"
    });

    const continuation = drawNextR4Card(makeInput({
      usedContentByPool: history,
      mixContinuation: "dare-only",
      randomIndex: () => 0
    }));
    expect(continuation.kind).toBe("drawn");
    if (continuation.kind !== "drawn") throw new Error("Expected continuation in Dare.");
    expect(continuation.pool).toBe("dare");
  });

  it("reports full exhaustion when both eligible pools have been used", () => {
    const allTruthIds = getR4EligibleRecords(
      "general", "truth", "basic", R4_CATEGORY_CATALOG.general.truth.map((category) => category.id)
    ).map((record) => record.id);
    const allDareIds = getR4EligibleRecords(
      "general", "dare", "basic", R4_CATEGORY_CATALOG.general.dare.map((category) => category.id)
    ).map((record) => record.id);

    const result = drawNextR4Card(makeInput({
      usedContentByPool: { truth: allTruthIds, dare: allDareIds }
    }));
    expect(result).toEqual({
      kind: "exhausted",
      exhaustedPools: ["truth", "dare"],
      remainingPool: null
    });
  });
});
