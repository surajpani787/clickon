"use client";

import { useState } from "react";
import { Check, Eye, EyeOff, Lock, Save } from "lucide-react";
import { maskEmail, maskHandle, maskPhone } from "@/lib/utils/formatters";
import { cn } from "@/lib/utils/cn";

export default function CreatorPrivacyPage() {
  const [whatsapp, setWhatsapp] = useState("+91 98204 71290");
  const [phone, setPhone] = useState("+91 98204 71290");
  const [email, setEmail] = useState("booking@senvision.in");
  const [website, setWebsite] = useState("https://senvision.in");
  const [instagram, setInstagram] = useState("@senvision.atelier");
  const [previewLocked, setPreviewLocked] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-warm-border pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 text-accent">
            <Lock className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Anti-Spam Protection
            </span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
            Contact Privacy Preview
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Your phone, WhatsApp, and email stay hidden until a client unlocks
            your contact.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPreviewLocked((v) => !v)}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold cursor-pointer transition-colors",
            previewLocked
              ? "border-accent bg-accent-soft text-accent"
              : "border-warm-border bg-surface text-ink-primary"
          )}
        >
          {previewLocked ? (
            <>
              <EyeOff className="h-3.5 w-3.5" />
              <span>Preview: Locked Visitor</span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" />
              <span>Preview: Unlocked Client</span>
            </>
          )}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-elevated space-y-4 rounded-2xl p-5">
          <h2 className="font-display text-base font-bold text-ink-primary">
            Direct Contact Channels
          </h2>
          {[
            { label: "WhatsApp Number", val: whatsapp, set: setWhatsapp },
            { label: "Direct Phone", val: phone, set: setPhone },
            { label: "Studio Email", val: email, set: setEmail },
            { label: "Website URL", val: website, set: setWebsite },
            { label: "Instagram Handle", val: instagram, set: setInstagram },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-xs font-semibold text-ink-secondary">
                {f.label}
              </label>
              <input
                value={f.val}
                onChange={(e) => f.set(e.target.value)}
                className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
              />
            </div>
          ))}

          <button
            type="button"
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 1800);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-surface hover:bg-accent-hover cursor-pointer"
          >
            {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            <span>{saved ? "Saved" : "Update Contact Details"}</span>
          </button>
        </div>

        <div className="card-elevated rounded-2xl p-5">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Live Profile Preview
          </span>
          <h2 className="mt-1 font-display text-base font-bold text-ink-primary">
            {previewLocked
              ? "What Unsubscribed Visitors See"
              : "What Unlocked Clients See"}
          </h2>

          <div className="mt-4 space-y-2.5">
            {[
              { label: "Phone", value: previewLocked ? maskPhone(phone) : phone },
              {
                label: "WhatsApp",
                value: previewLocked ? maskPhone(whatsapp) : whatsapp,
              },
              { label: "Email", value: previewLocked ? maskEmail(email) : email },
              {
                label: "Instagram",
                value: previewLocked ? maskHandle(instagram) : instagram,
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5"
              >
                <span className="text-xs font-semibold text-ink-secondary">
                  {row.label}
                </span>
                <span
                  className={cn(
                    "text-xs font-medium",
                    previewLocked
                      ? "blur-[3px] select-none text-ink-secondary"
                      : "text-ink-primary"
                  )}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
