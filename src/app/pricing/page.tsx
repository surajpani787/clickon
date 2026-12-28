"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Aperture, Check, ShieldCheck, Sparkles } from "lucide-react";
import { SUBSCRIPTION_PLANS } from "@/lib/data/plans";
import { useClickonStore } from "@/store/useClickonStore";
import { formatPrice } from "@/lib/utils/formatters";
import { cn } from "@/lib/utils/cn";

export default function PricingPage() {
  const router = useRouter();
  const currency = useClickonStore((s) => s.currency);
  const setCurrency = useClickonStore((s) => s.setCurrency);
  const billingCycle = useClickonStore((s) => s.billingCycle);
  const setBillingCycle = useClickonStore((s) => s.setBillingCycle);
  const subscriptionPlanId = useClickonStore((s) => s.subscriptionPlanId);
  const activateSubscription = useClickonStore((s) => s.activateSubscription);

  const [justActivated, setJustActivated] = useState<string | null>(null);

  const handleActivate = (planId: string, credits: number | "Unlimited") => {
    const numCredits = credits === "Unlimited" ? 999 : credits;
    activateSubscription(planId, numCredits);
    setJustActivated(planId);
    setTimeout(() => {
      router.push(planId === "verified-pro-creator" ? "/dashboard/creator" : "/events");
    }, 900);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
        <div>
          <div className="flex items-center gap-2 text-accent">
            <Aperture className="h-4 w-4" strokeWidth={1.5} />
            <span className="telemetry text-[11px] uppercase">
              0% BOOKING COMMISSION · DIRECT ACCESS
            </span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink-primary sm:text-4xl">
            Unlock Direct Contacts. Keep 100% of Your Budget.
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
            Browsing portfolios, reels, and EXIF specs is always free. Subscribe
            only when you are ready to unlock direct WhatsApp, phone, and email
            contacts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex border border-hairline bg-surface p-0.5 font-mono text-[11px]">
            {(
              [
                { id: "monthly", label: "MONTHLY" },
                { id: "quarterly", label: "QUARTERLY · SAVE 15%" },
                { id: "yearly", label: "YEARLY · SAVE 25%" },
              ] as const
            ).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setBillingCycle(c.id)}
                className={cn(
                  "px-3 py-1.5 cursor-pointer transition-colors",
                  billingCycle === c.id
                    ? "bg-accent text-canvas font-semibold"
                    : "text-ink-secondary hover:text-ink-primary"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="inline-flex border border-hairline bg-surface p-0.5 font-mono text-[11px]">
            {(["INR", "USD"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={cn(
                  "px-3 py-1.5 cursor-pointer transition-colors",
                  currency === curr
                    ? "bg-accent text-canvas font-semibold"
                    : "text-ink-secondary hover:text-ink-primary"
                )}
              >
                {curr === "INR" ? "₹ INR" : "$ USD"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = subscriptionPlanId === plan.id;
          const isSuccess = justActivated === plan.id;
          return (
            <div
              key={plan.id}
              className={cn(
                "flex flex-col justify-between border p-6 transition-colors",
                plan.highlighted
                  ? "border-accent bg-elevated"
                  : "border-hairline bg-surface"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="telemetry text-[10px] uppercase text-accent">
                    {plan.audience}
                  </span>
                  {plan.badge && (
                    <span className="telemetry bg-accent-soft px-2 py-0.5 text-[9px] text-accent">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <h2 className="mt-2 font-display text-xl font-bold text-ink-primary">
                  {plan.name}
                </h2>
                <p className="mt-1.5 text-xs text-ink-secondary">
                  {plan.tagline}
                </p>

                <div className="mt-5 flex items-baseline gap-1.5 border-y border-hairline py-4">
                  <span className="telemetry text-3xl font-bold text-ink-primary">
                    {formatPrice(
                      plan.priceINR[billingCycle],
                      plan.priceUSD[billingCycle],
                      currency
                    )}
                  </span>
                  <span className="text-xs text-ink-secondary">
                    / {billingCycle === "monthly" ? plan.durationLabel : billingCycle}
                  </span>
                </div>

                <div className="mt-3 telemetry text-[11px] text-accent">
                  {plan.creditsIncluded === "Unlimited"
                    ? "UNLIMITED CONTACT UNLOCKS"
                    : `${plan.creditsIncluded} CONTACT UNLOCKS`}
                </div>

                <ul className="mt-4 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-ink-secondary"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleActivate(plan.id, plan.creditsIncluded)}
                className={cn(
                  "mt-6 flex w-full items-center justify-center gap-2 py-3 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer",
                  isSuccess
                    ? "bg-emerald-500 text-canvas"
                    : plan.highlighted
                    ? "bg-accent text-canvas hover:bg-accent-hover"
                    : "border border-hairline bg-canvas text-ink-primary hover:border-accent hover:text-accent"
                )}
              >
                {isSuccess ? (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Activated! Redirecting...</span>
                  </>
                ) : isCurrent ? (
                  <span>Active Plan</span>
                ) : (
                  <span>Activate {plan.name}</span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Zero Commission Guarantee */}
      <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-hairline bg-surface p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
          <div>
            <h3 className="font-display text-sm font-semibold text-ink-primary">
              Zero Escrow. Zero 2% Booking Commission.
            </h3>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Unlike agency marketplaces, CLICKON never sits between you and your
              photographer or DoP. Negotiate rates, contracts, and travel
              directly on WhatsApp or Phone.
            </p>
          </div>
        </div>
        <span className="telemetry shrink-0 border border-accent/40 bg-accent-soft px-3 py-1.5 text-[11px] text-accent">
          100% DIRECT TO CREATOR
        </span>
      </div>
    </div>
  );
}
