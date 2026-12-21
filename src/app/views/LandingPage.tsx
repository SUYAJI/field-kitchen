import { motion as Motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  INGREDIENTS,
  isAvailableInMonth,
  type Ingredient,
  MONTH_NAMES,
  REGIONS,
  type Region,
} from "../data";
import { PREPARATIONS } from "../preparations";
import { CURRENT_MONTH, Grain, IngredientThumb, Strip } from "../components";

const STEPS = [
  { title: "Pick", text: "Select what you have, or what you want to use." },
  {
    title: "Read the menu",
    text: "See what you could make and what each idea still needs.",
  },
  {
    title: "Cook",
    text: "Open an idea for the outline and a link to a full recipe.",
  },
];

// Six ingredients to show for this month: grown or foraged, in season now,
// skipping crops in their last month when enough others are left, with the
// shortest seasons first so year-round staples don't crowd out what's changing.
function inSeasonNow(region: Region) {
  const on = (item: Ingredient, month: number) =>
    isAvailableInMonth(item, (month + 12) % 12, region);
  const pool = INGREDIENTS.filter(
    (item) =>
      (item.category === "Grown" || item.category === "Foraged") &&
      on(item, CURRENT_MONTH),
  );
  const continuing = pool.filter(
    (item) => on(item, CURRENT_MONTH + 1) || !on(item, CURRENT_MONTH - 1),
  );
  return (continuing.length >= 6 ? continuing : pool)
    .map((item, order) => ({
      item,
      order,
      months: item.availability[region]?.months.length ?? 12,
    }))
    .sort((a, b) => a.months - b.months || a.order - b.order)
    .slice(0, 6)
    .map(({ item }) => item);
}

export function LandingPage({
  region,
  onStart,
  onOpenSources,
}: {
  region: Region;
  onStart: () => void;
  onOpenSources: () => void;
}) {
  const seasonal = inSeasonNow(region);
  const shouldReduceMotion = useReducedMotion();
  const recipeCount = PREPARATIONS.filter(
    (item) => item.recipes?.length,
  ).length;

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-start overflow-x-hidden bg-paper p-6 text-fk-pine md:p-12 lg:h-full lg:justify-center lg:overflow-y-auto">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-80 mix-blend-multiply"
      >
        <Grain />
        <Motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 25, repeat: Infinity, ease: "linear" }
          }
          className="absolute -right-[10%] -top-[20%] h-[80vw] max-h-[1200px] w-[80vw] max-w-[1200px] rounded-full bg-[var(--season-glow-a)] opacity-70 blur-[140px]"
        />
        <Motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.1, 1], rotate: [0, -3, 3, 0] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 30, repeat: Infinity, ease: "linear", delay: 2 }
          }
          className="absolute -bottom-[20%] -left-[10%] h-[90vw] max-h-[1400px] w-[90vw] max-w-[1400px] rounded-full bg-[var(--season-glow-b)] opacity-20 blur-[160px]"
        />
      </div>

      <main className="relative z-10 grid w-full max-w-[1300px] gap-10 py-4 md:py-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
        <div className="flex min-w-0 flex-col items-start">
          <Motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Strip>Pacific Northwest</Strip>
          </Motion.div>
          <Motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mt-5 font-display text-[15vw] uppercase leading-[0.88] tracking-[-0.03em] text-fk-red sm:text-[12vw] lg:text-[5.75rem] xl:text-[6.75rem]"
          >
            Field <br />
            Kitchen
          </Motion.h1>
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-7 max-w-xl"
          >
            <p className="text-balance font-serif text-3xl font-semibold leading-tight md:text-4xl">
              Make more of what&rsquo;s in your kitchen.
            </p>
            <p className="mt-4 font-serif text-lg leading-relaxed">
              Pick the ingredients in your kitchen, or the ones you feel like
              cooking. Field Kitchen lists what you could make with them, what
              each idea still needs, and where to find a full recipe.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={onStart}
                className="label group inline-flex min-h-12 items-center gap-3 bg-fk-red px-6 text-[12px] text-cream transition-colors hover:bg-fk-pine"
              >
                Choose ingredients
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
              <button
                type="button"
                onClick={onOpenSources}
                className="min-h-11 font-serif text-base italic underline decoration-fk-pine/40 underline-offset-4 hover:decoration-fk-red"
              >
                How the data works
              </button>
            </div>
          </Motion.div>
        </div>

        <Motion.aside
          aria-label="How it works"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="border border-fk-pine/15 bg-card/55 backdrop-blur-md"
        >
          <div className="flex flex-col gap-7 p-6 md:p-8">
            <ol className="flex flex-col">
              {STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-4 border-b border-rule py-4 first:pt-0"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl leading-none text-fk-red"
                  >
                    {index + 1}
                  </span>
                  <span>
                    <span className="label block text-fk-green">
                      {step.title}
                    </span>
                    <span className="mt-1 block font-serif text-[17px] leading-snug">
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            <div>
              <p className="label text-fk-green">
                In season in {REGIONS[region]} in {MONTH_NAMES[CURRENT_MONTH]}
              </p>
              <ul
                aria-label={`In season in ${REGIONS[region]} in ${MONTH_NAMES[CURRENT_MONTH]}`}
                className="mt-3 flex -space-x-2"
              >
                {seasonal.map((item) => (
                  <li key={item.id} title={item.name}>
                    <IngredientThumb id={item.id} size={44} />
                    <span className="sr-only">{item.name}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-serif text-[15px] leading-relaxed">
                {INGREDIENTS.length} ingredients and {PREPARATIONS.length}{" "}
                ideas, {recipeCount} of them linked to a full recipe. Seasons
                for Oregon and Washington, nutrition from USDA FoodData Central,
                and a map of farmers markets and farm stands.
              </p>
            </div>
          </div>
        </Motion.aside>
      </main>
    </div>
  );
}
