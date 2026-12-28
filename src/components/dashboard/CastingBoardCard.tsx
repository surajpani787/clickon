"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Folder, Share2, X } from "lucide-react";
import { CREATORS } from "@/lib/data/creators";
import { useClickonStore } from "@/store/useClickonStore";
import type { CastingBoard } from "@/types";

interface CastingBoardCardProps {
  board: CastingBoard;
}

export function CastingBoardCard({ board }: CastingBoardCardProps) {
  const removeFromCastingBoard = useClickonStore(
    (s) => s.removeFromCastingBoard
  );
  const [copied, setCopied] = useState(false);

  const members = CREATORS.filter((c) => board.creatorIds.includes(c.id));

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/dashboard/industry?board=${board.id}`;
    navigator.clipboard?.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-hairline bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-hairline pb-4">
        <div>
          <div className="flex items-center gap-2 text-accent">
            <Folder className="h-4 w-4" strokeWidth={1.5} />
            <span className="telemetry text-[10px] uppercase">
              {board.projectType} · {board.createdAt}
            </span>
          </div>
          <h3 className="mt-1 font-display text-lg font-semibold text-ink-primary">
            {board.name}
          </h3>
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 border border-hairline bg-canvas px-3 py-1.5 text-xs text-ink-primary hover:border-accent cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Share Link Copied</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5 text-accent" />
              <span>Share Board</span>
            </>
          )}
        </button>
      </div>

      {members.length === 0 ? (
        <p className="mt-4 text-xs text-ink-secondary">
          No talent added yet. Use &ldquo;+ Add to Board&rdquo; in{" "}
          <Link href="/studio" className="text-accent underline">
            Cinema &amp; Art
          </Link>
          .
        </p>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {members.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between gap-3 border border-hairline bg-canvas/60 p-3"
            >
              <Link
                href={`/creator/${m.slug}?track=cinema`}
                className="flex items-center gap-3 min-w-0"
              >
                <img
                  src={m.avatarUrl}
                  alt={m.name}
                  className="h-10 w-10 border border-hairline object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-ink-primary hover:text-accent">
                    {m.studioName || m.name}
                  </div>
                  <div className="telemetry truncate text-[10px] text-ink-secondary">
                    {m.baseCity} · {m.gearSummary[0]}
                  </div>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => removeFromCastingBoard(board.id, m.id)}
                aria-label={`Remove ${m.name} from board`}
                className="text-ink-secondary hover:text-rec cursor-pointer shrink-0"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
