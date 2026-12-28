"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Clapperboard,
  FolderPlus,
  MessageCircle,
  Phone,
  Users,
  Unlock,
} from "lucide-react";
import { CREATORS } from "@/lib/data/creators";
import { useClickonStore } from "@/store/useClickonStore";
import { CastingBoardCard } from "@/components/dashboard/CastingBoardCard";
import { KpiCard } from "@/components/dashboard/KpiCard";

export default function IndustryDashboardPage() {
  const user = useClickonStore((s) => s.user);
  const castingBoards = useClickonStore((s) => s.castingBoards);
  const createCastingBoard = useClickonStore((s) => s.createCastingBoard);
  const unlockedCreatorIds = useClickonStore((s) => s.unlockedCreatorIds);
  const subscriptionPlanId = useClickonStore((s) => s.subscriptionPlanId);
  const openUnlockModal = useClickonStore((s) => s.openUnlockModal);

  const [boardName, setBoardName] = useState("");
  const [projectType, setProjectType] = useState("Fashion & Editorial");

  const unlockedCreators = CREATORS.filter((c) =>
    unlockedCreatorIds.includes(c.id)
  );

  const handleCreateBoard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!boardName.trim()) return;
    createCastingBoard(boardName.trim(), projectType);
    setBoardName("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="telemetry text-[11px] uppercase text-accent">
            INDUSTRY &amp; PRODUCTION WORKSPACE
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary sm:text-3xl">
            {user?.companyName || "Production Casting Hub"}
          </h1>
          <p className="mt-1 text-xs text-ink-secondary">
            Organize DoPs, fashion editorialists, and FPV crews into shareable
            Casting Boards.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/studio"
            className="border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink-primary hover:border-accent"
          >
            Browse Cinema &amp; Art
          </Link>
          {!subscriptionPlanId && (
            <button
              type="button"
              onClick={() => openUnlockModal(null)}
              className="bg-accent px-4 py-2 text-xs font-semibold text-canvas hover:bg-accent-hover cursor-pointer"
            >
              Upgrade to Industry Studio
            </button>
          )}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          label="CASTING BOARDS"
          value={castingBoards.length}
          icon={Clapperboard}
        />
        <KpiCard
          label="TEAM SEATS"
          value={subscriptionPlanId === "industry-studio" ? "5 / 5" : "1 / 1"}
          delta={
            subscriptionPlanId === "industry-studio"
              ? "MULTI-SEAT ACTIVE"
              : "SOLO SEAT"
          }
          icon={Users}
        />
        <KpiCard
          label="UNLOCKED CREW"
          value={unlockedCreators.length}
          icon={Unlock}
        />
      </div>

      {/* Create Board Form */}
      <section className="border border-hairline bg-surface p-5">
        <h2 className="font-display text-base font-semibold text-ink-primary">
          Create New Casting / Production Board
        </h2>
        <form
          onSubmit={handleCreateBoard}
          className="mt-3 grid gap-3 sm:grid-cols-[1fr_220px_auto]"
        >
          <input
            value={boardName}
            onChange={(e) => setBoardName(e.target.value)}
            placeholder="e.g., Monsoon Footwear Commercial 2027"
            className="border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
          />
          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
          >
            <option>Fashion &amp; Editorial</option>
            <option>Commercial / Ad Film</option>
            <option>Cinema / Narrative</option>
            <option>Music Video</option>
            <option>Wildlife &amp; Nature</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 bg-accent px-4 py-2 text-xs font-semibold text-canvas hover:bg-accent-hover cursor-pointer"
          >
            <FolderPlus className="h-3.5 w-3.5" />
            <span>Create Board</span>
          </button>
        </form>
      </section>

      {/* Casting Boards Grid */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-ink-primary">
          Active Casting Boards
        </h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {castingBoards.map((board) => (
            <CastingBoardCard key={board.id} board={board} />
          ))}
        </div>
      </section>

      {/* Unlocked Crew Contacts */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-ink-primary">
          Unlocked Crew &amp; Direct Call Sheets
        </h2>
        {unlockedCreators.length === 0 ? (
          <div className="border border-hairline bg-surface p-6 text-xs text-ink-secondary">
            No unlocked crew contacts yet. Unlock a DoP or photographer from{" "}
            <Link href="/studio" className="text-accent underline">
              Cinema &amp; Art
            </Link>{" "}
            to see their direct phone, WhatsApp, and email here.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {unlockedCreators.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between gap-4 border border-hairline bg-surface p-4"
              >
                <div>
                  <div className="font-display text-sm font-semibold text-ink-primary">
                    {c.studioName || c.name}
                  </div>
                  <div className="telemetry text-[11px] text-ink-secondary">
                    {c.contact.phone} · {c.contact.email}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/${c.contact.whatsapp.replace(
                      /[^0-9]/g,
                      ""
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-accent p-2 text-canvas"
                    title="WhatsApp"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                  <a
                    href={`tel:${c.contact.phone}`}
                    className="border border-hairline bg-canvas p-2 text-ink-primary"
                    title="Call"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
