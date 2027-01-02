import type { LucideIcon } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string | number;
  delta?: string;
  icon: LucideIcon;
}

export function KpiCard({ label, value, delta, icon: Icon }: KpiCardProps) {
  return (
    <div className="rounded-xl border border-warm-border bg-surface p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-ink-secondary">{label}</span>
        <Icon className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} />
      </div>
      <div className="mt-2.5 flex items-baseline justify-between gap-2">
        <span className="font-display text-2xl font-bold text-ink-primary">
          {value}
        </span>
        {delta && (
          <span className="rounded-md bg-trust-soft px-2 py-0.5 text-[11px] font-semibold text-trust">
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}
