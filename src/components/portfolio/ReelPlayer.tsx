"use client";

import { useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { ExifBadge } from "@/components/viewfinder/ExifBadge";
import { cn } from "@/lib/utils/cn";
import type { ExifData } from "@/types";

interface ReelPlayerProps {
  title?: string;
  caption?: string;
  posterUrl: string;
  duration?: string;
  chapters?: { label: string; time: string }[];
  exif?: ExifData;
}

export function ReelPlayer({
  title,
  caption,
  posterUrl,
  duration = "02:30",
  chapters = [
    { label: "Teaser", time: "00:00" },
    { label: "Highlight", time: "00:45" },
    { label: "Color Grade", time: "01:30" },
  ],
  exif,
}: ReelPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);

  return (
    <div className="card-elevated overflow-hidden rounded-2xl">
      <div className="relative aspect-[16/9] min-h-[240px] overflow-hidden bg-stone">
        <img
          src={posterUrl}
          alt={title || "Video Reel"}
          className={cn(
            "h-full w-full object-cover transition-all duration-700",
            playing ? "scale-105 brightness-105" : "brightness-95"
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-primary/60 via-transparent to-ink-primary/20" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="rounded-full bg-surface/95 px-3 py-1 text-xs font-semibold text-ink-primary shadow-xs">
            {playing ? "Playing Showreel" : "HD Video Reel"}
          </span>
          <span className="rounded-full bg-surface/95 px-3 py-1 text-xs font-semibold text-accent shadow-xs">
            {chapters[activeChapter]?.time} / {duration}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause reel" : "Play reel"}
          className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface/95 text-accent shadow-xl transition-transform hover:scale-105 cursor-pointer"
        >
          {playing ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="ml-0.5 h-5 w-5" />
          )}
        </button>

        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {chapters.map((ch, idx) => (
              <button
                key={ch.label}
                type="button"
                onClick={() => {
                  setActiveChapter(idx);
                  setPlaying(true);
                }}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold cursor-pointer transition-colors shadow-xs",
                  activeChapter === idx
                    ? "bg-accent text-surface"
                    : "bg-surface/95 text-ink-primary hover:bg-surface"
                )}
              >
                {ch.time} · {ch.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute" : "Mute"}
            className="rounded-full bg-surface/95 p-2 text-ink-primary shadow-xs cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4 text-accent" />
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
        <div>
          {title && (
            <h3 className="font-display text-base font-bold text-ink-primary">
              {title}
            </h3>
          )}
          {caption && (
            <p className="mt-0.5 text-xs text-ink-secondary">{caption}</p>
          )}
        </div>
        {exif && <ExifBadge exif={exif} />}
      </div>
    </div>
  );
}
