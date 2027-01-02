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
      <div className="flex flex-col justify-between gap-4 border-b border-warm-border pb-5 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Creator Overview
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
            {user?.name || "Sen & Co. Visual Atelier"}
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Track portfolio views, contact unlocks, and city rank in real time.
          </p>
        </div>

        <Link
          href="/creator/aarav-sen-atelier"
          className="rounded-xl border border-warm-border bg-surface px-4 py-2 text-xs font-semibold text-ink-primary hover:border-accent"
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

      {/* Live Lead Activity Feed */}
      <section className="card-elevated rounded-2xl p-5">
        <div className="flex items-center justify-between border-b border-warm-border pb-3">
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
            View All →
          </Link>
        </div>

        <div className="mt-3 divide-y divide-warm-border">
          {CREATOR_LEAD_LOG.map((lead) => (
            <div
              key={lead.id}
              className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-trust" />
                <span className="text-ink-primary">
                  <strong className="font-semibold">{lead.clientType}</strong>{" "}
                  from <strong className="text-accent">{lead.clientCity}</strong>{" "}
                  {lead.action.toLowerCase()}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-full border border-warm-border bg-canvas px-2.5 py-0.5 text-[11px] font-medium capitalize text-ink-secondary">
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
