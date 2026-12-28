"use client";

import { motion } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import { useClickonStore } from "@/store/useClickonStore";
import { cn } from "@/lib/utils/cn";
import type { AppMode } from "@/types";

interface ModeDialSwitcherProps {
  compact?: boolean;
  navigateOnSwitch?: boolean;
}

export function ModeDialSwitcher({
  compact = false,
  navigateOnSwitch = true,
}: ModeDialSwitcherProps) {
  const activeMode = useClickonStore((s) => s.activeMode);
  const setActiveMode = useClickonStore((s) => s.setActiveMode);
  const router = useRouter();
  const pathname = usePathname();

  const handleSelect = (mode: AppMode) => {
    setActiveMode(mode);
    if (navigateOnSwitch) {
      if (mode === "events" && pathname !== "/events") {
        router.push("/events");
      } else if (mode === "cinema" && pathname !== "/studio") {
        router.push("/studio");
      }
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Camera Mode Dial"
      className={cn(
        "relative inline-flex items-center rounded-full border border-hairline bg-surface/90 p-1",
        compact ? "gap-0.5" : "gap-1"
      )}
    >
      {(
        [
          { id: "events", label: "EVENTS", sub: "WEDDINGS" },
          { id: "cinema", label: "CINEMA & ART", sub: "STUDIO" },
        ] as const
      ).map((item) => {
        const isActive = activeMode === item.id;
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={isActive}
            type="button"
            onClick={() => handleSelect(item.id)}
            className={cn(
              "relative z-10 flex items-center gap-1.5 rounded-full font-mono transition-colors cursor-pointer",
              compact ? "px-2.5 py-1 text-[10px]" : "px-3.5 py-1.5 text-[11px]",
              isActive
                ? "text-canvas font-semibold"
                : "text-ink-secondary hover:text-ink-primary"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="mode-dial-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-accent"
              />
            )}
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                item.id === "cinema" && isActive
                  ? "bg-canvas"
                  : item.id === "cinema"
                  ? "bg-rec/80"
                  : isActive
                  ? "bg-canvas"
                  : "bg-accent/60"
              )}
            />
            <span className="tracking-wider">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
