"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

interface FilterSidebarProps {
  title?: string;
  onReset?: () => void;
  children: ReactNode;
}

export function FilterSidebar({
  title = "Filters",
  onReset,
  children,
}: FilterSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="relative hidden lg:flex shrink-0">
      {/* Collapsible Fixed-Height Sidebar (Independent Scroll) */}
      <aside
        className={cn(
          "h-full overflow-y-auto bg-surface transition-all duration-300 ease-in-out",
          collapsed
            ? "w-0 overflow-hidden border-r-0 p-0 opacity-0"
            : "w-72 border-r border-warm-border p-5 opacity-100"
        )}
      >
        <div className="mb-5 flex items-center justify-between border-b border-warm-border pb-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-accent" />
            <span className="font-display text-sm font-bold text-ink-primary whitespace-nowrap">
              {title}
            </span>
          </div>
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="text-xs font-semibold text-ink-secondary hover:text-ink-primary hover:underline cursor-pointer whitespace-nowrap"
            >
              Reset All
            </button>
          )}
        </div>
        <div className="space-y-5 pb-6">{children}</div>
      </aside>

      {/* Canva-style Open / Hide Arrow Handle */}
      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        aria-label={collapsed ? "Show filters" : "Hide filters"}
        title={collapsed ? "Show filters" : "Hide filters"}
        className={cn(
          "absolute top-1/2 -translate-y-1/2 z-20 flex h-12 w-5 items-center justify-center border border-warm-border bg-surface text-ink-primary shadow-sm transition-all hover:bg-stone cursor-pointer",
          collapsed
            ? "left-0 rounded-r-lg border-l-0"
            : "-right-5 rounded-r-lg border-l-0"
        )}
      >
        {collapsed ? (
          <ChevronRight className="h-3.5 w-3.5" />
        ) : (
          <ChevronLeft className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
