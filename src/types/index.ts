export type AppMode = "events" | "cinema";

export type UserRole = "event_client" | "industry_client" | "creator";

export type Currency = "INR" | "USD";

export type BillingCycle = "monthly" | "quarterly" | "yearly";

export type TurnaroundSpeed = "24h Teaser" | "3-Day Teaser" | "15-Day Album";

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
  | "three-column"
  | "cinema-reel"
  | "caption-exif";

export interface GalleryImageItem {
  id: string;
  url: string;
  caption?: string;
  gearTag?: string;
  exif?: ExifData;
}

export interface StoryBlock {
  id: string;
  type: StoryBlockType;
  title?: string;
  caption?: string;
  imageUrl?: string;
  secondaryImageUrl?: string;
  galleryImages?: GalleryImageItem[];
  videoUrl?: string;
  videoPosterUrl?: string;
  videoDuration?: string;
  chapters?: { label: string; time: string }[];
  exif?: ExifData;
  aspect?: "16:9" | "2.39:1" | "4:5" | "3:2";
}

export interface StudioPortfolioItem {
  id: string;
  title: string;
  track: AppMode;
  category: string;
  location: string;
  shootDate: string;
  storyNote: string;
  gearTags: string[];
  coverUrl: string;
  gallery: GalleryImageItem[];
  videoMode: "upload" | "url";
  videoUrl: string;
  videoTitle: string;
  videoChapter: "Teaser" | "Highlight" | "Behind the Scenes";
  status: "Published" | "Draft";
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

export interface CreatorReview {
  id: string;
  author: string;
  city: string;
  eventType: string;
  rating: number;
  comment: string;
  date: string;
}

export interface LinkedCrewMember {
  name: string;
  role: string;
  city: string;
  slug?: string;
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
  verifiedRealCamera: boolean;
  availableThisWeek: boolean;
  turnaroundSpeed: TurnaroundSpeed;
  rating: number;
  reviewCount: number;
  reviews: CreatorReview[];
  linkedCrew: LinkedCrewMember[];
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
  turnaround: string;
  creatorType: string;
  language: string;
  availabilityMonth: string;
  verifiedOnly: boolean;
  verifiedRealCameraOnly: boolean;
  availableThisWeekOnly: boolean;
  sortBy: "recommended" | "most_unlocked" | "newest" | "price_asc";
}

export interface CinemaFilterState {
  search: string;
  city: string;
  category: string;
  cameraSystem: string;
  workType: string;
  travelScope: string;
  turnaround: string;
  hasCrewAndRig: boolean;
  hasOwnStudio: boolean;
  verifiedOnly: boolean;
  verifiedRealCameraOnly: boolean;
  availableThisWeekOnly: boolean;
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
  clientType:
    | "Wedding Client"
    | "Industry Producer"
    | "Fashion Brand"
    | "Event Planner";
  track: AppMode;
  action: "Unlocked WhatsApp" | "Unlocked Direct Phone" | "Unlocked Email";
  date: string;
  time: string;
}
