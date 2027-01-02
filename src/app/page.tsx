"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Camera,
  Check,
  ChevronDown,
  Clock,
  Film,
  HeartHandshake,
  Layers,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CREATORS } from "@/lib/data/creators";
import { SUBSCRIPTION_PLANS } from "@/lib/data/plans";
import { EVENT_CITIES, OCCASIONS, CINEMA_CATEGORIES } from "@/lib/data/filters";
import { useClickonStore } from "@/store/useClickonStore";
import { formatPrice } from "@/lib/utils/formatters";
import { cn } from "@/lib/utils/cn";

const POPULAR_CATEGORIES = [
  {
    title: "Weddings & Pre-Weddings",
    subtitle: "Candid, traditional & documentary storytellers",
    href: "/events?category=Wedding",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Birthdays & Family",
    subtitle: "Maternity, naming ceremonies & private milestones",
    href: "/events?category=Birthday",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Fashion & Editorial",
    subtitle: "Lookbooks, magazine shoots & beauty campaigns",
    href: "/studio?category=Fashion+%26+Editorial",
    img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Commercial & Product",
    subtitle: "Brand ads, food styling & e-commerce studios",
    href: "/studio?category=Commercial+%2F+Ad+Film",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Cinema & Film Crews",
    subtitle: "ARRI & RED Directors of Photography and lighting rigs",
    href: "/studio?category=Cinema+%2F+Narrative",
    img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Drone & Aerial",
    subtitle: "Licensed cinema drones & high-speed FPV operators",
    href: "/studio",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
  },
];

const LANDING_FAQS = [
  {
    q: "Does ShutterWork take any commission from my booking?",
    a: "Never. ShutterWork charges 0% booking commission. Once you unlock a creator's WhatsApp or phone number with an Event Pass or Studio plan, you negotiate and pay them directly.",
  },
  {
    q: "Can I browse portfolios before paying?",
    a: "Yes! Browsing full wedding albums, cinema reels, turnaround times, verified reviews, and starting prices is 100% free. You only pay when you want to unlock direct phone, WhatsApp, and email contacts.",
  },
  {
    q: "What does 'Verified Real Camera' mean?",
    a: "It indicates creators whose portfolios include authentic camera EXIF / C2PA provenance checks—helping you avoid AI-generated or stock-borrowed portfolios.",
  },
  {
    q: "How are Event & Cinema portfolios kept separate?",
    a: "Creators maintain two isolated tabs on their profile—Wedding & Events Work and Cinema & Passion Work—so event families and commercial producers each see relevant work.",
  },
];

export default function LandingPage() {
  const router = useRouter();
  const [searchNeed, setSearchNeed] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const currency = useClickonStore((s) => s.currency);
  const detectedCity = useClickonStore((s) => s.detectedCity);
  const user = useClickonStore((s) => s.user);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && user) {
      const target =
        user.role === "creator"
          ? "/dashboard/creator"
          : user.role === "industry_client"
          ? "/dashboard/industry"
          : "/dashboard/event";
      router.replace(target);
    }
  }, [mounted, user, router]);

  if (mounted && user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-ink-secondary">
        Redirecting to your dashboard...
      </div>
    );
  }

  const cityShort = detectedCity.split(",")[0].trim();

  const localCreators = [
    ...CREATORS.filter(
      (c) => c.baseCity.toLowerCase() === cityShort.toLowerCase()
    ),
    ...CREATORS.filter(
      (c) => c.baseCity.toLowerCase() !== cityShort.toLowerCase()
    ),
  ].slice(0, 3);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const isCinema = CINEMA_CATEGORIES.includes(searchNeed);
    const target = isCinema ? "/studio" : "/events";
    const params = new URLSearchParams();
    if (searchNeed) params.set("category", searchNeed);
    if (searchCity) params.set("city", searchCity);
    const qs = params.toString();
    router.push(qs ? `${target}?${qs}` : target);
  };

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="border-b border-warm-border bg-canvas">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12 lg:px-8 lg:pt-12 lg:pb-20">
          {/* Left Column */}
          <div className="lg:pt-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-warm-border bg-stone px-3.5 py-1.5 text-xs font-semibold text-ink-primary">
              <ShieldCheck className="h-3.5 w-3.5 text-trust" />
              <span>Direct Contact · 0% Commission · Verified Real Work</span>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-ink-primary sm:text-5xl lg:text-6xl">
              Find &amp; Hire Verified Photographers — Directly, With Zero
              Commission.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
              Stop scrolling endless Instagram pages or paying 20% agency
              markups. Browse real wedding, event, fashion, and film
              portfolios—and unlock direct WhatsApp &amp; phone contacts
              instantly.
            </p>

            {/* Integrated White Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-7 grid gap-2 rounded-2xl border border-warm-border bg-surface p-2 shadow-[0_8px_30px_rgba(20,20,19,0.06)] md:grid-cols-[1fr_1fr_auto]"
            >
              <div className="flex items-center rounded-xl border border-warm-border bg-canvas px-3">
                <Camera className="mr-2 h-4 w-4 shrink-0 text-accent" />
                <select
                  aria-label="What do you need?"
                  value={searchNeed}
                  onChange={(e) => setSearchNeed(e.target.value)}
                  className="w-full bg-transparent py-3 text-sm text-ink-primary focus:outline-none"
                >
                  <option value="">What do you need?</option>
                  <optgroup label="Events & Weddings">
                    {OCCASIONS.slice(1).map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Cinema, Fashion & Commercial">
                    {CINEMA_CATEGORIES.slice(1).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div className="flex items-center rounded-xl border border-warm-border bg-canvas px-3">
                <MapPin className="mr-2 h-4 w-4 shrink-0 text-accent" />
                <select
                  aria-label="City"
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="w-full bg-transparent py-3 text-sm text-ink-primary focus:outline-none"
                >
                  <option value="">📍 {detectedCity}</option>
                  {EVENT_CITIES.slice(1).map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-surface transition-colors hover:bg-accent-hover cursor-pointer"
              >
                <Search className="h-4 w-4" />
                <span>Search Photographers</span>
              </button>
            </form>

            {/* Helper Links */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-ink-secondary">
              <Link
                href="/events"
                className="hover:text-accent transition-colors"
              >
                I&apos;m planning an event →
              </Link>
              <Link
                href="/studio"
                className="hover:text-accent transition-colors"
              >
                I&apos;m hiring for a brand/film →
              </Link>
              <Link
                href="/auth?mode=signup"
                className="hover:text-accent transition-colors"
              >
                I&apos;m a photographer →
              </Link>
            </div>
          </div>

          {/* Right Column: Sunlit Editorial Photo Collage + Floating White Trust Chips */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-warm-border bg-surface shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85"
                    alt="Sunlit wedding ceremony"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-warm-border bg-surface shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80"
                    alt="Editorial wedding portrait"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-3 pt-6">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-warm-border bg-surface shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80"
                    alt="Fashion editorial studio shoot"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-warm-border bg-surface shadow-md">
                  <img
                    src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=85"
                    alt="Candid outdoor celebration"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating White Trust Chips */}
            <div className="absolute top-4 left-3 inline-flex items-center gap-1.5 rounded-full border border-warm-border bg-surface px-3.5 py-2 text-xs font-semibold text-trust shadow-lg">
              <BadgeCheck className="h-4 w-4" />
              <span>Real Camera Verified</span>
            </div>

            <div className="absolute bottom-6 right-3 inline-flex items-center gap-1.5 rounded-full border border-warm-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink-primary shadow-lg">
              <Clock className="h-4 w-4 text-accent" />
              <span>24h Teaser Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CURATED LOCAL SHOWCASE (AUTO-DETECTED CITY — NO SIDEBAR FILTER) */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Curated Near You
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
              Top Verified Creators Near {cityShort}
            </h2>
          </div>
          <Link
            href="/events"
            className="text-sm font-semibold text-accent hover:underline"
          >
            Explore All Creators →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {localCreators.map((creator) => {
            const isCinema = creator.tracks[0] === "cinema";
            const cover = isCinema
              ? creator.cinemaPortfolio?.coverUrl || creator.avatarUrl
              : creator.eventsPortfolio?.coverUrl || creator.avatarUrl;
            return (
              <Link
                key={creator.id}
                href={`/creator/${creator.slug}?track=${creator.tracks[0]}`}
                className="card-elevated group overflow-hidden rounded-2xl transition-all hover:border-accent"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                  <img
                    src={cover}
                    alt={creator.studioName || creator.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-trust shadow-xs">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    <span>Verified</span>
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink-primary group-hover:text-accent transition-colors">
                      {creator.studioName || creator.name}
                    </h3>
                    <span className="rounded-full bg-stone px-2.5 py-0.5 text-[11px] font-medium text-ink-primary">
                      {creator.turnaroundSpeed}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary">
                    {creator.baseCity} ·{" "}
                    {isCinema
                      ? creator.cinemaCategories[0] || "Cinema & Editorial"
                      : creator.eventStyles.slice(0, 2).join(", ")}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-warm-border pt-3 text-xs">
                    <span className="font-semibold text-ink-primary">
                      From{" "}
                      <span className="mono-num text-[13px] font-semibold text-accent">
                        {formatPrice(
                          creator.startingPriceINR,
                          creator.startingPriceUSD,
                          currency
                        )}
                      </span>
                    </span>
                    <span className="font-bold text-accent">
                      View Portfolio →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-xl border border-warm-border bg-surface px-6 py-3 text-sm font-semibold text-ink-primary hover:border-accent hover:text-accent transition-colors"
          >
            <span>Explore All Creators</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 3. WHAT PROBLEM DOES SHUTTERWORK SOLVE? */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Built for Clarity &amp; Fairness
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
            What Problem Does ShutterWork Solve?
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "No Hidden Agency Fees (0% Cut)",
              desc: "Traditional agencies add 20%–30% markups. On ShutterWork, you unlock the creator's direct number and negotiate 100% directly.",
            },
            {
              icon: Layers,
              title: "Separated Event & Cinema Portfolios",
              desc: "Wedding galleries and commercial film reels are cleanly separated so families and brand producers find the exact work they need.",
            },
            {
              icon: Sparkles,
              title: "Real Filters & Privacy (No Spam)",
              desc: "Filter by turnaround speed, real camera verification, and this-week availability—while creators stay protected from spam inquiries.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="card-elevated rounded-2xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. WHO IS SHUTTERWORK FOR? */}
      <section className="border-y border-warm-border bg-stone/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Three Tailored Experiences
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
              Who Is ShutterWork For?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: HeartHandshake,
                title: "Event & Wedding Clients",
                desc: "Compare candid, traditional, and cinematic photographers side by side—then chat directly on WhatsApp.",
                cta: "Browse Event Photographers",
                href: "/events",
              },
              {
                icon: Briefcase,
                title: "Brands, Producers & Hiring Managers",
                desc: "Find DoPs, fashion editorialists, and drone crews with ARRI/RED rigs and build shareable Casting Boards.",
                cta: "Explore Cinema & Commercial",
                href: "/studio",
              },
              {
                icon: Camera,
                title: "Photographers & Filmmakers",
                desc: "Showcase separate Wedding & Commercial portfolios, verify real camera work, and keep 100% of your booking fee.",
                cta: "Join as a Creator",
                href: "/auth?mode=signup",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="card-elevated group flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-accent"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-stone text-ink-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-ink-primary">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    <span>{card.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (3 STEPS) */}
      <section
        id="how-it-works"
        className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-stone px-3 py-1 text-xs font-semibold text-ink-primary">
              Simple &amp; Transparent
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              How ShutterWork Works
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-secondary">
            Three straightforward steps from discovering verified portfolios to
            booking directly with zero middleman fees.
          </p>
        </div>

        <div className="mt-8 grid overflow-hidden rounded-2xl border border-warm-border bg-surface divide-y divide-warm-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              step: "01",
              tag: "Free to Browse",
              title: "Browse & Compare Freely",
              desc: "Explore full portfolios, turnaround speeds, verified client reviews, and starting rates at zero cost.",
            },
            {
              step: "02",
              tag: "From ₹499",
              title: "Unlock Direct Contact",
              desc: "Activate an Event Pass or Studio plan to reveal direct WhatsApp, phone, and email details.",
            },
            {
              step: "03",
              tag: "0% Commission",
              title: "Chat & Book Directly",
              desc: "Send a pre-filled brief in one tap and negotiate directly—every rupee goes to the creator.",
            },
          ].map((item) => (
            <div key={item.step} className="flex flex-col justify-between p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="mono-num text-xs font-semibold text-ink-muted">
                    STEP {item.step}
                  </span>
                  <span className="rounded-full bg-stone px-2.5 py-0.5 text-[11px] font-semibold text-ink-primary">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. POPULAR CATEGORIES GRID */}
      <section className="border-y border-warm-border bg-stone/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                Explore by Specialty
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                Popular Categories
              </h2>
            </div>
            <Link
              href="/events"
              className="text-sm font-semibold text-accent hover:underline"
            >
              View All Talent →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_CATEGORIES.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="card-elevated group overflow-hidden rounded-2xl transition-all hover:border-accent"
              >
                <div className="aspect-[16/10] overflow-hidden bg-stone">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-bold text-ink-primary group-hover:text-accent transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-secondary">
                    {cat.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TRANSPARENT PRICING PREVIEW */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Zero Commission · No Surprises
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
            Transparent Pricing Preview
          </h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Pay only to unlock direct contacts. Keep 100% of your negotiation.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "card-elevated flex flex-col justify-between rounded-2xl p-6",
                plan.highlighted && "border-2 border-accent"
              )}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-accent">
                    {plan.audience}
                  </span>
                  {plan.badge && (
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-bold text-accent">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-ink-primary">
                  {plan.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="mono-num font-display text-3xl font-bold text-ink-primary">
                    {formatPrice(
                      plan.priceINR.monthly,
                      plan.priceUSD.monthly,
                      currency
                    )}
                  </span>
                  <span className="text-xs text-ink-secondary">
                    / {plan.durationLabel.toLowerCase()}
                  </span>
                </div>
                <p className="mt-2 text-xs text-ink-secondary">{plan.tagline}</p>
                <ul className="mt-4 space-y-2 border-t border-warm-border pt-4">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-xs text-ink-secondary"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-trust" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={user ? "/pricing" : "/auth?mode=signup&redirect=/pricing"}
                className={cn(
                  "mt-6 block w-full rounded-xl py-3 text-center text-sm font-semibold transition-colors",
                  plan.highlighted
                    ? "bg-accent text-surface hover:bg-accent-hover"
                    : "border border-warm-border bg-canvas text-ink-primary hover:border-accent hover:text-accent"
                )}
              >
                Choose {plan.name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl font-bold text-ink-primary sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-3">
          {LANDING_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="card-elevated overflow-hidden rounded-xl"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-ink-primary cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-accent transition-transform shrink-0",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-warm-border bg-canvas/60 px-5 py-4 text-sm text-ink-secondary">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
