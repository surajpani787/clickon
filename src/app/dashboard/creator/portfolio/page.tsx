"use client";

import { useState } from "react";
import { Camera, Check, Film, Save } from "lucide-react";
import { CREATORS } from "@/lib/data/creators";
import { PortfolioBlockEditor } from "@/components/dashboard/PortfolioBlockEditor";
import { cn } from "@/lib/utils/cn";
import type { AppMode, StoryBlock } from "@/types";

export default function CreatorPortfolioStudioPage() {
  const seed = CREATORS[0];
  const [activeTab, setActiveTab] = useState<AppMode>("events");
  const [eventsBlocks, setEventsBlocks] = useState<StoryBlock[]>(
    seed.eventsPortfolio?.blocks || []
  );
  const [cinemaBlocks, setCinemaBlocks] = useState<StoryBlock[]>(
    seed.cinemaPortfolio?.blocks || []
  );
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
        <div>
          <span className="telemetry text-[11px] uppercase text-accent">
            STRICT PORTFOLIO ISOLATION
          </span>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
            Dual Portfolio Studio
          </h1>
          <p className="mt-1 text-xs text-ink-secondary">
            Build and reorder editorial blocks independently for your Events
            and Passion &amp; Cinema tracks.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas hover:bg-accent-hover cursor-pointer"
        >
          {saved ? (
            <>
              <Check className="h-4 w-4" />
              <span>Changes Published</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>Publish Portfolio</span>
            </>
          )}
        </button>
      </div>

      {/* Isolated Track Tabs */}
      <div className="inline-flex border border-hairline bg-surface p-1">
        <button
          type="button"
          onClick={() => setActiveTab("events")}
          className={cn(
            "inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold cursor-pointer transition-colors",
            activeTab === "events"
              ? "bg-accent text-canvas"
              : "text-ink-secondary hover:text-ink-primary"
          )}
        >
          <Camera className="h-3.5 w-3.5" />
          <span>Events Track ({eventsBlocks.length} blocks)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("cinema")}
          className={cn(
            "inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold cursor-pointer transition-colors",
            activeTab === "cinema"
              ? "bg-accent text-canvas"
              : "text-ink-secondary hover:text-ink-primary"
          )}
        >
          <Film className="h-3.5 w-3.5" />
          <span>Passion &amp; Cinema Track ({cinemaBlocks.length} blocks)</span>
        </button>
      </div>

      {activeTab === "events" ? (
        <PortfolioBlockEditor
          blocks={eventsBlocks}
          onChange={setEventsBlocks}
        />
      ) : (
        <PortfolioBlockEditor
          blocks={cinemaBlocks}
          onChange={setCinemaBlocks}
        />
      )}
    </div>
  );
}
