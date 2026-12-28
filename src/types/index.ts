export type AppMode = "events" | "cinema";

export type UserRole = "event_client" | "industry_client" | "creator";

export type Currency = "INR" | "USD";

export type BillingCycle = "monthly" | "quarterly" | "yearly";

export interface ExifData {
  camera: string;
  lens: string;
  focalLength?: string;
  aperture?: string;
  shutter?: string;
  iso?: number;
}

export type StoryBlockType =
  | "full-hero"
  | "two-column"
  | "cinema-reel"
  | "caption-exif";

export interface StoryBlock {
  id: string;
  type: StoryBlockType;
  title?: string;
  caption?: string;
  imageUrl?: string;
  secondaryImageUrl?: string;
  videoPosterUrl?: string;
  videoDuration?: string;
  chapters?: { label: string; time: string }[];
  exif?: ExifData;
  aspect?: "16:9" | "2.39:1" | "4:5" | "3:2";
}

export interface PortfolioTrack {
  id: string;
  track: AppMode;
  title: string;
  subtitle: string;
  location: string;
  coverUrl: string;
  blocks: StoryBlock[];
}

export interface CreatorContact {
  phone: string;
  whatsapp: string;
  email: string;
  website?: string;
  instagram?: string;
}

export interface Creator {
  id: string;
  slug: string;
  name: string;
  studioName?: string;
  avatarUrl: string;
  baseCity: string;
  country: string;
  travelScope: "Local" | "National" | "International";
  radiusKm: number;
  experienceYears: number;
  responseTime: string;
  verifiedPro: boolean;
  cityRank: number;
  tracks: AppMode[];
  creatorType: "Solo" | "Team / Studio" | "Drone Operator" | "Editor";
  languages: string[];
  // Events Track metadata
  occasions: string[];
  eventStyles: string[];
  deliverables: string[];
  availableMonths: string[];
  startingPriceINR: number;
  startingPriceUSD: number;
  // Cinema & Art Track metadata
  cinemaCategories: string[];
  cameraSystems: string[];
  gearSummary: string[];
  hasCrewAndRig: boolean;
  hasOwnStudio: boolean;
  workTypes: ("Freelance" | "Retainer" | "Project-Based")[];
  hasVideoReel: boolean;
  // Portfolios (strictly isolated)
  eventsPortfolio?: PortfolioTrack;
  cinemaPortfolio?: PortfolioTrack;
  // Stats & Contact
  unlockCount: number;
  shortlistCount: number;
  ratingLabel: string;
  contact: CreatorContact;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  audience: "Event Clients" | "Industry Clients" | "Creators";
  tagline: string;
  creditsIncluded: number | "Unlimited";
  durationLabel: string;
  priceINR: Record<BillingCycle, number>;
  priceUSD: Record<BillingCycle, number>;
  features: string[];
  highlighted?: boolean;
  badge?: string;
}

export interface EventFilterState {
  search: string;
  city: string;
  radiusKm: number;
  occasion: string;
  style: string;
  budgetTier: string;
  deliverable: string;
  creatorType: string;
  language: string;
  availabilityMonth: string;
  verifiedOnly: boolean;
  sortBy: "recommended" | "most_unlocked" | "newest" | "price_asc";
}

export interface CinemaFilterState {
  search: string;
  city: string;
  category: string;
  cameraSystem: string;
  workType: string;
  travelScope: string;
  hasCrewAndRig: boolean;
  hasOwnStudio: boolean;
  verifiedOnly: boolean;
  sortBy: "recommended" | "most_unlocked" | "newest";
}

export interface CastingBoard {
  id: string;
  name: string;
  projectType: string;
  creatorIds: string[];
  createdAt: string;
}

export interface LeadActivity {
  id: string;
  clientCity: string;
  clientType: "Wedding Client" | "Industry Producer" | "Fashion Brand" | "Event Planner";
  track: AppMode;
  action: "Unlocked WhatsApp" | "Unlocked Direct Phone" | "Unlocked Email";
  date: string;
  time: string;
}
