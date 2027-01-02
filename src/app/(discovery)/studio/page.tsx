"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BadgeCheck,
  Check,
  Clock,
  FolderPlus,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Zap,
} from "lucide-react";
import { CREATORS } from "@/lib/data/creators";
import {
  CAMERA_SYSTEMS,
  CINEMA_CATEGORIES,
  EVENT_CITIES,
  TRAVEL_SCOPES,
  TURNAROUND_SPEEDS,
  WORK_TYPES,
} from "@/lib/data/filters";
import { useClickonStore } from "@/store/useClickonStore";
import { ViewfinderFrame } from "@/components/viewfinder/ViewfinderFrame";
import { FilterSidebar } from "@/components/filters/FilterSidebar";
import { FilterDrawer } from "@/components/filters/FilterDrawer";
import { cn } from "@/lib/utils/cn";
import type { CinemaFilterState } from "@/types";

const DEFAULT_STUDIO_FILTERS: CinemaFilterState = {
  search: "",
  city: "All Cities",
  category: "All Categories",
  cameraSystem: "All Systems",
  workType: "All Work Types",
  travelScope: "Any Travel",
  turnaround: "Any Turnaround",
  hasCrewAndRig: false,
  hasOwnStudio: false,
  verifiedOnly: false,
  verifiedRealCameraOnly: false,
  availableThisWeekOnly: false,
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const user = useClickonStore((s) => s.user);
  const isLoggedIn = mounted && Boolean(user);

  const castingBoards = useClickonStore((s) => s.castingBoards);
  const addToCastingBoard = useClickonStore((s) => s.addToCastingBoard);
  const activeBoard = castingBoards[0];

  const cinemaCreators = useMemo(
    () => CREATORS.filter((c) => c.tracks.includes("cinema")),
    []
  );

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
      if (
        filters.turnaround !== "Any Turnaround" &&
        c.turnaroundSpeed !== filters.turnaround
      ) {
        return false;
      }
      if (filters.hasCrewAndRig && !c.hasCrewAndRig) return false;
      if (filters.hasOwnStudio && !c.hasOwnStudio) return false;
      if (filters.verifiedOnly && !c.verifiedPro) return false;
      if (filters.verifiedRealCameraOnly && !c.verifiedRealCamera) return false;
      if (filters.availableThisWeekOnly && !c.availableThisWeek) return false;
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
        <label className="block text-xs font-semibold text-ink-primary">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) =>
            setFilters((f) => ({ ...f, category: e.target.value }))
          }
          className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary"
        >
          {CINEMA_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-primary">
          Turnaround Speed
        </label>
        <select
          value={filters.turnaround}
          onChange={(e) =>
            setFilters((f) => ({ ...f, turnaround: e.target.value }))
          }
          className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary"
        >
          {TURNAROUND_SPEEDS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-primary">
          Camera System
        </label>
        <select
          value={filters.cameraSystem}
          onChange={(e) =>
            setFilters((f) => ({ ...f, cameraSystem: e.target.value }))
          }
          className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary"
        >
          {CAMERA_SYSTEMS.map((sys) => (
            <option key={sys} value={sys}>
              {sys}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-primary">
          Base City
        </label>
        <select
          value={filters.city}
          onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
          className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary"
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
          <label className="block text-xs font-semibold text-ink-primary">
            Work Type
          </label>
          <select
            value={filters.workType}
            onChange={(e) =>
              setFilters((f) => ({ ...f, workType: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-2.5 py-2 text-xs text-ink-primary"
          >
            {WORK_TYPES.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink-primary">
            Travel
          </label>
          <select
            value={filters.travelScope}
            onChange={(e) =>
              setFilters((f) => ({ ...f, travelScope: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-2.5 py-2 text-xs text-ink-primary"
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
        <label className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-3 py-2.5 text-xs font-medium text-ink-primary cursor-pointer">
          <span>Available This Week</span>
          <input
            type="checkbox"
            checked={filters.availableThisWeekOnly}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                availableThisWeekOnly: e.target.checked,
              }))
            }
            className="accent-[var(--accent)]"
          />
        </label>
        <label className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-3 py-2.5 text-xs font-medium text-ink-primary cursor-pointer">
          <span>Verified Real Camera</span>
          <input
            type="checkbox"
            checked={filters.verifiedRealCameraOnly}
            onChange={(e) =>
              setFilters((f) => ({
                ...f,
                verifiedRealCameraOnly: e.target.checked,
              }))
            }
            className="accent-[var(--trust-green)]"
          />
        </label>
        <label className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-3 py-2.5 text-xs font-medium text-ink-primary cursor-pointer">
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
        <label className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-3 py-2.5 text-xs font-medium text-ink-primary cursor-pointer">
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
      </div>
    </div>
  );

  return (
    <div className="flex w-full flex-col lg:flex-row lg:h-[calc(100vh-4rem)] lg:overflow-hidden">
      {isLoggedIn && (
        <FilterSidebar
          title="Cinema & Rig Filters"
          onReset={() => setFilters(DEFAULT_STUDIO_FILTERS)}
        >
          {filterControls}
        </FilterSidebar>
      )}

      <div className="flex-1 min-w-0 lg:h-full lg:overflow-y-auto px-4 py-6 sm:px-6 lg:px-10">
        <div className="border-b border-warm-border pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Fashion, Film, Product &amp; Wildlife
              </span>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                Cinema &amp; Commercial Talent
              </h1>
            </div>
            <span className="rounded-full border border-warm-border bg-surface px-3.5 py-1 text-xs font-semibold text-ink-secondary">
              {filtered.length} Reels &amp; Studios
            </span>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2">
            <div className="relative w-full sm:flex-1 sm:min-w-[200px]">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-ink-secondary" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, search: e.target.value }))
                }
                placeholder="Search by DoP, ARRI, RED, Hasselblad, or city..."
                className="w-full rounded-xl border border-warm-border bg-surface py-2.5 pl-10 pr-3 text-sm text-ink-primary focus:border-accent focus:outline-none"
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
              className="rounded-xl border border-warm-border bg-surface px-3 py-2.5 text-xs font-medium text-ink-primary"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="most_unlocked">Sort: Most Unlocked</option>
              <option value="newest">Sort: Newest</option>
            </select>

            {isLoggedIn && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-accent bg-accent-soft px-3.5 py-2.5 text-xs font-semibold text-accent lg:hidden cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Filters</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((creator) => {
            const cover =
              creator.cinemaPortfolio?.coverUrl || creator.avatarUrl;
            const inBoard =
              activeBoard?.creatorIds.includes(creator.id) ?? false;

            return (
              <ViewfinderFrame
                key={creator.id}
                className="flex flex-col overflow-hidden"
              >
                <Link
                  href={`/creator/${creator.slug}?track=cinema`}
                  className="relative aspect-[16/9] overflow-hidden bg-stone"
                >
                  <img
                    src={cover}
                    alt={creator.studioName || creator.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {creator.verifiedRealCamera && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-trust shadow-xs">
                        <ShieldCheck className="h-3 w-3" />
                        <span>Verified Real Camera</span>
                      </span>
                    )}
                    {creator.availableThisWeek && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-surface shadow-xs">
                        <Zap className="h-3 w-3" />
                        <span>Available This Week</span>
                      </span>
                    )}
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h2 className="font-display text-lg font-bold text-ink-primary">
                            {creator.studioName || creator.name}
                          </h2>
                          {creator.verifiedPro && (
                            <BadgeCheck className="h-4 w-4 text-trust shrink-0" />
                          )}
                        </div>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-secondary">
                          <MapPin className="h-3 w-3 text-accent" />
                          <span>
                            {creator.baseCity} ·{" "}
                            {creator.cinemaCategories.join(" / ")}
                          </span>
                        </p>
                      </div>

                      {activeBoard && (
                        <button
                          type="button"
                          onClick={() =>
                            addToCastingBoard(activeBoard.id, creator.id)
                          }
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0",
                            inBoard
                              ? "border-accent bg-accent-soft text-accent"
                              : "border-warm-border text-ink-secondary hover:border-accent hover:text-ink-primary"
                          )}
                        >
                          {inBoard ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>In Board</span>
                            </>
                          ) : (
                            <>
                              <FolderPlus className="h-3.5 w-3.5" />
                              <span>+ Add to Board</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-full bg-trust-soft px-2.5 py-0.5 font-semibold text-trust">
                        <Star className="h-3 w-3 fill-current" />
                        <span>
                          {creator.rating} ({creator.reviewCount}) · Verified
                          Client Review
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-stone px-2.5 py-0.5 font-medium text-ink-primary">
                        <Clock className="h-3 w-3 text-accent" />
                        <span>{creator.turnaroundSpeed}</span>
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {creator.gearSummary.slice(0, 3).map((g) => (
                        <span
                          key={g}
                          className="rounded-md border border-warm-border bg-canvas px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-warm-border pt-3">
                    <span className="text-xs font-medium text-ink-secondary">
                      {creator.hasCrewAndRig ? "Crew & Rig Included" : "Solo DoP"}
                    </span>
                    <Link
                      href={`/creator/${creator.slug}?track=cinema`}
                      className="text-xs font-bold text-accent hover:underline"
                    >
                      View Showcase →
                    </Link>
                  </div>
                </div>
              </ViewfinderFrame>
            );
          })}
        </div>
      </div>

      {isLoggedIn && (
        <FilterDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          title="Cinema & Rig Filters"
          onReset={() => setFilters(DEFAULT_STUDIO_FILTERS)}
        >
          {filterControls}
        </FilterDrawer>
      )}
    </div>
  );
}

export default function StudioDirectoryPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-ink-secondary">
          Loading cinema &amp; commercial talent...
        </div>
      }
    >
      <StudioDirectoryContent />
    </Suspense>
  );
}
