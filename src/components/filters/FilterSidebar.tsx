import { SlidersHorizontal } from "lucide-react";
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
  return (
    <aside className="hidden lg:block w-72 shrink-0 border-r border-warm-border bg-surface/60 p-5">
      <div className="mb-5 flex items-center justify-between border-b border-warm-border pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-accent" />
          <span className="font-display text-sm font-bold text-ink-primary">
            {title}
          </span>
        </div>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-accent hover:underline cursor-pointer"
          >
            Reset All
          </button>
        )}
      </div>
      <div className="space-y-5">{children}</div>
    </aside>
  );
}
