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
    <div className="card-elevated rounded-2xl p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-warm-border pb-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-accent">
            <Folder className="h-4 w-4" />
            <span>
              {board.projectType} · {board.createdAt}
            </span>
          </div>
          <h3 className="mt-1 font-display text-lg font-bold text-ink-primary">
            {board.name}
          </h3>
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 rounded-xl border border-warm-border bg-canvas px-3 py-1.5 text-xs font-semibold text-ink-primary hover:border-accent cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-trust" />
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
          <Link href="/studio" className="font-semibold text-accent underline">
            Cinema &amp; Commercial
          </Link>
          .
        </p>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {members.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-warm-border bg-canvas p-3"
            >
              <Link
                href={`/creator/${m.slug}?track=cinema`}
                className="flex items-center gap-3 min-w-0"
              >
                <img
                  src={m.avatarUrl}
                  alt={m.name}
                  className="h-10 w-10 rounded-lg border border-warm-border object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-ink-primary hover:text-accent">
                    {m.studioName || m.name}
                  </div>
                  <div className="truncate text-[11px] text-ink-secondary">
                    {m.baseCity} · {m.gearSummary[0]}
                  </div>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => removeFromCastingBoard(board.id, m.id)}
                aria-label={`Remove ${m.name} from board`}
                className="text-ink-secondary hover:text-ink-primary cursor-pointer shrink-0"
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
