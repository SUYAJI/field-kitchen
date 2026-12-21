// Seasonal colors. The header and the landing page's two soft color shapes
// move a little each day between four seasonal peaks (Jan 15, Apr 15, Jul 15
// and Oct 15), so the app drifts through the year instead of switching on a
// set date. Text colors never change, so contrast stays fixed.
//
// Preview another time of year with ?season=winter|spring|summer|autumn or
// ?date=2027-04-15.

export type Season = "winter" | "spring" | "summer" | "autumn";

export const SEASONS: readonly Season[] = [
  "winter",
  "spring",
  "summer",
  "autumn",
];

interface SeasonColors {
  /** Header and other large seasonal surfaces. Holds 3:1 with the red wordmark. */
  surface: string;
  /** Top-right shape on the landing page. */
  glowA: string;
  /** Bottom-left shape on the landing page. */
  glowB: string;
}

const PEAKS: Record<Season, { month: number; colors: SeasonColors }> = {
  winter: {
    month: 0,
    colors: { surface: "#f2dc9b", glowA: "#eedca2", glowB: "#124634" },
  },
  spring: {
    month: 3,
    colors: { surface: "#f6cf45", glowA: "#f6cf45", glowB: "#4f9a4a" },
  },
  summer: {
    month: 6,
    colors: { surface: "#f9b31c", glowA: "#f9b31c", glowB: "#17553e" },
  },
  autumn: {
    month: 9,
    colors: { surface: "#f5bf63", glowA: "#f0a23a", glowB: "#b4532a" },
  },
};

/** The date the app treats as today, honoring a preview parameter. */
export function activeDate(search = currentSearch()): Date {
  const params = new URLSearchParams(search);
  const season = params.get("season");
  if (season && (SEASONS as readonly string[]).includes(season)) {
    return new Date(
      new Date().getFullYear(),
      PEAKS[season as Season].month,
      15,
    );
  }
  const date = params.get("date");
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const [year, month, day] = date.split("-").map(Number);
    const parsed = new Date(year, month - 1, day);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date();
}

/** Meteorological season: Dec–Feb winter, Mar–May spring, and so on. */
export function seasonOf(date: Date): Season {
  return SEASONS[Math.floor(((date.getMonth() + 1) % 12) / 3)];
}

/** Colors for a date, blended between the two nearest seasonal peaks. */
export function seasonalColors(date: Date): SeasonColors {
  const year = date.getFullYear();
  const peaks = [-1, 0, 1].flatMap((offset) =>
    SEASONS.map((season) => ({
      time: new Date(year + offset, PEAKS[season].month, 15).getTime(),
      colors: PEAKS[season].colors,
    })),
  );
  peaks.sort((a, b) => a.time - b.time);
  const now = date.getTime();
  const next = peaks.findIndex((peak) => peak.time >= now);
  const to = peaks[next];
  const from = peaks[next - 1];
  if (to.time === now) return to.colors;
  const t = (now - from.time) / (to.time - from.time);
  // Ease so each season holds near its peak and changes faster between them.
  const eased = t * t * (3 - 2 * t);
  const mix = (a: string, b: string) => mixHex(a, b, eased);
  return {
    surface: mix(from.colors.surface, to.colors.surface),
    glowA: mix(from.colors.glowA, to.colors.glowA),
    glowB: mix(from.colors.glowB, to.colors.glowB),
  };
}

/** Writes the seasonal colors as CSS variables on the page. */
export function applySeasonalColors(date = activeDate()): void {
  const colors = seasonalColors(date);
  const root = document.documentElement.style;
  root.setProperty("--color-season", colors.surface);
  root.setProperty("--season-glow-a", colors.glowA);
  root.setProperty("--season-glow-b", colors.glowB);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", colors.surface);
}

function mixHex(a: string, b: string, t: number): string {
  const channel = (hex: string, index: number) =>
    parseInt(hex.slice(1 + index * 2, 3 + index * 2), 16);
  return (
    "#" +
    [0, 1, 2]
      .map((index) =>
        Math.round(
          channel(a, index) + (channel(b, index) - channel(a, index)) * t,
        )
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

function currentSearch(): string {
  return typeof window === "undefined" ? "" : window.location.search;
}
