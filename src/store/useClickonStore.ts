"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  AppMode,
  BillingCycle,
  CastingBoard,
  CreatorReview,
  Currency,
  TurnaroundSpeed,
  UserRole,
} from "@/types";

export interface UserProfile {
  name: string;
  email: string;
  role: UserRole;
  city: string;
  onboarded: boolean;
  eventNeeds?: string[];
  preferredStyles?: string[];
  budgetRange?: string;
  industryRoles?: string[];
  hiringType?: string;
  companyName?: string;
  creatorSpecialties?: string[];
  creatorTurnaround?: TurnaroundSpeed;
  creatorAvailableThisWeek?: boolean;
}

interface ShutterWorkState {
  activeMode: AppMode;
  currency: Currency;
  billingCycle: BillingCycle;
  user: UserProfile | null;
  subscriptionPlanId: string | null;
  creditsRemaining: number;
  unlockedCreatorIds: string[];
  shortlistedIds: string[];
  castingBoards: CastingBoard[];
  customReviews: Record<string, CreatorReview[]>;
  unlockModalOpen: boolean;
  unlockModalCreatorId: string | null;

  setActiveMode: (mode: AppMode) => void;
  setCurrency: (currency: Currency) => void;
  setBillingCycle: (cycle: BillingCycle) => void;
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
}

export const useClickonStore = create<ShutterWorkState>()(
  persist(
    (set, get) => ({
      activeMode: "events",
      currency: "INR",
      billingCycle: "monthly",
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
      unlockModalOpen: false,
      unlockModalCreatorId: null,

      setActiveMode: (mode) => set({ activeMode: mode }),
      setCurrency: (currency) => set({ currency }),
      setBillingCycle: (billingCycle) => set({ billingCycle }),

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
    }),
    {
      name: "shutterwork-storage-v1",
      partialize: (state) => ({
        activeMode: state.activeMode,
        currency: state.currency,
        billingCycle: state.billingCycle,
        user: state.user,
        subscriptionPlanId: state.subscriptionPlanId,
        creditsRemaining: state.creditsRemaining,
        unlockedCreatorIds: state.unlockedCreatorIds,
        shortlistedIds: state.shortlistedIds,
        castingBoards: state.castingBoards,
        customReviews: state.customReviews,
      }),
    }
  )
);
