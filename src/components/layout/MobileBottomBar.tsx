"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, Film, Heart, LayoutDashboard, CreditCard, HelpCircle } from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { cn } from "@/lib/utils/cn";

export function MobileBottomBar() {
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const user = useClickonStore((s) => s.user);
  const shortlistedIds = useClickonStore((s) => s.shortlistedIds);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (pathname.startsWith("/creator/")) return null;

  const activeUser = mounted ? user : null;

  const dashboardHref =
    activeUser?.role === "creator"
      ? "/dashboard/creator"
      : activeUser?.role === "industry_client"
      ? "/dashboard/industry"
      : "/dashboard/event";

  if (!activeUser) {
    return (
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-hairline optical-glass lg:hidden"
      >
        <div className="grid grid-cols-3 h-14">
          <Link
            href="/pricing"
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono",
              pathname.startsWith("/pricing") ? "text-accent" : "text-ink-secondary"
            )}
          >
            <CreditCard className="h-4 w-4" strokeWidth={1.5} />
            <span>PRICING</span>
          </Link>
          <Link
            href="/support"
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono",
              pathname.startsWith("/support") ? "text-accent" : "text-ink-secondary"
            )}
          >
            <HelpCircle className="h-4 w-4" strokeWidth={1.5} />
            <span>SUPPORT</span>
          </Link>
          <Link
            href="/auth"
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono",
              pathname.startsWith("/auth") ? "text-accent" : "text-ink-secondary"
            )}
          >
            <LayoutDashboard className="h-4 w-4" strokeWidth={1.5} />
            <span>SIGN IN</span>
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-hairline optical-glass lg:hidden"
    >
      <div className="grid grid-cols-4 h-14">
        <Link
          href="/events"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono",
            pathname.startsWith("/events") ? "text-accent" : "text-ink-secondary"
          )}
        >
          <Camera className="h-4 w-4" strokeWidth={1.5} />
          <span>EVENTS</span>
        </Link>
        <Link
          href="/studio"
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono",
            pathname.startsWith("/studio") ? "text-accent" : "text-ink-secondary"
          )}
        >
          <Film className="h-4 w-4" strokeWidth={1.5} />
          <span>STUDIO</span>
        </Link>
        <Link
          href="/dashboard/event"
          className={cn(
            "relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono",
            pathname === "/dashboard/event" ? "text-accent" : "text-ink-secondary"
          )}
        >
          <Heart className="h-4 w-4" strokeWidth={1.5} />
          <span>SAVED ({shortlistedIds.length})</span>
        </Link>
        <Link
          href={dashboardHref}
          className={cn(
            "flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono",
            pathname.startsWith("/dashboard") ? "text-accent" : "text-ink-secondary"
          )}
        >
          <LayoutDashboard className="h-4 w-4" strokeWidth={1.5} />
          <span>DASH</span>
        </Link>
      </div>
    </nav>
  );
}
