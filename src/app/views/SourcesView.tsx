import { SOURCES, type Source, type SourceKind } from "../data";
import { PREPARATIONS } from "../preparations";
import { ProvenanceBadge, SourceLink } from "../components";

const KIND_TITLES: Record<SourceKind, string> = {
  availability: "Seasons",
  nutrition: "Nutrition",
  culinary: "Established preparations",
  handling: "Handling and storage",
};

export function SourcesView() {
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
    <section
      aria-labelledby="sources-heading"
      className="min-h-0 w-full px-5 pb-16 pt-7 sm:px-6 lg:h-full lg:overflow-y-auto lg:px-10 lg:pt-8"
    >
      <div className="max-w-3xl">
        <h2
          id="sources-heading"
          className="font-display text-[40px] leading-[0.95] tracking-[-0.02em] text-fk-red md:text-6xl"
        >
          How the data works
        </h2>
        <p className="mt-3 font-serif text-lg leading-snug">
          Field Kitchen keeps published facts apart from its own suggestions.
          Each piece of information carries one of three labels.
        </p>

        <dl className="mt-6 grid gap-x-6 border-t-2 border-fk-pine sm:grid-cols-3">
          <div className="border-b border-rule py-4">
            <dt>
              <ProvenanceBadge level="sourced" />
            </dt>
            <dd className="mt-2 font-serif text-[15px] leading-snug">
              Backed by a linked reference: a USDA nutrition record, a state or
              university season chart, or a reference for an established dish.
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
              Cupboard staples such as butter, salt and vinegar are assumed to
              be on hand. Each idea lists the ones it uses.
            </dd>
          </div>
        </dl>

        <h3 className="label mt-10 border-b-2 border-fk-pine pb-2">
          How ideas are suggested
        </h3>
        <p className="mt-3 font-serif text-[17px] leading-relaxed">
          Each of the {PREPARATIONS.length} ideas lists the ingredients it
          needs, with substitutes and optional extras. An idea shows up when one
          of your ingredients fills one of its main ingredients. Optional extras
          on their own don’t count. Ideas are grouped by course. Inside each
          course, the ones you can make now come first, then the ones that need
          the fewest extra ingredients, then the ones that use the most of
          yours. {established} are established dishes and {curated} are Field
          Kitchen combinations.
        </p>

        <h3 className="label mt-10 border-b-2 border-fk-pine pb-2">Recipes</h3>
        <p className="mt-3 font-serif text-[17px] leading-relaxed">
          The steps shown on each idea are a short outline without amounts.{" "}
          {withRecipe.length} of the {PREPARATIONS.length} ideas link to full
          recipes on other sites:{" "}
          {[...publishers]
            .map(([publisher, count]) => `${publisher} (${count})`)
            .join(", ")}
          . America’s Test Kitchen shows most recipes to members only. Field
          Kitchen doesn’t copy any recipe text.
        </p>

        <h3 className="label mt-10 border-b-2 border-fk-pine pb-2">Sources</h3>
        {(Object.keys(KIND_TITLES) as SourceKind[]).map((kind) => (
          <div key={kind} className="mt-5">
            <h4 className="label text-[10px] text-fk-green">
              {KIND_TITLES[kind]}
            </h4>
            <ul className="flex flex-col">
              {sources
                .filter((source) => source.kind === kind)
                .map((source) => (
                  <li key={source.id} className="border-b border-rule py-3">
                    <SourceLink id={source.id as keyof typeof SOURCES} />
                    <p className="mt-1 font-serif text-sm leading-snug opacity-85">
                      {source.supports} Accessed {source.accessed}.
                    </p>
                  </li>
                ))}
            </ul>
          </div>
        ))}

        <h3 className="label mt-10 border-b-2 border-fk-pine pb-2">Limits</h3>
        <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 font-serif text-[17px] leading-snug">
          <li>
            Nutrition values come from one USDA record per ingredient. Check
            allergen and food-safety information elsewhere.
          </li>
          <li>
            Seasons cover Oregon and Washington. The charts don’t separate fresh
            harvest from storage, and the Washington months were read from
            shaded chart cells, so a bar can be off by a month at either end.
          </li>
          <li>
            Foraged seasons are typical picking windows that shift with
            elevation and weather. Field Kitchen can’t identify wild plants or
            mushrooms.
          </li>
          <li>
            The Markets map uses OpenStreetMap, which doesn’t list every market
            and has no opening days.
          </li>
          <li>
            Linked recipes belong to their publishers and can move or change.
          </li>
        </ul>
      </div>
    </section>
  );
}
