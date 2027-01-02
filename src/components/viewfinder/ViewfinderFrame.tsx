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
}: ViewfinderFrameProps) {
  return (
    <div
      className={cn(
        "group relative rounded-2xl border border-warm-border bg-surface shadow-[0_4px_20px_rgba(20,20,19,0.05)] transition-all duration-200 hover:border-accent/50 hover:shadow-[0_10px_30px_rgba(20,20,19,0.08)]",
        className
      )}
    >
      {children}
    </div>
  );
}
