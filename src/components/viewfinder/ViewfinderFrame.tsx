import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

interface ViewfinderFrameProps {
  children: ReactNode;
  className?: string;
  frameLabel?: string;
  showBracketsOnHover?: boolean;
  alwaysShowBrackets?: boolean;
  recIndicator?: boolean;
}

export function ViewfinderFrame({
  children,
  className,
  frameLabel,
  showBracketsOnHover = true,
  alwaysShowBrackets = false,
  recIndicator = false,
}: ViewfinderFrameProps) {
  const bracketVisibility = alwaysShowBrackets
    ? "opacity-100"
    : showBracketsOnHover
    ? "opacity-0 group-hover:opacity-100"
    : "opacity-0";

  return (
    <div
      className={cn(
        "group relative border border-hairline bg-surface transition-colors duration-200 hover:border-accent/50",
        className
      )}
    >
      {/* Top-left autofocus bracket */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-2 left-2 z-20 h-3 w-3 border-t border-l border-accent transition-opacity duration-200",
          bracketVisibility
        )}
      />
      {/* Top-right autofocus bracket */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-2 right-2 z-20 h-3 w-3 border-t border-r border-accent transition-opacity duration-200",
          bracketVisibility
        )}
      />
      {/* Bottom-left autofocus bracket */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-2 left-2 z-20 h-3 w-3 border-b border-l border-accent transition-opacity duration-200",
          bracketVisibility
        )}
      />
      {/* Bottom-right autofocus bracket */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-2 right-2 z-20 h-3 w-3 border-b border-r border-accent transition-opacity duration-200",
          bracketVisibility
        )}
      />

      {(frameLabel || recIndicator) && (
        <div className="pointer-events-none absolute top-3 left-3 right-3 z-20 flex items-center justify-between">
          {frameLabel ? (
            <span className="telemetry rounded-sm bg-canvas/80 px-2 py-0.5 text-[10px] text-ink-primary backdrop-blur-sm border border-hairline">
              {frameLabel}
            </span>
          ) : (
            <span />
          )}
          {recIndicator && (
            <span className="telemetry inline-flex items-center gap-1.5 rounded-sm bg-canvas/85 px-2 py-0.5 text-[10px] text-ink-primary border border-hairline">
              <span className="h-1.5 w-1.5 rounded-full bg-rec animate-pulse" />
              REC
            </span>
          )}
        </div>
      )}

      {children}
    </div>
  );
}
