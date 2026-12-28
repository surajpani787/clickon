"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Aperture, Check, ShieldCheck, X } from "lucide-react";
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
            className="fixed inset-0 bg-canvas/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-hairline bg-surface p-5 sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <div className="flex items-center gap-2 text-accent">
                  <Aperture className="h-4 w-4" strokeWidth={1.5} />
                  <span className="telemetry text-[11px] uppercase">
                    CONTACT UNLOCK GATE
                  </span>
                </div>
                <h2 className="mt-1 font-display text-xl font-semibold text-ink-primary sm:text-2xl">
                  Unlock Direct WhatsApp, Phone & Email
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  Zero middleman fees or 2% booking commissions. Connect directly
                  with verified visual talent.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="inline-flex border border-hairline bg-canvas p-0.5 font-mono text-[11px]">
                  {(["INR", "USD"] as const).map((curr) => (
                    <button
                      key={curr}
                      type="button"
                      onClick={() => setCurrency(curr)}
                      className={cn(
                        "px-2 py-1 cursor-pointer transition-colors",
                        currency === curr
                          ? "bg-accent text-canvas font-semibold"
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
                  className="border border-hairline p-1.5 text-ink-secondary hover:border-accent/50 hover:text-ink-primary cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Plans */}
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {clientPlans.map((plan) => {
                const credits =
                  plan.creditsIncluded === "Unlimited"
                    ? 999
                    : plan.creditsIncluded;
                return (
                  <div
                    key={plan.id}
                    className={cn(
                      "flex flex-col justify-between border p-4 transition-colors",
                      plan.highlighted
                        ? "border-accent bg-elevated"
                        : "border-hairline bg-canvas/60"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="telemetry text-[10px] uppercase text-accent">
                          {plan.audience}
                        </span>
                        {plan.badge && (
                          <span className="telemetry bg-accent/20 px-1.5 py-0.5 text-[9px] text-accent">
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-semibold text-ink-primary">
                        {plan.name}
                      </h3>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="telemetry text-2xl font-bold text-ink-primary">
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
                      <ul className="mt-3 space-y-2 border-t border-hairline pt-3">
                        {plan.features.slice(0, 3).map((feat) => (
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
                      onClick={() => activateSubscription(plan.id, credits)}
                      className={cn(
                        "mt-5 w-full py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer",
                        plan.highlighted
                          ? "bg-accent text-canvas hover:bg-accent-hover"
                          : "border border-hairline bg-surface text-ink-primary hover:border-accent hover:text-accent"
                      )}
                    >
                      Activate & Unlock Now
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-ink-secondary">
              <ShieldCheck className="h-4 w-4 text-accent" strokeWidth={1.5} />
              <span>
                Instant unlock activation · Previously unlocked contacts remain
                accessible permanently
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
