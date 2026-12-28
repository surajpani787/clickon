import type { SubscriptionPlan } from "@/types";

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "event-pass",
    name: "Event Pass",
    audience: "Event Clients",
    tagline: "30-day direct access for weddings, pre-weddings & family milestones.",
    creditsIncluded: 12,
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
    features: [
      "12 direct creator contact unlocks (WhatsApp, Phone, Email)",
      "0% booking commission — negotiate directly",
      "Side-by-side shortlist compare matrix",
      "Permanent access to unlocked contacts",
    ],
  },
  {
    id: "pro-planner",
    name: "Pro Planner",
    audience: "Event Clients",
    tagline: "For wedding planners & agencies coordinating multiple events.",
    creditsIncluded: 45,
    durationLabel: "Monthly",
    priceINR: {
      monthly: 1499,
      quarterly: 3820,
      yearly: 13490,
    },
    priceUSD: {
      monthly: 29,
      quarterly: 74,
      yearly: 261,
    },
    highlighted: true,
    badge: "MOST POPULAR",
    features: [
      "45 creator contact unlocks per billing cycle",
      "Unlimited compare boards & client export notes",
      "Priority WhatsApp response indicator",
      "0% middleman fee on all bookings",
    ],
  },
  {
    id: "industry-studio",
    name: "Industry Studio",
    audience: "Industry Clients",
    tagline: "For production houses, fashion labels, agencies & casting directors.",
    creditsIncluded: "Unlimited",
    durationLabel: "Monthly",
    priceINR: {
      monthly: 2999,
      quarterly: 7650,
      yearly: 26990,
    },
    priceUSD: {
      monthly: 59,
      quarterly: 150,
      yearly: 531,
    },
    features: [
      "Unlimited direct DoP, director & crew unlocks",
      "Shared Casting & Production Boards (up to 5 seats)",
      "Filter by RED/ARRI/FX9 rigs, crew & studio availability",
      "Shareable client-ready casting links",
    ],
  },
  {
    id: "verified-pro-creator",
    name: "Verified Pro Creator",
    audience: "Creators",
    tagline: "Stand out with a Verified Pro badge, dual portfolio & city rank boost.",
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
      "Verified Pro blue-amber aperture badge",
      "Dual isolated portfolios (Events + Cinema & Art)",
      "Real-time Lead Log (see which city unlocked you)",
      "Priority placement in city discovery contact sheets",
    ],
  },
];
