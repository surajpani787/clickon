"use client";

import Link from "next/link";
import {
  Aperture,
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="telemetry text-[11px] uppercase text-accent">
            EVENT CLIENT WORKSPACE
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
            Welcome, {user?.name || "Event Planner"}
          </h1>
          <p className="mt-1 text-xs text-ink-secondary">
            Compare shortlisted photographers side by side and access your
            permanently unlocked creator contacts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/events"
            className="border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink-primary hover:border-accent"
          >
            Browse Events Directory
          </Link>
          {!subscriptionPlanId && (
            <button
              type="button"
              onClick={() => openUnlockModal(null)}
              className="bg-accent px-4 py-2 text-xs font-semibold text-canvas hover:bg-accent-hover cursor-pointer"
            >
              Get Event Pass
            </button>
          )}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          label="UNLOCK CREDITS LEFT"
          value={
            subscriptionPlanId
              ? creditsRemaining >= 999
                ? "∞"
                : creditsRemaining
              : 0
          }
          delta={subscriptionPlanId ? "ACTIVE PASS" : "NO ACTIVE PASS"}
          icon={CreditCard}
        />
        <KpiCard
          label="SHORTLISTED STUDIOS"
          value={shortlistedCreators.length}
          icon={Heart}
        />
        <KpiCard
          label="UNLOCKED CONTACTS"
          value={unlockedCreators.length}
          delta="PERMANENT ACCESS"
          icon={Unlock}
        />
      </div>

      {/* Side-by-Side Compare Matrix */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="telemetry text-[10px] uppercase text-accent">
              SHORTLIST COMPARISON
            </span>
            <h2 className="font-display text-xl font-semibold text-ink-primary">
              Side-by-Side Compare Matrix
            </h2>
          </div>
        </div>
        <CompareMatrix creators={shortlistedCreators} />
      </section>

      {/* Unlocked Contacts History */}
      <section className="space-y-4">
        <div>
          <span className="telemetry text-[10px] uppercase text-accent">
            DIRECT ACCESS LEDGER
          </span>
          <h2 className="font-display text-xl font-semibold text-ink-primary">
            Unlocked Contacts History
          </h2>
        </div>

        {unlockedCreators.length === 0 ? (
          <div className="border border-hairline bg-surface p-6 text-xs text-ink-secondary">
            You haven&apos;t unlocked any direct contacts yet. Open any
            creator&apos;s portfolio and click{" "}
            <span className="text-accent font-medium">
              Unlock Direct WhatsApp &amp; Contact
            </span>{" "}
            to add them here permanently.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {unlockedCreators.map((c) => (
              <div
                key={c.id}
                className="flex flex-col justify-between gap-4 border border-hairline bg-surface p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={c.avatarUrl}
                    alt={c.name}
                    className="h-12 w-12 border border-hairline object-cover"
                  />
                  <div>
                    <Link
                      href={`/creator/${c.slug}?track=events`}
                      className="font-display text-sm font-semibold text-ink-primary hover:text-accent"
                    >
                      {c.studioName || c.name}
                    </Link>
                    <div className="telemetry text-[11px] text-ink-secondary">
                      {c.contact.phone} · {c.contact.email}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/${c.contact.whatsapp.replace(
                      /[^0-9]/g,
                      ""
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-accent px-3 py-2 text-xs font-semibold text-canvas"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${c.contact.phone}`}
                    className="border border-hairline bg-canvas p-2 text-ink-primary hover:border-accent"
                  >
                    <Phone className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Personalized Recommendations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" />
          <h2 className="font-display text-xl font-semibold text-ink-primary">
            Recommended For Your Event
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {recommended.map((c) => (
            <Link
              key={c.id}
              href={`/creator/${c.slug}?track=events`}
              className="group border border-hairline bg-surface p-4 transition-colors hover:border-accent"
            >
              <div className="aspect-[16/10] overflow-hidden border border-hairline">
                <img
                  src={c.eventsPortfolio?.coverUrl || c.avatarUrl}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-ink-primary">
                  {c.studioName || c.name}
                </span>
                <span className="telemetry text-[11px] text-accent">
                  {formatPrice(c.startingPriceINR, c.startingPriceUSD, currency)}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-secondary">
                {c.baseCity} · {c.eventStyles.join(", ")}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
