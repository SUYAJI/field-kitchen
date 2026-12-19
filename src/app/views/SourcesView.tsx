import { SOURCES, type Source, type SourceKind } from "../data";
import { PREPARATIONS } from "../preparations";
import { ProvenanceBadge, SourceLink } from "../components";

const KIND_TITLES: Record<SourceKind, string> = {
  nutrition: "Nutrition",
  availability: "Seasonal availability",
  culinary: "Established preparations",
  handling: "Handling and storage",
};

export function SourcesView() {
  const sources = Object.values(SOURCES) as Source[];
  const established = PREPARATIONS.filter(
    (item) => item.basis.kind === "established",
  ).length;
  const curated = PREPARATIONS.length - established;

  return (
    <section
      aria-labelledby="sources-heading"
      className="w-full min-h-0 px-5 pb-16 pt-6 sm:px-6 lg:h-full lg:overflow-y-auto lg:px-10 lg:pt-8"
    >
      <div className="max-w-3xl">
        <h2
          id="sources-heading"
          className="font-['Playfair_Display'] text-4xl font-semibold tracking-[-0.02em] text-[#1a1a1a] md:text-5xl"
        >
          How the data works
        </h2>
        <p className="mt-3 text-base leading-relaxed text-black/75">
          Field Kitchen keeps published facts apart from its own suggestions.
          Each piece of information is marked with one of three labels.
        </p>

        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
            <dt>
              <ProvenanceBadge level="sourced" />
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-black/75">
              Supported by a specific, linked reference: USDA nutrition records,
              the Oregon availability chart, or a culinary reference for an
              established dish.
            </dd>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
            <dt>
              <ProvenanceBadge level="curated" />
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-black/75">
              A combination or method put together for Field Kitchen, explained
              in plain cooking terms.
            </dd>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white/70 p-4">
            <dt>
              <ProvenanceBadge level="assumption" />
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-black/75">
              Pantry staples such as butter, salt, and vinegar are assumed to be
              on hand. They’re always listed on each idea.
            </dd>
          </div>
        </dl>

        <h3 className="mt-10 font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a]">
          How ideas are suggested
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-black/75">
          Each of the {PREPARATIONS.length} ideas lists the ingredients it
          needs, with substitutes and optional extras. An idea shows up when one
          of your ingredients fills one of its main ingredients. Optional extras
          on their own don’t count. Ideas you can make with just pantry staples
          come first, then the ones that need the fewest extra ingredients, then
          the ones that use the most of yours. {established} are established
          dishes with a cited reference, and {curated} are Field Kitchen
          combinations, marked as curated. Methods are short outlines without
          quantities.
        </p>

        <h3 className="mt-10 font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a]">
          Sources
        </h3>
        {(Object.keys(KIND_TITLES) as SourceKind[]).map((kind) => (
          <div key={kind} className="mt-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.15em] text-black/60">
              {KIND_TITLES[kind]}
            </h4>
            <ul className="mt-2 flex flex-col gap-3">
              {sources
                .filter((source) => source.kind === kind)
                .map((source) => (
                  <li
                    key={source.id}
                    className="rounded-xl border border-black/10 bg-white/70 p-3"
                  >
                    <SourceLink id={source.id as keyof typeof SOURCES} />
                    <p className="mt-1 text-xs leading-relaxed text-black/65">
                      {source.supports} Accessed {source.accessed}.
                    </p>
                  </li>
                ))}
            </ul>
          </div>
        ))}

        <h3 className="mt-10 font-['Playfair_Display'] text-2xl font-semibold text-[#1a1a1a]">
          Limits
        </h3>
        <ul className="mt-2 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-black/75">
          <li>
            Nutrition values come from one USDA record per ingredient. Check
            allergen and food-safety information elsewhere.
          </li>
          <li>
            Availability covers Oregon only, comes from a 2017 planning chart,
            and doesn’t separate fresh harvest from storage.
          </li>
          <li>
            Field Kitchen can’t identify wild plants or mushrooms. Buy specialty
            ingredients from reputable suppliers.
          </li>
          <li>Methods don’t include tested quantities, yields, or costs.</li>
        </ul>
      </div>
    </section>
  );
}
