"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Aperture, ArrowRight, Lock } from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import type { ReactNode } from "react";

interface AuthGateProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export function AuthGate({
  children,
  title = "Member Access Required",
  subtitle = "Sign in or create a free CLICKON account to browse creator profiles, Events galleries, and Cinema & Art reels.",
}: AuthGateProps) {
  const [mounted, setMounted] = useState(false);
  const user = useClickonStore((s) => s.user);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 telemetry text-xs text-ink-secondary">
        VERIFYING SESSION...
      </div>
    );
  }

  if (!user) {
    const redirectParam = encodeURIComponent(pathname || "/events");
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16">
        <div className="w-full rounded-xl border border-hairline bg-surface/90 p-8 text-center backdrop-blur-xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-accent-soft text-accent">
            <Lock className="h-5 w-5" strokeWidth={1.5} />
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-accent">
            <Aperture className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="telemetry text-[10px] uppercase">
              PRIVATE OPTICAL DIRECTORY
            </span>
          </div>

          <h1 className="mt-2 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
            {title}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-ink-secondary sm:text-sm">
            {subtitle}
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={`/auth?redirect=${redirectParam}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-wider text-canvas hover:bg-accent-hover transition-colors"
            >
              <span>Log In to View</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`/auth?mode=signup&redirect=${redirectParam}`}
              className="inline-flex items-center justify-center rounded-full border border-hairline bg-canvas px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ink-primary hover:border-accent hover:text-accent transition-colors"
            >
              Join Free
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
