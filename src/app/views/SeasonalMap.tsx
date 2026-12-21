import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import {
  INGREDIENT_CATEGORIES,
  INGREDIENTS,
  isAvailableInMonth,
  MONTH_NAMES,
  MONTHS,
  NO_SEASON_LABEL,
  REGIONS,
  type IngredientId,
  type Region,
} from "../data";
import { CURRENT_MONTH, FilterChip } from "../components";
import { useMediaQuery } from "../accessibility";

export function SeasonalMap({
  region,
  selectedIds,
  onToggle,
}: {
  region: Region;
  selectedIds: IngredientId[];
  onToggle: (id: IngredientId) => void;
}) {
  const [nowOnly, setNowOnly] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const isNarrow = useMediaQuery("(max-width: 639px)");
  const nameColumn = isNarrow ? 132 : 190;

  const sourced = useMemo(
    () =>
      INGREDIENTS.filter(
        (item) =>
          item.availability[region] &&
          (!nowOnly || isAvailableInMonth(item, CURRENT_MONTH, region)),
      ),
    [nowOnly, region],
  );
  const unsourced = INGREDIENTS.filter(
    (item) => !item.availability[region] && !NO_SEASON_LABEL[item.category],
  );

  // On narrow screens, start the scrollable timeline at the current month.
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline || timeline.scrollWidth <= timeline.clientWidth) return;
    const monthWidth = (timeline.scrollWidth - nameColumn) / 12;
    timeline.scrollLeft = Math.max(0, monthWidth * (CURRENT_MONTH - 1));
  }, [nameColumn]);

  return (
    <section
      aria-labelledby="seasons-heading"
      className="min-h-0 w-full px-5 pb-16 pt-7 sm:px-6 lg:h-full lg:overflow-y-auto lg:px-10 lg:pt-8"
    >
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2
            id="seasons-heading"
            className="font-display text-[40px] leading-[0.95] tracking-[-0.02em] text-fk-red md:text-6xl"
          >
            Seasons
          </h2>
          <p className="mt-3 max-w-2xl font-serif text-lg leading-snug">
            The months each ingredient is typically available in{" "}
            {REGIONS[region]}. Switch state at the top of the page. This month
            is {MONTH_NAMES[CURRENT_MONTH]}.
          </p>
        </div>
        <div
          role="group"
          aria-label="Filter by availability"
          className="flex flex-wrap gap-2"
        >
          <FilterChip pressed={!nowOnly} onClick={() => setNowOnly(false)}>
            All months
          </FilterChip>
          <FilterChip pressed={nowOnly} onClick={() => setNowOnly(true)}>
            In season in {MONTHS[CURRENT_MONTH]}
          </FilterChip>
        </div>
      </header>

      <div
        ref={timelineRef}
        className="mt-6 overflow-x-auto overscroll-x-contain pb-4"
      >
        <table className="w-full min-w-[780px] border-collapse text-left">
          <caption className="sr-only">
            Months in which each ingredient is marked available in{" "}
            {REGIONS[region]}
          </caption>
          <thead>
            <tr className="label border-b-2 border-fk-pine text-[10px]">
              <th
                scope="col"
                className="sticky left-0 z-10 bg-paper pb-2 pl-1 font-extrabold"
                style={{ width: nameColumn }}
              >
                Ingredient
              </th>
              {MONTHS.map((month, index) => (
                <th
                  key={month}
                  scope="col"
                  className={`pb-2 text-center font-extrabold ${index === CURRENT_MONTH ? "text-fk-red" : ""}`}
                >
                  {month}
                  {index === CURRENT_MONTH && (
                    <span className="block text-[9px]">Now</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INGREDIENT_CATEGORIES.map((category) => {
              const rows = sourced.filter((item) => item.category === category);
              if (rows.length === 0) return null;
              return (
                <Fragment key={category}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={13}
                      className="label pb-1 pt-5 text-fk-green"
                    >
                      <span className="sticky left-1 inline-block">
                        {category}
                      </span>
                    </th>
                  </tr>
                  {rows.map((ingredient) => {
                    const inKitchen = selectedIds.includes(ingredient.id);
                    return (
                      <tr key={ingredient.id} className="border-b border-rule">
                        <th
                          scope="row"
                          className="sticky left-0 z-10 bg-paper py-1 pr-2 font-normal"
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="font-serif text-[17px] font-semibold leading-tight">
                              {ingredient.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => onToggle(ingredient.id)}
                              aria-pressed={inKitchen}
                              aria-label={
                                inKitchen
                                  ? `Remove ${ingredient.name} from your kitchen`
                                  : `Add ${ingredient.name} to your kitchen`
                              }
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-fk-pine transition-colors ${inKitchen ? "bg-fk-pine text-paper" : "hover:bg-fk-yellow"}`}
                            >
                              {inKitchen ? (
                                <Check
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5"
                                  strokeWidth={3}
                                />
                              ) : (
                                <Plus
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5"
                                  strokeWidth={3}
                                />
                              )}
                            </button>
                          </span>
                        </th>
                        {MONTHS.map((month, index) => {
                          const active = isAvailableInMonth(
                            ingredient,
                            index,
                            region,
                          );
                          return (
                            <td
                              key={month}
                              className={`px-[2px] py-1.5 ${index === CURRENT_MONTH ? "bg-fk-yellow/30" : ""}`}
                            >
                              <span className="sr-only">
                                {active
                                  ? `${month}: available`
                                  : `${month}: not marked`}
                              </span>
                              <span
                                aria-hidden="true"
                                className="block h-6"
                                style={{
                                  backgroundColor: active
                                    ? ingredient.color
                                    : "transparent",
                                }}
                              />
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-8 max-w-3xl border-2 border-dashed border-fk-pine/40 p-5">
        <h3 className="label">No season data for {REGIONS[region]}</h3>
        <p className="mt-2 font-serif text-[17px] leading-snug">
          {unsourced.length > 0
            ? unsourced.map((item) => item.name).join(", ")
            : "Every grown and foraged ingredient has months for this state."}
        </p>
        <p className="mt-2 font-serif text-sm leading-relaxed opacity-85">
          Where no chart lists an ingredient, no months are shown instead of
          guessed ones. Meat, fish, dairy and pantry items are left off this
          page. The charts are planning aids that don’t separate fresh harvest
          from storage, foraged seasons shift with elevation and weather, and
          timing varies by farm and year. The source for each ingredient is on
          its page under Ingredients.
        </p>
      </div>
    </section>
  );
}
