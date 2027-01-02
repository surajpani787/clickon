"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import type { ReactNode } from "react";

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  onReset?: () => void;
  children: ReactNode;
}

export function FilterDrawer({
  open,
  onClose,
  title = "Filter Results",
  onReset,
  children,
}: FilterDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink-primary/35 backdrop-blur-xs"
          />
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 340 }}
            className="fixed top-0 bottom-0 left-0 z-10 flex w-[84%] max-w-sm flex-col border-r border-warm-border bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-warm-border px-5 py-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-accent" />
                <span className="font-display text-base font-bold text-ink-primary">
                  {title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {onReset && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="text-xs font-semibold text-accent hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close filters"
                  className="rounded-lg border border-warm-border p-1.5 text-ink-secondary cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5">{children}</div>

            <div className="border-t border-warm-border p-4">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-surface cursor-pointer"
              >
                Show Matching Creators
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
