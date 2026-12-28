"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { StoryBlock, StoryBlockType } from "@/types";

interface PortfolioBlockEditorProps {
  blocks: StoryBlock[];
  onChange: (blocks: StoryBlock[]) => void;
}

const BLOCK_TEMPLATES: { type: StoryBlockType; label: string }[] = [
  { type: "full-hero", label: "Full-Width Hero" },
  { type: "two-column", label: "2-Column Split" },
  { type: "cinema-reel", label: "Cinema 2.39:1 Video" },
  { type: "caption-exif", label: "Caption + EXIF" },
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
          ? "New Cinema Showreel Block"
          : type === "two-column"
          ? "New 2-Column Editorial Spread"
          : type === "caption-exif"
          ? "Director's Note & Telemetry"
          : "New Full-Width Hero Frame",
      caption: "Click to customize caption and EXIF metadata.",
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
        camera: "SONY A7R V",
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
      {/* Add Block Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border border-hairline bg-canvas/70 p-3">
        <span className="telemetry mr-2 text-[10px] uppercase text-ink-secondary">
          + ADD STORY BLOCK:
        </span>
        {BLOCK_TEMPLATES.map((tpl) => (
          <button
            key={tpl.type}
            type="button"
            onClick={() => addBlock(tpl.type)}
            className="inline-flex items-center gap-1 border border-hairline bg-surface px-2.5 py-1.5 text-xs text-ink-primary hover:border-accent hover:text-accent cursor-pointer"
          >
            <Plus className="h-3 w-3" />
            <span>{tpl.label}</span>
          </button>
        ))}
      </div>

      {/* Block List */}
      <div className="space-y-3">
        {blocks.map((block, idx) => (
          <div
            key={block.id}
            className="flex items-start justify-between gap-4 border border-hairline bg-surface p-4"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="telemetry bg-accent-soft px-2 py-0.5 text-[10px] uppercase text-accent">
                  {block.type}
                </span>
                <span className="telemetry text-[10px] text-ink-secondary">
                  BLOCK #{idx + 1}
                </span>
              </div>
              <input
                value={block.title || ""}
                onChange={(e) => {
                  const next = [...blocks];
                  next[idx] = { ...block, title: e.target.value };
                  onChange(next);
                }}
                className="mt-2 w-full border border-hairline bg-canvas px-3 py-1.5 text-xs font-semibold text-ink-primary focus:border-accent focus:outline-none"
              />
              <input
                value={block.caption || ""}
                onChange={(e) => {
                  const next = [...blocks];
                  next[idx] = { ...block, caption: e.target.value };
                  onChange(next);
                }}
                className="mt-2 w-full border border-hairline bg-canvas px-3 py-1.5 text-xs text-ink-secondary focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveBlock(idx, -1)}
                aria-label="Move block up"
                className="border border-hairline bg-canvas p-1.5 text-ink-secondary hover:text-ink-primary disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === blocks.length - 1}
                onClick={() => moveBlock(idx, 1)}
                aria-label="Move block down"
                className="border border-hairline bg-canvas p-1.5 text-ink-secondary hover:text-ink-primary disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => removeBlock(block.id)}
                aria-label="Delete block"
                className="border border-hairline bg-canvas p-1.5 text-ink-secondary hover:text-rec cursor-pointer"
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
