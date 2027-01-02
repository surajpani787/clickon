"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import { ExifBadge } from "@/components/viewfinder/ExifBadge";
import type { ExifData } from "@/types";

interface LightboxModalProps {
  imageUrl: string | null;
  title?: string;
  exif?: ExifData;
  onClose: () => void;
}

export function LightboxModal({
  imageUrl,
  title,
  exif,
  onClose,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <AnimatePresence>
      {imageUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col bg-canvas/95 backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-warm-border bg-surface px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-bold text-accent">Full View</span>
              {title && (
                <span className="truncate text-sm font-semibold text-ink-primary">
                  {title}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-warm-border bg-canvas px-3 py-1.5 text-xs font-semibold text-ink-primary hover:border-accent cursor-pointer"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5" />
                    <span>100%</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>Zoom</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  onClose();
                }}
                aria-label="Close lightbox"
                className="rounded-lg border border-warm-border bg-canvas p-1.5 text-ink-secondary hover:text-ink-primary cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            onClick={() => setZoomed((z) => !z)}
            className="flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8 cursor-zoom-in"
          >
            <img
              src={imageUrl}
              alt={title || "Portfolio photo"}
              className={`max-h-[78vh] rounded-xl border border-warm-border shadow-xl transition-transform duration-300 object-contain ${
                zoomed ? "scale-150 cursor-zoom-out" : "scale-100"
              }`}
            />
          </div>

          {exif && (
            <div className="flex justify-center border-t border-warm-border bg-surface py-3 px-4">
              <ExifBadge exif={exif} />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
