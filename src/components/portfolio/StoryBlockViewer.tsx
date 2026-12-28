"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { ExifBadge } from "@/components/viewfinder/ExifBadge";
import { ReelPlayer } from "@/components/portfolio/ReelPlayer";
import { LightboxModal } from "@/components/portfolio/LightboxModal";
import type { ExifData, StoryBlock } from "@/types";

interface StoryBlockViewerProps {
  blocks: StoryBlock[];
}

export function StoryBlockViewer({ blocks }: StoryBlockViewerProps) {
  const [lightboxData, setLightboxData] = useState<{
    url: string;
    title?: string;
    exif?: ExifData;
  } | null>(null);

  return (
    <>
      <div className="space-y-8">
        {blocks.map((block) => {
          if (block.type === "cinema-reel" && block.videoPosterUrl) {
            return (
              <ReelPlayer
                key={block.id}
                title={block.title}
                caption={block.caption}
                posterUrl={block.videoPosterUrl}
                duration={block.videoDuration}
                chapters={block.chapters}
                exif={block.exif}
              />
            );
          }

          if (block.type === "caption-exif") {
            return (
              <div
                key={block.id}
                className="border border-hairline bg-surface p-6"
              >
                {block.title && (
                  <h3 className="font-display text-lg font-semibold text-ink-primary">
                    {block.title}
                  </h3>
                )}
                {block.caption && (
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                    {block.caption}
                  </p>
                )}
                {block.exif && (
                  <div className="mt-4">
                    <ExifBadge exif={block.exif} />
                  </div>
                )}
              </div>
            );
          }

          if (block.type === "two-column" && block.imageUrl) {
            return (
              <div key={block.id} className="space-y-3">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[block.imageUrl, block.secondaryImageUrl]
                    .filter(Boolean)
                    .map((url, idx) => (
                      <div
                        key={idx}
                        onClick={() =>
                          setLightboxData({
                            url: url!,
                            title: block.title,
                            exif: block.exif,
                          })
                        }
                        className="group relative aspect-[4/5] cursor-zoom-in overflow-hidden border border-hairline bg-surface"
                      >
                        <img
                          src={url}
                          alt={block.title || "Editorial frame"}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 right-3 border border-hairline bg-canvas/80 p-1.5 text-ink-primary opacity-0 transition-opacity group-hover:opacity-100">
                          <Expand className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {block.caption && (
                    <p className="text-xs text-ink-secondary">{block.caption}</p>
                  )}
                  {block.exif && <ExifBadge exif={block.exif} />}
                </div>
              </div>
            );
          }

          // Default: full-hero
          if (!block.imageUrl) return null;
          return (
            <div key={block.id} className="space-y-3">
              <div
                onClick={() =>
                  setLightboxData({
                    url: block.imageUrl!,
                    title: block.title,
                    exif: block.exif,
                  })
                }
                className="group relative aspect-[16/10] cursor-zoom-in overflow-hidden border border-hairline bg-surface"
              >
                <img
                  src={block.imageUrl}
                  alt={block.title || "Hero frame"}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                {block.exif && (
                  <div className="absolute bottom-3 left-3 opacity-90 transition-opacity group-hover:opacity-100">
                    <ExifBadge exif={block.exif} />
                  </div>
                )}
                <span className="absolute top-3 right-3 border border-hairline bg-canvas/80 p-1.5 text-ink-primary opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              {(block.title || block.caption) && (
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  {block.title && (
                    <h3 className="font-display text-base font-semibold text-ink-primary">
                      {block.title}
                    </h3>
                  )}
                  {block.caption && (
                    <p className="text-xs text-ink-secondary">{block.caption}</p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <LightboxModal
        imageUrl={lightboxData?.url || null}
        title={lightboxData?.title}
        exif={lightboxData?.exif}
        onClose={() => setLightboxData(null)}
      />
    </>
  );
}
