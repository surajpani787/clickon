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
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 text-accent">
            <Lock className="h-4 w-4" strokeWidth={1.5} />
            <span className="telemetry text-[11px] uppercase">
              OPTICAL PRIVACY GATE
            </span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
            Contact &amp; Privacy Controls
          </h1>
          <p className="mt-1 text-xs text-ink-secondary">
            These details are encrypted and masked until a subscribed client
            spends a contact-unlock credit.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPreviewLocked((v) => !v)}
          className={cn(
            "inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium cursor-pointer transition-colors",
            previewLocked
              ? "border-accent bg-accent-soft text-accent"
              : "border-hairline bg-surface text-ink-primary"
          )}
        >
          {previewLocked ? (
            <>
              <EyeOff className="h-3.5 w-3.5" />
              <span>Preview: Unsubscribed Client</span>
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
        {/* Editable Form */}
        <div className="space-y-4 border border-hairline bg-surface p-5">
          <h2 className="font-display text-base font-semibold text-ink-primary">
            Direct Contact Channels
          </h2>
          {[
            { label: "WHATSAPP NUMBER", val: whatsapp, set: setWhatsapp },
            { label: "DIRECT PHONE", val: phone, set: setPhone },
            { label: "STUDIO EMAIL", val: email, set: setEmail },
            { label: "WEBSITE URL", val: website, set: setWebsite },
            { label: "INSTAGRAM HANDLE", val: instagram, set: setInstagram },
          ].map((f) => (
            <div key={f.label}>
              <label className="telemetry block text-[10px] text-ink-secondary">
                {f.label}
              </label>
              <input
                value={f.val}
                onChange={(e) => f.set(e.target.value)}
                className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
              />
            </div>
          ))}

          <button
            type="button"
            onClick={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 1800);
            }}
            className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas cursor-pointer"
          >
            {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            <span>{saved ? "Saved" : "Update Contact Details"}</span>
          </button>
        </div>

        {/* Live Gate Preview */}
        <div className="border border-hairline bg-surface p-5">
          <span className="telemetry text-[10px] uppercase text-accent">
            LIVE PUBLIC PROFILE PREVIEW
          </span>
          <h2 className="mt-1 font-display text-base font-semibold text-ink-primary">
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
                className="flex items-center justify-between border border-hairline bg-canvas/70 px-3 py-2.5"
              >
                <span className="telemetry text-[10px] uppercase text-ink-secondary">
                  {row.label}
                </span>
                <span
                  className={cn(
                    "telemetry text-xs",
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
