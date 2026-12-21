import { lazy, Suspense, useCallback, useRef, useState } from "react";
import { motion as Motion, AnimatePresence } from "motion/react";
import type { IngredientId, Region } from "./data";
import { Grain, RegionSwitch } from "./components";
import { KitchenPlanner } from "./views/KitchenPlanner";
import { IngredientLibrary } from "./views/IngredientLibrary";
import { SeasonalMap } from "./views/SeasonalMap";
import { SourcesPanel } from "./views/SourcesView";
import { LandingPage } from "./views/LandingPage";

// The map library is only loaded when the Markets page is opened.
const MarketsView = lazy(() => import("./views/MarketsView"));

type ViewMode = "LANDING" | "KITCHEN" | "INGREDIENTS" | "SEASONS" | "MARKETS";

const VIEWS: { id: Exclude<ViewMode, "LANDING">; label: string }[] = [
  { id: "KITCHEN", label: "Kitchen" },
  { id: "INGREDIENTS", label: "Ingredients" },
  { id: "SEASONS", label: "Seasons" },
  { id: "MARKETS", label: "Markets" },
];

export default function App() {
  const [activeView, setActiveView] = useState<ViewMode>("LANDING");
  const [selectedIds, setSelectedIds] = useState<IngredientId[]>([]);
  const [region, setRegion] = useState<Region>("oregon");

  const [sourcesOpen, setSourcesOpen] = useState(false);
  const sourcesTriggerRef = useRef<HTMLElement | null>(null);

  // "How the data works" opens as a panel over the current page.
  const openSources = useCallback(() => {
    sourcesTriggerRef.current = document.activeElement as HTMLElement | null;
    setSourcesOpen(true);
  }, []);

  const toggleIngredient = useCallback((id: IngredientId) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }, []);

  const activeLabel = VIEWS.find((view) => view.id === activeView)?.label ?? "";

  return (
    <div className="flex min-h-dvh w-full flex-col overflow-x-hidden bg-paper font-sans text-fk-pine selection:bg-season lg:h-dvh lg:overflow-hidden">
      <AnimatePresence mode="wait">
        {activeView === "LANDING" ? (
          <Motion.div
            key="LANDING"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative z-[100] min-h-dvh w-full lg:absolute lg:inset-0 lg:h-full"
          >
            <LandingPage
              region={region}
              onStart={() => setActiveView("KITCHEN")}
              onOpenSources={openSources}
            />
          </Motion.div>
        ) : (
          <Motion.div
            key="APP_SHELL"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative z-0 flex min-h-dvh w-full flex-col lg:h-full"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-70 mix-blend-multiply"
            >
              <Grain />
            </div>

            <header className="relative z-50 flex flex-col gap-x-6 gap-y-1 bg-season px-5 pb-1 pt-3 md:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-2">
              <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                <button
                  type="button"
                  onClick={() => setActiveView("LANDING")}
                  aria-label="Return to Field Kitchen introduction"
                  className="flex min-h-11 items-end gap-3 text-left transition-opacity hover:opacity-80"
                >
                  <h1 className="font-display text-[26px] uppercase leading-[0.95] tracking-[-0.02em] text-fk-red lg:text-[32px]">
                    Field Kitchen
                  </h1>
                  <span className="label hidden pb-1 text-fk-pine sm:inline lg:hidden xl:inline">
                    Pacific Northwest
                  </span>
                </button>
                <div className="pb-1 lg:hidden">
                  <RegionSwitch region={region} onChange={setRegion} />
                </div>
              </div>
              <div className="flex items-center gap-6">
                <nav
                  aria-label="Primary"
                  className="-mx-5 flex gap-1 overflow-x-auto px-3 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
                >
                  {VIEWS.map((view) => {
                    const isActive = activeView === view.id;
                    return (
                      <button
                        type="button"
                        key={view.id}
                        onClick={() => setActiveView(view.id)}
                        aria-current={isActive ? "page" : undefined}
                        className={`label relative min-h-11 shrink-0 px-2.5 transition-colors text-fk-pine decoration-2 underline-offset-8 hover:underline`}
                      >
                        {view.label}
                        {view.id === "KITCHEN" && selectedIds.length > 0 && (
                          <span className="ml-1.5 text-fk-red">
                            {selectedIds.length}
                            <span className="sr-only">
                              {" "}
                              ingredients selected
                            </span>
                          </span>
                        )}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-2.5 bottom-1.5 h-[3px] bg-fk-red"
                          />
                        )}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={openSources}
                    aria-haspopup="dialog"
                    aria-expanded={sourcesOpen}
                    className="label relative min-h-11 shrink-0 px-2.5 text-fk-pine decoration-2 underline-offset-8 hover:underline"
                  >
                    Sources
                  </button>
                </nav>
                <div className="hidden lg:block">
                  <RegionSwitch region={region} onChange={setRegion} />
                </div>
              </div>
            </header>

            <main
              aria-label={activeLabel}
              className="relative z-10 flex-none lg:min-h-0 lg:flex-1 lg:overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <Motion.div
                  key={activeView}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="min-h-0 w-full lg:h-full"
                >
                  {activeView === "KITCHEN" && (
                    <KitchenPlanner
                      region={region}
                      selectedIds={selectedIds}
                      onToggle={toggleIngredient}
                      onSetSelection={setSelectedIds}
                      onOpenSources={openSources}
                    />
                  )}
                  {activeView === "INGREDIENTS" && (
                    <IngredientLibrary
                      region={region}
                      selectedIds={selectedIds}
                      onToggle={toggleIngredient}
                      onOpenKitchen={() => setActiveView("KITCHEN")}
                    />
                  )}
                  {activeView === "SEASONS" && (
                    <SeasonalMap
                      region={region}
                      selectedIds={selectedIds}
                      onToggle={toggleIngredient}
                    />
                  )}
                  {activeView === "MARKETS" && (
                    <Suspense fallback={null}>
                      <MarketsView region={region} />
                    </Suspense>
                  )}
                </Motion.div>
              </AnimatePresence>
            </main>
          </Motion.div>
        )}
      </AnimatePresence>
      <SourcesPanel
        open={sourcesOpen}
        onClose={() => setSourcesOpen(false)}
        restoreFocusRef={sourcesTriggerRef}
      />
    </div>
  );
}
