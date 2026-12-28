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
        "telemetry inline-flex flex-wrap items-center gap-1.5 rounded-sm border border-hairline bg-canvas/85 px-2.5 py-1 text-[11px] text-ink-secondary backdrop-blur-md",
        className
      )}
    >
      <Camera className="h-3 w-3 text-accent shrink-0" strokeWidth={1.5} />
      <span>{parts.join(" · ")}</span>
    </div>
  );
}
