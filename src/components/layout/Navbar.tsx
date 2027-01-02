"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronDown,
  CreditCard,
  HelpCircle,
  LogOut,
  MapPin,
  Menu,
  Settings,
  UserCircle,
  X,
} from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { cn } from "@/lib/utils/cn";

const QUICK_CITIES = [
  "Bhubaneswar, IN",
  "Mumbai, IN",
  "Delhi NCR, IN",
  "Bengaluru, IN",
  "Udaipur, IN",
  "Kochi, IN",
  "Dubai, AE",
  "London, UK",
];

function getInitials(name?: string, email?: string): string {
  if (name && name.trim()) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  }
  if (email) {
    return email.slice(0, 2).toUpperCase();
  }
  return "SW";
}

function getRoleBadge(role?: string): string {
  if (role === "creator") return "Creator";
  if (role === "industry_client") return "Hiring Partner";
  return "Event Client";
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const cityRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  const router = useRouter();
  const user = useClickonStore((s) => s.user);
  const signOut = useClickonStore((s) => s.signOut);
  const creditsRemaining = useClickonStore((s) => s.creditsRemaining);
  const subscriptionPlanId = useClickonStore((s) => s.subscriptionPlanId);
  const detectedCity = useClickonStore((s) => s.detectedCity);
  const setDetectedCity = useClickonStore((s) => s.setDetectedCity);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
      if (cityRef.current && !cityRef.current.contains(e.target as Node)) {
        setCityOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const activeUser = mounted ? user : null;
  const activePlanId = mounted ? subscriptionPlanId : null;
  const activeCredits = mounted ? creditsRemaining : 0;
  const activeCity = mounted ? detectedCity : "Bhubaneswar, IN";

  const homeHref = !activeUser
    ? "/"
    : activeUser.role === "creator"
    ? "/dashboard/creator"
    : activeUser.role === "industry_client"
    ? "/dashboard/industry"
    : "/dashboard/event";

  const navLinks = !activeUser
    ? [
        { href: "/events", label: "Find Photographers" },
        { href: "/studio", label: "Cinema & Commercial" },
        { href: "/#how-it-works", label: "How It Works" },
        { href: "/pricing", label: "Pricing" },
        { href: "/auth?mode=signup", label: "For Creators" },
      ]
    : activeUser.role === "creator"
    ? [
        { href: "/dashboard/creator", label: "Overview" },
        { href: "/dashboard/creator/portfolio", label: "Portfolio Studio" },
        { href: "/dashboard/creator/leads", label: "Lead Log" },
        { href: "/dashboard/creator/billing", label: "Verified Pro" },
      ]
    : activeUser.role === "industry_client"
    ? [
        { href: "/dashboard/industry", label: "Dashboard" },
        { href: "/studio", label: "Cinema & Commercial" },
        { href: "/pricing", label: "Plans & Pricing" },
      ]
    : [
        { href: "/dashboard/event", label: "Dashboard" },
        { href: "/events", label: "Find Photographers" },
        { href: "/pricing", label: "Plans & Pricing" },
      ];

  const handleSignOut = () => {
    setMenuOpen(false);
    setMobileOpen(false);
    signOut();
    router.replace("/");
  };

  const initials = getInitials(activeUser?.name, activeUser?.email);

  const planSummaryText =
    activeUser?.role === "creator"
      ? activePlanId === "verified-pro-creator"
        ? "Verified Pro Active"
        : "Free Creator Plan"
      : activePlanId
      ? `${activePlanId === "pro-studio-casting" ? "Pro Studio" : "Event Pass"} · ${
          activeCredits >= 999 ? "Unlimited" : `${activeCredits} unlocks left`
        }`
      : "Free Account · 0 unlocks";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 m-0 w-full border-b transition-all duration-200",
          scrolled
            ? "border-warm-border bg-surface/95 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
            : "border-warm-border bg-surface"
        )}
      >
        <div className="flex h-16 w-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Mobile & Tablet Left: Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-warm-border bg-surface text-ink-primary hover:border-accent cursor-pointer shrink-0"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>

          {/* Left: Logo + Auto-Detected Location Pill */}
          <div className="flex items-center gap-3">
            <Link
              href={homeHref}
              className="flex items-center gap-2.5 text-ink-primary hover:text-accent transition-colors shrink-0"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-warm-border bg-surface text-ink-primary">
                <Camera className="h-4 w-4" strokeWidth={1.75} />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-display text-base sm:text-lg font-bold tracking-[-0.02em]">
                ShutterWork
              </span>
            </Link>

            {/* Auto-Detected Location Pill */}
            <div className="relative hidden md:block" ref={cityRef}>
              <button
                type="button"
                onClick={() => setCityOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-warm-border bg-canvas px-3 py-1 text-xs font-medium text-ink-secondary hover:border-accent hover:text-ink-primary cursor-pointer transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-accent" />
                <span>{activeCity}</span>
                <span className="text-[11px] font-semibold text-accent">
                  · Change
                </span>
              </button>

              <AnimatePresence>
                {cityOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute left-0 mt-2 w-52 rounded-xl border border-warm-border bg-surface p-1.5 shadow-xl"
                  >
                    <div className="px-2.5 py-1.5 text-[11px] font-semibold text-ink-secondary">
                      Select your city
                    </div>
                    {QUICK_CITIES.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => {
                          setDetectedCity(city);
                          setCityOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs cursor-pointer",
                          activeCity === city
                            ? "bg-accent-soft font-semibold text-accent"
                            : "text-ink-primary hover:bg-stone/70"
                        )}
                      >
                        <span>{city}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Center: Role-Based Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const baseHref = link.href.split("#")[0];
              const active =
                link.href !== "/#how-it-works" &&
                (pathname === baseHref ||
                  (baseHref !== "/dashboard/creator" &&
                    pathname.startsWith(baseHref)));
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

          {/* Right: Credits Pill + Google-Style User Avatar Menu or Auth */}
          <div className="flex items-center gap-2.5 shrink-0">
            {activeUser && activeUser.role === "event_client" && (
              <Link
                href="/pricing"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-trust/30 bg-trust-soft px-3 py-1 text-xs font-semibold text-trust"
              >
                <CreditCard className="h-3.5 w-3.5" />
                <span>
                  {activePlanId
                    ? activeCredits >= 999
                      ? "Unlimited"
                      : `${activeCredits} Credits Left`
                    : "0 Credits"}
                </span>
              </Link>
            )}

            {activeUser ? (
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-expanded={menuOpen}
                  aria-label="Open profile menu"
                  className="flex items-center gap-2 rounded-full border border-warm-border bg-canvas p-1 pr-2.5 text-sm font-medium text-ink-primary hover:border-accent transition-colors cursor-pointer"
                >
                  {activeUser.avatarUrl ? (
                    <img
                      src={activeUser.avatarUrl}
                      alt={activeUser.name}
                      className="h-7 w-7 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink-primary text-xs font-bold text-surface">
                      {initials}
                    </span>
                  )}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-ink-secondary transition-transform",
                      menuOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-72 rounded-2xl border border-warm-border bg-surface p-2 shadow-xl"
                    >
                      {/* Profile Header */}
                      <div className="flex items-center gap-3 border-b border-warm-border px-3 py-3">
                        {activeUser.avatarUrl ? (
                          <img
                            src={activeUser.avatarUrl}
                            alt={activeUser.name}
                            className="h-10 w-10 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-primary text-sm font-bold text-surface shrink-0">
                            {initials}
                          </span>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-sm font-bold text-ink-primary">
                              {activeUser.name}
                            </span>
                            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-bold text-accent shrink-0">
                              {getRoleBadge(activeUser.role)}
                            </span>
                          </div>
                          <div className="truncate text-xs text-ink-secondary">
                            {activeUser.email}
                          </div>
                        </div>
                      </div>

                      {/* Plan & Credits Summary */}
                      <div className="mx-2 my-2 rounded-xl bg-canvas px-3 py-2 text-xs font-semibold text-trust">
                        {planSummaryText}
                      </div>

                      {/* Menu Items */}
                      <div className="space-y-0.5 py-1">
                        <Link
                          href="/profile"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-ink-primary hover:bg-stone/70"
                        >
                          <UserCircle className="h-4 w-4 text-accent" />
                          <span>My Profile</span>
                        </Link>
                        <Link
                          href="/pricing"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-ink-primary hover:bg-stone/70"
                        >
                          <CreditCard className="h-4 w-4 text-accent" />
                          <span>Billing &amp; Plan</span>
                        </Link>
                        <Link
                          href="/profile#settings"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-ink-primary hover:bg-stone/70"
                        >
                          <Settings className="h-4 w-4 text-accent" />
                          <span>Account Settings</span>
                        </Link>
                        <Link
                          href="/support"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-ink-primary hover:bg-stone/70"
                        >
                          <HelpCircle className="h-4 w-4 text-accent" />
                          <span>Help &amp; Support</span>
                        </Link>
                      </div>

                      <div className="border-t border-warm-border pt-1 mt-1">
                        <button
                          type="button"
                          onClick={handleSignOut}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-ink-primary hover:bg-stone cursor-pointer"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>

                      <div className="border-t border-warm-border mt-1 px-3 pt-2 pb-1 text-[10px] text-ink-muted flex items-center justify-center gap-1.5">
                        <Link
                          href="/support"
                          onClick={() => setMenuOpen(false)}
                          className="hover:text-ink-primary"
                        >
                          Help Center
                        </Link>
                        <span>·</span>
                        <Link
                          href="/support"
                          onClick={() => setMenuOpen(false)}
                          className="hover:text-ink-primary"
                        >
                          Privacy
                        </Link>
                        <span>·</span>
                        <Link
                          href="/support"
                          onClick={() => setMenuOpen(false)}
                          className="hover:text-ink-primary"
                        >
                          Terms
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
                    href={homeHref}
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

                {/* Mobile Location Switcher */}
                <div className="mt-3 flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs">
                  <span className="flex items-center gap-1.5 font-medium text-ink-primary">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    {activeCity}
                  </span>
                  <select
                    aria-label="Change city"
                    value={activeCity}
                    onChange={(e) => setDetectedCity(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-accent focus:outline-none"
                  >
                    {QUICK_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <nav className="mt-4 flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const baseHref = link.href.split("#")[0];
                    const active =
                      link.href !== "/#how-it-works" &&
                      pathname === baseHref;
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
                  {activeUser && (
                    <Link
                      href="/profile"
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-4 py-3 text-base font-medium text-ink-primary hover:bg-stone"
                    >
                      My Profile
                    </Link>
                  )}
                  <Link
                    href="/support"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-base font-medium text-ink-primary hover:bg-stone"
                  >
                    Help &amp; Support
                  </Link>
                </nav>
              </div>

              <div className="border-t border-warm-border pt-4 space-y-2.5">
                {activeUser ? (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="w-full rounded-xl border border-warm-border bg-stone py-2.5 text-sm font-semibold text-ink-primary"
                  >
                    Sign Out
                  </button>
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
