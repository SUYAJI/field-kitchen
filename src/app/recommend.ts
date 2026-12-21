import { getIngredient, getSource, type IngredientId } from "./data";
import {
  PREPARATIONS,
  type Preparation,
  type PreparationComponent,
} from "./preparations";

export interface ComponentMatch {
  component: PreparationComponent;
  /** Selected ingredients that satisfy this component. */
  matchedIds: IngredientId[];
}

export type RecommendationStatus = "ready" | "needs-more";

export interface Recommendation {
  preparation: Preparation;
  status: RecommendationStatus;
  /** Selected ingredients the preparation uses, in component order. */
  usedIds: IngredientId[];
  /** Required components the selection does not cover. */
  missing: PreparationComponent[];
  /** Optional components the selection does not cover. */
  couldAdd: PreparationComponent[];
  components: ComponentMatch[];
}

// A preparation shows up when a selected ingredient fills one of its required
// components (optional extras alone don't count). Sorted by fewest missing
// components, then most selected ingredients used, then list order.
export function recommend(
  selectedIds: Iterable<IngredientId>,
  preparations: readonly Preparation[] = PREPARATIONS,
): Recommendation[] {
  const selected = new Set(selectedIds);
  if (selected.size === 0) return [];

  const results: { recommendation: Recommendation; order: number }[] = [];

  preparations.forEach((preparation, order) => {
    const components = preparation.components.map((component) => ({
      component,
      matchedIds: component.options.filter((id) => selected.has(id)),
    }));

    const usedIds = [
      ...new Set(components.flatMap((match) => match.matchedIds)),
    ];
    const fillsRequired = components.some(
      (match) => !match.component.optional && match.matchedIds.length > 0,
    );
    if (!fillsRequired) return;

    const missing = components
      .filter(
        (match) => !match.component.optional && match.matchedIds.length === 0,
      )
      .map((match) => match.component);
    const couldAdd = components
      .filter(
        (match) => match.component.optional && match.matchedIds.length === 0,
      )
      .map((match) => match.component);

    results.push({
      order,
      recommendation: {
        preparation,
        status: missing.length === 0 ? "ready" : "needs-more",
        usedIds,
        missing,
        couldAdd,
        components,
      },
    });
  });

  return results
    .sort(
      (a, b) =>
        a.recommendation.missing.length - b.recommendation.missing.length ||
        b.recommendation.usedIds.length - a.recommendation.usedIds.length ||
        a.order - b.order,
    )
    .map((result) => result.recommendation);
}

export interface OneMore {
  /** The ingredient to add. */
  ingredientId: IngredientId;
  /** Ideas that become ready once it is added. */
  preparations: Preparation[];
}

// Ingredients that would finish an idea which is one required component
// short. Sorted by how many ideas each one finishes, then by ranking order.
export function oneMore(
  recommendations: readonly Recommendation[],
  limit = 3,
): OneMore[] {
  const found = new Map<IngredientId, Preparation[]>();
  for (const { missing, preparation } of recommendations) {
    if (missing.length !== 1) continue;
    for (const id of missing[0].options) {
      found.set(id, [...(found.get(id) ?? []), preparation]);
    }
  }
  return [...found]
    .map(([ingredientId, preparations]) => ({ ingredientId, preparations }))
    .sort((a, b) => b.preparations.length - a.preparations.length)
    .slice(0, limit);
}

/** Ingredient ids that appear anywhere in a preparation. */
export function preparationIngredientIds(
  preparation: Preparation,
): IngredientId[] {
  return [
    ...new Set(
      preparation.components.flatMap((component) => component.options),
    ),
  ];
}

/** Preparations that can use a given ingredient. */
export function preparationsUsing(ingredientId: IngredientId): Preparation[] {
  return PREPARATIONS.filter((preparation) =>
    preparationIngredientIds(preparation).includes(ingredientId),
  );
}

const names = (ids: readonly IngredientId[]) =>
  ids.map((id) => getIngredient(id).name).join(", ");
const componentNames = (components: readonly PreparationComponent[]) =>
  components.map((component) => component.label).join("; ");

/** Use the matched root vegetables in the kitchen card and its copied title. */
export function recommendationName({
  preparation,
  usedIds,
}: Recommendation): string {
  if (preparation.id !== "pickled-roots") return preparation.name;

  const carrots = usedIds.includes("carrot");
  const beets = usedIds.includes("beet");
  if (carrots && beets)
    return "Refrigerator pickled carrots and beets with dill";
  if (carrots) return "Refrigerator pickled carrots with dill";
  if (beets) return "Refrigerator pickled beets with dill";
  return preparation.name;
}

/** Plain-text card to paste into notes, a shopping list or a message. */
export function formatRecommendationForCopy(
  recommendation: Recommendation,
): string {
  const { preparation } = recommendation;
  const lines = [
    `${recommendationName(recommendation)} (${preparation.category.toLowerCase()} · ${preparation.technique.toLowerCase()})`,
    preparation.summary,
    "",
    `Uses what you have: ${names(recommendation.usedIds)}`,
  ];

  if (recommendation.missing.length > 0) {
    lines.push(`Still needed: ${componentNames(recommendation.missing)}`);
  }
  if (recommendation.couldAdd.length > 0) {
    lines.push(
      `Optional additions: ${componentNames(recommendation.couldAdd)}`,
    );
  }
  lines.push(`Pantry: ${preparation.pantry.join(", ")}`, "", "Method:");
  preparation.method.forEach((step, index) =>
    lines.push(`${index + 1}. ${step}`),
  );
  if (preparation.why) lines.push("", `Why it works: ${preparation.why}`);
  if (preparation.safetyNote) lines.push(`Note: ${preparation.safetyNote}`);

  const basisLabel =
    preparation.basis.kind === "established"
      ? "Established preparation"
      : "Field Kitchen idea";
  lines.push(
    "",
    `Basis: ${basisLabel}.${preparation.basis.note ? ` ${preparation.basis.note}` : ""}`,
  );
  preparation.basis.sourceIds.forEach((id) => {
    const source = getSource(id);
    lines.push(`Source: ${source.title}, ${source.publisher}: ${source.url}`);
  });

  if (preparation.recipes?.length) {
    lines.push("", "Full recipes with amounts and timings:");
    preparation.recipes.forEach((recipe) =>
      lines.push(`${recipe.title}, ${recipe.publisher}: ${recipe.url}`),
    );
  }

  return lines.join("\n");
}
