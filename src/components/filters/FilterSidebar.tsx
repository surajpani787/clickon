import { SlidersHorizontal } from "lucide-react";
import type { ReactNode } from "react";

interface FilterSidebarProps {
  title?: string;
  onReset?: () => void;
  children: ReactNode;
}

export function FilterSidebar({
  title = "Optical Filters",
  onReset,
  children,
}: FilterSidebarProps) {
  return (
    <aside className="hidden lg:block w-72 shrink-0 border-r border-hairline bg-surface/40 p-5">
      <div className="mb-5 flex items-center justify-between border-b border-hairline pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-accent" strokeWidth={1.5} />
          <span className="telemetry text-[11px] uppercase text-ink-primary">
            {title}
          </span>
        </div>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="telemetry text-[10px] text-accent hover:underline cursor-pointer"
          >
            RESET
          </button>
        )}
      </div>
      <div className="space-y-5">{children}</div>
    </aside>
  );
}
