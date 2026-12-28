import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface/60 pb-20 lg:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-bold tracking-[0.14em] text-ink-primary">
                CLICKON
              </span>
              <span className="telemetry border border-hairline px-1.5 py-0.5 text-[9px] text-accent">
                0% FEE
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
              Precision optical marketplace connecting clients and studios directly
              with verified photographers, cinematographers, and visual storytellers.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="telemetry text-[11px] uppercase text-ink-primary">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-ink-secondary">
              <li>
                <Link href="/events" className="hover:text-accent transition-colors">
                  Events &amp; Weddings
                </Link>
              </li>
              <li>
                <Link href="/studio" className="hover:text-accent transition-colors">
                  Cinema, Fashion &amp; Art
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-accent transition-colors">
                  Unlock Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* For Creators */}
          <div>
            <h3 className="telemetry text-[11px] uppercase text-ink-primary">
              For Creators
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-ink-secondary">
              <li>
                <Link href="/auth?mode=signup" className="hover:text-accent transition-colors">
                  Build Dual Portfolio
                </Link>
              </li>
              <li>
                <Link href="/dashboard/creator" className="hover:text-accent transition-colors">
                  Creator Studio
                </Link>
              </li>
              <li>
                <Link href="/dashboard/creator/billing" className="hover:text-accent transition-colors">
                  Verified Pro &amp; Boosts
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="telemetry text-[11px] uppercase text-ink-primary">
              Company
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-ink-secondary">
              <li>
                <Link href="/#how-it-works" className="hover:text-accent transition-colors">
                  About CLICKON
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-accent transition-colors">
                  Sponsorships &amp; Brand Partners
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-accent transition-colors">
                  Careers &amp; Press
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="telemetry text-[11px] uppercase text-ink-primary">
              Support
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-ink-secondary">
              <li>
                <Link href="/support" className="hover:text-accent transition-colors">
                  Help Center &amp; FAQs
                </Link>
              </li>
              <li>
                <Link href="/support#ticket" className="hover:text-accent transition-colors">
                  Raise a Ticket
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-accent transition-colors">
                  Trust, Safety &amp; Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <p className="telemetry text-[10px] text-ink-secondary">
            © 2026 CLICKON VISUAL MARKETPLACE · DIRECT WHATSAPP &amp; PHONE ACCESS · ZERO ESCROW
          </p>
          <p className="telemetry text-[10px] text-ink-secondary">
            35MM ANALOG CALIBRATED UI
          </p>
        </div>
      </div>
    </footer>
  );
}
