"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Award,
  Camera,
  Eye,
  Layers,
  Lock,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

const NAV_ITEMS = [
  { href: "/dashboard/creator", label: "Overview", icon: Activity },
  {
    href: "/dashboard/creator/portfolio",
    label: "Dual Portfolio Studio",
    icon: Layers,
  },
  {
    href: "/dashboard/creator/gear",
    label: "Gear Kit & Profile",
    icon: Wrench,
  },
  {
    href: "/dashboard/creator/privacy",
    label: "Contact & Privacy",
    icon: Lock,
  },
  { href: "/dashboard/creator/leads", label: "Lead Log", icon: Eye },
  {
    href: "/dashboard/creator/billing",
    label: "Verified Pro & Boosts",
    icon: Award,
  },
];

export default function CreatorDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="mx-auto flex max-w-7xl flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
      {/* Persistent Creator Studio Sidebar */}
      <aside className="border-b border-hairline bg-surface/50 lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
        <div className="flex items-center gap-2 border-b border-hairline px-5 py-4">
          <Camera className="h-4 w-4 text-accent" strokeWidth={1.5} />
          <span className="telemetry text-[11px] uppercase text-ink-primary">
            CREATOR STUDIO
          </span>
        </div>

        <nav className="flex overflow-x-auto lg:flex-col p-2 gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 whitespace-nowrap px-3 py-2.5 text-xs font-medium transition-colors",
                  active
                    ? "bg-accent-soft text-accent border border-accent/40"
                    : "text-ink-secondary hover:bg-surface hover:text-ink-primary border border-transparent"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
    </div>
  );
}
