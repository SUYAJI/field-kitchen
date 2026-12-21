import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion as Motion } from "motion/react";
import {
  AlertTriangle,
  ArrowDown,
  Check,
  Copy,
  Plus,
  Search,
} from "lucide-react";
import {
  CATEGORY_NOTES,
  getIngredient,
  INGREDIENT_CATEGORIES,
  INGREDIENTS,
  isAvailableInMonth,
  MONTH_NAMES,
  MONTHS,
  NO_SEASON_LABEL,
  REGIONS,
  type Ingredient,
  type IngredientCategory,
  type IngredientId,
  type Region,
} from "../data";
import {
  PREPARATION_CATEGORIES,
  type PreparationCategory,
} from "../preparations";
import {
  formatRecommendationForCopy,
  oneMore,
  recommend,
  recommendationName,
  type Recommendation,
} from "../recommend";
import {
  CATEGORY_COLORS,
  categoryStyle,
  CURRENT_MONTH,
  ExternalLink,
  FilterChip,
  IngredientThumb,
  MonthBar,
  ProvenanceBadge,
  SourceLink,
  Strip,
} from "../components";
import { activeDate, seasonOf, type Season } from "../season";

type CategoryFilter = IngredientCategory | "All";

type QuickStart = { label: string; ids: IngredientId[] };

// Starting points that follow the time of year. Each one makes at least one
// idea ready (checked in tests/unit/data.test.ts).
export const QUICK_STARTS: Record<Season, QuickStart[]> = {
  winter: [
    { label: "Potatoes, cabbage & onion", ids: ["potato", "cabbage", "onion"] },
    { label: "Salmon, potatoes & leeks", ids: ["salmon", "potato", "leek"] },
    { label: "Dried beans, kale & garlic", ids: ["bean", "kale", "garlic"] },
    { label: "Apples, kale & hazelnuts", ids: ["apple", "kale", "hazelnut"] },
  ],
  spring: [
    { label: "Asparagus, eggs & chives", ids: ["asparagus", "egg", "chives"] },
    { label: "Peas, mint & onion", ids: ["pea", "mint", "onion"] },
    {
      label: "Stinging nettle, potatoes & leeks",
      ids: ["nettle", "potato", "leek"],
    },
    { label: "Rhubarb & strawberries", ids: ["rhubarb", "strawberry"] },
  ],
  summer: [
    { label: "Eggs, tomatoes & peppers", ids: ["egg", "tomato", "pepper"] },
    { label: "Sweet corn, potatoes & bacon", ids: ["corn", "potato", "bacon"] },
    { label: "Zucchini, eggs & mint", ids: ["zucchini", "egg", "mint"] },
    { label: "Raspberries & lemon", ids: ["raspberry", "lemon"] },
  ],
  autumn: [
    { label: "Winter squash, onion & sage", ids: ["squash", "onion", "sage"] },
    { label: "Pork, apples & mustard", ids: ["pork", "apple", "mustard"] },
    {
      label: "Chanterelles, rice & onion",
      ids: ["chanterelle", "rice", "onion"],
    },
    { label: "Cranberries & cinnamon", ids: ["cranberry", "cinnamon"] },
  ],
};

const COURSE_TITLES: Record<PreparationCategory, string> = {
  Dish: "Dishes",
  Side: "Sides",
  Component: "Sauces & basics",
  Preserve: "Preserves",
  Dessert: "Desserts",
  Drink: "Drinks",
};
const COURSE_ORDER: PreparationCategory[] = [
  "Dish",
  "Side",
  "Component",
  "Preserve",
  "Dessert",
  "Drink",
];

interface KitchenPlannerProps {
  region: Region;
  selectedIds: IngredientId[];
  onToggle: (id: IngredientId) => void;
  onSetSelection: (ids: IngredientId[]) => void;
  onOpenSources: () => void;
}

export function KitchenPlanner({
  region,
  selectedIds,
  onToggle,
  onSetSelection,
  onOpenSources,
}: KitchenPlannerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [inSeasonOnly, setInSeasonOnly] = useState(false);
  const ideasRef = useRef<HTMLElement>(null);

  const selected = useMemo(() => new Set(selectedIds), [selectedIds]);
  const recommendations = useMemo(() => recommend(selectedIds), [selectedIds]);
  const suggestions = useMemo(
    () => oneMore(recommendations),
    [recommendations],
  );
  const readyCount = recommendations.filter(
    (item) => item.status === "ready",
  ).length;
  const inSeasonCount = INGREDIENTS.filter((item) =>
    isAvailableInMonth(item, CURRENT_MONTH, region),
  ).length;

  const visibleIngredients = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return INGREDIENTS.filter((ingredient) => {
      if (category !== "All" && ingredient.category !== category) return false;
      if (
        inSeasonOnly &&
        !isAvailableInMonth(ingredient, CURRENT_MONTH, region)
      )
        return false;
      return !normalized || ingredient.name.toLowerCase().includes(normalized);
    });
  }, [query, category, inSeasonOnly, region]);

  const scrollToIdeas = () =>
    ideasRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });

  return (
    <div className="w-full lg:grid lg:h-full lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_minmax(400px,40%)] xl:grid-cols-[minmax(0,1fr)_minmax(460px,34%)]">
      <section
        aria-labelledby="pick-heading"
        className="px-5 pb-12 pt-7 sm:px-6 lg:min-h-0 lg:overflow-y-auto lg:px-10 lg:pt-8"
      >
        <Strip>Step 1</Strip>
        <h2
          id="pick-heading"
          className="mt-3 font-display text-[40px] leading-[0.95] tracking-[-0.02em] text-fk-red md:text-6xl"
        >
          What do you have?
        </h2>
        <p className="mt-3 max-w-xl font-serif text-lg leading-snug">
          Select ingredients you have or want to use. Ideas update as you
          choose.
        </p>
        <p className="mt-1 font-serif text-base italic text-fk-green">
          {MONTH_NAMES[CURRENT_MONTH]} in {REGIONS[region]}. {inSeasonCount} of
          these are typically in season now.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <label className="relative block max-w-md">
            <span className="sr-only">Search ingredients</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fk-pine/75"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search ingredients"
              className="h-11 w-full border-2 border-fk-pine bg-card pl-10 pr-4 text-[15px] text-fk-pine placeholder:text-fk-pine/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-fk-red"
            />
          </label>
          <div
            role="group"
            aria-label="Filter ingredients"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {(["All", ...INGREDIENT_CATEGORIES] as CategoryFilter[]).map(
              (option) => (
                <FilterChip
                  key={option}
                  pressed={category === option}
                  onClick={() => setCategory(option)}
                  dot={
                    option === "All" ? undefined : CATEGORY_COLORS[option].tile
                  }
                >
                  {option}
                </FilterChip>
              ),
            )}
            <FilterChip
              pressed={inSeasonOnly}
              onClick={() => setInSeasonOnly((value) => !value)}
            >
              In season in {MONTHS[CURRENT_MONTH]}
            </FilterChip>
          </div>
          <p className="max-w-2xl font-serif text-sm leading-relaxed opacity-80">
            Month bars show when each item is typically available in{" "}
            {REGIONS[region]}. They come from state and university charts, not
            from any shop’s stock.{" "}
            <button
              type="button"
              onClick={onOpenSources}
              className="underline decoration-fk-pine/40 underline-offset-2 hover:decoration-fk-red"
            >
              See the sources
            </button>
          </p>
        </div>

        {visibleIngredients.length === 0 ? (
          <p className="mt-10 font-serif text-lg">
            No ingredients match these filters.
          </p>
        ) : (
          INGREDIENT_CATEGORIES.map((group) => {
            const items = visibleIngredients.filter(
              (item) => item.category === group,
            );
            if (items.length === 0) return null;
            return (
              <div key={group} className="mt-10 border-t border-rule pt-3">
                <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline">
                  <h3 className="label shrink-0">
                    {group} · {items.length}
                  </h3>
                  <p className="font-serif text-[15px] italic leading-snug opacity-80">
                    {CATEGORY_NOTES[group]}
                  </p>
                </div>
                <IngredientGrid
                  ingredients={items}
                  selected={selected}
                  region={region}
                  onToggle={onToggle}
                  label={`${group} ingredients`}
                />
              </div>
            );
          })
        )}
      </section>

      <section
        id="ideas"
        ref={ideasRef}
        aria-labelledby="ideas-heading"
        className="scroll-mt-4 bg-fk-green p-3 pb-24 sm:p-5 sm:pb-24 lg:min-h-0 lg:overflow-y-auto lg:p-7"
      >
        <div className="bg-card px-5 py-7 shadow-[0_10px_30px_rgba(0,0,0,0.2)] sm:px-7">
          <Strip tone="red">Step 2</Strip>
          <h2
            id="ideas-heading"
            className="mt-3 font-display text-[30px] leading-none tracking-[-0.02em] text-fk-green md:text-4xl"
          >
            What you could make
          </h2>

          {selectedIds.length > 0 && (
            <div className="mt-5">
              <div className="flex items-center justify-between gap-3 border-b-2 border-fk-pine">
                <h3 className="label">
                  Your ingredients · {selectedIds.length}
                </h3>
                <button
                  type="button"
                  onClick={() => onSetSelection([])}
                  className="min-h-11 px-1 font-serif text-[15px] italic underline decoration-fk-pine/40 underline-offset-2 hover:decoration-fk-red"
                >
                  Clear all
                </button>
              </div>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-3">
                <AnimatePresence initial={false}>
                  {selectedIds.map((id) => {
                    const ingredient = getIngredient(id);
                    return (
                      <Motion.li
                        key={id}
                        layout
                        initial={{ opacity: 0, y: -14, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                      >
                        <button
                          type="button"
                          onClick={() => onToggle(id)}
                          aria-label={`Remove ${ingredient.name}`}
                          title={`Remove ${ingredient.name}`}
                          className="group flex w-[68px] flex-col items-center gap-1.5 text-center"
                        >
                          <span className="rounded-full shadow-[0_3px_8px_rgba(18,70,52,0.25)] transition-transform group-hover:-translate-y-0.5">
                            <IngredientThumb id={id} size={54} />
                          </span>
                          <span className="font-serif text-[14px] font-medium leading-tight">
                            {ingredient.name}
                          </span>
                        </button>
                      </Motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            </div>
          )}

          <p aria-live="polite" className="mt-4 font-serif text-lg italic">
            {selectedIds.length === 0 ? (
              ""
            ) : recommendations.length === 0 ? (
              "Nothing uses this combination yet. Try adding a staple such as potatoes or onions."
            ) : (
              <>
                {recommendations.length}{" "}
                {recommendations.length === 1 ? "idea" : "ideas"},{" "}
                <span className="text-fk-red">{readyCount} ready now</span>
              </>
            )}
          </p>

          {selectedIds.length === 0 ? (
            <EmptyState onPick={onSetSelection} />
          ) : (
            <RecommendationList
              recommendations={recommendations}
              onAdd={onToggle}
            />
          )}

          {suggestions.length > 0 && (
            <div className="mt-8">
              <CourseHeading>Add one more and you could make</CourseHeading>
              <ul className="mt-3 flex flex-col gap-2">
                {suggestions.map(({ ingredientId, preparations }) => {
                  const ingredient = getIngredient(ingredientId);
                  return (
                    <li key={ingredientId}>
                      <button
                        type="button"
                        onClick={() => onToggle(ingredientId)}
                        className="group flex w-full items-center gap-3 bg-fk-yellow p-2.5 text-left transition-colors hover:bg-[#ffc74d]"
                      >
                        <IngredientThumb id={ingredientId} size={46} />
                        <span className="min-w-0 flex-1">
                          <span className="label block">
                            Add {ingredient.name}
                          </span>
                          <span className="mt-0.5 block font-serif text-[17px] font-medium leading-snug">
                            {preparations
                              .slice(0, 2)
                              .map((item) => item.name)
                              .join(", ")}
                            {preparations.length > 2 &&
                              ` and ${preparations.length - 2} more`}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fk-red text-cream transition-transform group-hover:scale-110"
                        >
                          <Plus className="h-4 w-4" strokeWidth={3} />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <p className="mt-8 border-t border-rule pt-4 font-serif text-sm leading-relaxed opacity-85">
            Each idea is a short outline with links to full recipes on other
            sites. Established dishes and Field Kitchen’s own combinations are
            labeled.{" "}
            <button
              type="button"
              onClick={onOpenSources}
              className="font-semibold underline decoration-fk-pine/40 underline-offset-2 hover:decoration-fk-red"
            >
              How the data works
            </button>
          </p>
          <p className="label mt-5 flex flex-wrap gap-x-5 gap-y-1 border-t-2 border-fk-pine pt-3 text-[10px]">
            <span>{REGIONS[region]}</span>
            <span>{MONTH_NAMES[CURRENT_MONTH]}</span>
            <span>{inSeasonCount} in season</span>
          </p>
        </div>
      </section>

      {selectedIds.length > 0 && (
        <div className="fixed inset-x-3 bottom-3 z-[90] lg:hidden">
          <button
            type="button"
            onClick={scrollToIdeas}
            className="label flex min-h-12 w-full items-center justify-between gap-3 bg-fk-red px-5 text-cream shadow-xl"
          >
            <span>
              {selectedIds.length} selected · {recommendations.length}{" "}
              {recommendations.length === 1 ? "idea" : "ideas"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              See ideas <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

function CourseHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="label flex items-center gap-3 text-fk-red">
      <span className="text-balance">{children}</span>
      <span aria-hidden="true" className="h-0.5 flex-1 bg-fk-red" />
    </h3>
  );
}

function IngredientGrid({
  ingredients,
  selected,
  region,
  onToggle,
  label,
}: {
  ingredients: Ingredient[];
  selected: Set<IngredientId>;
  region: Region;
  onToggle: (id: IngredientId) => void;
  label: string;
}) {
  return (
    <ul
      aria-label={label}
      className="grid grid-cols-2 gap-x-3 gap-y-12 pt-14 sm:grid-cols-[repeat(auto-fill,minmax(176px,1fr))] sm:gap-x-5 sm:gap-y-14 sm:pt-16"
    >
      {ingredients.map((ingredient) => {
        const isSelected = selected.has(ingredient.id);
        const inSeason = isAvailableInMonth(ingredient, CURRENT_MONTH, region);
        const hasMonths = Boolean(ingredient.availability[region]);
        return (
          <li key={ingredient.id}>
            <button
              type="button"
              aria-pressed={isSelected}
              aria-label={
                inSeason
                  ? `${ingredient.name}, in season in ${REGIONS[region]} in ${MONTHS[CURRENT_MONTH]}`
                  : ingredient.name
              }
              onClick={() => onToggle(ingredient.id)}
              style={categoryStyle(ingredient.category)}
              className={`group relative flex h-full w-full flex-col px-3 pb-3 pt-[76px] text-left transition-[outline-offset] duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-fk-red sm:px-3.5 sm:pb-3.5 sm:pt-[92px] ${isSelected ? "outline outline-[3px] outline-offset-[3px] outline-fk-pine" : "outline-0"}`}
            >
              <span
                aria-hidden="true"
                className={`absolute left-1/2 top-[-40px] h-[108px] w-[108px] -translate-x-1/2 rounded-full bg-card p-[3px] shadow-[0_6px_14px_rgba(18,70,52,0.22)] transition-transform duration-300 group-hover:-translate-y-1 sm:top-[-46px] sm:h-[132px] sm:w-[132px] ${isSelected ? "-translate-y-1.5 -rotate-6" : ""}`}
              >
                <img
                  src={ingredient.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={132}
                  height={132}
                  className="h-full w-full rounded-full object-cover"
                />
              </span>
              {inSeason && (
                <span
                  aria-hidden="true"
                  className="label absolute -left-1.5 top-7 -rotate-6 bg-fk-yellow px-1.5 py-1 text-[9px] text-fk-pine shadow-sm sm:top-9 sm:text-[10px]"
                >
                  In season
                </span>
              )}
              <span
                aria-hidden="true"
                className={`absolute right-1.5 top-1.5 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors sm:right-2 sm:top-2 ${isSelected ? "border-fk-yellow bg-fk-yellow text-fk-pine" : "border-[var(--ink)] text-[var(--ink)]"}`}
              >
                {isSelected ? (
                  <Check className="h-4 w-4" strokeWidth={3} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={3} />
                )}
              </span>
              <span className="label text-[9px] sm:text-[10px]">
                {ingredient.category}
                {hasMonths && ` · ${REGIONS[region]}`}
              </span>
              <span className="mt-1 hyphens-auto font-display text-[15px] leading-[1.15] sm:text-[18px]">
                {ingredient.name}
              </span>
              {hasMonths ? (
                <MonthBar ingredient={ingredient} region={region} />
              ) : (
                <span className="mt-2 font-serif text-[14px] italic leading-tight">
                  {NO_SEASON_LABEL[ingredient.category] ??
                    `Not listed for ${REGIONS[region]}`}
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function EmptyState({ onPick }: { onPick: (ids: IngredientId[]) => void }) {
  return (
    <div className="mt-2 border-2 border-dashed border-fk-pine/40 p-5">
      <p className="font-serif text-xl font-medium leading-snug">
        Choose a few ingredients to see the dishes, sides, drinks and preserves
        you could make.
      </p>
      <p className="mt-2 font-serif text-base italic">
        Or start with one of these:
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {QUICK_STARTS[seasonOf(activeDate())].map((start) => (
          <li key={start.label}>
            <button
              type="button"
              onClick={() => onPick(start.ids)}
              className="flex min-h-12 w-full items-center gap-3 border border-rule bg-paper px-3 text-left font-serif text-[17px] transition-colors hover:border-fk-pine"
            >
              <span className="flex -space-x-2">
                {start.ids.map((id) => (
                  <IngredientThumb key={id} id={id} size={30} />
                ))}
              </span>
              {start.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RecommendationList({
  recommendations,
  onAdd,
}: {
  recommendations: Recommendation[];
  onAdd: (id: IngredientId) => void;
}) {
  const topReadyId =
    recommendations[0]?.status === "ready"
      ? recommendations[0].preparation.id
      : null;
  const [expandedId, setExpandedId] = useState<string | null | undefined>(
    undefined,
  );
  const effectiveId = expandedId === undefined ? topReadyId : expandedId;

  useEffect(() => {
    if (
      expandedId &&
      !recommendations.some((item) => item.preparation.id === expandedId)
    ) {
      setExpandedId(undefined);
    }
  }, [expandedId, recommendations]);

  // Grouped by course like a menu. Ranking order is kept inside each course,
  // and courses are listed in the order their best idea ranks.
  const courses = COURSE_ORDER.map((course) => ({
    course,
    items: recommendations.filter(
      (item) => item.preparation.category === course,
    ),
  }))
    .filter((group) => group.items.length > 0)
    .sort(
      (a, b) =>
        recommendations.indexOf(a.items[0]) -
        recommendations.indexOf(b.items[0]),
    );

  return (
    <div className="mt-5 flex flex-col gap-7">
      {courses.map(({ course, items }) => (
        <section key={course} aria-label={COURSE_TITLES[course]}>
          <CourseHeading>{COURSE_TITLES[course]}</CourseHeading>
          <ol className="flex flex-col">
            <AnimatePresence initial={false}>
              {items.map((recommendation) => (
                <Motion.li
                  key={recommendation.preparation.id}
                  layout="position"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <RecommendationCard
                    recommendation={recommendation}
                    expanded={effectiveId === recommendation.preparation.id}
                    onToggle={() =>
                      setExpandedId(
                        effectiveId === recommendation.preparation.id
                          ? null
                          : recommendation.preparation.id,
                      )
                    }
                    onAdd={onAdd}
                  />
                </Motion.li>
              ))}
            </AnimatePresence>
          </ol>
        </section>
      ))}
    </div>
  );
}

function RecommendationCard({
  recommendation,
  expanded,
  onToggle,
  onAdd,
}: {
  recommendation: Recommendation;
  expanded: boolean;
  onToggle: () => void;
  onAdd: (id: IngredientId) => void;
}) {
  const { preparation, status, usedIds, missing, couldAdd, components } =
    recommendation;
  const panelId = `prep-${preparation.id}`;
  const ready = status === "ready";
  const required = components.filter((match) => !match.component.optional);

  return (
    <article
      aria-labelledby={`${panelId}-name`}
      className="border-b border-rule"
    >
      <h4 id={`${panelId}-title`} className="m-0">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full flex-col gap-1 py-3 text-left"
        >
          <span className="flex w-full items-baseline gap-2">
            <span
              id={`${panelId}-name`}
              className="min-w-0 font-serif text-[21px] font-semibold leading-tight decoration-fk-red decoration-2 underline-offset-4 group-hover:underline"
            >
              {recommendationName(recommendation)}
            </span>
            <span aria-hidden="true" className="leader" />
            <span
              className={`label flex max-w-[52%] items-center gap-1.5 text-right leading-snug ${ready ? "text-fk-green" : "text-fk-red"}`}
            >
              <span aria-hidden="true" className="flex shrink-0 gap-[3px]">
                {required.map((match, index) => (
                  <span
                    key={index}
                    className={`h-2 w-2 rounded-full border-2 border-current ${match.matchedIds.length > 0 ? "bg-current" : ""}`}
                  />
                ))}
              </span>
              <span className="text-balance">
                {ready
                  ? "Ready"
                  : `Needs ${missing.map((component) => component.label.toLowerCase()).join(", ")}`}
              </span>
            </span>
          </span>
          <span className="font-serif text-[15px] italic leading-snug opacity-85">
            {preparation.technique}, with{" "}
            {usedIds
              .map((id) => getIngredient(id).name.toLowerCase())
              .join(", ")}
          </span>
          <span className="label text-[9px] opacity-75">
            {preparation.basis.kind === "established"
              ? "Established preparation"
              : "Field Kitchen idea"}
          </span>
        </button>
      </h4>

      <AnimatePresence initial={false}>
        {expanded && (
          <Motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <PreparationDetail
              recommendation={recommendation}
              missing={missing}
              couldAdd={couldAdd}
              onAdd={onAdd}
            />
          </Motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

function PreparationDetail({
  recommendation,
  missing,
  couldAdd,
  onAdd,
}: {
  recommendation: Recommendation;
  missing: Recommendation["missing"];
  couldAdd: Recommendation["couldAdd"];
  onAdd: (id: IngredientId) => void;
}) {
  const { preparation } = recommendation;
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  const copy = async () => {
    const text = formatRecommendationForCopy(recommendation);
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  return (
    <div className="mb-4 bg-paper px-4 pb-5 pt-4">
      <p className="text-balance font-serif text-[17px] leading-snug">
        {preparation.summary}
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <IngredientGroup title="You have">
          {recommendation.usedIds.map((id) => (
            <li
              key={id}
              className="flex items-center gap-2 font-serif text-base"
            >
              <IngredientThumb id={id} size={24} /> {getIngredient(id).name}
            </li>
          ))}
        </IngredientGroup>
        {missing.length > 0 && (
          <IngredientGroup title="You also need">
            {missing.map((component) => (
              <ComponentRow
                key={component.label}
                label={component.label}
                options={component.options}
                onAdd={onAdd}
                tone="missing"
              />
            ))}
          </IngredientGroup>
        )}
        {couldAdd.length > 0 && (
          <IngredientGroup title="Optional">
            {couldAdd.map((component) => (
              <ComponentRow
                key={component.label}
                label={component.label}
                options={component.options}
                onAdd={onAdd}
                tone="optional"
              />
            ))}
          </IngredientGroup>
        )}
        <IngredientGroup title="From the cupboard">
          <li className="font-serif text-base leading-snug">
            {preparation.pantry.join(", ")}
          </li>
        </IngredientGroup>
      </div>

      <h5 className="label mt-6">How it goes</h5>
      <ol className="mt-2 flex flex-col gap-2">
        {preparation.method.map((step, index) => (
          <li
            key={step}
            className="flex gap-3 font-serif text-base leading-snug"
          >
            <span
              aria-hidden="true"
              className="font-display text-sm leading-6 text-fk-red"
            >
              {index + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      {preparation.recipes && preparation.recipes.length > 0 ? (
        <div className="mt-5 border-2 border-fk-pine bg-card p-3.5">
          <h5 className="label">Full recipe</h5>
          <p className="mt-1 font-serif text-sm italic opacity-85">
            The steps above are the short version. These have amounts and
            timings.
          </p>
          <ul className="mt-2 flex flex-col gap-2">
            {preparation.recipes.map((recipe) => (
              <li key={recipe.url}>
                <ExternalLink href={recipe.url}>
                  <span className="font-semibold">{recipe.title}</span>
                  <span className="opacity-85"> · {recipe.publisher}</span>
                  {recipe.membership && (
                    <span className="opacity-85"> (may need a membership)</span>
                  )}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-4 font-serif text-sm italic opacity-85">
          The steps above are an outline without amounts. No recipe is linked
          for this one yet.
        </p>
      )}

      {preparation.why && (
        <>
          <h5 className="label mt-6">Why it works</h5>
          <p className="mt-2 font-serif text-base leading-snug">
            {preparation.why}
          </p>
        </>
      )}

      {preparation.safetyNote && (
        <p className="mt-4 flex gap-2 border-l-4 border-fk-red bg-card p-3 font-serif text-[15px] leading-snug">
          <AlertTriangle
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-fk-red"
          />
          {preparation.safetyNote}
        </p>
      )}

      <div className="mt-5 border-t border-rule pt-3">
        <ProvenanceBadge
          level={
            preparation.basis.kind === "established" ? "sourced" : "curated"
          }
          label={
            preparation.basis.kind === "established"
              ? "Established preparation"
              : "Field Kitchen idea"
          }
        />
        {preparation.basis.note && (
          <p className="mt-2 font-serif text-sm leading-snug opacity-85">
            {preparation.basis.note}
          </p>
        )}
        {preparation.basis.sourceIds.length > 0 && (
          <ul className="mt-2 flex flex-col gap-1.5">
            {preparation.basis.sourceIds.map((id) => (
              <li key={id}>
                <SourceLink id={id} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={copy}
          className="label inline-flex min-h-11 items-center gap-2 bg-fk-pine px-4 text-paper transition-colors hover:bg-fk-green"
        >
          {copyState === "copied" ? (
            <Check aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Copy aria-hidden="true" className="h-4 w-4" />
          )}
          Copy idea
        </button>
        <span role="status" className="font-serif text-sm italic">
          {copyState === "copied"
            ? "Copied to clipboard as plain text."
            : copyState === "failed"
              ? "Copy is unavailable in this browser."
              : ""}
        </span>
      </div>
    </div>
  );
}

function IngredientGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h5 className="label text-[10px] opacity-80">{title}</h5>
      <ul className="mt-2 flex flex-col gap-1.5">{children}</ul>
    </div>
  );
}

function ComponentRow({
  label,
  options,
  onAdd,
  tone,
}: {
  label: string;
  options: readonly IngredientId[];
  onAdd: (id: IngredientId) => void;
  tone: "missing" | "optional";
}) {
  return (
    <li className="flex flex-wrap items-center gap-1.5 font-serif text-base">
      <span className={tone === "missing" ? "font-semibold text-fk-red" : ""}>
        {label}
      </span>
      {options.map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => onAdd(id)}
          className="inline-flex min-h-8 items-center gap-1 border border-dashed border-fk-pine/50 px-2 font-sans text-[11px] font-bold hover:border-solid hover:border-fk-pine hover:bg-fk-yellow"
        >
          + {getIngredient(id).name}
          <span className="sr-only"> to your ingredients</span>
        </button>
      ))}
    </li>
  );
}
