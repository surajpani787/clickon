"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { StoryBlock, StoryBlockType } from "@/types";

interface PortfolioBlockEditorProps {
  blocks: StoryBlock[];
  onChange: (blocks: StoryBlock[]) => void;
}

const BLOCK_TEMPLATES: { type: StoryBlockType; label: string }[] = [
  { type: "full-hero", label: "Full-Width Photo" },
  { type: "two-column", label: "2-Column Split" },
  { type: "cinema-reel", label: "Video Reel" },
  { type: "caption-exif", label: "Story Note + Camera Info" },
];

export function PortfolioBlockEditor({
  blocks,
  onChange,
}: PortfolioBlockEditorProps) {
  const moveBlock = (idx: number, dir: -1 | 1) => {
    const next = [...blocks];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  const removeBlock = (id: string) => {
    onChange(blocks.filter((b) => b.id !== id));
  };

  const addBlock = (type: StoryBlockType) => {
    const newBlock: StoryBlock = {
      id: `blk-${Date.now()}`,
      type,
      title:
        type === "cinema-reel"
          ? "New Video Showreel Block"
          : type === "two-column"
          ? "New 2-Column Photo Spread"
          : type === "caption-exif"
          ? "Behind the Shoot Note"
          : "New Full-Width Photo",
      caption: "Add a short description for clients.",
      imageUrl:
        type === "full-hero" || type === "two-column"
          ? "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
          : undefined,
      secondaryImageUrl:
        type === "two-column"
          ? "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80"
          : undefined,
      videoPosterUrl:
        type === "cinema-reel"
          ? "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80"
          : undefined,
      exif: {
        camera: "Sony A7R V",
        lens: "50mm f/1.2 GM",
        aperture: "f/1.4",
        shutter: "1/400s",
        iso: 200,
      },
    };
    onChange([...blocks, newBlock]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-warm-border bg-stone/50 p-3.5">
        <span className="mr-1 text-xs font-bold text-ink-secondary">
          + Add Block:
        </span>
        {BLOCK_TEMPLATES.map((tpl) => (
          <button
            key={tpl.type}
            type="button"
            onClick={() => addBlock(tpl.type)}
            className="inline-flex items-center gap-1 rounded-xl border border-warm-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink-primary hover:border-accent hover:text-accent cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{tpl.label}</span>
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {blocks.map((block, idx) => (
          <div
            key={block.id}
            className="card-elevated flex items-start justify-between gap-4 rounded-2xl p-4"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-bold text-accent">
                  {block.type}
                </span>
                <span className="text-xs font-medium text-ink-secondary">
                  Block #{idx + 1}
                </span>
              </div>
              <input
                value={block.title || ""}
                onChange={(e) => {
                  const next = [...blocks];
                  next[idx] = { ...block, title: e.target.value };
                  onChange(next);
                }}
                className="mt-2 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs font-semibold text-ink-primary focus:border-accent focus:outline-none"
              />
              <input
                value={block.caption || ""}
                onChange={(e) => {
                  const next = [...blocks];
                  next[idx] = { ...block, caption: e.target.value };
                  onChange(next);
                }}
                className="mt-2 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-xs text-ink-secondary focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveBlock(idx, -1)}
                aria-label="Move block up"
                className="rounded-lg border border-warm-border bg-canvas p-1.5 text-ink-secondary hover:text-ink-primary disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === blocks.length - 1}
                onClick={() => moveBlock(idx, 1)}
                aria-label="Move block down"
                className="rounded-lg border border-warm-border bg-canvas p-1.5 text-ink-secondary hover:text-ink-primary disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => removeBlock(block.id)}
                aria-label="Delete block"
                className="rounded-lg border border-warm-border bg-canvas p-1.5 text-ink-secondary hover:text-ink-primary cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
