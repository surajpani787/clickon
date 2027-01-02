"use client";

import { Film } from "lucide-react";
import { ExifBadge } from "@/components/viewfinder/ExifBadge";
import type { ExifData } from "@/types";

interface ReelPlayerProps {
  title?: string;
  caption?: string;
  videoUrl?: string;
  posterUrl: string;
  duration?: string;
  exif?: ExifData;
}

const DEFAULT_PUBLIC_MP4 =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

export function ReelPlayer({
  title = "Wedding Highlight Reel · 4K",
  caption,
  videoUrl,
  posterUrl,
  duration,
  exif,
}: ReelPlayerProps) {
  const src = videoUrl || DEFAULT_PUBLIC_MP4;

  return (
    <div className="card-elevated overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-warm-border bg-canvas px-5 py-3">
        <div className="flex items-center gap-2 text-xs font-bold text-ink-primary">
          <Film className="h-4 w-4 text-accent" />
          <span>{title}</span>
        </div>
        {duration && (
          <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-ink-secondary border border-warm-border">
            {duration}
          </span>
        )}
      </div>

      <div className="aspect-[16/9] w-full bg-stone">
        <video
          controls
          playsInline
          preload="metadata"
          poster={posterUrl}
          className="h-full w-full object-cover"
        >
          <source src={src} type="video/mp4" />
          Your browser does not support HTML5 video playback.
        </video>
      </div>

      {(caption || exif) && (
        <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
          {caption ? (
            <p className="text-xs text-ink-secondary">{caption}</p>
          ) : (
            <span />
          )}
          {exif && <ExifBadge exif={exif} />}
        </div>
      )}
    </div>
  );
}
