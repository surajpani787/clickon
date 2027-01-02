"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Camera,
  Edit3,
  Eye,
  Film,
  MapPin,
  Plus,
  Trash2,
} from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { PortfolioFormModal } from "@/components/dashboard/PortfolioFormModal";
import { cn } from "@/lib/utils/cn";
import type { StudioPortfolioItem } from "@/types";

export default function CreatorPortfolioStudioPage() {
  const router = useRouter();
  const creatorPortfolios = useClickonStore((s) => s.creatorPortfolios);
  const detectedCity = useClickonStore((s) => s.detectedCity);
  const addCreatorPortfolio = useClickonStore((s) => s.addCreatorPortfolio);
  const updateCreatorPortfolio = useClickonStore(
    (s) => s.updateCreatorPortfolio
  );
  const deleteCreatorPortfolio = useClickonStore(
    (s) => s.deleteCreatorPortfolio
  );

  const [filterTab, setFilterTab] = useState<"all" | "events" | "cinema">(
    "all"
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<StudioPortfolioItem | null>(
    null
  );

  const visiblePortfolios = creatorPortfolios.filter((p) =>
    filterTab === "all" ? true : p.track === filterTab
  );

  const handleSave = (item: StudioPortfolioItem) => {
    if (editingItem) {
      updateCreatorPortfolio(item);
    } else {
      addCreatorPortfolio(item);
    }
    setModalOpen(false);
    setEditingItem(null);
  };

  const handlePreview = (item: StudioPortfolioItem) => {
    if (editingItem) {
      updateCreatorPortfolio(item);
    } else {
      addCreatorPortfolio(item);
    }
    setModalOpen(false);
    setEditingItem(null);
    router.push(`/creator/aarav-sen-atelier?track=${item.track}`);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-warm-border pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink-primary">
            Portfolio Studio
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            Create and manage isolated Wedding/Events and Cinema/Commercial
            portfolios.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingItem(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-surface hover:bg-accent-hover cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>+ Create New Portfolio</span>
        </button>
      </div>

      {/* Track Filter Tabs */}
      <div className="inline-flex flex-wrap rounded-full border border-warm-border bg-surface p-1">
        {(
          [
            { id: "all", label: `All (${creatorPortfolios.length})` },
            {
              id: "events",
              label: `Events & Weddings (${
                creatorPortfolios.filter((p) => p.track === "events").length
              })`,
            },
            {
              id: "cinema",
              label: `Cinema & Commercial (${
                creatorPortfolios.filter((p) => p.track === "cinema").length
              })`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterTab(tab.id)}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer transition-colors",
              filterTab === tab.id
                ? "bg-accent text-surface"
                : "text-ink-secondary hover:text-ink-primary"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Portfolio Cards Grid */}
      {visiblePortfolios.length === 0 ? (
        <div className="rounded-2xl border border-warm-border bg-surface p-10 text-center">
          <p className="font-display text-base font-bold text-ink-primary">
            No portfolios in this track yet
          </p>
          <p className="mt-1 text-xs text-ink-secondary">
            Click &ldquo;+ Create New Portfolio&rdquo; to upload photos and
            reels.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {visiblePortfolios.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-warm-border bg-surface shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
            >
              <div className="relative aspect-[16/10] bg-stone">
                <img
                  src={item.coverUrl}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-ink-primary">
                    {item.track === "events" ? (
                      <Camera className="h-3 w-3 text-accent" />
                    ) : (
                      <Film className="h-3 w-3 text-accent" />
                    )}
                    <span>
                      {item.track === "events" ? "Events" : "Cinema"} ·{" "}
                      {item.category}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                      item.status === "Published"
                        ? "bg-trust text-surface"
                        : "bg-stone text-ink-secondary"
                    )}
                  >
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h2 className="font-display text-base font-bold text-ink-primary">
                  {item.title}
                </h2>
                <p className="mt-1 flex items-center gap-1 text-xs text-ink-secondary">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  <span>
                    {item.location} · {item.gallery.length} photos
                  </span>
                </p>
                <p className="mt-2 line-clamp-2 text-xs text-ink-secondary">
                  {item.storyNote}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-warm-border pt-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingItem(item);
                        setModalOpen(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-warm-border bg-canvas px-3 py-1.5 text-xs font-semibold text-ink-primary hover:border-accent cursor-pointer"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        router.push(
                          `/creator/aarav-sen-atelier?track=${item.track}`
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-warm-border bg-canvas px-3 py-1.5 text-xs font-semibold text-ink-primary hover:border-accent cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteCreatorPortfolio(item.id)}
                    aria-label={`Delete ${item.title}`}
                    className="rounded-lg p-1.5 text-ink-secondary hover:text-ink-primary cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <PortfolioFormModal
        key={editingItem?.id || (modalOpen ? "new" : "closed")}
        open={modalOpen}
        initialItem={editingItem}
        defaultCity={detectedCity}
        onClose={() => {
          setModalOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSave}
        onPreview={handlePreview}
      />
    </div>
  );
}
