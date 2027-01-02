"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ExifBadge } from "@/components/viewfinder/ExifBadge";
import { cn } from "@/lib/utils/cn";
import type { ExifData } from "@/types";

export interface LightboxSlide {
  url: string;
  title?: string;
  caption?: string;
  exif?: ExifData;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onChangeIndex,
  onClose,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const current = isOpen ? slides[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex, slides.length, onChangeIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col bg-canvas/97 backdrop-blur-md"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-warm-border bg-surface px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent shrink-0">
                {activeIndex + 1} / {slides.length}
              </span>
              {current.title && (
                <span className="truncate text-sm font-semibold text-ink-primary">
                  {current.title}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="rounded-lg border border-warm-border bg-canvas p-1.5 text-ink-secondary hover:text-ink-primary cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Main Image Stage with Prev/Next Arrows */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8">
            {slides.length > 1 && (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + slides.length) % slides.length)
                }
                className="absolute left-3 sm:left-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-warm-border bg-surface/95 text-ink-primary shadow-md hover:border-accent hover:text-accent cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <img
              src={current.url}
              alt={current.title || "Portfolio photo"}
              className="max-h-[64vh] max-w-full rounded-xl border border-warm-border object-contain shadow-xl"
            />

            {slides.length > 1 && (
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
                className="absolute right-3 sm:right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-warm-border bg-surface/95 text-ink-primary shadow-md hover:border-accent hover:text-accent cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom Caption + Camera Metadata + Thumbnail Strip */}
          <div className="border-t border-warm-border bg-surface px-4 py-3 sm:px-6 space-y-3">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm text-ink-secondary">
                {current.caption || current.title}
              </p>
              {current.exif && <ExifBadge exif={current.exif} />}
            </div>

            {slides.length > 1 && (
              <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto pb-1">
                {slides.map((s, idx) => (
                  <button
                    key={`${s.url}-${idx}`}
                    type="button"
                    onClick={() => onChangeIndex(idx)}
                    className={cn(
                      "h-12 w-16 shrink-0 overflow-hidden rounded-lg border transition-all cursor-pointer",
                      idx === activeIndex
                        ? "border-accent ring-2 ring-accent/40"
                        : "border-warm-border opacity-60 hover:opacity-100"
                    )}
                  >
                    <img
                      src={s.url}
                      alt={s.title || `Thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
