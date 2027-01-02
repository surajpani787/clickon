"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BadgeCheck,
  Clock,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  X,
  Zap,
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
  TURNAROUND_SPEEDS,
} from "@/lib/data/filters";
import { useClickonStore } from "@/store/useClickonStore";
import { ViewfinderFrame } from "@/components/viewfinder/ViewfinderFrame";
import { FilterSidebar } from "@/components/filters/FilterSidebar";
import { FilterDrawer } from "@/components/filters/FilterDrawer";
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
  turnaround: "Any Turnaround",
  creatorType: "All Types",
  language: "All Languages",
  availabilityMonth: "Any Month",
  verifiedOnly: false,
  verifiedRealCameraOnly: false,
  availableThisWeekOnly: false,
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const user = useClickonStore((s) => s.user);
  const isLoggedIn = mounted && Boolean(user);
  const currency = useClickonStore((s) => s.currency);
  const shortlistedIds = useClickonStore((s) => s.shortlistedIds);
  const toggleShortlist = useClickonStore((s) => s.toggleShortlist);

  const eventCreators = useMemo(
    () => CREATORS.filter((c) => c.tracks.includes("events")),
    []
  );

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
      if (filters.budgetTier === "under_25k" && c.startingPriceINR > 25000) {
        return false;
      }
      if (
        filters.budgetTier === "25k_50k" &&
        (c.startingPriceINR < 25000 || c.startingPriceINR > 50000)
      ) {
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
        filters.turnaround !== "Any Turnaround" &&
        c.turnaroundSpeed !== filters.turnaround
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
      if (filters.verifiedOnly && !c.verifiedPro) return false;
      if (filters.verifiedRealCameraOnly && !c.verifiedRealCamera) return false;
      if (filters.availableThisWeekOnly && !c.availableThisWeek) return false;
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

  const filterControls = (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-ink-primary">
          City
        </label>
        <select
          value={filters.city}
          onChange={(e) => setFilters((f) => ({ ...f, city: e.target.value }))}
          className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
        >
          {EVENT_CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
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
          className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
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
          Occasion
        </label>
        <select
          value={filters.occasion}
          onChange={(e) =>
            setFilters((f) => ({ ...f, occasion: e.target.value }))
          }
          className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary"
        >
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-primary">
          Photography Style
        </label>
        <select
          value={filters.style}
          onChange={(e) => setFilters((f) => ({ ...f, style: e.target.value }))}
          className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary"
        >
          {EVENT_STYLES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-primary">
          Budget Range
        </label>
        <select
          value={filters.budgetTier}
          onChange={(e) =>
            setFilters((f) => ({ ...f, budgetTier: e.target.value }))
          }
          className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary"
        >
          {BUDGET_TIERS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-primary">
          Deliverables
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
                  "rounded-lg border px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-colors",
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-warm-border bg-canvas text-ink-secondary hover:text-ink-primary"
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
          <label className="block text-xs font-semibold text-ink-primary">
            Creator Type
          </label>
          <select
            value={filters.creatorType}
            onChange={(e) =>
              setFilters((f) => ({ ...f, creatorType: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-2.5 py-2 text-xs text-ink-primary"
          >
            {CREATOR_TYPES.map((ct) => (
              <option key={ct} value={ct}>
                {ct}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink-primary">
            Language
          </label>
          <select
            value={filters.language}
            onChange={(e) =>
              setFilters((f) => ({ ...f, language: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-2.5 py-2 text-xs text-ink-primary"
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
        <label className="block text-xs font-semibold text-ink-primary">
          Availability Month
        </label>
        <select
          value={filters.availabilityMonth}
          onChange={(e) =>
            setFilters((f) => ({ ...f, availabilityMonth: e.target.value }))
          }
          className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary"
        >
          {AVAILABILITY_MONTHS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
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
    <div className="flex w-full flex-col lg:flex-row lg:h-[calc(100vh-4rem)] lg:overflow-hidden">
      {isLoggedIn && (
        <FilterSidebar
          title="Event Filters"
          onReset={() => setFilters(DEFAULT_FILTERS)}
        >
          {filterControls}
        </FilterSidebar>
      )}

      <div className="flex-1 min-w-0 lg:h-full lg:overflow-y-auto px-4 py-6 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="border-b border-warm-border pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Weddings, Birthdays &amp; Celebrations
              </span>
              <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                Find Event Photographers
              </h1>
            </div>
            <span className="rounded-full border border-warm-border bg-surface px-3.5 py-1 text-xs font-semibold text-ink-secondary">
              {filtered.length} Creators Available
            </span>
          </div>

          {/* Search & Quick Trust Filter Pills */}
          <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2">
            <div className="relative w-full sm:flex-1 sm:min-w-[200px]">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-ink-secondary" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, search: e.target.value }))
                }
                placeholder="Search by studio, name, or city..."
                className="w-full rounded-xl border border-warm-border bg-surface py-2.5 pl-10 pr-3 text-sm text-ink-primary focus:border-accent focus:outline-none"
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
              className="rounded-xl border border-warm-border bg-surface px-3 py-2.5 text-xs font-medium text-ink-primary focus:border-accent focus:outline-none"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="most_unlocked">Sort: Most Unlocked</option>
              <option value="newest">Sort: Newest</option>
              <option value="price_asc">Sort: Starting Price</option>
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

          {/* High-Trust Quick Pills */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setFilters((f) => ({
                  ...f,
                  turnaround:
                    f.turnaround === "24h Teaser"
                      ? "Any Turnaround"
                      : "24h Teaser",
                }))
              }
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer transition-colors",
                filters.turnaround === "24h Teaser"
                  ? "border-accent bg-accent text-surface"
                  : "border-warm-border bg-surface text-ink-secondary hover:border-accent"
              )}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>24h Teaser</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setFilters((f) => ({
                  ...f,
                  availableThisWeekOnly: !f.availableThisWeekOnly,
                }))
              }
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer transition-colors",
                filters.availableThisWeekOnly
                  ? "border-accent bg-accent text-surface"
                  : "border-warm-border bg-surface text-ink-secondary hover:border-accent"
              )}
            >
              <Zap className="h-3.5 w-3.5" />
              <span>Available This Week</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setFilters((f) => ({
                  ...f,
                  verifiedRealCameraOnly: !f.verifiedRealCameraOnly,
                }))
              }
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer transition-colors",
                filters.verifiedRealCameraOnly
                  ? "border-trust bg-trust text-surface"
                  : "border-warm-border bg-surface text-trust hover:border-trust"
              )}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Verified Real Camera</span>
            </button>

            {(filters.city !== "All Cities" ||
              filters.occasion !== "All Occasions" ||
              filters.style !== "All Styles") && (
              <button
                type="button"
                onClick={() => setFilters(DEFAULT_FILTERS)}
                className="inline-flex items-center gap-1 rounded-full bg-stone px-3 py-1 text-xs font-medium text-ink-secondary hover:text-ink-primary cursor-pointer"
              >
                <X className="h-3 w-3" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Creator Cards */}
        {filtered.length === 0 ? (
          <div className="card-elevated mt-10 rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-bold text-ink-primary">
              No event photographers match these filters
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              Try clearing a filter or broadening your city selection.
            </p>
            <button
              type="button"
              onClick={() => setFilters(DEFAULT_FILTERS)}
              className="mt-4 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-surface cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((creator) => {
              const isSaved = shortlistedIds.includes(creator.id);
              const cover =
                creator.eventsPortfolio?.coverUrl || creator.avatarUrl;
              return (
                <ViewfinderFrame
                  key={creator.id}
                  className="flex flex-col overflow-hidden"
                >
                  <Link
                    href={`/creator/${creator.slug}?track=events`}
                    className="relative aspect-[16/10] overflow-hidden bg-stone"
                  >
                    <img
                      src={cover}
                      alt={creator.studioName || creator.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                      {creator.verifiedRealCamera && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-surface/95 px-2 py-0.5 text-[10px] font-semibold text-trust shadow-xs">
                          <ShieldCheck className="h-3 w-3" />
                          <span>Real Camera</span>
                        </span>
                      )}
                      {creator.availableThisWeek && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-surface shadow-xs">
                          <Zap className="h-2.5 w-2.5" />
                          <span>This Week</span>
                        </span>
                      )}
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <h2 className="truncate font-display text-sm font-bold text-ink-primary">
                              {creator.studioName || creator.name}
                            </h2>
                            {creator.verifiedPro && (
                              <BadgeCheck className="h-3.5 w-3.5 text-trust shrink-0" />
                            )}
                          </div>
                          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink-secondary">
                            <MapPin className="h-3 w-3 text-accent shrink-0" />
                            <span className="truncate">
                              {creator.baseCity} · {creator.experienceYears}y exp
                            </span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleShortlist(creator.id)}
                          aria-label="Shortlist creator"
                          className={cn(
                            "rounded-lg border p-1.5 transition-colors cursor-pointer shrink-0",
                            isSaved
                              ? "border-accent bg-accent-soft text-accent"
                              : "border-warm-border text-ink-secondary hover:text-ink-primary"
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

                      {/* Star Rating + Turnaround */}
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="inline-flex items-center gap-1 rounded-full bg-trust-soft px-2 py-0.5 font-semibold text-trust">
                          <Star className="h-3 w-3 fill-current" />
                          <span>
                            {creator.rating} ({creator.reviewCount})
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-stone px-2 py-0.5 font-medium text-ink-primary">
                          <Clock className="h-3 w-3 text-accent" />
                          <span>{creator.turnaroundSpeed}</span>
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-warm-border pt-2.5">
                      <span className="mono-num text-xs font-semibold text-ink-primary">
                        From{" "}
                        {formatPrice(
                          creator.startingPriceINR,
                          creator.startingPriceUSD,
                          currency
                        )}
                      </span>
                      <Link
                        href={`/creator/${creator.slug}?track=events`}
                        className="text-xs font-bold text-ink-primary hover:underline"
                      >
                        View →
                      </Link>
                    </div>
                  </div>
                </ViewfinderFrame>
              );
            })}
          </div>
        )}
      </div>

      {isLoggedIn && (
        <FilterDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          title="Event Filters"
          onReset={() => setFilters(DEFAULT_FILTERS)}
        >
          {filterControls}
        </FilterDrawer>
      )}
    </div>
  );
}

export default function EventsDirectoryPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-ink-secondary">
          Loading event photographers...
        </div>
      }
    >
      <EventsDirectoryContent />
    </Suspense>
  );
}
