"use client";

import { useState } from "react";
import {
  Aperture,
  AtSign,
  Check,
  Copy,
  Globe,
  Heart,
  Lock,
  MessageCircle,
  Phone,
  Mail,
} from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { maskEmail, maskHandle, maskPhone } from "@/lib/utils/formatters";
import { cn } from "@/lib/utils/cn";
import type { Creator } from "@/types";

interface ContactGateCardProps {
  creator: Creator;
  compact?: boolean;
}

export function ContactGateCard({
  creator,
  compact = false,
}: ContactGateCardProps) {
  const unlockedCreatorIds = useClickonStore((s) => s.unlockedCreatorIds);
  const shortlistedIds = useClickonStore((s) => s.shortlistedIds);
  const creditsRemaining = useClickonStore((s) => s.creditsRemaining);
  const subscriptionPlanId = useClickonStore((s) => s.subscriptionPlanId);
  const unlockCreatorContact = useClickonStore((s) => s.unlockCreatorContact);
  const toggleShortlist = useClickonStore((s) => s.toggleShortlist);

  const [copiedField, setCopiedField] = useState<string | null>(null);

  const isUnlocked = unlockedCreatorIds.includes(creator.id);
  const isShortlisted = shortlistedIds.includes(creator.id);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const whatsappHref = `https://wa.me/${creator.contact.whatsapp.replace(
    /[^0-9]/g,
    ""
  )}?text=${encodeURIComponent(
    `Hi ${creator.name}, I found your portfolio on CLICKON and would love to discuss an upcoming project.`
  )}`;

  return (
    <div
      className={cn(
        "relative overflow-hidden border border-hairline bg-surface",
        compact ? "p-4" : "p-5"
      )}
    >
      {/* Top optical status strip */}
      <div className="mb-4 flex items-center justify-between border-b border-hairline pb-3">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              isUnlocked ? "bg-emerald-400" : "bg-accent"
            )}
          />
          <span className="telemetry text-[11px] uppercase text-ink-secondary">
            {isUnlocked ? "DIRECT CONTACT UNLOCKED" : "OPTICAL PRIVACY GATE"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => toggleShortlist(creator.id)}
          aria-label={isShortlisted ? "Remove from shortlist" : "Save to shortlist"}
          className={cn(
            "inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs transition-colors cursor-pointer",
            isShortlisted
              ? "border-accent bg-accent-soft text-accent"
              : "border-hairline text-ink-secondary hover:border-accent/50 hover:text-ink-primary"
          )}
        >
          <Heart
            className={cn("h-3.5 w-3.5", isShortlisted && "fill-current")}
            strokeWidth={1.5}
          />
          <span>{isShortlisted ? "Saved" : "Shortlist"}</span>
        </button>
      </div>

      {/* Contact fields */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between border border-hairline bg-canvas/60 px-3 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Phone className="h-4 w-4 text-accent shrink-0" strokeWidth={1.5} />
            <span
              className={cn(
                "telemetry text-xs truncate",
                !isUnlocked && "blur-[3px] select-none text-ink-secondary"
              )}
            >
              {isUnlocked ? creator.contact.phone : maskPhone(creator.contact.phone)}
            </span>
          </div>
          {isUnlocked ? (
            <a
              href={`tel:${creator.contact.phone}`}
              className="telemetry text-[11px] text-accent hover:underline shrink-0"
            >
              CALL
            </a>
          ) : (
            <Lock className="h-3.5 w-3.5 text-ink-secondary shrink-0" strokeWidth={1.5} />
          )}
        </div>

        <div className="flex items-center justify-between border border-hairline bg-canvas/60 px-3 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Mail className="h-4 w-4 text-accent shrink-0" strokeWidth={1.5} />
            <span
              className={cn(
                "telemetry text-xs truncate",
                !isUnlocked && "blur-[3px] select-none text-ink-secondary"
              )}
            >
              {isUnlocked ? creator.contact.email : maskEmail(creator.contact.email)}
            </span>
          </div>
          {isUnlocked ? (
            <button
              type="button"
              onClick={() => handleCopy("email", creator.contact.email)}
              className="telemetry inline-flex items-center gap-1 text-[11px] text-accent hover:underline cursor-pointer shrink-0"
            >
              {copiedField === "email" ? (
                <>
                  <Check className="h-3 w-3" /> COPIED
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" /> COPY
                </>
              )}
            </button>
          ) : (
            <Lock className="h-3.5 w-3.5 text-ink-secondary shrink-0" strokeWidth={1.5} />
          )}
        </div>

        {(creator.contact.instagram || creator.contact.website) && (
          <div className="flex items-center justify-between border border-hairline bg-canvas/60 px-3 py-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              {creator.contact.instagram ? (
                <AtSign className="h-4 w-4 text-accent shrink-0" strokeWidth={1.5} />
              ) : (
                <Globe className="h-4 w-4 text-accent shrink-0" strokeWidth={1.5} />
              )}
              <span
                className={cn(
                  "telemetry text-xs truncate",
                  !isUnlocked && "blur-[3px] select-none text-ink-secondary"
                )}
              >
                {isUnlocked
                  ? creator.contact.instagram || creator.contact.website
                  : maskHandle(creator.contact.instagram || "studio.link")}
              </span>
            </div>
            {!isUnlocked && (
              <Lock className="h-3.5 w-3.5 text-ink-secondary shrink-0" strokeWidth={1.5} />
            )}
          </div>
        )}
      </div>

      {/* Primary Action */}
      <div className="mt-4">
        {isUnlocked ? (
          <div className="grid grid-cols-2 gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent px-3 py-2.5 text-xs font-semibold text-canvas transition-colors hover:bg-accent-hover"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${creator.contact.phone}`}
              className="inline-flex items-center justify-center gap-2 border border-hairline bg-elevated px-3 py-2.5 text-xs font-medium text-ink-primary transition-colors hover:border-accent/60"
            >
              <Phone className="h-4 w-4 text-accent" strokeWidth={1.5} />
              Call Now
            </a>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => unlockCreatorContact(creator.id)}
            className="flex w-full items-center justify-center gap-2 bg-accent px-4 py-3 text-xs font-semibold uppercase tracking-wider text-canvas transition-colors hover:bg-accent-hover cursor-pointer"
          >
            <Aperture className="h-4 w-4" strokeWidth={1.75} />
            <span>
              {subscriptionPlanId && creditsRemaining > 0
                ? `Unlock Direct Contact (1 Credit · ${
                    creditsRemaining >= 999 ? "∞" : creditsRemaining
                  } left)`
                : "Unlock Direct WhatsApp & Contact"}
            </span>
          </button>
        )}
      </div>

      <p className="mt-3 text-center font-mono text-[10px] text-ink-secondary">
        0% BOOKING COMMISSION · DIRECT CREATOR NEGOTIATION
      </p>
    </div>
  );
}
