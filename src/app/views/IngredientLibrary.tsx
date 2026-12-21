import { useRef, useState, type RefObject } from "react";
import { motion as Motion, AnimatePresence } from "motion/react";
import { Check, Plus, X } from "lucide-react";
import {
  CATEGORY_NOTES,
  fdcUrl,
  FORAGING_RESOURCES,
  FORAGING_TOPIC,
  INGREDIENT_CATEGORIES,
  INGREDIENTS,
  NO_SEASON_LABEL,
  REGION_IDS,
  REGIONS,
  type Ingredient,
  type IngredientId,
  type Region,
} from "../data";
import { preparationsUsing } from "../recommend";
import { useMediaQuery, useOverlayFocus } from "../accessibility";
import {
  categoryStyle,
  ExternalLink,
  MonthBar,
  ProvenanceBadge,
  SourceLink,
} from "../components";

interface IngredientLibraryProps {
  region: Region;
  selectedIds: IngredientId[];
  onToggle: (id: IngredientId) => void;
  onOpenKitchen: () => void;
}

export function IngredientLibrary({
  region,
  selectedIds,
  onToggle,
  onOpenKitchen,
}: IngredientLibraryProps) {
  const [detail, setDetail] = useState<Ingredient | null>(null);
  const detailPanelRef = useRef<HTMLElement>(null);
  const detailCloseRef = useRef<HTMLButtonElement>(null);
  const detailTriggerRef = useRef<HTMLElement | null>(null);
  const isModalDetail = useMediaQuery("(max-width: 1023px)");

  useOverlayFocus({
    open: Boolean(detail),
    containerRef: detailPanelRef,
    initialFocusRef: detailCloseRef,
    restoreFocusRef: detailTriggerRef,
    onClose: () => setDetail(null),
    trapFocus: isModalDetail,
  });

  return (
    <div className="relative flex min-h-0 w-full overflow-visible lg:h-full lg:overflow-hidden">
      <section
        aria-labelledby="ingredients-heading"
        className={`flex-1 overflow-visible px-5 pb-16 pt-7 transition-[padding] duration-500 sm:px-6 lg:overflow-y-auto lg:px-10 lg:pt-8 ${detail ? "lg:pr-[480px]" : ""}`}
      >
        <h2
          id="ingredients-heading"
          className="font-display text-[40px] leading-[0.95] tracking-[-0.02em] text-fk-red md:text-6xl"
        >
          Ingredients
        </h2>
        <p className="mt-3 max-w-2xl font-serif text-lg leading-snug">
          Seasons, nutrition and the ideas each ingredient appears in. Open one
          for the details.
        </p>

        {INGREDIENT_CATEGORIES.map((category) => {
          const items = INGREDIENTS.filter(
            (item) => item.category === category,
          );
          return (
            <div key={category} className="mt-9 border-t border-rule pt-3">
              <div className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline">
                <h3 className="label shrink-0">
                  {category} · {items.length}
                </h3>
                <p className="font-serif text-[15px] italic leading-snug opacity-80">
                  {CATEGORY_NOTES[category]}
                </p>
              </div>
              <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-2.5">
                {items.map((ingredient) => {
                  const uses = preparationsUsing(ingredient.id).length;
                  const open = detail?.id === ingredient.id;
                  return (
                    <li key={ingredient.id}>
                      <button
                        type="button"
                        onClick={(event) => {
                          detailTriggerRef.current = event.currentTarget;
                          setDetail(ingredient);
                        }}
                        aria-expanded={open}
                        aria-controls="ingredient-detail-panel"
                        aria-label={`${ingredient.name}. Open ingredient details.`}
                        className={`group flex w-full items-center gap-3 border bg-card p-2 text-left transition-colors hover:border-fk-pine ${open ? "border-fk-pine outline outline-2 outline-fk-pine" : "border-rule"}`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-14 w-14 shrink-0 rounded-full p-[3px]"
                          style={{
                            backgroundColor: categoryStyle(ingredient.category)
                              .backgroundColor,
                            boxShadow:
                              ingredient.category === "Foraged"
                                ? "inset 0 0 0 2px var(--color-fk-green)"
                                : undefined,
                          }}
                        >
                          <span
                            className="block h-full w-full rounded-full bg-cover bg-center"
                            style={{
                              backgroundImage: `url(${ingredient.image})`,
                            }}
                          />
                        </span>
                        <span className="flex min-w-0 flex-col">
                          <span className="font-display text-[15px] leading-tight [overflow-wrap:anywhere]">
                            {ingredient.name}
                          </span>
                          <span className="mt-0.5 font-serif text-sm italic opacity-80">
                            {uses} {uses === 1 ? "idea" : "ideas"}
                            {selectedIds.includes(ingredient.id)
                              ? " · in your kitchen"
                              : ""}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </section>

      <AnimatePresence>
        {detail && (
          <Motion.aside
            id="ingredient-detail-panel"
            ref={detailPanelRef}
            role={isModalDetail ? "dialog" : "complementary"}
            aria-modal={isModalDetail ? "true" : undefined}
            aria-labelledby="ingredient-detail-title"
            tabIndex={-1}
            initial={{ x: "100%", opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] flex h-dvh w-full flex-col overflow-y-auto bg-card shadow-2xl lg:absolute lg:inset-auto lg:right-0 lg:top-0 lg:h-full lg:max-w-[460px] lg:border-l-2 lg:border-fk-pine"
          >
            <IngredientDetail
              ingredient={detail}
              region={region}
              inKitchen={selectedIds.includes(detail.id)}
              closeRef={detailCloseRef}
              onClose={() => setDetail(null)}
              onToggle={() => onToggle(detail.id)}
              onOpenKitchen={onOpenKitchen}
            />
          </Motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h3 id={id} className="label border-b-2 border-fk-pine pb-2">
      {children}
    </h3>
  );
}

function IngredientDetail({
  ingredient,
  region,
  inKitchen,
  closeRef,
  onClose,
  onToggle,
  onOpenKitchen,
}: {
  ingredient: Ingredient;
  region: Region;
  inKitchen: boolean;
  closeRef: RefObject<HTMLButtonElement>;
  onClose: () => void;
  onToggle: () => void;
  onOpenKitchen: () => void;
}) {
  const { availability, nutrition } = ingredient;
  const uses = preparationsUsing(ingredient.id);
  const noSeason = NO_SEASON_LABEL[ingredient.category];
  const topic = FORAGING_TOPIC[ingredient.id];
  const resources = topic
    ? [...FORAGING_RESOURCES]
        .filter((resource) => resource.topics.includes(topic))
        .sort(
          (a, b) => Number(b.region === region) - Number(a.region === region),
        )
    : [];
  // The viewer's region is listed first.
  const regions = [region, ...REGION_IDS.filter((id) => id !== region)];

  return (
    <>
      <div
        className="relative h-32 shrink-0"
        style={categoryStyle(ingredient.category)}
      >
        <button
          ref={closeRef}
          type="button"
          aria-label="Close ingredient details"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex min-h-11 min-w-11 items-center justify-center rounded-full bg-card text-fk-pine transition-colors hover:bg-fk-yellow"
        >
          <X className="h-4 w-4" strokeWidth={3} />
        </button>
        <span
          aria-hidden="true"
          className="absolute -bottom-14 left-6 h-36 w-36 rounded-full bg-card p-1 shadow-[0_6px_14px_rgba(18,70,52,0.22)]"
        >
          <img
            src={ingredient.image}
            alt=""
            className="h-full w-full rounded-full object-cover"
          />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-8 px-6 pb-10 pt-[72px]">
        <div>
          <p className="label text-fk-green">{ingredient.category}</p>
          <h2
            id="ingredient-detail-title"
            className="mt-1 font-display text-4xl leading-none tracking-[-0.02em] text-fk-red"
          >
            {ingredient.name}
          </h2>
          {ingredient.note && (
            <p className="mt-3 font-serif text-[17px] leading-snug">
              {ingredient.note}
            </p>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggle}
              aria-pressed={inKitchen}
              className={`label inline-flex min-h-11 items-center gap-2 border-2 border-fk-pine px-4 transition-colors ${inKitchen ? "bg-fk-pine text-paper" : "hover:bg-fk-yellow"}`}
            >
              {inKitchen ? (
                <Check aria-hidden="true" className="h-4 w-4" strokeWidth={3} />
              ) : (
                <Plus aria-hidden="true" className="h-4 w-4" strokeWidth={3} />
              )}
              {inKitchen ? "In your kitchen" : "Add to your kitchen"}
            </button>
            {inKitchen && (
              <button
                type="button"
                onClick={onOpenKitchen}
                className="min-h-11 px-1 font-serif text-base italic underline decoration-fk-pine/40 underline-offset-2 hover:decoration-fk-red"
              >
                See ideas
              </button>
            )}
          </div>
        </div>

        <section aria-labelledby="availability-heading">
          <SectionHeading id="availability-heading">Season</SectionHeading>
          {noSeason ? (
            <p className="mt-3 font-serif text-base italic">{noSeason}.</p>
          ) : (
            <div className="mt-1 flex flex-col">
              {regions.map((id) => {
                const months = availability[id];
                return (
                  <div key={id} className="border-b border-rule py-3">
                    <p className="label text-[10px] opacity-70">
                      {REGIONS[id]}
                    </p>
                    {months ? (
                      <>
                        <div
                          style={{
                            ["--ink" as string]: "var(--color-fk-green)",
                            ["--tile" as string]: "var(--color-card)",
                          }}
                          className="max-w-[300px] text-fk-green"
                        >
                          <MonthBar ingredient={ingredient} region={id} />
                        </div>
                        <div className="mt-2">
                          <SourceLink id={months.sourceId} />
                        </div>
                      </>
                    ) : (
                      <p className="mt-1 font-serif text-base italic">
                        No season data for {REGIONS[id]} yet.
                      </p>
                    )}
                  </div>
                );
              })}
              <p className="mt-3 font-serif text-sm leading-snug opacity-80">
                The outlined month is this month. Bars show typical
                availability, which can include stored crops, and are not any
                shop’s stock.
              </p>
            </div>
          )}
        </section>

        {resources.length > 0 && (
          <section aria-labelledby="foraging-heading">
            <SectionHeading id="foraging-heading">
              Picking on public land
            </SectionHeading>
            <ul className="flex flex-col">
              {resources.map((resource) => (
                <li key={resource.url} className="border-b border-rule py-3">
                  <p className="label text-[10px] opacity-70">
                    {REGIONS[resource.region]}
                  </p>
                  <ExternalLink href={resource.url}>
                    <span className="font-semibold">{resource.publisher}</span>
                    {" · "}
                    {resource.title}
                  </ExternalLink>
                  <p className="mt-1 font-serif text-sm leading-snug opacity-85">
                    {resource.detail}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-serif text-sm leading-snug opacity-80">
              Rules and limits differ by forest and change by season. Check the
              forest’s page before you go.
            </p>
          </section>
        )}

        <section aria-labelledby="nutrition-heading">
          <div className="flex items-end justify-between gap-2 border-b-2 border-fk-pine pb-2">
            <h3 id="nutrition-heading" className="label">
              Nutrition per 100 g
            </h3>
            {nutrition ? <ProvenanceBadge level="sourced" /> : null}
          </div>
          {nutrition ? (
            <>
              <dl className="grid grid-cols-2">
                {[
                  ["Energy", `${nutrition.energyKcal} kcal`],
                  ["Protein", `${nutrition.proteinG} g`],
                  [
                    "Fiber",
                    nutrition.fiberG === null
                      ? "Not reported"
                      : `${nutrition.fiberG} g`,
                  ],
                  [
                    "Vitamin C",
                    nutrition.vitaminCMg === null
                      ? "Not reported"
                      : `${nutrition.vitaminCMg} mg`,
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="border-b border-rule py-3">
                    <dt className="label text-[10px] opacity-70">{label}</dt>
                    <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-serif text-sm leading-snug opacity-85">
                USDA record:{" "}
                <span className="font-semibold">{nutrition.description}</span>{" "}
                (FDC {nutrition.fdcId}). The values describe this record only,
                not every variety or way of cooking it.
              </p>
              <div className="mt-2">
                <ExternalLink href={fdcUrl(nutrition.fdcId)}>
                  View on USDA FoodData Central
                </ExternalLink>
              </div>
            </>
          ) : (
            <p className="mt-3 font-serif text-base italic">
              No matching USDA FoodData Central record.
            </p>
          )}
        </section>

        <section aria-labelledby="uses-heading">
          <SectionHeading id="uses-heading">Used in</SectionHeading>
          <ul className="flex flex-col">
            {uses.map((preparation) => (
              <li
                key={preparation.id}
                className="flex items-baseline gap-2 border-b border-rule py-2.5"
              >
                <span className="font-serif text-lg font-semibold leading-tight">
                  {preparation.name}
                </span>
                <span aria-hidden="true" className="leader" />
                <span className="label text-[10px] text-fk-green">
                  {preparation.category}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
