"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BadgeCheck,
  Check,
  FolderPlus,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { CREATORS } from "@/lib/data/creators";
import {
  CAMERA_SYSTEMS,
  CINEMA_CATEGORIES,
  EVENT_CITIES,
  TRAVEL_SCOPES,
  WORK_TYPES,
} from "@/lib/data/filters";
import { useClickonStore } from "@/store/useClickonStore";
import { ViewfinderFrame } from "@/components/viewfinder/ViewfinderFrame";
import { FilterSidebar } from "@/components/filters/FilterSidebar";
import { FilterDrawer } from "@/components/filters/FilterDrawer";
import { AuthGate } from "@/components/auth/AuthGate";
import { cn } from "@/lib/utils/cn";
import type { CinemaFilterState } from "@/types";

const DEFAULT_STUDIO_FILTERS: CinemaFilterState = {
  search: "",
  city: "All Cities",
  category: "All Categories",
  cameraSystem: "All Systems",
  workType: "All Work Types",
  travelScope: "Any Travel",
  hasCrewAndRig: false,
  hasOwnStudio: false,
  verifiedOnly: false,
  sortBy: "recommended",
};

function StudioDirectoryContent() {
  const searchParams = useSearchParams();
  const initialCity = searchParams.get("city") || "All Cities";
  const initialCategory = searchParams.get("category") || "All Categories";

  const [filters, setFilters] = useState<CinemaFilterState>({
    ...DEFAULT_STUDIO_FILTERS,
    city: EVENT_CITIES.includes(initialCity) ? initialCity : "All Cities",
    category: CINEMA_CATEGORIES.includes(initialCategory)
      ? initialCategory
      : "All Categories",
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const castingBoards = useClickonStore((s) => s.castingBoards);
  const addToCastingBoard = useClickonStore((s) => s.addToCastingBoard);
  const activeBoard = castingBoards[0];

  const cinemaCreators = useMemo(() => {
    return CREATORS.filter((c) => c.tracks.includes("cinema"));
  }, []);

  const filtered = useMemo(() => {
    const list = cinemaCreators.filter((c) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const match =
          c.name.toLowerCase().includes(q) ||
          (c.studioName || "").toLowerCase().includes(q) ||
          c.gearSummary.some((g) => g.toLowerCase().includes(q));
        if (!match) return false;
      }
      if (filters.city !== "All Cities" && c.baseCity !== filters.city) {
        return false;
      }
      if (
        filters.category !== "All Categories" &&
        !c.cinemaCategories.includes(filters.category)
      ) {
        return false;
      }
      if (
        filters.cameraSystem !== "All Systems" &&
        !c.cameraSystems.includes(filters.cameraSystem)
      ) {
        return false;
      }
      if (
        filters.workType !== "All Work Types" &&
        !c.workTypes.includes(
          filters.workType as "Freelance" | "Retainer" | "Project-Based"
        )
      ) {
        return false;
      }
      if (
        filters.travelScope !== "Any Travel" &&
        c.travelScope !== filters.travelScope
      ) {
        return false;
      }
      if (filters.hasCrewAndRig && !c.hasCrewAndRig) return false;
      if (filters.hasOwnStudio && !c.hasOwnStudio) return false;
      if (filters.verifiedOnly && !c.verifiedPro) return false;
      return true;
    });

    if (filters.sortBy === "most_unlocked") {
      return [...list].sort((a, b) => b.unlockCount - a.unlockCount);
    }
    if (filters.sortBy === "newest") {
      return [...list].reverse();
    }
    return [...list].sort((a, b) => a.cityRank - b.cityRank);
  }, [cinemaCreators, filters]);

  const filterControls = (
    <div className="space-y-4">
      <div>
        <label className="telemetry block text-[10px] uppercase text-ink-secondary">
          CATEGORY
        </label>
        <select
          value={filters.category}
          onChange={(e) =>
            setFilters((f) => ({ ...f, category: e.target.value }))
          }
          className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
        >
          {CINEMA_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="telemetry block text-[10px] uppercase text-ink-secondary">
          CAMERA SYSTEM
        </label>
        <select
          value={filters.cameraSystem}
          onChange={(e) =>
            setFilters((f) => ({ ...f, cameraSystem: e.target.value }))
          }
          className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
        >
          {CAMERA_SYSTEMS.map((sys) => (
            <option key={sys} value={sys}>
              {sys}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="telemetry block text-[10px] uppercase text-ink-secondary">
          BASE CITY
        </label>
        <select
          value={filters.city}
          onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
          className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary"
        >
          {EVENT_CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="telemetry block text-[10px] uppercase text-ink-secondary">
            WORK TYPE
          </label>
          <select
            value={filters.workType}
            onChange={(e) =>
              setFilters((f) => ({ ...f, workType: e.target.value }))
            }
            className="mt-1 w-full border border-hairline bg-canvas px-2.5 py-2 text-xs text-ink-primary"
          >
            {WORK_TYPES.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="telemetry block text-[10px] uppercase text-ink-secondary">
            TRAVEL
          </label>
          <select
            value={filters.travelScope}
            onChange={(e) =>
              setFilters((f) => ({ ...f, travelScope: e.target.value }))
            }
            className="mt-1 w-full border border-hairline bg-canvas px-2.5 py-2 text-xs text-ink-primary"
          >
            {TRAVEL_SCOPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2 pt-1">
        <label className="flex items-center justify-between border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary cursor-pointer">
          <span>Crew &amp; Lighting Rig</span>
          <input
            type="checkbox"
            checked={filters.hasCrewAndRig}
            onChange={(e) =>
              setFilters((f) => ({ ...f, hasCrewAndRig: e.target.checked }))
            }
            className="accent-[var(--accent)]"
          />
        </label>
        <label className="flex items-center justify-between border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary cursor-pointer">
          <span>Own Studio Space</span>
          <input
            type="checkbox"
            checked={filters.hasOwnStudio}
            onChange={(e) =>
              setFilters((f) => ({ ...f, hasOwnStudio: e.target.checked }))
            }
            className="accent-[var(--accent)]"
          />
        </label>
        <label className="flex items-center justify-between border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary cursor-pointer">
          <span>Verified Pro Only</span>
          <input
            type="checkbox"
            checked={filters.verifiedOnly}
            onChange={(e) =>
              setFilters((f) => ({ ...f, verifiedOnly: e.target.checked }))
            }
            className="accent-[var(--accent)]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
      <FilterSidebar
        title="Cinema & Rig Filters"
        onReset={() => setFilters(DEFAULT_STUDIO_FILTERS)}
      >
        {filterControls}
      </FilterSidebar>

      <div className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="border-b border-hairline pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="telemetry inline-flex items-center gap-1.5 text-[10px] uppercase text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-rec" />
                MODE 02 · OBSIDIAN DARKROOM · CINEMA, FASHION &amp; WILDLIFE
              </span>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                Directors of Photography, Fashion &amp; Film Talent
              </h1>
            </div>
            <span className="telemetry border border-hairline bg-surface px-3 py-1 text-[11px] text-ink-secondary">
              {filtered.length} REELS &amp; STUDIOS
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-ink-secondary" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, search: e.target.value }))
                }
                placeholder="Search by DoP, ARRI, RED, Hasselblad, or city..."
                className="w-full border border-hairline bg-surface py-2 pl-9 pr-3 text-xs text-ink-primary placeholder:text-ink-secondary/60 focus:border-accent focus:outline-none"
              />
            </div>

            <select
              aria-label="Sort studio results"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((f) => ({
                  ...f,
                  sortBy: e.target.value as CinemaFilterState["sortBy"],
                }))
              }
              className="border border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="most_unlocked">Sort: Most Unlocked</option>
              <option value="newest">Sort: Newest</option>
            </select>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 border border-accent/50 bg-accent-soft px-3 py-2 text-xs font-medium text-accent lg:hidden cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Widescreen Cinema Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filtered.map((creator, idx) => {
            const cover =
              creator.cinemaPortfolio?.coverUrl || creator.avatarUrl;
            const inBoard =
              activeBoard?.creatorIds.includes(creator.id) ?? false;

            return (
              <ViewfinderFrame
                key={creator.id}
                frameLabel={`REEL ${String(idx + 1).padStart(2, "0")}`}
                recIndicator={creator.hasVideoReel}
                className="flex flex-col overflow-hidden"
              >
                <Link
                  href={`/creator/${creator.slug}?track=cinema`}
                  className="relative aspect-[16/9] overflow-hidden bg-canvas"
                >
                  <img
                    src={cover}
                    alt={creator.studioName || creator.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="telemetry inline-flex items-center gap-1 border border-hairline bg-canvas/85 px-2 py-0.5 text-[10px] text-ink-primary">
                      <MapPin className="h-3 w-3 text-accent" />
                      {creator.baseCity} · {creator.travelScope}
                    </span>
                    <span className="telemetry border border-hairline bg-canvas/85 px-2 py-0.5 text-[10px] text-accent">
                      {creator.gearSummary.slice(0, 2).join(" · ")}
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h2 className="font-display text-lg font-semibold text-ink-primary">
                            {creator.studioName || creator.name}
                          </h2>
                          {creator.verifiedPro && (
                            <BadgeCheck className="h-4 w-4 text-accent shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-ink-secondary">
                          {creator.name} ·{" "}
                          {creator.cinemaCategories.join(" / ")}
                        </p>
                      </div>

                      {activeBoard && (
                        <button
                          type="button"
                          onClick={() =>
                            addToCastingBoard(activeBoard.id, creator.id)
                          }
                          className={cn(
                            "inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer shrink-0",
                            inBoard
                              ? "border-accent bg-accent-soft text-accent"
                              : "border-hairline text-ink-secondary hover:border-accent/60 hover:text-ink-primary"
                          )}
                        >
                          {inBoard ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>In Board</span>
                            </>
                          ) : (
                            <>
                              <FolderPlus className="h-3 w-3" />
                              <span>+ Add to Board</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {creator.hasCrewAndRig && (
                        <span className="telemetry border border-hairline bg-canvas px-2 py-0.5 text-[10px] text-ink-secondary">
                          CREW &amp; RIG
                        </span>
                      )}
                      {creator.hasOwnStudio && (
                        <span className="telemetry border border-hairline bg-canvas px-2 py-0.5 text-[10px] text-ink-secondary">
                          OWN STUDIO
                        </span>
                      )}
                      {creator.workTypes.map((wt) => (
                        <span
                          key={wt}
                          className="telemetry border border-hairline bg-canvas px-2 py-0.5 text-[10px] text-ink-secondary"
                        >
                          {wt}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
                    <span className="telemetry text-[10px] text-ink-secondary">
                      {creator.ratingLabel}
                    </span>
                    <Link
                      href={`/creator/${creator.slug}?track=cinema`}
                      className="telemetry text-[11px] font-semibold text-accent hover:underline"
                    >
                      OPEN SHOWCASE →
                    </Link>
                  </div>
                </div>
              </ViewfinderFrame>
            );
          })}
        </div>
      </div>

      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Cinema & Rig Filters"
        onReset={() => setFilters(DEFAULT_STUDIO_FILTERS)}
      >
        {filterControls}
      </FilterDrawer>
    </div>
  );
}

export default function StudioDirectoryPage() {
  return (
    <AuthGate
      title="Sign In to Explore Cinema & Art"
      subtitle="Log in or join free to browse Directors of Photography, fashion editorialists, showreels, and camera rigs."
    >
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 telemetry text-xs text-ink-secondary">
            LOADING CINEMA DARKROOM...
          </div>
        }
      >
        <StudioDirectoryContent />
      </Suspense>
    </AuthGate>
  );
}
