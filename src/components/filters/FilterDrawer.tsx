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
  title = "Precision Filters",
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
            className="fixed inset-0 bg-canvas/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            className="fixed bottom-0 left-0 right-0 z-10 max-h-[85vh] overflow-y-auto border-t border-hairline bg-surface p-5 pb-8"
          >
            <div className="mb-4 flex items-center justify-between border-b border-hairline pb-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-accent" strokeWidth={1.5} />
                <span className="font-display text-sm font-semibold text-ink-primary">
                  {title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {onReset && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="telemetry text-[10px] text-accent hover:underline cursor-pointer"
                  >
                    RESET ALL
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close filters"
                  className="border border-hairline p-1.5 text-ink-secondary cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {children}

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full bg-accent py-3 text-xs font-semibold uppercase tracking-wider text-canvas cursor-pointer"
            >
              Apply Filters
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
