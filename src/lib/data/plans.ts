import type { SubscriptionPlan } from "@/types";

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "event-pass",
    name: "Event Pass",
    audience: "Event Clients",
    tagline: "Direct access for weddings, pre-weddings & family milestones.",
    creditsIncluded: 15,
    durationLabel: "30 Days",
    priceINR: {
      monthly: 499,
      quarterly: 1270,
      yearly: 4490,
    },
    priceUSD: {
      monthly: 9,
      quarterly: 23,
      yearly: 81,
    },
    highlighted: true,
    badge: "MOST POPULAR",
    features: [
      "15 direct creator contact unlocks (WhatsApp, Phone, Email)",
      "0% booking commission — negotiate directly",
      "Side-by-side shortlist compare matrix",
      "Pre-filled WhatsApp brief from your checklist",
    ],
  },
  {
    id: "pro-studio-casting",
    name: "Pro Studio & Casting",
    audience: "Industry Clients",
    tagline: "For brands, production houses, agencies & casting managers.",
    creditsIncluded: "Unlimited",
    durationLabel: "Monthly",
    priceINR: {
      monthly: 2499,
      quarterly: 6370,
      yearly: 22490,
    },
    priceUSD: {
      monthly: 49,
      quarterly: 125,
      yearly: 441,
    },
    features: [
      "Unlimited direct DoP, photographer & crew unlocks",
      "Shared Project Casting Boards (up to 5 seats)",
      "Filter by 24h turnaround, rigs & availability",
      "Shareable client-ready casting links",
    ],
  },
  {
    id: "verified-pro-creator",
    name: "Creator Verified Pro",
    audience: "Creators",
    tagline: "Build trust with a Verified Real Camera badge & priority city rank.",
    creditsIncluded: "Unlimited",
    durationLabel: "Monthly",
    priceINR: {
      monthly: 799,
      quarterly: 2040,
      yearly: 7190,
    },
    priceUSD: {
      monthly: 15,
      quarterly: 38,
      yearly: 135,
    },
    badge: "FOR CREATORS",
    features: [
      "Verified Pro & Real Camera C2PA trust badges",
      "Separated Wedding/Events & Cinema/Commercial portfolios",
      "Real-time Lead Log (see which city unlocked you)",
      "Available This Week urgent-hire highlight",
    ],
  },
];
