"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Aperture,
  ArrowRight,
  BadgeCheck,
  Camera,
  Check,
  Film,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import { ViewfinderFrame } from "@/components/viewfinder/ViewfinderFrame";
import { ExifBadge } from "@/components/viewfinder/ExifBadge";
import { CREATORS } from "@/lib/data/creators";
import { SUBSCRIPTION_PLANS } from "@/lib/data/plans";
import { EVENT_CITIES, OCCASIONS, CINEMA_CATEGORIES } from "@/lib/data/filters";
import { useClickonStore } from "@/store/useClickonStore";
import { formatPrice } from "@/lib/utils/formatters";
import { cn } from "@/lib/utils/cn";

const HERO_FRAMES = [
  {
    id: "01",
    track: "EVENTS · UDAIPUR",
    title: "Taj Palace Golden Hour",
    creator: "Sen & Co. Visual Atelier",
    imageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1900&q=85",
    exif: {
      camera: "SONY A7R V",
      lens: "50mm f/1.2 GM",
      aperture: "f/1.4",
      shutter: "1/800s",
      iso: 160,
    },
  },
  {
    id: "02",
    track: "CINEMA & ART · MUMBAI",
    title: "Monsoon Silk Editorial",
    creator: "Elena Vance · Editorial",
    imageUrl:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1900&q=85",
    exif: {
      camera: "HASSELBLAD X2D",
      lens: "55mm f/2.5V",
      aperture: "f/4.0",
      shutter: "1/200s",
      iso: 100,
    },
  },
  {
    id: "03",
    track: "CINEMA · BENGALURU",
    title: "Midnight Anamorphic",
    creator: "Rao Anamorphic",
    imageUrl:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1900&q=85",
    exif: {
      camera: "ARRI ALEXA MINI LF",
      lens: "ATLAS ORION 65mm",
      aperture: "T2.0",
      shutter: "180°",
      iso: 800,
    },
  },
];

export default function LandingPage() {
  const router = useRouter();
  const [frameIndex, setFrameIndex] = useState(0);
  const [searchTrack, setSearchTrack] = useState<"events" | "cinema">("events");
  const [searchCategory, setSearchCategory] = useState("");
  const [searchCity, setSearchCity] = useState("");

  const currency = useClickonStore((s) => s.currency);
  const setCurrency = useClickonStore((s) => s.setCurrency);
  const billingCycle = useClickonStore((s) => s.billingCycle);
  const setBillingCycle = useClickonStore((s) => s.setBillingCycle);
  const setActiveMode = useClickonStore((s) => s.setActiveMode);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrameIndex((i) => (i + 1) % HERO_FRAMES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const currentFrame = HERO_FRAMES[frameIndex];
  const featuredCreators = CREATORS.slice(0, 4);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const target = searchTrack === "events" ? "/events" : "/studio";
    setActiveMode(searchTrack);
    const params = new URLSearchParams();
    if (searchCategory) params.set("category", searchCategory);
    if (searchCity) params.set("city", searchCity);
    const qs = params.toString();
    router.push(qs ? `${target}?${qs}` : target);
  };

  return (
    <div className="flex flex-col">
      {/* 1. FULL-BLEED EDITORIAL VIEWFINDER HERO */}
      <section className="relative min-h-[82vh] flex flex-col justify-end overflow-hidden border-b border-hairline">
        {/* Full-bleed Background Photography */}
        <AnimatePresence mode="wait">
          <motion.img
            key={currentFrame.id}
            src={currentFrame.imageUrl}
            alt={currentFrame.title}
            initial={{ opacity: 0.2, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Cinematic Gradient Scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/75 to-canvas/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-canvas/90 via-canvas/45 to-transparent"
        />

        {/* Subtle Outer Viewfinder Corner Brackets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 sm:inset-8 z-10"
        >
          <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-accent/60" />
          <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-accent/60" />
          <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-accent/60" />
          <span className="absolute bottom-0 right-0 h-5 w-5 border-b border-r border-accent/60" />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pt-20 pb-10 sm:px-6 lg:px-8 lg:pb-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-end">
            {/* Left: Headline, CTAs & Floating Search Instrument */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-canvas/70 px-3.5 py-1 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="telemetry text-[10px] uppercase text-accent">
                  DUAL-TRACK VISUAL MARKETPLACE · 0% COMMISSION
                </span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink-primary sm:text-6xl lg:text-[64px]">
                Find the Eye
                <br />
                Behind the Frame.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                Direct access to verified wedding photographers, fashion
                editorialists, and cinematographers worldwide. Browse freely.
                Unlock direct WhatsApp &amp; phone contacts with zero middleman
                fees.
              </p>

              {/* Dual Pill CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/events"
                  onClick={() => setActiveMode("events")}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-wider text-canvas shadow-[0_0_28px_rgba(212,160,74,0.3)] transition-all hover:bg-accent-hover"
                >
                  <Camera className="h-4 w-4" strokeWidth={1.75} />
                  <span>Explore Events</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/studio"
                  onClick={() => setActiveMode("cinema")}
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/80 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ink-primary backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
                >
                  <Film className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <span>Hire for Cinema &amp; Fashion</span>
                </Link>
              </div>

              {/* Floating Search Bar */}
              <form
                onSubmit={handleSearch}
                className="mt-8 grid gap-2 rounded-xl border border-hairline bg-canvas/85 p-2 backdrop-blur-xl shadow-2xl md:grid-cols-[auto_1fr_1fr_auto]"
              >
                <div className="flex rounded-lg border border-hairline bg-surface p-0.5 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTrack("events");
                      setSearchCategory("");
                    }}
                    className={cn(
                      "rounded-md px-3 py-2 cursor-pointer transition-colors",
                      searchTrack === "events"
                        ? "bg-accent text-canvas font-semibold"
                        : "text-ink-secondary hover:text-ink-primary"
                    )}
                  >
                    EVENTS
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTrack("cinema");
                      setSearchCategory("");
                    }}
                    className={cn(
                      "rounded-md px-3 py-2 cursor-pointer transition-colors",
                      searchTrack === "cinema"
                        ? "bg-accent text-canvas font-semibold"
                        : "text-ink-secondary hover:text-ink-primary"
                    )}
                  >
                    CINEMA
                  </button>
                </div>

                <div className="relative flex items-center rounded-lg border border-hairline bg-surface/80 px-3">
                  <Aperture
                    className="mr-2 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.5}
                  />
                  <select
                    aria-label="Occasion or Category"
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                    className="w-full bg-transparent py-2.5 text-xs text-ink-primary focus:outline-none"
                  >
                    <option value="" className="bg-surface text-ink-primary">
                      {searchTrack === "events"
                        ? "All Occasions (Wedding, Pre-Wedding...)"
                        : "All Cinema & Fashion Categories"}
                    </option>
                    {(searchTrack === "events"
                      ? OCCASIONS.slice(1)
                      : CINEMA_CATEGORIES.slice(1)
                    ).map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-surface text-ink-primary"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative flex items-center rounded-lg border border-hairline bg-surface/80 px-3">
                  <MapPin
                    className="mr-2 h-4 w-4 shrink-0 text-accent"
                    strokeWidth={1.5}
                  />
                  <select
                    aria-label="City or Country"
                    value={searchCity}
                    onChange={(e) => setSearchCity(e.target.value)}
                    className="w-full bg-transparent py-2.5 text-xs text-ink-primary focus:outline-none"
                  >
                    <option value="" className="bg-surface text-ink-primary">
                      City / Country (Mumbai, Udaipur, London...)
                    </option>
                    {EVENT_CITIES.slice(1).map((c) => (
                      <option
                        key={c}
                        value={c}
                        className="bg-surface text-ink-primary"
                      >
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas hover:bg-accent-hover transition-colors cursor-pointer"
                >
                  <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Search</span>
                </button>
              </form>
            </div>

            {/* Right: Live Film-Strip Frame Selector + EXIF Telemetry */}
            <div className="hidden lg:flex flex-col gap-3 rounded-xl border border-hairline bg-canvas/80 p-4 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="telemetry text-[10px] text-accent">
                  ACTIVE FRAME · {currentFrame.id}/03
                </span>
                {frameIndex === 2 && (
                  <span className="telemetry inline-flex items-center gap-1 text-[10px] text-ink-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-rec animate-pulse" />
                    REC
                  </span>
                )}
              </div>

              <div className="text-sm font-display font-semibold text-ink-primary">
                {currentFrame.title}
              </div>
              <div className="text-xs text-ink-secondary -mt-2">
                {currentFrame.creator}
              </div>

              <ExifBadge exif={currentFrame.exif} className="w-full" />

              <div className="mt-1 grid grid-cols-3 gap-2">
                {HERO_FRAMES.map((f, idx) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFrameIndex(idx)}
                    className={cn(
                      "group relative aspect-[16/10] overflow-hidden rounded-md border transition-all cursor-pointer",
                      idx === frameIndex
                        ? "border-accent ring-1 ring-accent/50"
                        : "border-hairline opacity-60 hover:opacity-100"
                    )}
                  >
                    <img
                      src={f.imageUrl}
                      alt={f.title}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST & TELEMETRY STRIP */}
      <section className="border-b border-hairline bg-surface/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-hairline sm:grid-cols-4 sm:divide-y-0">
          {[
            { value: "1,420+", label: "VERIFIED CREATORS" },
            { value: "64", label: "GLOBAL CITIES" },
            { value: "0%", label: "BOOKING COMMISSION" },
            { value: "DIRECT", label: "WHATSAPP & PHONE" },
          ].map((stat) => (
            <div key={stat.label} className="px-6 py-5 text-center sm:text-left">
              <div className="telemetry text-xl font-bold text-accent sm:text-2xl">
                {stat.value}
              </div>
              <div className="telemetry mt-1 text-[10px] text-ink-secondary">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED CONTACT SHEET (CURATED TALENT) */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="telemetry text-[11px] uppercase text-accent">
              CURATED CONTACT SHEET
            </span>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Featured Studios &amp; Directors
            </h2>
          </div>
          <Link
            href="/events"
            className="telemetry inline-flex items-center gap-1.5 text-xs text-accent hover:underline"
          >
            <span>VIEW ALL TALENT</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCreators.map((creator, idx) => {
            const isCinema = creator.tracks[0] === "cinema";
            const cover = isCinema
              ? creator.cinemaPortfolio?.coverUrl || creator.avatarUrl
              : creator.eventsPortfolio?.coverUrl || creator.avatarUrl;

            return (
              <Link
                key={creator.id}
                href={`/creator/${creator.slug}?track=${creator.tracks[0]}`}
                className="block"
              >
                <ViewfinderFrame
                  frameLabel={`FRAME 0${idx + 1}`}
                  recIndicator={creator.hasVideoReel}
                  className="overflow-hidden rounded-lg"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-canvas">
                    <img
                      src={cover}
                      alt={creator.studioName || creator.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/25 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display text-base font-semibold text-ink-primary">
                          {creator.studioName || creator.name}
                        </span>
                        {creator.verifiedPro && (
                          <BadgeCheck className="h-4 w-4 text-accent shrink-0" />
                        )}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-ink-secondary">
                        <span>{creator.baseCity}</span>
                        <span className="telemetry text-accent">
                          FROM{" "}
                          {formatPrice(
                            creator.startingPriceINR,
                            creator.startingPriceUSD,
                            currency
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </ViewfinderFrame>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. TWO ISOLATED WORLDS (MODE SPLIT SHOWCASE) */}
      <section className="border-y border-hairline bg-surface/30 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="telemetry text-[11px] uppercase text-accent">
                DUAL-MODE ARCHITECTURE
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                Two Isolated Worlds. One Precision Dial.
              </h2>
            </div>
            <p className="max-w-md text-xs text-ink-secondary">
              Wedding albums never mix with commercial DoP reels. Switch tracks
              anytime via the Mode Dial.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* EVENTS CARD */}
            <Link
              href="/events"
              onClick={() => setActiveMode("events")}
              className="group relative min-h-[380px] overflow-hidden rounded-xl border border-[#3A3630] bg-[#1C1B19] flex flex-col justify-end p-7 transition-colors hover:border-[#D4A04A]"
            >
              <img
                src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1200&q=80"
                alt="Events and Weddings"
                className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B19] via-[#1C1B19]/70 to-transparent" />
              <div className="relative z-10">
                <span className="telemetry inline-block rounded-full border border-[#D4A04A]/40 bg-[#262420]/90 px-3 py-1 text-[10px] text-[#D4A04A]">
                  MODE 01 · WARM GALLERY SLATE
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#F5F2EB] sm:text-3xl">
                  Events &amp; Occasions
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#A8A295]">
                  Candid wedding storytellers, pre-wedding cinematographers,
                  maternity &amp; milestone studios—filtered by city, style, and
                  deliverables.
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#D4A04A]">
                  <span>Enter Events Gallery</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            {/* CINEMA & ART CARD */}
            <Link
              href="/studio"
              onClick={() => setActiveMode("cinema")}
              className="group relative min-h-[380px] overflow-hidden rounded-xl border border-[#25252B] bg-[#0B0B0D] flex flex-col justify-end p-7 transition-colors hover:border-[#F59E0B]"
            >
              <img
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80"
                alt="Cinema and Fashion"
                className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/70 to-transparent" />
              <div className="relative z-10">
                <span className="telemetry inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/40 bg-[#141417]/90 px-3 py-1 text-[10px] text-[#F59E0B]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                  MODE 02 · OBSIDIAN DARKROOM
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#F4F4F6] sm:text-3xl">
                  Cinema, Fashion &amp; Art
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#8E8E98]">
                  ARRI/RED Directors of Photography, fashion editorialists,
                  wildlife filmmakers, and FPV cinelifter crews ready for call
                  sheets.
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#F59E0B]">
                  <span>Enter Studio Darkroom</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section
        id="how-it-works"
        className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mb-10">
          <span className="telemetry text-[11px] uppercase text-accent">
            TRANSPARENT WORKFLOW
          </span>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
            How CLICKON Works
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Browse & Filter Freely",
              desc: "Explore full Behance-grade photo stories, 2.39:1 reels, EXIF camera specs, and starting packages with no paywall.",
            },
            {
              step: "02",
              title: "Unlock Direct Contact",
              desc: "Use an Event Pass or Studio subscription credit to reveal the creator's direct WhatsApp, phone number, and email.",
            },
            {
              step: "03",
              title: "Connect Directly (0% Cut)",
              desc: "Negotiate dates, deliverables, and rates directly with the creator. CLICKON never takes a booking commission or escrow.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-hairline bg-surface/60 p-7 transition-colors hover:border-accent/40"
            >
              <div className="telemetry inline-flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-accent-soft text-xs font-bold text-accent">
                {item.step}
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink-primary">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TRANSPARENT PRICING PREVIEW */}
      <section className="border-t border-hairline bg-surface/30 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="telemetry text-[11px] uppercase text-accent">
                NO HIDDEN COMMISSIONS
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
                Simple Contact-Unlock Passes
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-full border border-hairline bg-surface p-1 font-mono text-[11px]">
                {(
                  [
                    { id: "monthly", label: "MONTHLY" },
                    { id: "quarterly", label: "QUARTERLY -15%" },
                    { id: "yearly", label: "YEARLY -25%" },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setBillingCycle(c.id)}
                    className={cn(
                      "rounded-full px-3 py-1 cursor-pointer transition-colors",
                      billingCycle === c.id
                        ? "bg-accent text-canvas font-semibold"
                        : "text-ink-secondary hover:text-ink-primary"
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="inline-flex rounded-full border border-hairline bg-surface p-1 font-mono text-[11px]">
                {(["INR", "USD"] as const).map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setCurrency(curr)}
                    className={cn(
                      "rounded-full px-3 py-1 cursor-pointer transition-colors",
                      currency === curr
                        ? "bg-accent text-canvas font-semibold"
                        : "text-ink-secondary hover:text-ink-primary"
                    )}
                  >
                    {curr === "INR" ? "₹ INR" : "$ USD"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  "flex flex-col justify-between rounded-xl border p-6 transition-colors",
                  plan.highlighted
                    ? "border-accent bg-elevated shadow-[0_0_35px_rgba(212,160,74,0.12)]"
                    : "border-hairline bg-surface"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="telemetry text-[10px] uppercase text-accent">
                      {plan.audience}
                    </span>
                    {plan.badge && (
                      <span className="telemetry rounded-full bg-accent-soft px-2 py-0.5 text-[9px] text-accent">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink-primary">
                    {plan.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="telemetry text-3xl font-bold text-ink-primary">
                      {formatPrice(
                        plan.priceINR[billingCycle],
                        plan.priceUSD[billingCycle],
                        currency
                      )}
                    </span>
                    <span className="text-xs text-ink-secondary">
                      / {billingCycle === "monthly" ? plan.durationLabel : billingCycle}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-ink-secondary">
                    {plan.tagline}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-hairline pt-4">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-xs text-ink-secondary"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/pricing"
                  className={cn(
                    "mt-6 block w-full rounded-full py-2.5 text-center text-xs font-semibold uppercase tracking-wider transition-colors",
                    plan.highlighted
                      ? "bg-accent text-canvas hover:bg-accent-hover"
                      : "border border-hairline bg-canvas text-ink-primary hover:border-accent hover:text-accent"
                  )}
                >
                  Choose {plan.name}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-ink-secondary">
            <ShieldCheck className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>
              Every plan includes 0% booking commission and permanent access to
              unlocked contacts.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
