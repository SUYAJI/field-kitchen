import { useRef, type RefObject } from "react";
import { AnimatePresence, motion as Motion } from "motion/react";
import { X } from "lucide-react";
import { SOURCES, type Source, type SourceKind } from "../data";
import { useOverlayFocus } from "../accessibility";
import { PREPARATIONS } from "../preparations";
import { ProvenanceBadge, SourceLink } from "../components";

const KIND_TITLES: Record<SourceKind, string> = {
  availability: "Seasons",
  nutrition: "Nutrition",
  culinary: "Established preparations",
  handling: "Handling and storage",
};

// Slides in over whatever page is open, so opening it never loses the
// ingredients someone has picked.
export function SourcesPanel({
  open,
  onClose,
  restoreFocusRef,
}: {
  open: boolean;
  onClose: () => void;
  restoreFocusRef: RefObject<HTMLElement | null>;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useOverlayFocus({
    open,
    containerRef: panelRef,
    initialFocusRef: closeRef,
    restoreFocusRef,
    onClose,
    trapFocus: true,
  });

  const sources = Object.values(SOURCES) as Source[];
  const established = PREPARATIONS.filter(
    (item) => item.basis.kind === "established",
  ).length;
  const curated = PREPARATIONS.length - established;
  const withRecipe = PREPARATIONS.filter((item) => item.recipes?.length);
  const publishers = new Map<string, number>();
  withRecipe.forEach((item) =>
    item.recipes?.forEach((recipe) =>
      publishers.set(
        recipe.publisher,
        (publishers.get(recipe.publisher) ?? 0) + 1,
      ),
    ),
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[200]">
          <Motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-fk-pine/45"
          />
          <Motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sources-heading"
            tabIndex={-1}
            initial={{ x: "100%", opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-card shadow-2xl sm:max-w-[600px] sm:border-l-2 sm:border-fk-pine"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-fk-yellow px-6 py-4">
              <h2
                id="sources-heading"
                className="font-display text-[28px] leading-none tracking-[-0.02em] text-fk-red sm:text-4xl"
              >
                How the data works
              </h2>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close how the data works"
                onClick={onClose}
                className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full bg-card text-fk-pine transition-colors hover:bg-fk-pine hover:text-paper"
              >
                <X className="h-4 w-4" strokeWidth={3} />
              </button>
            </div>

            <div className="px-6 pb-12 pt-5">
              <p className="font-serif text-lg leading-snug">
                Field Kitchen keeps published facts apart from its own
                suggestions. Each piece of information carries one of three
                labels.
              </p>

              <dl className="mt-5 border-t-2 border-fk-pine">
                <div className="border-b border-rule py-4">
                  <dt>
                    <ProvenanceBadge level="sourced" />
                  </dt>
                  <dd className="mt-2 font-serif text-[15px] leading-snug">
                    Backed by a linked reference: a USDA nutrition record, a
                    state or university season chart, or a reference for an
                    established dish.
                  </dd>
                </div>
                <div className="border-b border-rule py-4">
                  <dt>
                    <ProvenanceBadge level="curated" />
                  </dt>
                  <dd className="mt-2 font-serif text-[15px] leading-snug">
                    A combination or method put together for Field Kitchen.
                  </dd>
                </div>
                <div className="border-b border-rule py-4">
                  <dt>
                    <ProvenanceBadge level="assumption" />
                  </dt>
                  <dd className="mt-2 font-serif text-[15px] leading-snug">
                    Cupboard staples such as butter, salt and vinegar are
                    assumed to be on hand. Each idea lists the ones it uses.
                  </dd>
                </div>
              </dl>

              <h3 className="label mt-10 border-b-2 border-fk-pine pb-2">
                How ideas are suggested
              </h3>
              <p className="mt-3 font-serif text-[17px] leading-relaxed">
                Each of the {PREPARATIONS.length} ideas lists the ingredients it
                needs, with substitutes and optional extras. An idea shows up
                when one of your ingredients fills one of its main ingredients.
                Optional extras on their own don’t count. Ideas are grouped by
                course. Inside each course, the ones you can make now come
                first, then the ones that need the fewest extra ingredients,
                then the ones that use the most of yours. {established} are
                established dishes and {curated} are Field Kitchen combinations.
              </p>

              <h3 className="label mt-10 border-b-2 border-fk-pine pb-2">
                Recipes
              </h3>
              <p className="mt-3 font-serif text-[17px] leading-relaxed">
                The steps shown on each idea are a short outline without
                amounts. {withRecipe.length} of the {PREPARATIONS.length} ideas
                link to full recipes on other sites:{" "}
                {[...publishers]
                  .map(([publisher, count]) => `${publisher} (${count})`)
                  .join(", ")}
                . America’s Test Kitchen shows most recipes to members only.
                Field Kitchen doesn’t copy any recipe text.
              </p>

              <h3 className="label mt-10 border-b-2 border-fk-pine pb-2">
                Sources
              </h3>
              {(Object.keys(KIND_TITLES) as SourceKind[]).map((kind) => (
                <div key={kind} className="mt-5">
                  <h4 className="label text-[10px] text-fk-green">
                    {KIND_TITLES[kind]}
                  </h4>
                  <ul className="flex flex-col">
                    {sources
                      .filter((source) => source.kind === kind)
                      .map((source) => (
                        <li
                          key={source.id}
                          className="border-b border-rule py-3"
                        >
                          <SourceLink id={source.id as keyof typeof SOURCES} />
                          <p className="mt-1 font-serif text-sm leading-snug opacity-85">
                            {source.supports}{" "}
                            <span className="whitespace-nowrap">
                              Accessed {source.accessed}.
                            </span>
                          </p>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}

              <h3 className="label mt-10 border-b-2 border-fk-pine pb-2">
                Limits
              </h3>
              <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 font-serif text-[17px] leading-snug">
                <li>
                  Nutrition values come from one USDA record per ingredient.
                  Check allergen and food-safety information elsewhere.
                </li>
                <li>
                  Seasons cover Oregon and Washington. The charts don’t separate
                  fresh harvest from storage, and the Washington months were
                  read from shaded chart cells, so a bar can be off by a month
                  at either end.
                </li>
                <li>
                  Foraged seasons are typical picking windows that shift with
                  elevation and weather. Field Kitchen can’t identify wild
                  plants or mushrooms.
                </li>
                <li>
                  The Markets map uses OpenStreetMap, which doesn’t list every
                  market and has no opening days.
                </li>
                <li>
                  Linked recipes belong to their publishers and can move or
                  change.
                </li>
              </ul>
            </div>
          </Motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
