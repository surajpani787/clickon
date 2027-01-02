"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AtSign,
  Check,
  Copy,
  Globe,
  Heart,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { maskEmail, maskHandle, maskPhone } from "@/lib/utils/formatters";
import { cn } from "@/lib/utils/cn";
import type { Creator } from "@/types";

interface ContactGateCardProps {
  creator: Creator;
  compact?: boolean;
  onOpenReview?: () => void;
}

export function ContactGateCard({
  creator,
  compact = false,
  onOpenReview,
}: ContactGateCardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const unlockedCreatorIds = useClickonStore((s) => s.unlockedCreatorIds);
  const shortlistedIds = useClickonStore((s) => s.shortlistedIds);
  const creditsRemaining = useClickonStore((s) => s.creditsRemaining);
  const subscriptionPlanId = useClickonStore((s) => s.subscriptionPlanId);
  const user = useClickonStore((s) => s.user);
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

  // Pre-filled WhatsApp brief populated from user's onboarding checklist
  const buildBriefText = () => {
    const parts: string[] = [
      `Hi ${creator.name}, I found your portfolio on ShutterWork.`,
    ];
    if (user?.eventNeeds?.length) {
      parts.push(`Event needs: ${user.eventNeeds.join(", ")}.`);
    } else if (user?.industryRoles?.length) {
      parts.push(`Project role: ${user.industryRoles.join(", ")}.`);
    }
    if (user?.preferredStyles?.length) {
      parts.push(`Preferred style: ${user.preferredStyles.join(", ")}.`);
    }
    if (user?.city) {
      parts.push(`Location: ${user.city}.`);
    }
    if (user?.budgetRange) {
      parts.push(`Budget range: ${user.budgetRange}.`);
    }
    parts.push("Are you available to discuss?");
    return parts.join(" ");
  };

  const whatsappHref = `https://wa.me/${creator.contact.whatsapp.replace(
    /[^0-9]/g,
    ""
  )}?text=${encodeURIComponent(buildBriefText())}`;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-warm-border bg-surface shadow-[0_4px_20px_rgba(20,20,19,0.06)]",
        compact ? "p-4" : "p-5"
      )}
    >
      {/* Top status strip */}
      <div className="mb-4 flex items-center justify-between border-b border-warm-border pb-3">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              isUnlocked ? "bg-trust" : "bg-accent"
            )}
          />
          <span className="text-xs font-semibold text-ink-secondary">
            {isUnlocked ? "Direct Contact Unlocked" : "Direct Contact Locked"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => toggleShortlist(creator.id)}
          aria-label={isShortlisted ? "Remove from shortlist" : "Save to shortlist"}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
            isShortlisted
              ? "border-accent bg-accent-soft text-accent"
              : "border-warm-border text-ink-secondary hover:border-accent hover:text-ink-primary"
          )}
        >
          <Heart
            className={cn("h-3.5 w-3.5", isShortlisted && "fill-current")}
            strokeWidth={1.75}
          />
          <span>{isShortlisted ? "Saved" : "Save"}</span>
        </button>
      </div>

      {/* Contact fields */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-3 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Phone className="h-4 w-4 text-accent shrink-0" />
            <span
              className={cn(
                "text-xs font-medium truncate",
                !isUnlocked && "blur-[3px] select-none text-ink-secondary"
              )}
            >
              {isUnlocked ? creator.contact.phone : maskPhone(creator.contact.phone)}
            </span>
          </div>
          {isUnlocked ? (
            <a
              href={`tel:${creator.contact.phone}`}
              className="text-xs font-semibold text-accent hover:underline shrink-0"
            >
              Call
            </a>
          ) : (
            <Lock className="h-3.5 w-3.5 text-ink-secondary shrink-0" />
          )}
        </div>

        <div className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-3 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <Mail className="h-4 w-4 text-accent shrink-0" />
            <span
              className={cn(
                "text-xs font-medium truncate",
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
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline cursor-pointer shrink-0"
            >
              {copiedField === "email" ? (
                <>
                  <Check className="h-3 w-3" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" /> Copy
                </>
              )}
            </button>
          ) : (
            <Lock className="h-3.5 w-3.5 text-ink-secondary shrink-0" />
          )}
        </div>

        {(creator.contact.instagram || creator.contact.website) && (
          <div className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-3 py-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              {creator.contact.instagram ? (
                <AtSign className="h-4 w-4 text-accent shrink-0" />
              ) : (
                <Globe className="h-4 w-4 text-accent shrink-0" />
              )}
              <span
                className={cn(
                  "text-xs font-medium truncate",
                  !isUnlocked && "blur-[3px] select-none text-ink-secondary"
                )}
              >
                {isUnlocked
                  ? creator.contact.instagram || creator.contact.website
                  : maskHandle(creator.contact.instagram || "studio.link")}
              </span>
            </div>
            {!isUnlocked && (
              <Lock className="h-3.5 w-3.5 text-ink-secondary shrink-0" />
            )}
          </div>
        )}
      </div>

      {/* Primary Action */}
      <div className="mt-4 space-y-2">
        {isUnlocked ? (
          <>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-trust px-4 py-3 text-xs font-semibold text-surface transition-opacity hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              <span>Chat on WhatsApp (Pre-filled Brief)</span>
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${creator.contact.phone}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-warm-border bg-canvas px-3 py-2.5 text-xs font-semibold text-ink-primary hover:border-accent"
              >
                <Phone className="h-3.5 w-3.5 text-accent" />
                <span>Call Now</span>
              </a>
              {onOpenReview && (
                <button
                  type="button"
                  onClick={onOpenReview}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-warm-border bg-canvas px-3 py-2.5 text-xs font-semibold text-ink-primary hover:border-accent cursor-pointer"
                >
                  <Star className="h-3.5 w-3.5 text-accent" />
                  <span>Leave Review</span>
                </button>
              )}
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (!user) {
                router.push(
                  `/auth?redirect=${encodeURIComponent(pathname || "/events")}`
                );
                return;
              }
              unlockCreatorContact(creator.id);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-xs font-semibold text-surface shadow-sm transition-colors hover:bg-accent-hover cursor-pointer"
          >
            <Lock className="h-4 w-4" />
            <span>
              {subscriptionPlanId && creditsRemaining > 0
                ? `Unlock Direct WhatsApp & Phone (1 Credit · ${
                    creditsRemaining >= 999 ? "∞" : creditsRemaining
                  } left)`
                : "Unlock Direct WhatsApp & Phone"}
            </span>
          </button>
        )}
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-ink-secondary">
        <ShieldCheck className="h-3.5 w-3.5 text-trust" />
        <span>1 credit · 0% booking commission</span>
      </p>
    </div>
  );
}
