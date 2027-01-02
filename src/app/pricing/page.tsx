"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ShieldCheck, Sparkles } from "lucide-react";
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
      router.push(
        planId === "verified-pro-creator" ? "/dashboard/creator" : "/events"
      );
    }, 900);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 border-b border-warm-border pb-8 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-trust-soft px-3 py-1 text-xs font-semibold text-trust">
            <ShieldCheck className="h-3.5 w-3.5" />
            0% Booking Commission · Direct Access
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-ink-primary sm:text-4xl">
            Simple, Transparent Passes
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
            Browsing portfolios, turnaround speeds, and verified reviews is
            always free. Unlock direct WhatsApp &amp; phone contacts when
            you&apos;re ready to reach out.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-warm-border bg-surface p-1 text-xs font-semibold">
            {(
              [
                { id: "monthly", label: "Monthly" },
                { id: "quarterly", label: "Quarterly (-15%)" },
                { id: "yearly", label: "Yearly (-25%)" },
              ] as const
            ).map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setBillingCycle(c.id)}
                className={cn(
                  "rounded-lg px-3 py-1.5 cursor-pointer transition-colors",
                  billingCycle === c.id
                    ? "bg-accent text-surface"
                    : "text-ink-secondary hover:text-ink-primary"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-xl border border-warm-border bg-surface p-1 text-xs font-semibold">
            {(["INR", "USD"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={cn(
                  "rounded-lg px-3 py-1.5 cursor-pointer transition-colors",
                  currency === curr
                    ? "bg-accent text-surface"
                    : "text-ink-secondary hover:text-ink-primary"
                )}
              >
                {curr === "INR" ? "₹ INR" : "$ USD"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = subscriptionPlanId === plan.id;
          const isSuccess = justActivated === plan.id;
          return (
            <div
              key={plan.id}
              className={cn(
                "card-elevated flex flex-col justify-between rounded-2xl p-6",
                plan.highlighted && "border-2 border-accent"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-accent">
                    {plan.audience}
                  </span>
                  {plan.badge && (
                    <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[10px] font-bold text-accent">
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

                <div className="mt-5 flex items-baseline gap-1.5 border-y border-warm-border py-4">
                  <span className="font-display text-3xl font-extrabold text-ink-primary">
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

                <div className="mt-3 text-xs font-bold text-trust">
                  {plan.creditsIncluded === "Unlimited"
                    ? "Unlimited Contact Unlocks"
                    : `${plan.creditsIncluded} Direct Contact Unlocks`}
                </div>

                <ul className="mt-4 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-ink-secondary"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-trust" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleActivate(plan.id, plan.creditsIncluded)}
                className={cn(
                  "mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-colors cursor-pointer",
                  isSuccess
                    ? "bg-trust text-surface"
                    : plan.highlighted
                    ? "bg-accent text-surface hover:bg-accent-hover"
                    : "border border-warm-border bg-canvas text-ink-primary hover:border-accent hover:text-accent"
                )}
              >
                {isSuccess ? (
                  <>
                    <Sparkles className="h-4 w-4" />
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
    </div>
  );
}
