"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  User,
  LogOut,
  CreditCard,
  LayoutDashboard,
  Search,
} from "lucide-react";
import { ModeDialSwitcher } from "@/components/viewfinder/ModeDialSwitcher";
import { useClickonStore } from "@/store/useClickonStore";
import { cn } from "@/lib/utils/cn";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const user = useClickonStore((s) => s.user);
  const signOut = useClickonStore((s) => s.signOut);
  const creditsRemaining = useClickonStore((s) => s.creditsRemaining);
  const subscriptionPlanId = useClickonStore((s) => s.subscriptionPlanId);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeUser = mounted ? user : null;
  const activePlanId = mounted ? subscriptionPlanId : null;
  const activeCredits = mounted ? creditsRemaining : 0;

  const dashboardHref =
    activeUser?.role === "creator"
      ? "/dashboard/creator"
      : activeUser?.role === "industry_client"
      ? "/dashboard/industry"
      : "/dashboard/event";

  const navLinks = activeUser
    ? [
        { href: "/events", label: "Events" },
        { href: "/studio", label: "Cinema & Art" },
        { href: "/pricing", label: "Pricing" },
        { href: "/support", label: "Support" },
      ]
    : [
        { href: "/pricing", label: "Pricing" },
        { href: "/support", label: "Support" },
      ];

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-300",
        scrolled
          ? "border-b border-hairline bg-canvas/90 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.5)]"
          : "border-b border-hairline/50 bg-canvas/65 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-ink-primary transition-colors shrink-0"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-accent-soft text-accent transition-transform duration-300 group-hover:rotate-45">
            <svg
              width="18"
              height="18"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="16" cy="16" r="13.5" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="16" cy="16" r="4.5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M16 2.5L19.8 12.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M27.7 9.25L18.2 13.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M27.7 22.75L18.2 18.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M16 29.5L12.2 19.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M4.3 22.75L13.8 18.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M4.3 9.25L13.8 13.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-display text-base font-bold tracking-[0.18em] text-ink-primary group-hover:text-accent transition-colors">
            CLICKON
          </span>
        </Link>

        {/* Center: Clean Links + Tactile Mode Dial */}
        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-surface text-ink-primary"
                      : "text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {activeUser && (
            <>
              <div className="h-4 w-px bg-hairline" />
              <ModeDialSwitcher />
            </>
          )}
        </div>

        {/* Right: Search + Auth */}
        <div className="hidden lg:flex items-center gap-2.5">
          {activeUser && (
            <Link
              href="/events"
              aria-label="Search talent"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface/70 text-ink-secondary hover:border-accent/50 hover:text-accent transition-colors"
            >
              <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          )}

          {activePlanId && (
            <Link
              href="/pricing"
              className="telemetry inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-[11px] text-accent"
            >
              <CreditCard className="h-3 w-3" strokeWidth={1.5} />
              <span>
                {activeCredits >= 999 ? "∞ CREDITS" : `${activeCredits} CREDITS`}
              </span>
            </Link>
          )}

          {activeUser ? (
            <div className="flex items-center gap-2">
              <Link
                href={dashboardHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-primary hover:border-accent/60 transition-colors"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                <span>{activeUser.name.split(" ")[0]}</span>
              </Link>
              <button
                type="button"
                onClick={signOut}
                title="Sign out"
                className="rounded-full border border-hairline p-1.5 text-ink-secondary hover:border-accent/60 hover:text-ink-primary cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/auth"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink-primary transition-colors"
              >
                Log In
              </Link>
              <Link
                href="/auth?mode=signup"
                className="rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-canvas shadow-[0_0_20px_rgba(212,160,74,0.25)] hover:bg-accent-hover transition-all"
              >
                Join Free
              </Link>
            </>
          )}
        </div>

        {/* Mobile Right */}
        <div className="flex lg:hidden items-center gap-2">
          {activeUser && <ModeDialSwitcher compact />}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-full border border-hairline bg-surface p-2 text-ink-primary cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-hairline bg-surface/95 backdrop-blur-xl px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {activeUser && (
              <>
                <Link
                  href="/events"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-hairline bg-canvas/70 px-3 py-2.5 text-xs font-medium text-ink-primary"
                >
                  Events Directory
                </Link>
                <Link
                  href="/studio"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-hairline bg-canvas/70 px-3 py-2.5 text-xs font-medium text-ink-primary"
                >
                  Cinema &amp; Art
                </Link>
              </>
            )}
            <Link
              href="/pricing"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-hairline bg-canvas/70 px-3 py-2.5 text-xs font-medium text-ink-primary"
            >
              Pricing Plans
            </Link>
            <Link
              href="/support"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-hairline bg-canvas/70 px-3 py-2.5 text-xs font-medium text-ink-primary"
            >
              Support &amp; FAQ
            </Link>
          </div>
          <div className="border-t border-hairline pt-3 flex items-center justify-between gap-2">
            {activeUser ? (
              <>
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-3 py-2 text-xs font-semibold text-canvas"
                >
                  <User className="h-3.5 w-3.5" />
                  Dashboard ({activeUser.name.split(" ")[0]})
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    setMobileOpen(false);
                  }}
                  className="rounded-full border border-hairline px-3 py-2 text-xs text-ink-secondary"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full border border-hairline py-2 text-center text-xs font-medium text-ink-primary"
                >
                  Log In
                </Link>
                <Link
                  href="/auth?mode=signup"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full bg-accent py-2 text-center text-xs font-semibold text-canvas"
                >
                  Join Free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
