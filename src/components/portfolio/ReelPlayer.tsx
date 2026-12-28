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
    <div className="border border-hairline bg-surface">
      <div className="relative aspect-[2.39/1] min-h-[240px] overflow-hidden bg-canvas">
        <img
          src={posterUrl}
          alt={title || "Cinema Reel"}
          className={cn(
            "h-full w-full object-cover transition-all duration-700",
            playing ? "scale-105 brightness-105" : "brightness-90"
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-transparent to-canvas/30" />

        {/* Top Telemetry */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="telemetry inline-flex items-center gap-1.5 border border-hairline bg-canvas/85 px-2.5 py-1 text-[10px] text-ink-primary">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full bg-rec",
                playing && "animate-pulse"
              )}
            />
            {playing ? "PLAYING 24FPS · 2.39:1" : "MASTER REEL · 4K PRORES"}
          </span>
          <span className="telemetry border border-hairline bg-canvas/85 px-2.5 py-1 text-[10px] text-accent">
            {chapters[activeChapter]?.time} / {duration}
          </span>
        </div>

        {/* Center Play Trigger */}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause reel" : "Play reel"}
          className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full border border-accent bg-canvas/80 text-accent backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
        >
          {playing ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="ml-0.5 h-5 w-5" />
          )}
        </button>

        {/* Bottom Chapter Bar */}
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
                  "telemetry border px-2.5 py-1 text-[10px] cursor-pointer transition-colors",
                  activeChapter === idx
                    ? "border-accent bg-accent text-canvas font-semibold"
                    : "border-hairline bg-canvas/85 text-ink-primary hover:border-accent"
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
            className="border border-hairline bg-canvas/85 p-1.5 text-ink-primary hover:border-accent cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-accent" />
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center">
        <div>
          {title && (
            <h3 className="font-display text-base font-semibold text-ink-primary">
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
