"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ShieldCheck, Sparkles, X } from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { SUBSCRIPTION_PLANS } from "@/lib/data/plans";
import { formatPrice } from "@/lib/utils/formatters";
import { cn } from "@/lib/utils/cn";

export function SubscriptionGateModal() {
  const open = useClickonStore((s) => s.unlockModalOpen);
  const closeUnlockModal = useClickonStore((s) => s.closeUnlockModal);
  const activateSubscription = useClickonStore((s) => s.activateSubscription);
  const currency = useClickonStore((s) => s.currency);
  const setCurrency = useClickonStore((s) => s.setCurrency);

  const clientPlans = SUBSCRIPTION_PLANS.filter(
    (p) => p.audience !== "Creators"
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeUnlockModal}
            className="fixed inset-0 bg-ink-primary/40 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-warm-border bg-surface p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-warm-border pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-trust-soft px-3 py-1 text-xs font-semibold text-trust">
                  <Sparkles className="h-3.5 w-3.5" />
                  0% Commission · Direct Contact
                </span>
                <h2 className="mt-2 font-display text-xl font-bold text-ink-primary sm:text-2xl">
                  Unlock Direct WhatsApp &amp; Phone
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  Choose a pass to reveal phone numbers, emails, and pre-filled
                  WhatsApp briefs—with zero agency markups.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-lg border border-warm-border bg-canvas p-0.5 text-xs font-medium">
                  {(["INR", "USD"] as const).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => setCurrency(curr)}
                      className={cn(
                        "rounded-md px-2.5 py-1 cursor-pointer transition-colors",
                        currency === curr
                          ? "bg-accent text-surface font-semibold"
                          : "text-ink-secondary hover:text-ink-primary"
                      )}
                    >
                      {curr === "INR" ? "₹ INR" : "$ USD"}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={closeUnlockModal}
                  aria-label="Close modal"
                  className="rounded-lg border border-warm-border p-1.5 text-ink-secondary hover:text-ink-primary cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Plans */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {clientPlans.map((plan) => {
                const credits =
                  plan.creditsIncluded === "Unlimited"
                    ? 999
                    : plan.creditsIncluded;
                return (
                  <div
                    key={plan.id}
                    className={cn(
                      "flex flex-col justify-between rounded-xl border p-5 transition-colors",
                      plan.highlighted
                        ? "border-accent bg-accent-soft/40"
                        : "border-warm-border bg-canvas"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-accent">
                          {plan.audience}
                        </span>
                        {plan.badge && (
                          <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-surface">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-ink-primary">
                        {plan.name}
                      </h3>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="font-display text-2xl font-bold text-ink-primary">
                          {formatPrice(
                            plan.priceINR.monthly,
                            plan.priceUSD.monthly,
                            currency
                          )}
                        </span>
                        <span className="text-xs text-ink-secondary">
                          / {plan.durationLabel.toLowerCase()}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2 border-t border-warm-border pt-3">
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
                      onClick={() => activateSubscription(plan.id, credits)}
                      className={cn(
                        "mt-5 w-full rounded-xl py-2.5 text-sm font-semibold transition-colors cursor-pointer",
                        plan.highlighted
                          ? "bg-accent text-surface hover:bg-accent-hover"
                          : "border border-warm-border bg-surface text-ink-primary hover:border-accent hover:text-accent"
                      )}
                    >
                      Activate &amp; Unlock Now
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-ink-secondary">
              <ShieldCheck className="h-4 w-4 text-trust" />
              <span>
                Instant activation · Unlocked contacts stay accessible
                permanently in your dashboard
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
