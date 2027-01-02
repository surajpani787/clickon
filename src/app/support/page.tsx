"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Send,
  Upload,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const FAQ_DATA = {
  event_clients: [
    {
      q: "Why are phone numbers and WhatsApp links blurred?",
      a: "To protect photographers from spam and ensure genuine inquiries, contact details stay hidden until you unlock them with an Event Pass.",
    },
    {
      q: "Does ShutterWork charge a booking commission?",
      a: "Never. ShutterWork charges 0% commission. Once you unlock a creator's WhatsApp or phone, you negotiate and book directly.",
    },
  ],
  industry_clients: [
    {
      q: "Can our team share Project Casting Boards?",
      a: "Yes. Pro Studio & Casting plans include up to 5 team seats and shareable board links.",
    },
    {
      q: "How do I find creators available urgently this week?",
      a: "Use the 'Available This Week' toggle in either directory to filter for creators open for last-minute bookings.",
    },
  ],
  creators: [
    {
      q: "Are my Wedding and Cinema portfolios kept separate?",
      a: "Yes. Your Wedding & Events work and Cinema & Passion work live in separate tabs so clients always see relevant work.",
    },
    {
      q: "How do I earn the Verified Real Camera badge?",
      a: "Upload a sample photo with intact camera EXIF metadata in your Creator Studio Verification tab.",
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
    const randomId = `SW-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(randomId);
    setSubject("");
    setDetails("");
    setFileName(null);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-warm-border pb-6">
        <div className="flex items-center gap-2 text-accent">
          <HelpCircle className="h-4 w-4" />
          <span className="text-xs font-bold uppercase tracking-wider">
            Help Center
          </span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-primary">
          Support &amp; Frequently Asked Questions
        </h1>
      </div>

      <div className="mt-8">
        <div className="flex flex-wrap gap-2 border-b border-warm-border pb-4">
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
                "rounded-xl border px-4 py-2 text-xs font-semibold cursor-pointer transition-colors",
                faqTab === t.id
                  ? "border-accent bg-accent text-surface"
                  : "border-warm-border bg-surface text-ink-secondary hover:text-ink-primary"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-2.5">
          {FAQ_DATA[faqTab].map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="card-elevated overflow-hidden rounded-xl"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-ink-primary cursor-pointer"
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
                  <div className="border-t border-warm-border bg-canvas/60 px-5 py-4 text-sm text-ink-secondary">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <section id="ticket" className="card-elevated mt-12 rounded-2xl p-6 sm:p-8">
        <span className="text-xs font-bold uppercase tracking-wider text-accent">
          Direct Support
        </span>
        <h2 className="mt-1 font-display text-2xl font-bold text-ink-primary">
          Raise a Support Ticket
        </h2>

        {ticketId ? (
          <div className="mt-6 rounded-xl border border-trust/30 bg-trust-soft p-5">
            <div className="flex items-center gap-2 text-trust">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-display text-base font-bold">
                Ticket Submitted
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-primary">
              Your reference ID is{" "}
              <span className="font-bold">{ticketId}</span>. We typically reply
              within 4 business hours.
            </p>
            <button
              type="button"
              onClick={() => setTicketId(null)}
              className="mt-4 rounded-xl border border-warm-border bg-surface px-4 py-2 text-xs font-semibold text-ink-primary cursor-pointer"
            >
              Submit Another Ticket
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitTicket} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2.5 text-xs text-ink-primary"
                >
                  <option>Contact Unlock / Credits</option>
                  <option>Verified Real Camera Badge</option>
                  <option>Billing &amp; Invoices</option>
                  <option>Report a Profile</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Subject
                </label>
                <input
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief summary of your question"
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2.5 text-xs text-ink-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-primary">
                Description
              </label>
              <textarea
                required
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Share any helpful details..."
                className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2.5 text-xs text-ink-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-primary">
                Attach Screenshot (Optional)
              </label>
              <label className="mt-1 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-warm-border bg-canvas px-4 py-4 text-xs text-ink-secondary hover:border-accent">
                <span className="flex items-center gap-2">
                  <Upload className="h-4 w-4 text-accent" />
                  <span>{fileName || "Upload PNG, JPG, or PDF"}</span>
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
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs font-semibold text-surface hover:bg-accent-hover cursor-pointer"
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
