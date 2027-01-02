"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Camera,
  Clock,
  Film,
  Globe,
  MapPin,
  ShieldCheck,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { CREATORS } from "@/lib/data/creators";
import { useClickonStore } from "@/store/useClickonStore";
import { ContactGateCard } from "@/components/viewfinder/ContactGateCard";
import { StoryBlockViewer } from "@/components/portfolio/StoryBlockViewer";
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
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  const currency = useClickonStore((s) => s.currency);
  const unlockedCreatorIds = useClickonStore((s) => s.unlockedCreatorIds);
  const unlockCreatorContact = useClickonStore((s) => s.unlockCreatorContact);
  const customReviews = useClickonStore((s) => s.customReviews);
  const addCreatorReview = useClickonStore((s) => s.addCreatorReview);

  const activePortfolio =
    activeTrack === "events"
      ? creator.eventsPortfolio
      : creator.cinemaPortfolio;

  const isUnlocked = unlockedCreatorIds.includes(creator.id);
  const allReviews = [
    ...(customReviews[creator.id] || []),
    ...creator.reviews,
  ];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    addCreatorReview(creator.id, {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim() || "Verified Client",
      city: creator.baseCity,
      eventType: activeTrack === "events" ? "Event Booking" : "Commercial Shoot",
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: "02 Jan 2027",
    });
    setReviewAuthor("");
    setReviewComment("");
    setReviewModalOpen(false);
  };

  return (
    <div className="pb-24 lg:pb-14">
      {/* Top Pill Tab Switcher Bar */}
      <div className="border-b border-warm-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href={activeTrack === "events" ? "/events" : "/studio"}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>
              Back to{" "}
              {activeTrack === "events"
                ? "Event Photographers"
                : "Cinema & Commercial"}
            </span>
          </Link>

          <div className="inline-flex max-w-full rounded-full border border-warm-border bg-canvas p-1 text-[11px] sm:text-xs font-semibold">
            {creator.tracks.includes("events") && (
              <button
                type="button"
                onClick={() => setActiveTrack("events")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 sm:px-4 cursor-pointer transition-colors whitespace-nowrap",
                  activeTrack === "events"
                    ? "bg-accent text-surface"
                    : "text-ink-secondary hover:text-ink-primary"
                )}
              >
                <Camera className="h-3.5 w-3.5 shrink-0" />
                <span>Wedding &amp; Events</span>
              </button>
            )}
            {creator.tracks.includes("cinema") && (
              <button
                type="button"
                onClick={() => setActiveTrack("cinema")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 sm:px-4 cursor-pointer transition-colors whitespace-nowrap",
                  activeTrack === "cinema"
                    ? "bg-accent text-surface"
                    : "text-ink-secondary hover:text-ink-primary"
                )}
              >
                <Film className="h-3.5 w-3.5 shrink-0" />
                <span>Cinema &amp; Passion</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hero Profile + Floating Contact Unlock Card */}
      <section className="border-b border-warm-border bg-surface/60">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_370px] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-4">
                <img
                  src={creator.avatarUrl}
                  alt={creator.name}
                  className="h-16 w-16 rounded-2xl border border-warm-border object-cover sm:h-20 sm:w-20"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                      {creator.studioName || creator.name}
                    </h1>
                    {creator.verifiedPro && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-trust-soft px-2.5 py-0.5 text-xs font-semibold text-trust">
                        <BadgeCheck className="h-3.5 w-3.5" />
                        Verified Pro
                      </span>
                    )}
                    {creator.verifiedRealCamera && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-trust/30 bg-surface px-2.5 py-0.5 text-xs font-semibold text-trust">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Verified Real Camera
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Lead Creator: {creator.name} · {creator.creatorType} ·{" "}
                    <span className="font-semibold text-trust">
                      {creator.rating} ★ ({allReviews.length} Verified Reviews)
                    </span>
                  </p>
                </div>
              </div>

              {/* Turnaround Promise Strip */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5 rounded-xl border border-warm-border bg-canvas px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-ink-primary">
                  <Clock className="h-4 w-4 text-accent" />
                  Turnaround Promise: {creator.turnaroundSpeed}
                </span>
                <span className="text-warm-border">|</span>
                {creator.availableThisWeek && (
                  <>
                    <span className="inline-flex items-center gap-1 font-semibold text-accent">
                      <Zap className="h-3.5 w-3.5" />
                      Available This Week
                    </span>
                    <span className="text-warm-border">|</span>
                  </>
                )}
                <span className="text-ink-secondary">
                  Typically responds in {creator.responseTime}
                </span>
              </div>

              {/* Hero Stats */}
              <div className="mt-5 grid grid-cols-2 gap-4 border-y border-warm-border py-4 sm:grid-cols-4">
                <div>
                  <span className="text-xs font-medium text-ink-secondary">
                    Base City
                  </span>
                  <div className="mt-1 flex items-center gap-1 text-sm font-semibold text-ink-primary">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    <span>{creator.baseCity}</span>
                  </div>
                </div>
                <div>
                  <span className="text-xs font-medium text-ink-secondary">
                    Travel Scope
                  </span>
                  <div className="mt-1 flex items-center gap-1 text-sm font-semibold text-ink-primary">
                    <Globe className="h-3.5 w-3.5 text-accent" />
                    <span>{creator.travelScope}</span>
                  </div>
                </div>
                <div>
                  <span className="text-xs font-medium text-ink-secondary">
                    Experience
                  </span>
                  <div className="mt-1 text-sm font-semibold text-ink-primary">
                    {creator.experienceYears} Years
                  </div>
                </div>
                <div>
                  <span className="text-xs font-medium text-ink-secondary">
                    Starting Package
                  </span>
                  <div className="mt-1 text-sm font-bold text-accent">
                    {formatPrice(
                      creator.startingPriceINR,
                      creator.startingPriceUSD,
                      currency
                    )}
                  </div>
                </div>
              </div>

              {/* Gear Summary Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-ink-secondary">
                  Primary Gear:
                </span>
                {creator.gearSummary.map((gear) => (
                  <span
                    key={gear}
                    className="rounded-lg border border-warm-border bg-surface px-2.5 py-1 text-xs font-medium text-ink-primary"
                  >
                    {gear}
                  </span>
                ))}
              </div>
            </div>

            {/* Desktop Floating Contact Unlock Card */}
            <div className="hidden lg:block lg:sticky lg:top-20">
              <ContactGateCard
                creator={creator}
                onOpenReview={() => setReviewModalOpen(true)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Case Study + Linked Crew + Verified Reviews */}
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        {activePortfolio ? (
          <section>
            <div className="mb-8 border-b border-warm-border pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-accent">
                {activeTrack === "events"
                  ? "Wedding & Events Story"
                  : "Cinema & Commercial Showcase"}{" "}
                · {activePortfolio.location}
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
                {activePortfolio.title}
              </h2>
              <p className="mt-1.5 text-sm text-ink-secondary">
                {activePortfolio.subtitle}
              </p>
            </div>
            <StoryBlockViewer blocks={activePortfolio.blocks} />
          </section>
        ) : (
          <div className="card-elevated rounded-2xl p-8 text-center text-sm text-ink-secondary">
            No stories published in this tab yet.
          </div>
        )}

        {/* Linked Trusted Crew Card */}
        {creator.linkedCrew.length > 0 && (
          <section className="card-elevated rounded-2xl p-6">
            <div className="flex items-center gap-2 text-ink-primary">
              <Users className="h-5 w-5 text-accent" />
              <h2 className="font-display text-lg font-bold">
                Linked Trusted Crew
              </h2>
            </div>
            <p className="mt-1 text-xs text-ink-secondary">
              Recommended drone pilots, second shooters, and editors this
              creator frequently works with.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {creator.linkedCrew.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas p-3.5"
                >
                  <div>
                    <div className="text-sm font-bold text-ink-primary">
                      {member.name}
                    </div>
                    <div className="text-xs text-ink-secondary">
                      {member.role} · {member.city}
                    </div>
                  </div>
                  {member.slug && (
                    <Link
                      href={`/creator/${member.slug}`}
                      className="text-xs font-semibold text-accent hover:underline"
                    >
                      View →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Unlock-Verified Reviews Section */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-trust">
                <ShieldCheck className="h-3.5 w-3.5" />
                Unlock-Verified Client Reviews
              </span>
              <h2 className="mt-1 font-display text-xl font-bold text-ink-primary">
                {creator.rating} ★ Average ({allReviews.length} Reviews)
              </h2>
            </div>

            {isUnlocked && (
              <button
                type="button"
                onClick={() => setReviewModalOpen(true)}
                className="rounded-xl border border-accent bg-accent-soft px-4 py-2 text-xs font-semibold text-accent hover:bg-accent hover:text-surface transition-colors cursor-pointer"
              >
                + Leave Verified Review
              </button>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {allReviews.map((rev) => (
              <div key={rev.id} className="card-elevated rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-trust">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {rev.rating}.0 · Verified Client Review
                  </span>
                  <span className="text-xs text-ink-secondary">{rev.date}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-primary">
                  &ldquo;{rev.comment}&rdquo;
                </p>
                <div className="mt-3 text-xs font-medium text-ink-secondary">
                  {rev.author} · {rev.city} ({rev.eventType})
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Review Modal */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/40 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleReviewSubmit}
            className="w-full max-w-md rounded-2xl border border-warm-border bg-surface p-6 shadow-2xl space-y-4"
          >
            <h3 className="font-display text-lg font-bold text-ink-primary">
              Leave a Verified Client Review
            </h3>
            <div>
              <label className="block text-xs font-semibold text-ink-primary">
                Your Name
              </label>
              <input
                value={reviewAuthor}
                onChange={(e) => setReviewAuthor(e.target.value)}
                placeholder="e.g., Sneha & Rohan"
                className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-primary">
                Rating
              </label>
              <select
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-sm"
              >
                <option value={5}>5 Stars — Outstanding</option>
                <option value={4}>4 Stars — Great</option>
                <option value={3}>3 Stars — Good</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-primary">
                Your Experience
              </label>
              <textarea
                required
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share turnaround speed, communication, and photo quality..."
                className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReviewModalOpen(false)}
                className="rounded-xl border border-warm-border px-4 py-2 text-xs font-semibold text-ink-secondary cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-surface cursor-pointer"
              >
                Publish Review
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mobile Sticky Bottom Contact Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-warm-border bg-surface/95 p-3 backdrop-blur-md lg:hidden">
        {isUnlocked ? (
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-trust">
                Contact Unlocked
              </div>
              <div className="truncate text-xs font-medium text-ink-primary">
                {creator.contact.phone}
              </div>
            </div>
            <a
              href={`https://wa.me/${creator.contact.whatsapp.replace(
                /[^0-9]/g,
                ""
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-trust px-4 py-2.5 text-xs font-semibold text-surface shrink-0"
            >
              Chat on WhatsApp
            </a>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => unlockCreatorContact(creator.id)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-xs font-semibold text-surface cursor-pointer"
          >
            <span>Unlock Direct WhatsApp &amp; Phone</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function CreatorDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-ink-secondary">
          Loading creator portfolio...
        </div>
      }
    >
      <CreatorShowcaseContent />
    </Suspense>
  );
}
