import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { FORAGING_RESOURCES, REGIONS, type Region } from "../data";
import { PLACES, type Place } from "../places";
import { ExternalLink, FilterChip } from "../components";

type KindFilter = "all" | Place["kind"];

const KIND_LABELS: Record<Place["kind"], string> = {
  market: "Farmers market",
  farm: "Farm stand",
};
const KIND_COLORS: Record<Place["kind"], string> = {
  market: "#cc2118",
  farm: "#17553e",
};
const REGION_VIEW: Record<Region, { center: [number, number]; zoom: number }> =
  {
    oregon: { center: [44.1, -121.6], zoom: 7 },
    washington: { center: [47.35, -121.3], zoom: 7 },
  };

export default function MarketsView({ region }: { region: Region }) {
  const [kind, setKind] = useState<KindFilter>("all");
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const mapElement = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef(new Map<string, L.CircleMarker>());

  const places = useMemo(
    () =>
      PLACES.filter(
        (place) =>
          place.region === region && (kind === "all" || place.kind === kind),
      ),
    [region, kind],
  );
  const counts = useMemo(() => {
    const inRegion = PLACES.filter((place) => place.region === region);
    return {
      market: inRegion.filter((place) => place.kind === "market").length,
      farm: inRegion.filter((place) => place.kind === "farm").length,
    };
  }, [region]);
  const resources = FORAGING_RESOURCES.filter(
    (resource) => resource.region === region,
  );

  useEffect(() => {
    if (!mapElement.current || map.current) return;
    const instance = L.map(mapElement.current, {
      scrollWheelZoom: false,
      attributionControl: true,
    });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(instance);
    map.current = instance;
    return () => {
      instance.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    const instance = map.current;
    if (!instance) return;
    instance.setView(REGION_VIEW[region].center, REGION_VIEW[region].zoom);
    setActiveKey(null);
  }, [region]);

  useEffect(() => {
    const instance = map.current;
    if (!instance) return;
    const layer = L.layerGroup().addTo(instance);
    markers.current.clear();
    places.forEach((place) => {
      const marker = L.circleMarker([place.lat, place.lng], {
        radius: place.kind === "market" ? 7 : 5,
        color: "#fffdf5",
        weight: 2,
        fillColor: KIND_COLORS[place.kind],
        fillOpacity: 1,
      });
      marker.bindPopup(
        `<strong>${escapeHtml(place.name)}</strong><br>${KIND_LABELS[place.kind]}${place.city ? `, ${escapeHtml(place.city)}` : ""}`,
      );
      marker.on("click", () => setActiveKey(placeKey(place)));
      marker.addTo(layer);
      markers.current.set(placeKey(place), marker);
    });
    return () => {
      layer.remove();
    };
  }, [places]);

  const focus = (place: Place) => {
    const key = placeKey(place);
    setActiveKey(key);
    map.current?.setView([place.lat, place.lng], 12);
    markers.current.get(key)?.openPopup();
    mapElement.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "nearest",
    });
  };

  return (
    <section
      aria-labelledby="markets-heading"
      className="min-h-0 w-full px-5 pb-16 pt-7 sm:px-6 lg:h-full lg:overflow-y-auto lg:px-10 lg:pt-8"
    >
      <h2
        id="markets-heading"
        className="font-display text-[40px] leading-[0.95] tracking-[-0.02em] text-fk-red md:text-6xl"
      >
        Markets
      </h2>
      <p className="mt-3 max-w-2xl font-serif text-lg leading-snug">
        Farmers markets and farm stands in {REGIONS[region]}, and the official
        pages for picking mushrooms and berries on public land. Switch state at
        the top of the page.
      </p>

      <div
        role="group"
        aria-label="Filter places"
        className="mt-6 flex flex-wrap gap-2"
      >
        <FilterChip pressed={kind === "all"} onClick={() => setKind("all")}>
          All · {counts.market + counts.farm}
        </FilterChip>
        <FilterChip
          pressed={kind === "market"}
          onClick={() => setKind("market")}
          dot={KIND_COLORS.market}
        >
          Farmers markets · {counts.market}
        </FilterChip>
        <FilterChip
          pressed={kind === "farm"}
          onClick={() => setKind("farm")}
          dot={KIND_COLORS.farm}
        >
          Farm stands · {counts.farm}
        </FilterChip>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(300px,34%)]">
        <div className="bg-fk-green p-2 sm:p-3">
          <div
            ref={mapElement}
            role="application"
            aria-label={`Map of farmers markets and farm stands in ${REGIONS[region]}`}
            className="h-[420px] w-full bg-card lg:h-[560px]"
          />
        </div>
        <div className="flex min-h-0 flex-col">
          <h3 className="label border-b-2 border-fk-pine pb-2">
            {places.length} places in {REGIONS[region]}
          </h3>
          <ul
            aria-label="Places"
            className="max-h-[420px] overflow-y-auto lg:max-h-[532px]"
          >
            {places.map((place) => {
              const key = placeKey(place);
              return (
                <li
                  key={key}
                  className={`border-b border-rule ${activeKey === key ? "bg-fk-yellow/40" : ""}`}
                >
                  <div className="flex items-start gap-3 px-1 py-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: KIND_COLORS[place.kind] }}
                    />
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => focus(place)}
                        className="min-h-6 text-left font-serif text-[17px] font-semibold leading-tight underline-offset-4 hover:underline"
                      >
                        {place.name}
                      </button>
                      <p className="label mt-1 text-[10px] opacity-80">
                        {KIND_LABELS[place.kind]}
                        {place.city && ` · ${place.city}`}
                      </p>
                      {place.site && (
                        <div className="mt-1">
                          <ExternalLink href={place.site}>Website</ExternalLink>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <p className="mt-4 max-w-3xl font-serif text-sm leading-relaxed opacity-85">
        Places come from OpenStreetMap, so the list is incomplete and has no
        opening days. For every registered market, with days and products, use
        the{" "}
        <a
          href="https://www.usdalocalfoodportal.com/"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-fk-pine/40 underline-offset-2 hover:decoration-fk-red"
        >
          USDA Local Food Directories
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>

      <div className="mt-10 max-w-3xl">
        <h3 className="label border-b-2 border-fk-pine pb-2">
          Foraging on public land in {REGIONS[region]}
        </h3>
        <ul className="flex flex-col">
          {resources.map((resource) => (
            <li key={resource.url} className="border-b border-rule py-3">
              <ExternalLink href={resource.url}>
                <span className="font-semibold">{resource.publisher}</span>
                {" · "}
                {resource.title}
              </ExternalLink>
              <p className="mt-1 font-serif text-[15px] leading-snug opacity-85">
                {resource.detail}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-serif text-sm leading-relaxed opacity-85">
          These are a starting point, not a full list of forests. Rules and
          limits differ by forest and change by season, and Field Kitchen can’t
          identify wild plants or mushrooms.
        </p>
      </div>
    </section>
  );
}

function placeKey(place: Place): string {
  return `${place.name}|${place.lat}|${place.lng}`;
}

function escapeHtml(text: string): string {
  return text.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ] ?? character,
  );
}
