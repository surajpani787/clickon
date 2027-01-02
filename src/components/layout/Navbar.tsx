"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from "lucide-react";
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
    const onScroll = () => setScrolled(window.scrollY > 10);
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

  const navLinks = [
    { href: "/events", label: "Find Photographers" },
    { href: "/studio", label: "Cinema & Commercial" },
    { href: "/#how-it-works", label: "How It Works" },
    { href: "/pricing", label: "Pricing" },
    { href: "/dashboard/creator", label: "For Creators" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-40 border-b transition-all duration-200",
          scrolled
            ? "border-warm-border bg-surface/95 backdrop-blur-md shadow-[0_4px_20px_rgba(20,20,19,0.06)]"
            : "border-warm-border/80 bg-canvas/90 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Mobile & Tablet Left: Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-warm-border bg-surface text-ink-primary hover:border-accent cursor-pointer shrink-0"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>

          {/* Logo (Center on Mobile/Tablet, Left on Desktop) */}
          <Link
            href="/"
            className="flex items-center gap-2 text-ink-primary hover:text-accent transition-colors shrink-0"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-surface">
              <Camera className="h-4 w-4" strokeWidth={2} />
            </span>
            <span className="font-display text-base sm:text-lg font-bold tracking-tight">
              ShutterWork
            </span>
          </Link>

          {/* Desktop Center Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const active =
                link.href !== "/#how-it-works" && pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap",
                    active
                      ? "bg-accent-soft text-accent font-semibold"
                      : "text-ink-secondary hover:bg-stone/70 hover:text-ink-primary"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Auth / Credits */}
          <div className="flex items-center gap-2.5 shrink-0">
            {activePlanId && (
              <Link
                href="/pricing"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-trust/30 bg-trust-soft px-3 py-1 text-xs font-semibold text-trust"
              >
                <CreditCard className="h-3.5 w-3.5" />
                <span>
                  {activeCredits >= 999
                    ? "Unlimited Unlocks"
                    : `${activeCredits} Unlocks Left`}
                </span>
              </Link>
            )}

            {activeUser ? (
              <div className="flex items-center gap-2">
                <Link
                  href={dashboardHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-warm-border bg-surface px-3 py-1.5 text-xs sm:text-sm font-medium text-ink-primary hover:border-accent transition-colors"
                >
                  <LayoutDashboard className="h-4 w-4 text-accent" />
                  <span>{activeUser.name.split(" ")[0]}</span>
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  title="Log out"
                  className="hidden sm:inline-flex rounded-lg border border-warm-border bg-surface p-2 text-ink-secondary hover:border-accent hover:text-ink-primary cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/auth"
                  className="rounded-lg px-3 py-1.5 text-sm font-medium text-ink-primary hover:text-accent transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/auth?mode=signup"
                  className="hidden lg:inline-flex rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-surface shadow-sm hover:bg-accent-hover transition-colors"
                >
                  Join Free
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Left-to-Right Slide-In Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-ink-primary/35 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="fixed top-0 bottom-0 left-0 z-10 flex w-[82%] max-w-xs flex-col justify-between border-r border-warm-border bg-surface p-5 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-warm-border pb-4">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 font-display text-lg font-bold text-ink-primary"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-surface">
                      <Camera className="h-4 w-4" />
                    </span>
                    <span>ShutterWork</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="rounded-lg border border-warm-border p-1.5 text-ink-secondary hover:text-ink-primary cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col gap-1.5">
                  {navLinks.map((link) => {
                    const active =
                      link.href !== "/#how-it-works" &&
                      pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          active
                            ? "bg-accent-soft text-accent font-semibold"
                            : "text-ink-primary hover:bg-stone"
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                  <Link
                    href="/support"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-base font-medium text-ink-primary hover:bg-stone"
                  >
                    Help &amp; Support
                  </Link>
                </nav>
              </div>

              {/* Pinned Bottom Auth Actions */}
              <div className="border-t border-warm-border pt-4 space-y-2.5">
                {activeUser ? (
                  <>
                    <Link
                      href={dashboardHref}
                      onClick={() => setMobileOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-surface"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Go to Dashboard</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        setMobileOpen(false);
                      }}
                      className="w-full rounded-xl border border-warm-border py-2.5 text-sm font-medium text-ink-secondary"
                    >
                      Log Out
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href="/auth"
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl border border-warm-border py-3 text-center text-sm font-semibold text-ink-primary"
                    >
                      Log In
                    </Link>
                    <Link
                      href="/auth?mode=signup"
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl bg-accent py-3 text-center text-sm font-semibold text-surface"
                    >
                      Join Free
                    </Link>
                  </div>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
