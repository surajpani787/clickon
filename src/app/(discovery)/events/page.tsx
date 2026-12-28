"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BadgeCheck,
  Heart,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { CREATORS } from "@/lib/data/creators";
import {
  AVAILABILITY_MONTHS,
  BUDGET_TIERS,
  CREATOR_TYPES,
  DELIVERABLES,
  EVENT_CITIES,
  EVENT_STYLES,
  LANGUAGES,
  OCCASIONS,
} from "@/lib/data/filters";
import { useClickonStore } from "@/store/useClickonStore";
import { ViewfinderFrame } from "@/components/viewfinder/ViewfinderFrame";
import { FilterSidebar } from "@/components/filters/FilterSidebar";
import { FilterDrawer } from "@/components/filters/FilterDrawer";
import { AuthGate } from "@/components/auth/AuthGate";
import { formatPrice } from "@/lib/utils/formatters";
import { cn } from "@/lib/utils/cn";
import type { EventFilterState } from "@/types";

const DEFAULT_FILTERS: EventFilterState = {
  search: "",
  city: "All Cities",
  radiusKm: 500,
  occasion: "All Occasions",
  style: "All Styles",
  budgetTier: "all",
  deliverable: "",
  creatorType: "All Types",
  language: "All Languages",
  availabilityMonth: "Any Month",
  verifiedOnly: false,
  sortBy: "recommended",
};

function EventsDirectoryContent() {
  const searchParams = useSearchParams();
  const initialCity = searchParams.get("city") || "All Cities";
  const initialOccasion = searchParams.get("category") || "All Occasions";

  const [filters, setFilters] = useState<EventFilterState>({
    ...DEFAULT_FILTERS,
    city: EVENT_CITIES.includes(initialCity) ? initialCity : "All Cities",
    occasion: OCCASIONS.includes(initialOccasion)
      ? initialOccasion
      : "All Occasions",
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const currency = useClickonStore((s) => s.currency);
  const shortlistedIds = useClickonStore((s) => s.shortlistedIds);
  const toggleShortlist = useClickonStore((s) => s.toggleShortlist);

  const eventCreators = useMemo(() => {
    return CREATORS.filter((c) => c.tracks.includes("events"));
  }, []);

  const filtered = useMemo(() => {
    const list = eventCreators.filter((c) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const match =
          c.name.toLowerCase().includes(q) ||
          (c.studioName || "").toLowerCase().includes(q) ||
          c.baseCity.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (filters.city !== "All Cities" && c.baseCity !== filters.city) {
        return false;
      }
      if (c.radiusKm < filters.radiusKm && filters.radiusKm < 500) {
        return false;
      }
      if (
        filters.occasion !== "All Occasions" &&
        !c.occasions.includes(filters.occasion)
      ) {
        return false;
      }
      if (
        filters.style !== "All Styles" &&
        !c.eventStyles.includes(filters.style)
      ) {
        return false;
      }
      if (filters.budgetTier === "under_50k" && c.startingPriceINR > 50000) {
        return false;
      }
      if (
        filters.budgetTier === "50k_1l" &&
        (c.startingPriceINR < 50000 || c.startingPriceINR > 100000)
      ) {
        return false;
      }
      if (filters.budgetTier === "1l_plus" && c.startingPriceINR < 100000) {
        return false;
      }
      if (
        filters.deliverable &&
        !c.deliverables.includes(filters.deliverable)
      ) {
        return false;
      }
      if (
        filters.creatorType !== "All Types" &&
        c.creatorType !== filters.creatorType
      ) {
        return false;
      }
      if (
        filters.language !== "All Languages" &&
        !c.languages.includes(filters.language)
      ) {
        return false;
      }
      if (
        filters.availabilityMonth !== "Any Month" &&
        !c.availableMonths.includes(filters.availabilityMonth)
      ) {
        return false;
      }
      if (filters.verifiedOnly && !c.verifiedPro) {
        return false;
      }
      return true;
    });

    if (filters.sortBy === "most_unlocked") {
      return [...list].sort((a, b) => b.unlockCount - a.unlockCount);
    }
    if (filters.sortBy === "price_asc") {
      return [...list].sort((a, b) => a.startingPriceINR - b.startingPriceINR);
    }
    if (filters.sortBy === "newest") {
      return [...list].reverse();
    }
    return [...list].sort((a, b) => a.cityRank - b.cityRank);
  }, [eventCreators, filters]);

  const activeChips = [
    filters.city !== "All Cities" && {
      key: "city",
      label: filters.city,
      clear: () => setFilters((f) => ({ ...f, city: "All Cities" })),
    },
    filters.occasion !== "All Occasions" && {
      key: "occasion",
      label: filters.occasion,
      clear: () => setFilters((f) => ({ ...f, occasion: "All Occasions" })),
    },
    filters.style !== "All Styles" && {
      key: "style",
      label: filters.style,
      clear: () => setFilters((f) => ({ ...f, style: "All Styles" })),
    },
    filters.deliverable && {
      key: "deliverable",
      label: filters.deliverable,
      clear: () => setFilters((f) => ({ ...f, deliverable: "" })),
    },
    filters.verifiedOnly && {
      key: "verified",
      label: "Verified Pro",
      clear: () => setFilters((f) => ({ ...f, verifiedOnly: false })),
    },
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  const filterControls = (
    <div className="space-y-4">
      <div>
        <label className="telemetry block text-[10px] uppercase text-ink-secondary">
          CITY / HUB
        </label>
        <select
          value={filters.city}
          onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
          className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
        >
          {EVENT_CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label className="telemetry text-[10px] uppercase text-ink-secondary">
            TRAVEL RADIUS
          </label>
          <span className="telemetry text-[10px] text-accent">
            {filters.radiusKm >= 500 ? "ANYWHERE" : `${filters.radiusKm} KM`}
          </span>
        </div>
        <input
          type="range"
          min={10}
          max={500}
          step={10}
          value={filters.radiusKm}
          onChange={(e) =>
            setFilters((f) => ({ ...f, radiusKm: Number(e.target.value) }))
          }
          className="mt-2 w-full accent-[var(--accent)]"
        />
      </div>

      <div>
        <label className="telemetry block text-[10px] uppercase text-ink-secondary">
          OCCASION
        </label>
        <select
          value={filters.occasion}
          onChange={(e) =>
            setFilters((f) => ({ ...f, occasion: e.target.value }))
          }
          className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
        >
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="telemetry block text-[10px] uppercase text-ink-secondary">
          PHOTOGRAPHY STYLE
        </label>
        <select
          value={filters.style}
          onChange={(e) => setFilters((f) => ({ ...f, style: e.target.value }))}
          className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
        >
          {EVENT_STYLES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="telemetry block text-[10px] uppercase text-ink-secondary">
          BUDGET RANGE
        </label>
        <select
          value={filters.budgetTier}
          onChange={(e) =>
            setFilters((f) => ({ ...f, budgetTier: e.target.value }))
          }
          className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
        >
          {BUDGET_TIERS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="telemetry block text-[10px] uppercase text-ink-secondary">
          DELIVERABLES
        </label>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {DELIVERABLES.map((del) => {
            const active = filters.deliverable === del;
            return (
              <button
                key={del}
                type="button"
                onClick={() =>
                  setFilters((f) => ({
                    ...f,
                    deliverable: active ? "" : del,
                  }))
                }
                className={cn(
                  "border px-2.5 py-1 text-[11px] cursor-pointer transition-colors",
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-hairline bg-canvas text-ink-secondary hover:text-ink-primary"
                )}
              >
                {del}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="telemetry block text-[10px] uppercase text-ink-secondary">
            CREATOR TYPE
          </label>
          <select
            value={filters.creatorType}
            onChange={(e) =>
              setFilters((f) => ({ ...f, creatorType: e.target.value }))
            }
            className="mt-1 w-full border border-hairline bg-canvas px-2.5 py-2 text-xs text-ink-primary"
          >
            {CREATOR_TYPES.map((ct) => (
              <option key={ct} value={ct}>
                {ct}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="telemetry block text-[10px] uppercase text-ink-secondary">
            LANGUAGE
          </label>
          <select
            value={filters.language}
            onChange={(e) =>
              setFilters((f) => ({ ...f, language: e.target.value }))
            }
            className="mt-1 w-full border border-hairline bg-canvas px-2.5 py-2 text-xs text-ink-primary"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="telemetry block text-[10px] uppercase text-ink-secondary">
          AVAILABILITY MONTH
        </label>
        <select
          value={filters.availabilityMonth}
          onChange={(e) =>
            setFilters((f) => ({ ...f, availabilityMonth: e.target.value }))
          }
          className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary"
        >
          {AVAILABILITY_MONTHS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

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
  );

  return (
    <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
      <FilterSidebar
        title="Events Filters"
        onReset={() => setFilters(DEFAULT_FILTERS)}
      >
        {filterControls}
      </FilterSidebar>

      <div className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {/* Directory Header & Top Bar */}
        <div className="border-b border-hairline pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="telemetry text-[10px] uppercase text-accent">
                MODE 01 · EVENTS &amp; OCCASIONS CONTACT SHEET
              </span>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                Wedding &amp; Event Photographers
              </h1>
            </div>
            <span className="telemetry border border-hairline bg-surface px-3 py-1 text-[11px] text-ink-secondary">
              {filtered.length} CREATORS MATCHED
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
                placeholder="Search by studio, creator name, or city..."
                className="w-full border border-hairline bg-surface py-2 pl-9 pr-3 text-xs text-ink-primary placeholder:text-ink-secondary/60 focus:border-accent focus:outline-none"
              />
            </div>

            <select
              aria-label="Sort results"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((f) => ({
                  ...f,
                  sortBy: e.target.value as EventFilterState["sortBy"],
                }))
              }
              className="border border-hairline bg-surface px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="most_unlocked">Sort: Most Unlocked</option>
              <option value="newest">Sort: Newest</option>
              <option value="price_asc">Sort: Starting Price</option>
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

          {activeChips.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.clear}
                  className="telemetry inline-flex items-center gap-1 border border-accent/40 bg-accent-soft px-2 py-0.5 text-[10px] text-accent cursor-pointer"
                >
                  <span>{chip.label}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Contact-Sheet Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 border border-hairline bg-surface p-10 text-center">
            <p className="font-display text-lg font-semibold text-ink-primary">
              No event creators match these exact filters
            </p>
            <p className="mt-1 text-xs text-ink-secondary">
              Try widening your radius or resetting occasion filters.
            </p>
            <button
              type="button"
              onClick={() => setFilters(DEFAULT_FILTERS)}
              className="mt-4 bg-accent px-4 py-2 text-xs font-semibold text-canvas cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((creator, idx) => {
              const isSaved = shortlistedIds.includes(creator.id);
              const cover =
                creator.eventsPortfolio?.coverUrl || creator.avatarUrl;
              return (
                <ViewfinderFrame
                  key={creator.id}
                  frameLabel={`FRAME ${String(idx + 1).padStart(2, "0")}`}
                  className="flex flex-col overflow-hidden"
                >
                  <Link
                    href={`/creator/${creator.slug}?track=events`}
                    className="relative aspect-[4/3] overflow-hidden bg-canvas"
                  >
                    <img
                      src={cover}
                      alt={creator.studioName || creator.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="telemetry inline-flex items-center gap-1 bg-canvas/85 px-2 py-0.5 text-[10px] text-ink-primary border border-hairline">
                        <MapPin className="h-3 w-3 text-accent" />
                        {creator.baseCity}
                      </span>
                      <span className="telemetry bg-canvas/85 px-2 py-0.5 text-[10px] text-accent border border-hairline">
                        FROM{" "}
                        {formatPrice(
                          creator.startingPriceINR,
                          creator.startingPriceUSD,
                          currency
                        )}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h2 className="font-display text-base font-semibold text-ink-primary">
                              {creator.studioName || creator.name}
                            </h2>
                            {creator.verifiedPro && (
                              <BadgeCheck
                                className="h-4 w-4 text-accent shrink-0"
                                aria-label="Verified Pro"
                              />
                            )}
                          </div>
                          <p className="text-xs text-ink-secondary">
                            {creator.name} · {creator.experienceYears} yrs exp
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleShortlist(creator.id)}
                          aria-label="Shortlist creator"
                          className={cn(
                            "border p-1.5 transition-colors cursor-pointer",
                            isSaved
                              ? "border-accent bg-accent-soft text-accent"
                              : "border-hairline text-ink-secondary hover:text-ink-primary"
                          )}
                        >
                          <Heart
                            className={cn(
                              "h-3.5 w-3.5",
                              isSaved && "fill-current"
                            )}
                          />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1">
                        {creator.eventStyles.slice(0, 3).map((st) => (
                          <span
                            key={st}
                            className="telemetry border border-hairline bg-canvas px-2 py-0.5 text-[10px] text-ink-secondary"
                          >
                            {st}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
                      <span className="telemetry text-[10px] text-ink-secondary">
                        {creator.unlockCount} UNLOCKS
                      </span>
                      <Link
                        href={`/creator/${creator.slug}?track=events`}
                        className="telemetry text-[11px] font-semibold text-accent hover:underline"
                      >
                        VIEW PORTFOLIO →
                      </Link>
                    </div>
                  </div>
                </ViewfinderFrame>
              );
            })}
          </div>
        )}
      </div>

      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Events & Occasions Filters"
        onReset={() => setFilters(DEFAULT_FILTERS)}
      >
        {filterControls}
      </FilterDrawer>
    </div>
  );
}

export default function EventsDirectoryPage() {
  return (
    <AuthGate
      title="Sign In to Explore Events & Weddings"
      subtitle="Create a free CLICKON account or log in to browse verified wedding photographers, packages, and portfolios."
    >
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 telemetry text-xs text-ink-secondary">
            LOADING EVENTS CONTACT SHEET...
          </div>
        }
      >
        <EventsDirectoryContent />
      </Suspense>
    </AuthGate>
  );
}
