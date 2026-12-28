import type { LucideIcon } from "lucide-react";

interface KpiCardProps {
  label: string;
  value: string | number;
  delta?: string;
  icon: LucideIcon;
}

export function KpiCard({ label, value, delta, icon: Icon }: KpiCardProps) {
  return (
    <div className="border border-hairline bg-surface p-4">
      <div className="flex items-center justify-between">
        <span className="telemetry text-[10px] uppercase text-ink-secondary">
          {label}
        </span>
        <Icon className="h-4 w-4 text-accent" strokeWidth={1.5} />
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="telemetry text-2xl font-bold text-ink-primary">
          {value}
        </span>
        {delta && (
          <span className="telemetry text-[10px] text-emerald-400">
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}
