import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  getIngredient,
  getSource,
  MONTH_INITIALS,
  MONTHS,
  PROVENANCE_LABELS,
  REGIONS,
  type Ingredient,
  type IngredientCategory,
  type IngredientId,
  type Provenance,
  type Region,
  type SourceId,
} from "./data";
import { activeDate } from "./season";

/** This month, or the previewed one (see season.ts). */
export const CURRENT_MONTH = activeDate().getMonth();

/** Tile and text colors for each ingredient group. */
export const CATEGORY_COLORS: Record<
  IngredientCategory,
  { tile: string; ink: string; outlined?: boolean }
> = {
  Grown: { tile: "var(--color-fk-green)", ink: "var(--color-fk-yellow)" },
  Foraged: {
    tile: "var(--color-card)",
    ink: "var(--color-fk-green)",
    outlined: true,
  },
  "Raised & caught": {
    tile: "var(--color-fk-red)",
    ink: "var(--color-cream)",
  },
  Pantry: { tile: "var(--color-fk-yellow)", ink: "var(--color-fk-pine)" },
};

export function categoryStyle(category: IngredientCategory): CSSProperties {
  const { tile, ink, outlined } = CATEGORY_COLORS[category];
  return {
    backgroundColor: tile,
    color: ink,
    boxShadow: outlined ? "inset 0 0 0 2px var(--color-fk-green)" : undefined,
    ["--tile" as string]: tile,
    ["--ink" as string]: ink,
  };
}

const PROVENANCE_DOTS: Record<Provenance, string> = {
  sourced: "bg-fk-green",
  curated: "bg-fk-yellow",
  assumption: "bg-fk-pine/40",
};

export function ProvenanceBadge({
  level,
  label,
}: {
  level: Provenance;
  label?: string;
}) {
  return (
    <span className="label inline-flex items-center gap-1.5 border border-fk-pine/30 bg-card px-2 py-1 text-[10px] text-fk-pine">
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${PROVENANCE_DOTS[level]}`}
      />
      {label ?? PROVENANCE_LABELS[level]}
    </span>
  );
}

export function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex min-h-6 items-start gap-1 py-0.5 font-serif text-[15px] leading-snug text-fk-pine underline decoration-fk-pine/30 underline-offset-2 hover:decoration-fk-red"
    >
      <span className="text-balance">{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fk-red"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function SourceLink({ id }: { id: SourceId }) {
  const source = getSource(id);
  return (
    <ExternalLink href={source.url}>
      {source.title}
      <span className="opacity-80"> · {source.publisher}</span>
    </ExternalLink>
  );
}

export function IngredientThumb({
  id,
  size = 28,
  muted = false,
}: {
  id: IngredientId;
  size?: number;
  muted?: boolean;
}) {
  const ingredient = getIngredient(id);
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-full bg-cover bg-center ring-2 ring-card ${muted ? "opacity-40 grayscale" : ""}`}
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${ingredient.image})`,
        backgroundColor: ingredient.color,
      }}
    />
  );
}

/** Fine film grain, multiplied over whatever is behind it. */
export function Grain() {
  return (
    <div
      className="absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage:
          'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
      }}
    />
  );
}

/** Slanted label strip used for steps and the in-season tag. */
export function Strip({
  children,
  tone = "green",
  className = "",
}: {
  children: ReactNode;
  tone?: "green" | "red" | "yellow";
  className?: string;
}) {
  const tones = {
    green: "bg-fk-green text-fk-yellow",
    red: "bg-fk-red text-cream",
    yellow: "bg-fk-yellow text-fk-pine",
  };
  return (
    <span
      className={`label inline-block -rotate-2 px-2.5 py-1.5 ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Twelve lettered cells, filled for the months an ingredient is available.
 * Colors come from the --ink and --tile variables of the surrounding tile.
 */
export function MonthBar({
  ingredient,
  region,
}: {
  ingredient: Ingredient;
  region: Region;
}) {
  const months = ingredient.availability[region]?.months;
  if (!months) return null;
  return (
    <span
      role="img"
      aria-label={`${REGIONS[region]}: ${months.map((month) => MONTHS[month]).join(", ")}`}
      className="mt-2 grid grid-cols-12 gap-[2px]"
    >
      {MONTH_INITIALS.map((initial, index) => {
        const on = months.includes(index);
        return (
          <span
            key={index}
            aria-hidden="true"
            className={`flex aspect-square items-center justify-center font-sans text-[8px] font-extrabold leading-none ${index === CURRENT_MONTH ? "outline outline-2 outline-offset-1 outline-[var(--ink)]" : ""}`}
            style={
              on
                ? { backgroundColor: "var(--ink)", color: "var(--tile)" }
                : {
                    boxShadow:
                      "inset 0 0 0 1px color-mix(in srgb, var(--ink) 40%, transparent)",
                  }
            }
          >
            {initial}
          </span>
        );
      })}
    </span>
  );
}

export function RegionSwitch({
  region,
  onChange,
}: {
  region: Region;
  onChange: (region: Region) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Seasons for"
      className="flex shrink-0 items-center"
    >
      {(Object.keys(REGIONS) as Region[]).map((id, index) => (
        <button
          key={id}
          type="button"
          aria-pressed={region === id}
          onClick={() => onChange(id)}
          className={`label min-h-9 border-2 px-2 transition-colors sm:px-3 ${index > 0 ? "-ml-0.5" : ""} ${region === id ? "relative z-10 border-fk-red bg-fk-red text-cream" : "border-fk-pine text-fk-pine hover:bg-fk-pine/10"}`}
        >
          {REGIONS[id]}
        </button>
      ))}
    </div>
  );
}

/** Square filter button with an optional color dot. */
export function FilterChip({
  pressed,
  onClick,
  children,
  dot,
}: {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
  dot?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`label inline-flex min-h-11 shrink-0 items-center gap-2 border-2 border-fk-pine px-3.5 transition-colors ${pressed ? "bg-fk-pine text-paper" : "text-fk-pine hover:bg-fk-pine/10"}`}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full ring-2 ring-fk-pine"
          style={{ backgroundColor: dot }}
        />
      )}
      {children}
    </button>
  );
}
