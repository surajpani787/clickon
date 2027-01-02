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
      <div className="card-elevated rounded-2xl p-8 text-center">
        <p className="text-sm text-ink-secondary">
          Your shortlist is empty. Save photographers from{" "}
          <Link href="/events" className="font-semibold text-accent underline">
            Find Photographers
          </Link>{" "}
          to compare them side by side.
        </p>
      </div>
    );
  }

  return (
    <div className="card-elevated overflow-x-auto rounded-2xl">
      <table className="w-full min-w-[640px] border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-warm-border bg-stone/50">
            <th className="p-3.5 text-xs font-bold text-ink-secondary w-36">
              Compare
            </th>
            {creators.map((c) => (
              <th key={c.id} className="p-3.5 border-l border-warm-border">
                <div className="flex items-center justify-between gap-2">
                  <Link
                    href={`/creator/${c.slug}?track=events`}
                    className="flex items-center gap-1.5 font-display text-sm font-bold text-ink-primary hover:text-accent"
                  >
                    <span>{c.studioName || c.name}</span>
                    {c.verifiedPro && (
                      <BadgeCheck className="h-3.5 w-3.5 text-trust shrink-0" />
                    )}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleShortlist(c.id)}
                    aria-label={`Remove ${c.name}`}
                    className="text-ink-secondary hover:text-ink-primary cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-warm-border">
          <tr>
            <td className="p-3.5 font-semibold text-ink-secondary">
              Starting Rate
            </td>
            {creators.map((c) => (
              <td
                key={c.id}
                className="p-3.5 border-l border-warm-border font-bold text-accent"
              >
                {formatPrice(c.startingPriceINR, c.startingPriceUSD, currency)}
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3.5 font-semibold text-ink-secondary">
              Turnaround Speed
            </td>
            {creators.map((c) => (
              <td
                key={c.id}
                className="p-3.5 border-l border-warm-border font-medium text-ink-primary"
              >
                {c.turnaroundSpeed}
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3.5 font-semibold text-ink-secondary">
              Base City
            </td>
            {creators.map((c) => (
              <td
                key={c.id}
                className="p-3.5 border-l border-warm-border text-ink-primary"
              >
                {c.baseCity} ({c.travelScope})
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3.5 font-semibold text-ink-secondary">
              Deliverables
            </td>
            {creators.map((c) => (
              <td
                key={c.id}
                className="p-3.5 border-l border-warm-border text-ink-secondary"
              >
                {c.deliverables.join(", ") || "Custom"}
              </td>
            ))}
          </tr>
          <tr>
            <td className="p-3.5 font-semibold text-ink-secondary">
              Verified Rating
            </td>
            {creators.map((c) => (
              <td
                key={c.id}
                className="p-3.5 border-l border-warm-border font-semibold text-trust"
              >
                {c.rating} ★ ({c.reviewCount})
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
