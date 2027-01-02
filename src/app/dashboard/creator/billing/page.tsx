"use client";

import { useState } from "react";
import { Award, Check, Rocket, ShieldCheck, Upload } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export default function CreatorBillingPage() {
  const [proSubmitted, setProSubmitted] = useState(false);
  const [boostPlan, setBoostPlan] = useState<"7d" | "30d">("7d");
  const [boostActive, setBoostActive] = useState(false);

  return (
    <div className="space-y-8">
      <div className="border-b border-warm-border pb-5">
        <div className="flex items-center gap-2 text-accent">
          <Award className="h-4 w-4" />
          <span className="text-xs font-bold uppercase tracking-wider">
            Trust &amp; Visibility
          </span>
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
          Verification &amp; City Boosts
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Verified Real Camera & Pro Badge */}
        <div className="card-elevated rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-trust" />
            <h2 className="font-display text-lg font-bold text-ink-primary">
              Verified Real Camera &amp; Pro Badge
            </h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
            Submit a raw camera file / C2PA EXIF check and ID to earn the
            green Verified Real Camera badge—proving your portfolio is authentic
            and non-AI.
          </p>

          {proSubmitted ? (
            <div className="mt-5 rounded-xl border border-trust/30 bg-trust-soft p-4 text-xs font-medium text-trust">
              <Check className="mb-1 h-4 w-4" />
              Verification submitted! Our team reviews your camera EXIF and
              portfolio authenticity within 24 hours.
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Portfolio Proof Link
                </label>
                <input
                  defaultValue="https://senvision.in/work"
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary"
                />
              </div>
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-warm-border bg-canvas px-3.5 py-3 text-xs text-ink-secondary hover:border-accent">
                <Upload className="h-4 w-4 text-accent" />
                <span>Upload Sample RAW / EXIF Photo + ID</span>
                <input type="file" className="hidden" />
              </label>
              <button
                type="button"
                onClick={() => setProSubmitted(true)}
                className="w-full rounded-xl bg-trust py-2.5 text-xs font-semibold text-surface hover:opacity-95 cursor-pointer"
              >
                Apply for Verified Real Camera
              </button>
            </div>
          )}
        </div>

        {/* City Top-Rank Boost */}
        <div className="card-elevated rounded-2xl p-6">
          <div className="flex items-center gap-2">
            <Rocket className="h-5 w-5 text-accent" />
            <h2 className="font-display text-lg font-bold text-ink-primary">
              City Top-Rank Boost
            </h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
            Feature your studio at the top of your city&apos;s Events or Cinema
            directory.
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
                  "rounded-xl border p-4 text-left cursor-pointer transition-colors",
                  boostPlan === opt.id
                    ? "border-accent bg-accent-soft"
                    : "border-warm-border bg-canvas"
                )}
              >
                <div className="text-xs font-bold text-ink-primary">
                  {opt.label}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-accent">
                  {opt.price}
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setBoostActive(true)}
            className={cn(
              "mt-5 w-full rounded-xl py-2.5 text-xs font-semibold cursor-pointer transition-colors",
              boostActive
                ? "bg-trust text-surface"
                : "bg-accent text-surface hover:bg-accent-hover"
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
