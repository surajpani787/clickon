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
  UserCircle,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

const NAV_ITEMS = [
  { href: "/dashboard/creator", label: "Overview", icon: Activity },
  {
    href: "/dashboard/creator/portfolio",
    label: "Portfolio Studio",
    icon: Layers,
  },
  {
    href: "/dashboard/creator/gear",
    label: "Specialties, Gear & Speed",
    icon: Wrench,
  },
  {
    href: "/dashboard/creator/privacy",
    label: "Contact Privacy",
    icon: Lock,
  },
  { href: "/dashboard/creator/leads", label: "Lead Log", icon: Eye },
  {
    href: "/dashboard/creator/billing",
    label: "Verified Pro & Boosts",
    icon: Award,
  },
  { href: "/profile", label: "My Profile", icon: UserCircle },
];

export default function CreatorDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex flex-1 min-h-0 flex-col md:flex-row overflow-hidden">
      {/* Mobile Horizontal Sub-Nav */}
      <div className="flex md:hidden overflow-x-auto border-b border-warm-border bg-surface px-3 py-2 gap-1 shrink-0">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs transition-colors",
                active
                  ? "bg-accent-soft text-accent font-semibold"
                  : "text-ink-secondary font-medium"
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Desktop Flush Left Sidebar (Fixed, Independent Scroll) */}
      <aside className="hidden md:flex md:flex-col w-64 shrink-0 h-full overflow-y-auto border-r border-warm-border bg-surface justify-between">
        <div>
          <div className="flex items-center gap-2.5 border-b border-warm-border px-5 py-4">
            <Camera className="h-4 w-4 text-accent" />
            <span className="font-display text-sm font-bold text-ink-primary">
              Creator Studio
            </span>
          </div>

          <nav className="flex flex-col p-3 gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm transition-colors",
                    active
                      ? "bg-accent-soft text-accent font-semibold"
                      : "text-ink-secondary font-medium hover:bg-stone/60 hover:text-ink-primary"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Subtle Legal / Help Links pinned at bottom of sidebar */}
        <div className="border-t border-warm-border px-5 py-3 text-[11px] text-ink-muted">
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/support" className="hover:text-ink-primary">
              Help Center
            </Link>
            <span>·</span>
            <Link href="/support" className="hover:text-ink-primary">
              Privacy
            </Link>
            <span>·</span>
            <Link href="/support" className="hover:text-ink-primary">
              Terms
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area (Independent Scroll, Zero Footer, pb-12) */}
      <div className="flex-1 h-full min-w-0 overflow-y-auto bg-canvas p-6 lg:p-8 pb-12">
        <div className="mx-auto max-w-5xl pb-8">{children}</div>
      </div>
    </div>
  );
}
