"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Upload,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const FAQ_DATA = {
  event_clients: [
    {
      q: "Why are phone numbers and WhatsApp links blurred?",
      a: "To protect creators from spam and ensure genuine inquiries, contact details remain masked behind our optical privacy gate until you unlock them with an Event Pass or Planner subscription.",
    },
    {
      q: "Does CLICKON charge a booking commission or hold escrow?",
      a: "Never. CLICKON charges 0% commission. Once you unlock a creator's WhatsApp or phone, you negotiate dates, deliverables, and payments directly with them.",
    },
    {
      q: "Do unlocked contacts expire after my 30-day Event Pass ends?",
      a: "No. Any creator contact you unlock remains permanently visible in your Event Dashboard's Unlocked Contacts History.",
    },
  ],
  industry_clients: [
    {
      q: "Can our production team share Casting Boards?",
      a: "Yes. Industry Studio plans include up to 5 team seats and shareable Casting Board links so directors, producers, and brand managers can review shortlisted DoPs together.",
    },
    {
      q: "How do I filter for creators who own ARRI/RED rigs or a studio?",
      a: "Use the Cinema, Fashion & Art directory (/studio) and toggle 'Crew & Lighting Rig' or 'Own Studio' in the precision filter rail.",
    },
  ],
  creators: [
    {
      q: "Can I keep my wedding portfolio separate from my commercial/cinema work?",
      a: "Yes. CLICKON enforces strict dual-portfolio isolation. Your Events track and Passion & Cinema track have separate tabs, cover stories, and discovery directories.",
    },
    {
      q: "How do I get the Verified Pro badge?",
      a: "From your Creator Studio Billing page, submit your government ID or studio registration along with two published portfolio links for verification.",
    },
  ],
};

export default function SupportPage() {
  const [faqTab, setFaqTab] = useState<keyof typeof FAQ_DATA>("event_clients");
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [category, setCategory] = useState("Contact Unlock / Credits");
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = `CLK-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(randomId);
    setSubject("");
    setDetails("");
    setFileName(null);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-hairline pb-6">
        <div className="flex items-center gap-2 text-accent">
          <HelpCircle className="h-4 w-4" strokeWidth={1.5} />
          <span className="telemetry text-[11px] uppercase">
            HELP CENTER &amp; CONCIERGE
          </span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-primary">
          Support &amp; Frequently Asked Questions
        </h1>
      </div>

      {/* Role-based FAQ Tabs */}
      <div className="mt-8">
        <div className="flex flex-wrap gap-2 border-b border-hairline pb-4">
          {(
            [
              { id: "event_clients", label: "Event Clients" },
              { id: "industry_clients", label: "Industry Clients" },
              { id: "creators", label: "Creators" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setFaqTab(t.id);
                setOpenIdx(0);
              }}
              className={cn(
                "border px-4 py-2 text-xs font-medium cursor-pointer transition-colors",
                faqTab === t.id
                  ? "border-accent bg-accent text-canvas font-semibold"
                  : "border-hairline bg-surface text-ink-secondary hover:text-ink-primary"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-2">
          {FAQ_DATA[faqTab].map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="border border-hairline bg-surface">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-ink-primary cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-accent transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-hairline bg-canvas/50 px-5 py-4 text-xs leading-relaxed text-ink-secondary">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Raise a Ticket Form */}
      <section
        id="ticket"
        className="mt-12 border border-hairline bg-surface p-6 sm:p-8"
      >
        <span className="telemetry text-[11px] uppercase text-accent">
          DIRECT SUPPORT DESK
        </span>
        <h2 className="mt-1 font-display text-2xl font-bold text-ink-primary">
          Raise a Support Ticket
        </h2>

        {ticketId ? (
          <div className="mt-6 border border-emerald-500/40 bg-emerald-500/10 p-5">
            <div className="flex items-center gap-2 text-emerald-400">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-display text-base font-semibold">
                Ticket Logged Successfully
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-secondary">
              Your reference ID is{" "}
              <span className="telemetry font-semibold text-ink-primary">
                {ticketId}
              </span>
              . Our team typically responds within 4 business hours.
            </p>
            <button
              type="button"
              onClick={() => setTicketId(null)}
              className="mt-4 border border-hairline bg-canvas px-4 py-2 text-xs text-ink-primary hover:border-accent cursor-pointer"
            >
              Submit Another Ticket
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitTicket} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                  CATEGORY
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                >
                  <option>Contact Unlock / Credits</option>
                  <option>Verified Pro Verification</option>
                  <option>Billing &amp; Invoices</option>
                  <option>Report a Profile / Trust &amp; Safety</option>
                  <option>Sponsorships &amp; Brand Partners</option>
                </select>
              </div>
              <div>
                <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                  SUBJECT
                </label>
                <input
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief summary of your issue"
                  className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                DESCRIPTION
              </label>
              <textarea
                required
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Include creator slug, city, or payment reference if applicable..."
                className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                ATTACH SCREENSHOT (OPTIONAL)
              </label>
              <label className="mt-1 flex cursor-pointer items-center justify-between border border-dashed border-hairline bg-canvas/60 px-4 py-4 text-xs text-ink-secondary hover:border-accent">
                <span className="flex items-center gap-2">
                  <Upload className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <span>
                    {fileName || "Click to upload PNG, JPG, or PDF (max 10MB)"}
                  </span>
                </span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) =>
                    setFileName(e.target.files?.[0]?.name || null)
                  }
                />
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas hover:bg-accent-hover cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Submit Support Ticket</span>
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
