"use client";

import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import { ExifBadge } from "@/components/viewfinder/ExifBadge";
import { ReelPlayer } from "@/components/portfolio/ReelPlayer";
import {
  LightboxModal,
  type LightboxSlide,
} from "@/components/portfolio/LightboxModal";
import type { StoryBlock } from "@/types";

interface StoryBlockViewerProps {
  blocks: StoryBlock[];
}

export function StoryBlockViewer({ blocks }: StoryBlockViewerProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState<number | null>(null);

  // Build ordered list of all clickable images for Prev/Next lightbox navigation
  const { slides, urlToIndex } = useMemo(() => {
    const list: LightboxSlide[] = [];
    const map = new Map<string, number>();

    blocks.forEach((b) => {
      if (b.type === "full-hero" && b.imageUrl) {
        map.set(`${b.id}-0`, list.length);
        list.push({
          url: b.imageUrl,
          title: b.title,
          caption: b.caption,
          exif: b.exif,
        });
      } else if (b.type === "two-column") {
        [b.imageUrl, b.secondaryImageUrl].filter(Boolean).forEach((url, i) => {
          map.set(`${b.id}-${i}`, list.length);
          list.push({
            url: url!,
            title: b.title,
            caption: b.caption,
            exif: b.exif,
          });
        });
      } else if (b.type === "three-column" && b.galleryImages) {
        b.galleryImages.forEach((img, i) => {
          map.set(`${b.id}-${i}`, list.length);
          list.push({
            url: img.url,
            title: b.title,
            caption: img.caption || b.caption,
            exif: img.exif || b.exif,
          });
        });
      }
    });

    return { slides: list, urlToIndex: map };
  }, [blocks]);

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
                videoUrl={block.videoUrl}
                posterUrl={block.videoPosterUrl}
                duration={block.videoDuration}
                exif={block.exif}
              />
            );
          }

          if (block.type === "caption-exif") {
            return (
              <div key={block.id} className="card-elevated rounded-2xl p-6">
                {block.title && (
                  <h3 className="font-display text-lg font-bold text-ink-primary">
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

          if (block.type === "three-column" && block.galleryImages) {
            return (
              <div key={block.id} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-3">
                  {block.galleryImages.map((img, idx) => (
                    <div
                      key={img.id}
                      onClick={() =>
                        setActiveSlideIndex(
                          urlToIndex.get(`${block.id}-${idx}`) ?? 0
                        )
                      }
                      className="group relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-2xl border border-warm-border bg-stone shadow-sm"
                    >
                      <img
                        src={img.url}
                        alt={img.caption || block.title || "Detail shot"}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 right-3 rounded-lg border border-warm-border bg-surface/90 p-1.5 text-ink-primary opacity-0 transition-opacity group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  ))}
                </div>
                {block.caption && (
                  <p className="text-xs text-ink-secondary">{block.caption}</p>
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
                          setActiveSlideIndex(
                            urlToIndex.get(`${block.id}-${idx}`) ?? 0
                          )
                        }
                        className="group relative aspect-[4/5] cursor-zoom-in overflow-hidden rounded-2xl border border-warm-border bg-stone shadow-sm"
                      >
                        <img
                          src={url}
                          alt={block.title || "Editorial frame"}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 right-3 rounded-lg border border-warm-border bg-surface/90 p-1.5 text-ink-primary opacity-0 transition-opacity group-hover:opacity-100">
                          <Expand className="h-4 w-4" />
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

          if (!block.imageUrl) return null;
          return (
            <div key={block.id} className="space-y-3">
              <div
                onClick={() =>
                  setActiveSlideIndex(urlToIndex.get(`${block.id}-0`) ?? 0)
                }
                className="group relative aspect-[16/10] cursor-zoom-in overflow-hidden rounded-2xl border border-warm-border bg-stone shadow-sm"
              >
                <img
                  src={block.imageUrl}
                  alt={block.title || "Hero frame"}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                {block.exif && (
                  <div className="absolute bottom-3 left-3">
                    <ExifBadge exif={block.exif} />
                  </div>
                )}
                <span className="absolute top-3 right-3 rounded-lg border border-warm-border bg-surface/90 p-1.5 text-ink-primary opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              {(block.title || block.caption) && (
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  {block.title && (
                    <h3 className="font-display text-base font-bold text-ink-primary">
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
        slides={slides}
        activeIndex={activeSlideIndex}
        onChangeIndex={(idx) => setActiveSlideIndex(idx)}
        onClose={() => setActiveSlideIndex(null)}
      />
    </>
  );
}
