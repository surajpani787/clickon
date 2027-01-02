import { Camera } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { ExifData } from "@/types";

interface ExifBadgeProps {
  exif: ExifData;
  className?: string;
}

export function ExifBadge({ exif, className }: ExifBadgeProps) {
  const parts = [
    exif.camera,
    exif.lens,
    exif.aperture,
    exif.shutter,
    exif.iso ? `ISO ${exif.iso}` : null,
  ].filter(Boolean);

  return (
    <div
      className={cn(
        "mono-num inline-flex flex-wrap items-center gap-1.5 rounded-full border border-warm-border bg-surface/95 px-3 py-1 text-[12px] font-medium text-ink-secondary shadow-xs backdrop-blur-xs",
        className
      )}
    >
      <Camera className="h-3.5 w-3.5 text-accent shrink-0" strokeWidth={1.75} />
      <span>{parts.join(" · ")}</span>
    </div>
  );
}
