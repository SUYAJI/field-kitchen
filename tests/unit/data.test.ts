import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  FORAGING_RESOURCES,
  FORAGING_TOPIC,
  getIngredient,
  INGREDIENT_CATEGORIES,
  INGREDIENTS,
  isAvailableInMonth,
  REGION_IDS,
  SOURCES,
  type SourceId,
} from "../../src/app/data";
import { PREPARATIONS } from "../../src/app/preparations";
import {
  formatRecommendationForCopy,
  oneMore,
  preparationIngredientIds,
  preparationsUsing,
  recommend,
} from "../../src/app/recommend";
import { QUICK_STARTS } from "../../src/app/views/KitchenPlanner";
import {
  activeDate,
  SEASONS,
  seasonalColors,
  seasonOf,
} from "../../src/app/season";

const ids = (selection: string[]) =>
  recommend(selection).map((result) => result.preparation.id);
const find = (selection: string[], preparationId: string) => {
  const match = recommend(selection).find(
    (result) => result.preparation.id === preparationId,
  );
  if (!match)
    throw new Error(
      `${preparationId} was not recommended for ${selection.join(", ")}`,
    );
  return match;
};

describe("ingredient dataset", () => {
  it("groups the catalog by where the food comes from", () => {
    expect(INGREDIENTS.length).toBeGreaterThanOrEqual(60);
    expect(INGREDIENTS.length).toBeLessThanOrEqual(90);
    for (const category of INGREDIENT_CATEGORIES) {
      expect(INGREDIENTS.some((item) => item.category === category)).toBe(true);
    }
    const foraged = INGREDIENTS.filter((item) => item.category === "Foraged");
    expect(foraged.map((item) => item.id).sort()).toEqual([
      "chanterelle",
      "douglas-fir",
      "fiddlehead",
      "huckleberry",
      "morel",
      "nettle",
    ]);
  });

  it("uses unique ingredient ids", () => {
    expect(new Set(INGREDIENTS.map((item) => item.id)).size).toBe(
      INGREDIENTS.length,
    );
  });

  it("has a bundled photo for every ingredient", () => {
    for (const ingredient of INGREDIENTS) {
      expect(ingredient.image).toBe(`/ingredients/${ingredient.id}.jpg`);
      expect(existsSync(`public${ingredient.image}`)).toBe(true);
    }
  });

  it("only shows availability that references a real source and valid months", () => {
    for (const ingredient of INGREDIENTS) {
      for (const region of REGION_IDS) {
        const availability = ingredient.availability[region];
        if (!availability) continue;
        expect(SOURCES[availability.sourceId]).toBeDefined();
        const months = availability.months;
        expect(months.length).toBeGreaterThan(0);
        expect(new Set(months).size).toBe(months.length);
        months.forEach((month) => expect(month).toBeGreaterThanOrEqual(0));
        months.forEach((month) => expect(month).toBeLessThanOrEqual(11));
      }
    }
  });

  it("records the Oregon availability chart exactly as read for spot-checked items", () => {
    expect(getIngredient("beet").availability.oregon?.months).toEqual([6, 7]);
    expect(getIngredient("strawberry").availability.oregon?.months).toEqual([
      4, 5, 6, 7,
    ]);
    expect(getIngredient("hazelnut").availability.oregon?.months).not.toContain(
      7,
    );
  });

  it("keeps seasons separate for each state", () => {
    expect(getIngredient("leek").availability.oregon?.sourceId).toBe(
      "osu-winter-veg",
    );
    expect(getIngredient("leek").availability.washington?.sourceId).toBe(
      "wsda-seasonality",
    );
    expect(isAvailableInMonth(getIngredient("cranberry"), 0, "oregon")).toBe(
      true,
    );
    expect(
      isAvailableInMonth(getIngredient("cranberry"), 0, "washington"),
    ).toBe(false);
  });

  it("leaves seasons empty where no source lists the ingredient", () => {
    expect(getIngredient("hazelnut").availability.washington).toBeNull();
    for (const ingredient of INGREDIENTS) {
      if (
        ingredient.category === "Raised & caught" ||
        ingredient.category === "Pantry"
      ) {
        expect(ingredient.availability.oregon).toBeNull();
        expect(ingredient.availability.washington).toBeNull();
      }
    }
  });

  it("ties every nutrition record to a USDA FoodData Central id and record description", () => {
    for (const ingredient of INGREDIENTS) {
      if (!ingredient.nutrition) continue;
      expect(Number.isInteger(ingredient.nutrition.fdcId)).toBe(true);
      expect(ingredient.nutrition.description.length).toBeGreaterThan(3);
    }
    expect(getIngredient("nettle").nutrition?.description).toMatch(/blanched/);
  });

  it("flags every foraged ingredient with a note and a foraging topic", () => {
    INGREDIENTS.filter((item) => item.category === "Foraged").forEach(
      (item) => {
        expect(item.note).toBeTruthy();
        expect(FORAGING_TOPIC[item.id]).toBeTruthy();
      },
    );
    for (const region of REGION_IDS) {
      expect(
        FORAGING_RESOURCES.some((resource) => resource.region === region),
      ).toBe(true);
    }
  });
});

describe("preparation dataset", () => {
  it("uses unique preparation ids", () => {
    expect(PREPARATIONS.length).toBeGreaterThanOrEqual(60);
    expect(new Set(PREPARATIONS.map((item) => item.id)).size).toBe(
      PREPARATIONS.length,
    );
  });

  it("references only existing ingredients and sources", () => {
    for (const preparation of PREPARATIONS) {
      preparationIngredientIds(preparation).forEach((id) =>
        expect(() => getIngredient(id)).not.toThrow(),
      );
      preparation.basis.sourceIds.forEach((id: SourceId) =>
        expect(SOURCES[id]).toBeDefined(),
      );
      expect(
        preparation.components.some((component) => !component.optional),
      ).toBe(true);
      expect(preparation.method.length).toBeGreaterThan(0);
    }
  });

  it("backs every established preparation with a source or a linked recipe", () => {
    PREPARATIONS.filter(
      (preparation) => preparation.basis.kind === "established",
    ).forEach((preparation) => {
      expect(
        preparation.basis.sourceIds.length + (preparation.recipes?.length ?? 0),
      ).toBeGreaterThan(0);
    });
  });

  it("links recipes with a title, a publisher and an https address", () => {
    const linked = PREPARATIONS.filter((item) => item.recipes?.length);
    expect(linked.length).toBeGreaterThanOrEqual(55);
    linked.forEach((preparation) =>
      preparation.recipes?.forEach((recipe) => {
        expect(recipe.title.length).toBeGreaterThan(2);
        expect(recipe.publisher.length).toBeGreaterThan(2);
        expect(recipe.url).toMatch(/^https:\/\//);
      }),
    );
  });

  it("gives every ingredient at least one use", () => {
    INGREDIENTS.forEach((ingredient) =>
      expect(preparationsUsing(ingredient.id).length).toBeGreaterThan(0),
    );
  });

  it("attaches safety notes to foraged, shellfish and refrigerator preparations", () => {
    [
      "nettle-soup",
      "fir-tip-syrup",
      "pickled-roots",
      "sauteed-morels",
      "sauteed-fiddleheads",
      "oysters-half-shell",
      "steamed-clams",
      "berry-jam",
    ].forEach((id) => {
      expect(
        PREPARATIONS.find((preparation) => preparation.id === id)?.safetyNote,
      ).toBeTruthy();
    });
  });
});

describe("recommend", () => {
  it("returns nothing for an empty selection", () => {
    expect(recommend([])).toEqual([]);
  });

  it("puts ready-to-make preparations first", () => {
    const results = recommend(["potato", "cabbage", "onion"]);
    expect(results[0].preparation.id).toBe("colcannon");
    expect(results[0].status).toBe("ready");
    expect(results[0].usedIds).toEqual(["potato", "cabbage", "onion"]);
    const firstNeedsMore = results.findIndex(
      (result) => result.status === "needs-more",
    );
    expect(
      results
        .slice(0, firstNeedsMore)
        .every((result) => result.status === "ready"),
    ).toBe(true);
  });

  it("reports exactly which required ingredients are still missing", () => {
    const soup = find(["potato"], "leek-potato-soup");
    expect(soup.status).toBe("needs-more");
    expect(soup.missing.map((component) => component.label)).toEqual(["Leeks"]);
    expect(soup.couldAdd.map((component) => component.label)).toEqual([
      "Onion",
      "Thyme",
    ]);
  });

  it("treats component options as substitutions", () => {
    expect(find(["beet"], "pickled-roots").status).toBe("ready");
    expect(find(["chanterelle", "onion"], "duxelles").status).toBe("ready");
  });

  it("produces meaningfully different results for different selections", () => {
    const roots = ids(["potato", "cabbage", "onion"]);
    const orchard = ids(["apple", "hazelnut", "kale"]);
    expect(roots[0]).toBe("colcannon");
    expect(orchard[0]).toBe("kale-apple-salad");
    expect(orchard).not.toContain("colcannon");
  });

  it("updates when an ingredient is removed", () => {
    expect(find(["parsley", "garlic"], "gremolata").status).toBe("ready");
    expect(find(["parsley"], "gremolata").status).toBe("needs-more");
    expect(ids(["apple"])).not.toContain("gremolata");
  });

  it("does not suggest ideas from optional extras alone", () => {
    expect(recommend(["thyme", "dill"])).toEqual([]);
    expect(ids(["leek", "potato", "garlic", "thyme"])).not.toContain(
      "berry-shrub",
    );
    expect(ids(["potato", "onion"])).not.toContain("nettle-soup");
  });

  it("is deterministic", () => {
    expect(ids(["carrot", "garlic", "thyme", "dill"])).toEqual(
      ids(["dill", "thyme", "garlic", "carrot"]),
    );
  });
});

describe("seasons", () => {
  it("offers seasonal starting points that each make an idea ready", () => {
    for (const season of SEASONS) {
      for (const start of QUICK_STARTS[season]) {
        start.ids.forEach((id) =>
          expect(() => getIngredient(id)).not.toThrow(),
        );
        expect(recommend(start.ids)[0]?.status, start.label).toBe("ready");
      }
    }
  });

  it("maps months to meteorological seasons", () => {
    expect(seasonOf(new Date(2026, 11, 21))).toBe("winter");
    expect(seasonOf(new Date(2027, 2, 1))).toBe("spring");
    expect(seasonOf(new Date(2027, 6, 4))).toBe("summer");
    expect(seasonOf(new Date(2027, 10, 30))).toBe("autumn");
  });

  it("blends colors between peaks and lands exactly on them", () => {
    expect(seasonalColors(new Date(2027, 6, 15)).surface).toBe("#f9b31c");
    expect(seasonalColors(new Date(2027, 0, 15)).surface).toBe("#f2dc9b");
    const between = seasonalColors(new Date(2027, 4, 30)).surface;
    expect(between).not.toBe("#f6cf45");
    expect(between).not.toBe("#f9b31c");
  });

  it("reads a preview season or date from the address", () => {
    expect(activeDate("?season=autumn").getMonth()).toBe(9);
    expect(activeDate("?date=2027-04-15").getMonth()).toBe(3);
    expect(activeDate("?season=nonsense").getFullYear()).toBe(
      new Date().getFullYear(),
    );
  });
});

describe("oneMore", () => {
  it("suggests the ingredient that finishes an idea one component short", () => {
    const suggestions = oneMore(recommend(["potato"]), 50);
    const cabbage = suggestions.find(
      (suggestion) => suggestion.ingredientId === "cabbage",
    );
    expect(cabbage?.preparations.map((item) => item.id)).toContain("colcannon");
  });

  it("never suggests an ingredient that is already selected", () => {
    const selection = ["potato", "cabbage", "leek"];
    oneMore(recommend(selection), 50).forEach((suggestion) =>
      expect(selection).not.toContain(suggestion.ingredientId),
    );
  });

  it("returns at most the requested number, most useful first", () => {
    const suggestions = oneMore(recommend(["potato", "egg", "onion"]));
    expect(suggestions.length).toBeLessThanOrEqual(3);
    for (let index = 1; index < suggestions.length; index += 1) {
      expect(suggestions[index - 1].preparations.length).toBeGreaterThanOrEqual(
        suggestions[index].preparations.length,
      );
    }
  });
});

describe("formatRecommendationForCopy", () => {
  it("produces a self-contained card with basis, sources and recipe links", () => {
    const text = formatRecommendationForCopy(
      find(["potato"], "leek-potato-soup"),
    );
    expect(text).toContain("Leek & potato soup");
    expect(text).toContain("Full recipes with amounts and timings:");
    expect(text).toContain("https://www.americastestkitchen.com/recipes/");
    expect(text).toContain("Uses what you have: Potatoes");
    expect(text).toContain("Still needed: Leeks");
    expect(text).toContain("1. Clean the leeks");
    expect(text).toContain("https://en.wikipedia.org/wiki/Leek_soup");
  });

  it("labels curated combinations and includes safety notes", () => {
    const salad = formatRecommendationForCopy(
      find(["kale", "apple"], "kale-apple-salad"),
    );
    expect(salad).toContain("Basis: Field Kitchen idea");
    const pickles = formatRecommendationForCopy(
      find(["carrot"], "pickled-roots"),
    );
    expect(pickles).toContain("not shelf-stable");
  });
});
