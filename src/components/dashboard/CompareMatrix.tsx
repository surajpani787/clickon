"use client";

import Link from "next/link";
import { BadgeCheck, Trash2 } from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { formatPrice } from "@/lib/utils/formatters";
import type { Creator } from "@/types";

interface CompareMatrixProps {
  creators: Creator[];
}

export function CompareMatrix({ creators }: CompareMatrixProps) {
  const currency = useClickonStore((s) => s.currency);
  const toggleShortlist = useClickonStore((s) => s.toggleShortlist);

  if (creators.length === 0) {
    return (
      <div className="border border-hairline bg-surface p-8 text-center">
        <p className="text-sm text-ink-secondary">
          Your shortlist is empty. Save creators from the{" "}
          <Link href="/events" className="text-accent underline">
            Events Directory
          </Link>{" "}
          to compare them side by side.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border border-hairline bg-surface">
      <table className="w-full min-w-[640px] border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-hairline bg-canvas/60">
            <th className="telemetry p-3.5 text-[10px] uppercase text-ink-secondary w-36">
              ATTRIBUTE
            </th>
            {creators.map((c) => (
              <th key={c.id} className="p-3.5 border-l border-hairline">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={`/creator/${c.slug}?track=events`}
                    className="flex items-center gap-1.5 font-display text-sm font-semibold text-ink-primary hover:text-accent"
                  >
                    <span>{c.studioName || c.name}</span>
                    {c.verifiedPro && (
                      <BadgeCheck className="h-3.5 w-3.5 text-accent shrink-0" />
                    )}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleShortlist(c.id)}
                    aria-label={`Remove ${c.name}`}
                    className="text-ink-secondary hover:text-rec cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-hairline">
          <tr>
            <td className="telemetry p-3.5 text-[10px] text-ink-secondary">
              STARTING RATE
            </td>
            {creators.map((c) => (
              <td
                key={c.id}
                className="telemetry p-3.5 border-l border-hairline font-semibold text-accent"
              >
                {formatPrice(c.startingPriceINR, c.startingPriceUSD, currency)}
              </td>
            ))}
          </tr>
          <tr>
            <td className="telemetry p-3.5 text-[10px] text-ink-secondary">
              BASE CITY
            </td>
            {creators.map((c) => (
              <td
                key={c.id}
                className="p-3.5 border-l border-hairline text-ink-primary"
              >
                {c.baseCity} ({c.travelScope})
              </td>
            ))}
          </tr>
          <tr>
            <td className="telemetry p-3.5 text-[10px] text-ink-secondary">
              DELIVERABLES
            </td>
            {creators.map((c) => (
              <td
                key={c.id}
                className="p-3.5 border-l border-hairline text-ink-secondary"
              >
                {c.deliverables.join(", ") || "Custom"}
              </td>
            ))}
          </tr>
          <tr>
            <td className="telemetry p-3.5 text-[10px] text-ink-secondary">
              LANGUAGES
            </td>
            {creators.map((c) => (
              <td
                key={c.id}
                className="p-3.5 border-l border-hairline text-ink-secondary"
              >
                {c.languages.join(", ")}
              </td>
            ))}
          </tr>
          <tr>
            <td className="telemetry p-3.5 text-[10px] text-ink-secondary">
              EXPERIENCE
            </td>
            {creators.map((c) => (
              <td
                key={c.id}
                className="p-3.5 border-l border-hairline text-ink-primary"
              >
                {c.experienceYears} Years · {c.responseTime}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
