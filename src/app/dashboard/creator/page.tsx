"use client";

import Link from "next/link";
import { Award, Camera, Eye, Film, Heart, Unlock } from "lucide-react";
import { CREATOR_LEAD_LOG } from "@/lib/data/creators";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { useClickonStore } from "@/store/useClickonStore";

export default function CreatorOverviewPage() {
  const user = useClickonStore((s) => s.user);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-warm-border pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink-primary sm:text-3xl">
            Welcome back, {user?.name || "Aarav Sen"}
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Here is how your studio is performing across Events and Cinema this
            week.
          </p>
        </div>

        <Link
          href="/creator/aarav-sen-atelier"
          className="inline-flex items-center justify-center rounded-lg border border-warm-border bg-surface px-4 py-2 text-xs font-semibold text-ink-primary hover:border-accent transition-colors"
        >
          View Public Profile →
        </Link>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard label="Events Views" value="4,820" delta="+18%" icon={Camera} />
        <KpiCard label="Cinema Views" value="2,190" delta="+24%" icon={Film} />
        <KpiCard
          label="Contact Unlocks"
          value="184"
          delta="+12 this wk"
          icon={Unlock}
        />
        <KpiCard label="Shortlist Saves" value="342" icon={Heart} />
        <KpiCard label="City Rank" value="#1" delta="Mumbai" icon={Award} />
      </div>

      {/* Recent Contact Unlocks */}
      <section className="rounded-xl border border-warm-border bg-surface p-6">
        <div className="flex items-center justify-between border-b border-warm-border pb-3.5">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-accent" />
            <h2 className="font-display text-base font-bold text-ink-primary">
              Recent Contact Unlocks
            </h2>
          </div>
          <Link
            href="/dashboard/creator/leads"
            className="text-xs font-semibold text-accent hover:underline"
          >
            See all leads →
          </Link>
        </div>

        <div className="mt-2 divide-y divide-warm-border">
          {CREATOR_LEAD_LOG.map((lead) => (
            <div
              key={lead.id}
              className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-trust shrink-0" />
                <span className="text-ink-primary">
                  <strong className="font-semibold">{lead.clientType}</strong>{" "}
                  from{" "}
                  <span className="font-medium text-accent">
                    {lead.clientCity}
                  </span>{" "}
                  {lead.action === "Unlocked WhatsApp"
                    ? "unlocked your WhatsApp"
                    : lead.action === "Unlocked Direct Phone"
                    ? "unlocked your phone number"
                    : "unlocked your email"}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-md bg-stone px-2.5 py-0.5 text-xs font-medium capitalize text-ink-secondary">
                  {lead.track}
                </span>
                <span className="text-xs text-ink-secondary">{lead.time}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
