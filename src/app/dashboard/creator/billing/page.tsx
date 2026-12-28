"use client";

import { useState } from "react";
import { Award, BadgeCheck, Check, Rocket, Upload } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export default function CreatorBillingPage() {
  const [proSubmitted, setProSubmitted] = useState(false);
  const [boostPlan, setBoostPlan] = useState<"7d" | "30d">("7d");
  const [boostActive, setBoostActive] = useState(false);

  return (
    <div className="space-y-8">
      <div className="border-b border-hairline pb-5">
        <div className="flex items-center gap-2 text-accent">
          <Award className="h-4 w-4" strokeWidth={1.5} />
          <span className="telemetry text-[11px] uppercase">
            VISIBILITY &amp; VERIFICATION
          </span>
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
          Verified Pro &amp; City Boosts
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Verified Pro Application */}
        <div className="border border-hairline bg-surface p-6">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-accent" />
            <h2 className="font-display text-lg font-semibold text-ink-primary">
              Verified Pro Aperture Badge
            </h2>
          </div>
          <p className="mt-2 text-xs text-ink-secondary">
            Verified Pro studios receive a trust badge across all contact sheets
            and 2.4× higher WhatsApp unlock rates.
          </p>

          {proSubmitted ? (
            <div className="mt-5 border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-400">
              <Check className="mb-1 h-4 w-4" />
              Verification packet submitted! Our curation team reviews ID and
              portfolio authenticity within 24 hours.
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              <div>
                <label className="telemetry block text-[10px] text-ink-secondary">
                  PORTFOLIO PROOF LINK
                </label>
                <input
                  defaultValue="https://senvision.in/work"
                  className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary"
                />
              </div>
              <label className="flex cursor-pointer items-center gap-2 border border-dashed border-hairline bg-canvas/60 px-3 py-3 text-xs text-ink-secondary hover:border-accent">
                <Upload className="h-4 w-4 text-accent" />
                <span>Upload Government ID or Studio Registration</span>
                <input type="file" className="hidden" />
              </label>
              <button
                type="button"
                onClick={() => setProSubmitted(true)}
                className="w-full bg-accent py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas hover:bg-accent-hover cursor-pointer"
              >
                Submit for Verified Pro
              </button>
            </div>
          )}
        </div>

        {/* City Top-Rank Boost */}
        <div className="border border-hairline bg-surface p-6">
          <div className="flex items-center gap-2">
            <Rocket className="h-5 w-5 text-accent" />
            <h2 className="font-display text-lg font-semibold text-ink-primary">
              City Top-Rank Boost
            </h2>
          </div>
          <p className="mt-2 text-xs text-ink-secondary">
            Pin your studio to Frame 01–03 in your base city&apos;s Events or
            Cinema &amp; Art directory.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {(
              [
                { id: "7d", label: "7-Day City Boost", price: "₹799 / $10" },
                { id: "30d", label: "30-Day City Boost", price: "₹2,499 / $30" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBoostPlan(opt.id)}
                className={cn(
                  "border p-4 text-left cursor-pointer transition-colors",
                  boostPlan === opt.id
                    ? "border-accent bg-accent-soft"
                    : "border-hairline bg-canvas/60"
                )}
              >
                <div className="text-xs font-semibold text-ink-primary">
                  {opt.label}
                </div>
                <div className="telemetry mt-1 text-sm font-bold text-accent">
                  {opt.price}
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setBoostActive(true)}
            className={cn(
              "mt-5 w-full py-2.5 text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors",
              boostActive
                ? "bg-emerald-500 text-canvas"
                : "border border-accent bg-accent text-canvas hover:bg-accent-hover"
            )}
          >
            {boostActive
              ? `Boost Active (${boostPlan === "7d" ? "7 Days" : "30 Days"})`
              : "Activate City Boost"}
          </button>
        </div>
      </div>
    </div>
  );
}
