"use client";

import Link from "next/link";
import { Camera } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-warm-border bg-stone">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-lg font-bold text-ink-primary"
            >
              <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-warm-border bg-surface text-ink-primary">
                <Camera className="h-4 w-4" />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>ShutterWork</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              The museum-grade marketplace connecting clients and brands directly
              with verified photographers and filmmakers—with 0% booking
              commission.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-ink-primary">
              Find Talent
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link href="/events" className="hover:text-accent transition-colors">
                  Wedding &amp; Event Photographers
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-accent transition-colors">
                  Cinema, Fashion &amp; Commercial
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-accent transition-colors">
                  Event Pass &amp; Studio Plans
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-ink-primary">
              For Creators
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link
                  href="/auth?mode=signup"
                  className="hover:text-accent transition-colors"
                >
                  Create Free Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/creator"
                  className="hover:text-accent transition-colors"
                >
                  Creator Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/creator/billing"
                  className="hover:text-accent transition-colors"
                >
                  Verified Real Camera Badge
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-ink-primary">
              Support &amp; Trust
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link href="/support" className="hover:text-accent transition-colors">
                  Help Center &amp; FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/support#ticket"
                  className="hover:text-accent transition-colors"
                >
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-accent transition-colors">
                  How Zero Commission Works
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-warm-border pt-6 sm:flex-row sm:items-center text-xs text-ink-secondary">
          <p>© 2027 ShutterWork. Direct WhatsApp &amp; Phone Access · 0% Commission.</p>
          <p>Archival Museum Light · Real Camera Verified</p>
        </div>
      </div>
    </footer>
  );
}
