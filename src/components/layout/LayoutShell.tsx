"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SubscriptionGateModal } from "@/components/viewfinder/SubscriptionGateModal";
import { useClickonStore } from "@/store/useClickonStore";
import type { ReactNode } from "react";

export function LayoutShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const user = useClickonStore((s) => s.user);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLoggedIn = mounted && Boolean(user);

  const isAppShell =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/profile") ||
    (isLoggedIn && pathname.startsWith("/pricing"));

  const showFooter =
    pathname === "/" ||
    (!isLoggedIn && pathname.startsWith("/pricing")) ||
    pathname.startsWith("/support") ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/onboarding") ||
    pathname.startsWith("/creator");

  if (isAppShell) {
    return (
      <div className="flex h-screen flex-col overflow-hidden bg-canvas text-ink-primary">
        <Navbar />
        <main className="flex flex-1 min-h-0 flex-col overflow-hidden pt-16">
          {pathname.startsWith("/dashboard/creator") ? (
            children
          ) : (
            <div className="flex-1 h-full overflow-y-auto pb-12">
              {children}
            </div>
          )}
        </main>
        <SubscriptionGateModal />
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-col bg-canvas text-ink-primary">
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      {showFooter && <Footer />}
      <SubscriptionGateModal />
    </div>
  );
}
