"use client";

import Link from "next/link";
import {
  CreditCard,
  Heart,
  MessageCircle,
  Phone,
  Sparkles,
  Unlock,
} from "lucide-react";
import { CREATORS } from "@/lib/data/creators";
import { useClickonStore } from "@/store/useClickonStore";
import { CompareMatrix } from "@/components/dashboard/CompareMatrix";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { formatPrice } from "@/lib/utils/formatters";

export default function EventDashboardPage() {
  const user = useClickonStore((s) => s.user);
  const currency = useClickonStore((s) => s.currency);
  const subscriptionPlanId = useClickonStore((s) => s.subscriptionPlanId);
  const creditsRemaining = useClickonStore((s) => s.creditsRemaining);
  const shortlistedIds = useClickonStore((s) => s.shortlistedIds);
  const unlockedCreatorIds = useClickonStore((s) => s.unlockedCreatorIds);
  const openUnlockModal = useClickonStore((s) => s.openUnlockModal);

  const shortlistedCreators = CREATORS.filter((c) =>
    shortlistedIds.includes(c.id)
  );
  const unlockedCreators = CREATORS.filter((c) =>
    unlockedCreatorIds.includes(c.id)
  );
  const recommended = CREATORS.filter((c) => c.tracks.includes("events")).slice(
    0,
    3
  );

  const buildBrief = (creatorName: string) => {
    const parts = [`Hi ${creatorName}, I found your portfolio on ShutterWork.`];
    if (user?.eventNeeds?.length) {
      parts.push(`Event: ${user.eventNeeds.join(", ")}.`);
    }
    if (user?.preferredStyles?.length) {
      parts.push(`Style: ${user.preferredStyles.join(", ")}.`);
    }
    if (user?.city) parts.push(`City: ${user.city}.`);
    if (user?.budgetRange) parts.push(`Budget: ${user.budgetRange}.`);
    return encodeURIComponent(parts.join(" "));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col justify-between gap-4 border-b border-warm-border pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Event Client Dashboard
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
            Welcome, {user?.name || "Event Planner"}
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Compare shortlisted photographers side by side and chat directly on
            WhatsApp with pre-filled event briefs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/events"
            className="rounded-xl border border-warm-border bg-surface px-4 py-2 text-xs font-semibold text-ink-primary hover:border-accent"
          >
            Find Photographers
          </Link>
          {!subscriptionPlanId && (
            <button
              type="button"
              onClick={() => openUnlockModal(null)}
              className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-surface hover:bg-accent-hover cursor-pointer"
            >
              Get Event Pass (₹499)
            </button>
          )}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          label="Contact Unlocks Left"
          value={
            subscriptionPlanId
              ? creditsRemaining >= 999
                ? "Unlimited"
                : creditsRemaining
              : 0
          }
          delta={subscriptionPlanId ? "Active Pass" : "No Active Pass"}
          icon={CreditCard}
        />
        <KpiCard
          label="Shortlisted Studios"
          value={shortlistedCreators.length}
          icon={Heart}
        />
        <KpiCard
          label="Unlocked Contacts"
          value={unlockedCreators.length}
          delta="Permanent Access"
          icon={Unlock}
        />
      </div>

      {/* Compare Matrix */}
      <section id="shortlist" className="space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Saved Photographers
          </span>
          <h2 className="font-display text-xl font-bold text-ink-primary">
            Compare Your Saved Studios
          </h2>
        </div>
        <CompareMatrix creators={shortlistedCreators} />
      </section>

      {/* Unlocked Contacts */}
      <section id="unlocked" className="space-y-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-trust">
            0% Commission · Direct Access
          </span>
          <h2 className="font-display text-xl font-bold text-ink-primary">
            Unlocked Contacts
          </h2>
        </div>

        {unlockedCreators.length === 0 ? (
          <div className="card-elevated rounded-2xl p-6 text-sm text-ink-secondary">
            You haven&apos;t unlocked any direct contacts yet. Open any
            photographer&apos;s portfolio and click{" "}
            <span className="font-semibold text-accent">
              Unlock Direct WhatsApp &amp; Phone
            </span>{" "}
            to start chatting directly.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {unlockedCreators.map((c) => (
              <div
                key={c.id}
                className="card-elevated flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={c.avatarUrl}
                    alt={c.name}
                    className="h-12 w-12 rounded-xl border border-warm-border object-cover"
                  />
                  <div>
                    <Link
                      href={`/creator/${c.slug}?track=events`}
                      className="font-display text-sm font-bold text-ink-primary hover:text-accent"
                    >
                      {c.studioName || c.name}
                    </Link>
                    <div className="text-xs text-ink-secondary">
                      {c.contact.phone} · {c.contact.email}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/${c.contact.whatsapp.replace(
                      /[^0-9]/g,
                      ""
                    )}?text=${buildBrief(c.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-trust px-3.5 py-2 text-xs font-semibold text-surface"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Brief</span>
                  </a>
                  <a
                    href={`tel:${c.contact.phone}`}
                    className="rounded-xl border border-warm-border bg-canvas p-2 text-ink-primary hover:border-accent"
                  >
                    <Phone className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Personalized Feed */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" />
          <h2 className="font-display text-xl font-bold text-ink-primary">
            Recommended For Your Event
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {recommended.map((c) => (
            <Link
              key={c.id}
              href={`/creator/${c.slug}?track=events`}
              className="card-elevated group overflow-hidden rounded-2xl p-4 transition-all hover:border-accent"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-xl border border-warm-border">
                <img
                  src={c.eventsPortfolio?.coverUrl || c.avatarUrl}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-display text-sm font-bold text-ink-primary">
                  {c.studioName || c.name}
                </span>
                <span className="text-xs font-bold text-accent">
                  {formatPrice(c.startingPriceINR, c.startingPriceUSD, currency)}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-secondary">
                {c.baseCity} · {c.turnaroundSpeed}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
