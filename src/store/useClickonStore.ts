"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AppMode,
  BillingCycle,
  CastingBoard,
  CreatorReview,
  Currency,
  StudioPortfolioItem,
  TurnaroundSpeed,
  UserRole,
} from "@/types";

export interface UserProfile {
  name: string;
  email: string;
  role: UserRole;
  city: string;
  onboarded: boolean;
  avatarUrl?: string;
  coverUrl?: string;
  phone?: string;
  bio?: string;
  // Event client
  eventNeeds?: string[];
  preferredStyles?: string[];
  budgetRange?: string;
  // Industry / Hiring client
  designation?: string;
  companyName?: string;
  website?: string;
  socialUrl?: string;
  operatingRegions?: string;
  industryRoles?: string[];
  hiringType?: string;
  gstNumber?: string;
  // Creator
  studioName?: string;
  travelWillingness?: "Local" | "National" | "International";
  languages?: string[];
  experienceYears?: string;
  startingPrice?: string;
  deliverables?: string[];
  creatorSpecialties?: string[];
  creatorTurnaround?: TurnaroundSpeed;
  creatorAvailableThisWeek?: boolean;
  gearBodies?: string[];
  gearLenses?: string[];
  gearLighting?: string[];
  gearSoftware?: string[];
  privateWhatsapp?: string;
  privatePhone?: string;
  privateEmail?: string;
}

const INITIAL_STUDIO_PORTFOLIOS: StudioPortfolioItem[] = [
  {
    id: "sp-1",
    title: "Royal Udaipur Winter Vows",
    track: "events",
    category: "Wedding",
    location: "Udaipur, IN",
    shootDate: "2026-12-14",
    storyNote:
      "Three days of candlelit courtyard rituals captured in natural golden-hour light with zero intrusive flash.",
    gearTags: ["Sony A7R V", "50mm f/1.2 GM", "DJI Mavic 3 Pro"],
    coverUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      {
        id: "g-1",
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
        caption: "Courtyard varmala at sunset",
        gearTag: "Sony A7R V · 50mm f/1.2",
      },
      {
        id: "g-2",
        url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80",
        caption: "Quiet morning bridal prep",
        gearTag: "Hasselblad X2D · 90mm f/2.5",
      },
      {
        id: "g-3",
        url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80",
        caption: "Lake Pichola baraat procession",
        gearTag: "Sony A7 IV · 35mm f/1.4",
      },
    ],
    videoMode: "url",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    videoTitle: "Udaipur Highlight Reel · 4K",
    videoChapter: "Highlight",
    status: "Published",
  },
  {
    id: "sp-2",
    title: "Monsoon Silk — Autumn Menswear",
    track: "cinema",
    category: "Fashion Editorial",
    location: "Mumbai, IN",
    shootDate: "2026-11-22",
    storyNote:
      "High-contrast street & studio lookbook lit with a single tungsten key through unbleached muslin.",
    gearTags: ["Hasselblad X2D", "Sony FX6", "Cooke Panchro 50mm"],
    coverUrl:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      {
        id: "g-4",
        url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
        caption: "Ballard Estate wet-asphalt key frame",
        gearTag: "Hasselblad X2D · 55mm f/2.5",
      },
      {
        id: "g-5",
        url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80",
        caption: "Studio beauty & silhouette study",
        gearTag: "Sony A7R V · 85mm f/1.4",
      },
    ],
    videoMode: "url",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    videoTitle: "Campaign Director's Cut · 4K",
    videoChapter: "Teaser",
    status: "Published",
  },
];

interface ShutterWorkState {
  activeMode: AppMode;
  currency: Currency;
  billingCycle: BillingCycle;
  detectedCity: string;
  user: UserProfile | null;
  subscriptionPlanId: string | null;
  creditsRemaining: number;
  unlockedCreatorIds: string[];
  shortlistedIds: string[];
  castingBoards: CastingBoard[];
  customReviews: Record<string, CreatorReview[]>;
  creatorPortfolios: StudioPortfolioItem[];
  unlockModalOpen: boolean;
  unlockModalCreatorId: string | null;

  setActiveMode: (mode: AppMode) => void;
  setCurrency: (currency: Currency) => void;
  setBillingCycle: (cycle: BillingCycle) => void;
  setDetectedCity: (city: string) => void;
  signIn: (profile: UserProfile) => void;
  updateProfile: (partial: Partial<UserProfile>) => void;
  signOut: () => void;
  activateSubscription: (planId: string, credits: number) => void;
  openUnlockModal: (creatorId?: string | null) => void;
  closeUnlockModal: () => void;
  unlockCreatorContact: (creatorId: string) => "unlocked" | "needs_subscription";
  toggleShortlist: (creatorId: string) => void;
  createCastingBoard: (name: string, projectType: string) => void;
  addToCastingBoard: (boardId: string, creatorId: string) => void;
  removeFromCastingBoard: (boardId: string, creatorId: string) => void;
  addCreatorReview: (creatorId: string, review: CreatorReview) => void;
  addCreatorPortfolio: (item: StudioPortfolioItem) => void;
  updateCreatorPortfolio: (item: StudioPortfolioItem) => void;
  deleteCreatorPortfolio: (id: string) => void;
}

export const useClickonStore = create<ShutterWorkState>()(
  persist(
    (set, get) => ({
      activeMode: "events",
      currency: "INR",
      billingCycle: "monthly",
      detectedCity: "Bhubaneswar, IN",
      user: null,
      subscriptionPlanId: null,
      creditsRemaining: 0,
      unlockedCreatorIds: [],
      shortlistedIds: ["cr-01", "cr-05"],
      castingBoards: [
        {
          id: "brd-1",
          name: "Summer Fashion Campaign 2027",
          projectType: "Fashion & Editorial",
          creatorIds: ["cr-01", "cr-06"],
          createdAt: "24 Dec 2026",
        },
        {
          id: "brd-2",
          name: "Automotive Night Commercial",
          projectType: "Commercial / Ad Film",
          creatorIds: ["cr-03", "cr-08"],
          createdAt: "20 Dec 2026",
        },
      ],
      customReviews: {},
      creatorPortfolios: INITIAL_STUDIO_PORTFOLIOS,
      unlockModalOpen: false,
      unlockModalCreatorId: null,

      setActiveMode: (mode) => set({ activeMode: mode }),
      setCurrency: (currency) => set({ currency }),
      setBillingCycle: (billingCycle) => set({ billingCycle }),
      setDetectedCity: (detectedCity) => set({ detectedCity }),

      signIn: (profile) => set({ user: profile }),
      updateProfile: (partial) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...partial } : null,
        })),
      signOut: () =>
        set({
          user: null,
          subscriptionPlanId: null,
          creditsRemaining: 0,
          unlockedCreatorIds: [],
          unlockModalOpen: false,
          unlockModalCreatorId: null,
        }),

      activateSubscription: (planId, credits) =>
        set((state) => {
          const next = new Set(state.unlockedCreatorIds);
          if (state.unlockModalCreatorId) {
            next.add(state.unlockModalCreatorId);
          }
          return {
            subscriptionPlanId: planId,
            creditsRemaining:
              state.unlockModalCreatorId && credits < 900
                ? Math.max(0, credits - 1)
                : credits,
            unlockedCreatorIds: Array.from(next),
            unlockModalOpen: false,
            unlockModalCreatorId: null,
          };
        }),

      openUnlockModal: (creatorId = null) =>
        set({ unlockModalOpen: true, unlockModalCreatorId: creatorId }),
      closeUnlockModal: () =>
        set({ unlockModalOpen: false, unlockModalCreatorId: null }),

      unlockCreatorContact: (creatorId) => {
        const state = get();
        if (state.unlockedCreatorIds.includes(creatorId)) {
          return "unlocked";
        }
        if (!state.subscriptionPlanId || state.creditsRemaining <= 0) {
          set({ unlockModalOpen: true, unlockModalCreatorId: creatorId });
          return "needs_subscription";
        }
        set({
          unlockedCreatorIds: [...state.unlockedCreatorIds, creatorId],
          creditsRemaining:
            state.creditsRemaining >= 999 ? 999 : state.creditsRemaining - 1,
        });
        return "unlocked";
      },

      toggleShortlist: (creatorId) =>
        set((state) => {
          const exists = state.shortlistedIds.includes(creatorId);
          return {
            shortlistedIds: exists
              ? state.shortlistedIds.filter((id) => id !== creatorId)
              : [...state.shortlistedIds, creatorId],
          };
        }),

      createCastingBoard: (name, projectType) =>
        set((state) => ({
          castingBoards: [
            {
              id: `brd-${Date.now()}`,
              name,
              projectType,
              creatorIds: [],
              createdAt: "02 Jan 2027",
            },
            ...state.castingBoards,
          ],
        })),

      addToCastingBoard: (boardId, creatorId) =>
        set((state) => ({
          castingBoards: state.castingBoards.map((board) =>
            board.id === boardId && !board.creatorIds.includes(creatorId)
              ? { ...board, creatorIds: [...board.creatorIds, creatorId] }
              : board
          ),
        })),

      removeFromCastingBoard: (boardId, creatorId) =>
        set((state) => ({
          castingBoards: state.castingBoards.map((board) =>
            board.id === boardId
              ? {
                  ...board,
                  creatorIds: board.creatorIds.filter((id) => id !== creatorId),
                }
              : board
          ),
        })),

      addCreatorReview: (creatorId, review) =>
        set((state) => ({
          customReviews: {
            ...state.customReviews,
            [creatorId]: [review, ...(state.customReviews[creatorId] || [])],
          },
        })),

      addCreatorPortfolio: (item) =>
        set((state) => ({
          creatorPortfolios: [item, ...state.creatorPortfolios],
        })),

      updateCreatorPortfolio: (item) =>
        set((state) => ({
          creatorPortfolios: state.creatorPortfolios.map((p) =>
            p.id === item.id ? item : p
          ),
        })),

      deleteCreatorPortfolio: (id) =>
        set((state) => ({
          creatorPortfolios: state.creatorPortfolios.filter((p) => p.id !== id),
        })),
    }),
    {
      name: "shutterwork-storage-v2",
      partialize: (state) => ({
        activeMode: state.activeMode,
        currency: state.currency,
        billingCycle: state.billingCycle,
        detectedCity: state.detectedCity,
        user: state.user,
        subscriptionPlanId: state.subscriptionPlanId,
        creditsRemaining: state.creditsRemaining,
        unlockedCreatorIds: state.unlockedCreatorIds,
        shortlistedIds: state.shortlistedIds,
        castingBoards: state.castingBoards,
        customReviews: state.customReviews,
        creatorPortfolios: state.creatorPortfolios,
      }),
    }
  )
);
