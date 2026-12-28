"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  Aperture,
  ArrowLeft,
  BadgeCheck,
  Camera,
  Clock,
  Film,
  Globe,
  MapPin,
} from "lucide-react";
import { CREATORS } from "@/lib/data/creators";
import { useClickonStore } from "@/store/useClickonStore";
import { ContactGateCard } from "@/components/viewfinder/ContactGateCard";
import { StoryBlockViewer } from "@/components/portfolio/StoryBlockViewer";
import { AuthGate } from "@/components/auth/AuthGate";
import { formatPrice } from "@/lib/utils/formatters";
import { cn } from "@/lib/utils/cn";
import type { AppMode } from "@/types";

function CreatorShowcaseContent() {
  const params = useParams<{ slug: string }>();
  const searchParams = useSearchParams();
  const trackParam = searchParams.get("track") as AppMode | null;

  const creator = CREATORS.find((c) => c.slug === params.slug) || CREATORS[0];

  const defaultTrack: AppMode =
    trackParam && creator.tracks.includes(trackParam)
      ? trackParam
      : creator.tracks.includes("events")
      ? "events"
      : "cinema";

  const [activeTrack, setActiveTrack] = useState<AppMode>(defaultTrack);
  const setActiveMode = useClickonStore((s) => s.setActiveMode);
  const currency = useClickonStore((s) => s.currency);
  const unlockedCreatorIds = useClickonStore((s) => s.unlockedCreatorIds);
  const unlockCreatorContact = useClickonStore((s) => s.unlockCreatorContact);

  useEffect(() => {
    setActiveMode(activeTrack);
  }, [activeTrack, setActiveMode]);

  const activePortfolio =
    activeTrack === "events"
      ? creator.eventsPortfolio
      : creator.cinemaPortfolio;

  const isUnlocked = unlockedCreatorIds.includes(creator.id);

  return (
    <div className="pb-24 lg:pb-12">
      {/* Top Isolated Portfolio Switcher Bar */}
      <div className="border-b border-hairline bg-surface/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href={activeTrack === "events" ? "/events" : "/studio"}
            className="telemetry inline-flex items-center gap-1.5 text-[11px] text-ink-secondary hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>
              BACK TO {activeTrack === "events" ? "EVENTS" : "CINEMA & ART"}
            </span>
          </Link>

          {/* Strict Portfolio Isolation Switcher */}
          <div className="flex items-center gap-2">
            <span className="telemetry hidden sm:inline text-[10px] text-ink-secondary">
              ISOLATED TRACK:
            </span>
            <div className="inline-flex border border-hairline bg-canvas p-0.5 font-mono text-[11px]">
              {creator.tracks.includes("events") && (
                <button
                  type="button"
                  onClick={() => setActiveTrack("events")}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 cursor-pointer transition-colors",
                    activeTrack === "events"
                      ? "bg-accent text-canvas font-semibold"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>Events Portfolio</span>
                </button>
              )}
              {creator.tracks.includes("cinema") && (
                <button
                  type="button"
                  onClick={() => setActiveTrack("cinema")}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 cursor-pointer transition-colors",
                    activeTrack === "cinema"
                      ? "bg-accent text-canvas font-semibold"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  <Film className="h-3.5 w-3.5" />
                  <span>Passion &amp; Cinema Portfolio</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Hero */}
      <section className="border-b border-hairline bg-surface/30">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-4">
                <img
                  src={creator.avatarUrl}
                  alt={creator.name}
                  className="h-16 w-16 border border-hairline object-cover sm:h-20 sm:w-20"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                      {creator.studioName || creator.name}
                    </h1>
                    {creator.verifiedPro && (
                      <span className="telemetry inline-flex items-center gap-1 border border-accent/40 bg-accent-soft px-2 py-0.5 text-[10px] text-accent">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        VERIFIED PRO
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Lead Creator: {creator.name} · {creator.creatorType}
                  </p>
                </div>
              </div>

              {/* Telemetry Meta Strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-y border-hairline py-4 sm:grid-cols-4">
                <div>
                  <span className="telemetry text-[10px] text-ink-secondary">
                    BASE CITY
                  </span>
                  <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-ink-primary">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    <span>
                      {creator.baseCity}, {creator.country}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="telemetry text-[10px] text-ink-secondary">
                    TRAVEL SCOPE
                  </span>
                  <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-ink-primary">
                    <Globe className="h-3.5 w-3.5 text-accent" />
                    <span>
                      {creator.travelScope} ({creator.radiusKm}km+)
                    </span>
                  </div>
                </div>
                <div>
                  <span className="telemetry text-[10px] text-ink-secondary">
                    EXPERIENCE
                  </span>
                  <div className="mt-1 text-xs font-medium text-ink-primary">
                    {creator.experienceYears} Years · {creator.unlockCount}{" "}
                    Unlocks
                  </div>
                </div>
                <div>
                  <span className="telemetry text-[10px] text-ink-secondary">
                    RESPONSE &amp; BASE RATE
                  </span>
                  <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-ink-primary">
                    <Clock className="h-3.5 w-3.5 text-accent" />
                    <span>
                      {creator.responseTime} · From{" "}
                      {formatPrice(
                        creator.startingPriceINR,
                        creator.startingPriceUSD,
                        currency
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Gear Summary Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="telemetry text-[10px] text-ink-secondary">
                  PRIMARY KIT:
                </span>
                {creator.gearSummary.map((gear) => (
                  <span
                    key={gear}
                    className="telemetry border border-hairline bg-surface px-2.5 py-1 text-[11px] text-ink-primary"
                  >
                    {gear}
                  </span>
                ))}
              </div>
            </div>

            {/* Desktop Floating Contact Gate Card */}
            <div className="hidden lg:block lg:sticky lg:top-20">
              <ContactGateCard creator={creator} />
            </div>
          </div>
        </div>
      </section>

      {/* Behance-Style Story / Case Study Viewer */}
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {activePortfolio ? (
          <>
            <div className="mb-8 border-b border-hairline pb-5">
              <span className="telemetry text-[11px] uppercase text-accent">
                {activeTrack === "events"
                  ? "EVENTS CASE STUDY"
                  : "CINEMA & EDITORIAL CASE STUDY"}{" "}
                · {activePortfolio.location}
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                {activePortfolio.title}
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                {activePortfolio.subtitle}
              </p>
            </div>

            <StoryBlockViewer blocks={activePortfolio.blocks} />
          </>
        ) : (
          <div className="border border-hairline bg-surface p-10 text-center">
            <p className="text-sm text-ink-secondary">
              This creator has not published stories in the {activeTrack} track.
            </p>
          </div>
        )}
      </section>

      {/* Mobile Sticky Bottom Contact Gate Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-hairline optical-glass p-3 lg:hidden">
        {isUnlocked ? (
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="telemetry text-[10px] text-emerald-400">
                CONTACT UNLOCKED
              </div>
              <div className="telemetry truncate text-xs text-ink-primary">
                {creator.contact.phone}
              </div>
            </div>
            <a
              href={`https://wa.me/${creator.contact.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent px-4 py-2.5 text-xs font-semibold text-canvas shrink-0"
            >
              Chat on WhatsApp
            </a>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => unlockCreatorContact(creator.id)}
            className="flex w-full items-center justify-center gap-2 bg-accent py-3 text-xs font-semibold uppercase tracking-wider text-canvas cursor-pointer"
          >
            <Aperture className="h-4 w-4" />
            <span>Unlock Direct WhatsApp &amp; Contact</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function CreatorDetailPage() {
  return (
    <AuthGate
      title="Sign In to View Creator Profile"
      subtitle="Creator portfolios, full case studies, and showreels are visible exclusively to signed-in CLICKON members."
    >
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 telemetry text-xs text-ink-secondary">
            LOADING CREATOR SHOWCASE...
          </div>
        }
      >
        <CreatorShowcaseContent />
      </Suspense>
    </AuthGate>
  );
}
