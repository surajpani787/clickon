"use client";

import Link from "next/link";
import {
  Award,
  Camera,
  Eye,
  Film,
  Heart,
  Unlock,
} from "lucide-react";
import { CREATOR_LEAD_LOG } from "@/lib/data/creators";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { useClickonStore } from "@/store/useClickonStore";

export default function CreatorOverviewPage() {
  const user = useClickonStore((s) => s.user);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
        <div>
          <span className="telemetry text-[11px] uppercase text-accent">
            STUDIO TELEMETRY
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
            {user?.name || "Sen & Co. Visual Atelier"}
          </h1>
          <p className="mt-1 text-xs text-ink-secondary">
            Track Events &amp; Cinema views, contact unlocks, and city rank in
            real time.
          </p>
        </div>

        <Link
          href="/creator/aarav-sen-atelier"
          className="border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink-primary hover:border-accent"
        >
          View Public Showcase →
        </Link>
      </div>

      {/* Monospace KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard
          label="EVENTS VIEWS"
          value="4,820"
          delta="+18%"
          icon={Camera}
        />
        <KpiCard
          label="CINEMA VIEWS"
          value="2,190"
          delta="+24%"
          icon={Film}
        />
        <KpiCard
          label="CONTACT UNLOCKS"
          value="184"
          delta="+12 THIS WK"
          icon={Unlock}
        />
        <KpiCard
          label="SHORTLIST SAVES"
          value="342"
          icon={Heart}
        />
        <KpiCard
          label="CITY RANK"
          value="#1"
          delta="MUMBAI"
          icon={Award}
        />
      </div>

      {/* Live Lead Activity Feed */}
      <section className="border border-hairline bg-surface p-5">
        <div className="flex items-center justify-between border-b border-hairline pb-3">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <h2 className="font-display text-base font-semibold text-ink-primary">
              Live Lead Activity Feed
            </h2>
          </div>
          <Link
            href="/dashboard/creator/leads"
            className="telemetry text-[11px] text-accent hover:underline"
          >
            FULL LOG →
          </Link>
        </div>

        <div className="mt-3 divide-y divide-hairline">
          {CREATOR_LEAD_LOG.map((lead) => (
            <div
              key={lead.id}
              className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
            >
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-ink-primary">
                  <strong className="font-semibold">{lead.clientType}</strong>{" "}
                  from <strong className="text-accent">{lead.clientCity}</strong>{" "}
                  {lead.action.toLowerCase()}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="telemetry border border-hairline bg-canvas px-2 py-0.5 text-[10px] uppercase text-ink-secondary">
                  {lead.track}
                </span>
                <span className="telemetry text-[10px] text-ink-secondary">
                  {lead.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
