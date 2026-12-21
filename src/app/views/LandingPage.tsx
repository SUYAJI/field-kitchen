import { motion as Motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { INGREDIENTS } from "../data";
import { PREPARATIONS } from "../preparations";
import { IngredientThumb, Strip } from "../components";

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

const PREVIEW_IDS = [
  "potato",
  "salmon",
  "apple",
  "carrot",
  "chanterelle",
  "egg",
];

export function LandingPage({
  onStart,
  onOpenSources,
}: {
  onStart: () => void;
  onOpenSources: () => void;
}) {
  const recipeCount = PREPARATIONS.filter(
    (item) => item.recipes?.length,
  ).length;

  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-start overflow-x-hidden bg-fk-yellow p-6 text-fk-pine md:p-12 lg:h-full lg:justify-center lg:overflow-y-auto">
      <main className="grid w-full max-w-[1300px] gap-10 py-4 md:py-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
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
            <p className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
              Cook from what you already have.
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
          className="bg-fk-green p-3 sm:p-4"
        >
          <div className="flex flex-col gap-7 bg-card p-6 md:p-8">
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
              <div className="flex -space-x-2">
                {PREVIEW_IDS.map((id) => (
                  <IngredientThumb key={id} id={id} size={44} />
                ))}
              </div>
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
