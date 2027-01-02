"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Film,
  ImagePlus,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type {
  AppMode,
  GalleryImageItem,
  StudioPortfolioItem,
} from "@/types";

interface PortfolioFormModalProps {
  open: boolean;
  initialItem?: StudioPortfolioItem | null;
  defaultCity: string;
  onClose: () => void;
  onSave: (item: StudioPortfolioItem) => void;
  onPreview: (item: StudioPortfolioItem) => void;
}

const CATEGORIES_BY_TRACK: Record<AppMode, string[]> = {
  events: [
    "Wedding",
    "Pre-Wedding",
    "Reception / Sangeet",
    "Birthday & Family",
    "Corporate Event",
  ],
  cinema: [
    "Fashion Editorial",
    "Commercial / Ad Film",
    "Cinema / Narrative",
    "Wildlife & Nature",
    "Product & Food",
    "Music Video",
  ],
};

export function PortfolioFormModal({
  open,
  initialItem,
  defaultCity,
  onClose,
  onSave,
  onPreview,
}: PortfolioFormModalProps) {
  const [title, setTitle] = useState(initialItem?.title || "");
  const [track, setTrack] = useState<AppMode>(initialItem?.track || "events");
  const [category, setCategory] = useState(
    initialItem?.category || "Wedding"
  );
  const [location, setLocation] = useState(
    initialItem?.location || defaultCity
  );
  const [shootDate, setShootDate] = useState(
    initialItem?.shootDate || "2027-01-02"
  );
  const [storyNote, setStoryNote] = useState(initialItem?.storyNote || "");
  const [gearTags, setGearTags] = useState<string[]>(
    initialItem?.gearTags || ["Sony A7R V", "85mm f/1.4"]
  );
  const [gearInput, setGearInput] = useState("");
  const [coverUrl, setCoverUrl] = useState(initialItem?.coverUrl || "");
  const [gallery, setGallery] = useState<GalleryImageItem[]>(
    initialItem?.gallery || []
  );
  const [videoMode, setVideoMode] = useState<"upload" | "url">(
    initialItem?.videoMode || "url"
  );
  const [videoUrl, setVideoUrl] = useState(initialItem?.videoUrl || "");
  const [videoTitle, setVideoTitle] = useState(
    initialItem?.videoTitle || "Highlight Reel · 4K"
  );
  const [videoChapter, setVideoChapter] = useState<
    "Teaser" | "Highlight" | "Behind the Scenes"
  >(initialItem?.videoChapter || "Highlight");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  const readFileAsUrl = (file: File, cb: (url: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") cb(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCoverDrop = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    readFileAsUrl(file, setCoverUrl);
  };

  const handleGalleryBatch = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((file, idx) => {
      readFileAsUrl(file, (url) => {
        setGallery((prev) => [
          ...prev,
          {
            id: `gal-${Date.now()}-${idx}`,
            url,
            caption: "",
            gearTag: gearTags[0] || "Sony A7R V",
          },
        ]);
      });
    });
  };

  const handleVideoFile = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    setUploadProgress(25);
    const objectUrl = URL.createObjectURL(file);
    setTimeout(() => setUploadProgress(70), 250);
    setTimeout(() => {
      setUploadProgress(100);
      setVideoUrl(objectUrl);
    }, 550);
  };

  const moveGalleryItem = (idx: number, dir: -1 | 1) => {
    const next = [...gallery];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setGallery(next);
  };

  const addGearTag = () => {
    const trimmed = gearInput.trim();
    if (!trimmed || gearTags.includes(trimmed)) return;
    setGearTags([...gearTags, trimmed]);
    setGearInput("");
  };

  const buildPayload = (status: "Published" | "Draft"): StudioPortfolioItem => ({
    id: initialItem?.id || `sp-${Date.now()}`,
    title: title.trim() || "Untitled Shoot",
    track,
    category,
    location,
    shootDate,
    storyNote,
    gearTags,
    coverUrl:
      coverUrl ||
      gallery[0]?.url ||
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    gallery,
    videoMode,
    videoUrl,
    videoTitle,
    videoChapter,
    status,
  });

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink-primary/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-warm-border bg-surface shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-warm-border px-6 py-4">
              <div>
                <h2 className="font-display text-lg font-bold text-ink-primary">
                  {initialItem ? "Edit Portfolio" : "Create New Portfolio"}
                </h2>
                <p className="text-xs text-ink-secondary">
                  Upload photos, add camera metadata, and embed your highlight
                  reel.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg border border-warm-border p-1.5 text-ink-secondary hover:text-ink-primary cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Track & Title */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Portfolio Title *
                  </label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Royal Udaipur Wedding Story"
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Track
                  </label>
                  <div className="mt-1 grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: "events", label: "Events & Weddings" },
                        { id: "cinema", label: "Cinema / Fashion" },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setTrack(t.id);
                          setCategory(CATEGORIES_BY_TRACK[t.id][0]);
                        }}
                        className={cn(
                          "rounded-xl border py-2.5 text-xs font-semibold cursor-pointer",
                          track === t.id
                            ? "border-accent bg-accent-soft text-accent"
                            : "border-warm-border bg-canvas text-ink-secondary"
                        )}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Category, City, Date */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2.5 text-sm"
                  >
                    {CATEGORIES_BY_TRACK[track].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Location / Shoot City
                  </label>
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Shoot Date
                  </label>
                  <input
                    type="date"
                    value={shootDate}
                    onChange={(e) => setShootDate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              {/* Story Note */}
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Short Story / Project Note
                </label>
                <textarea
                  rows={3}
                  value={storyNote}
                  onChange={(e) => setStoryNote(e.target.value)}
                  placeholder="Describe the shoot vision, lighting setup, and story..."
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>

              {/* Gear Tags */}
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Camera &amp; Gear Used
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {gearTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-lg border border-warm-border bg-canvas px-2.5 py-1 text-xs font-medium text-ink-primary"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() =>
                          setGearTags(gearTags.filter((g) => g !== tag))
                        }
                        className="text-ink-secondary hover:text-ink-primary cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                  <div className="flex items-center gap-1">
                    <input
                      value={gearInput}
                      onChange={(e) => setGearInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addGearTag();
                        }
                      }}
                      placeholder="Add gear (e.g. 50mm f/1.2)"
                      className="rounded-lg border border-warm-border bg-canvas px-2.5 py-1 text-xs"
                    />
                    <button
                      type="button"
                      onClick={addGearTag}
                      className="rounded-lg border border-warm-border bg-stone px-2 py-1 text-xs font-semibold text-ink-primary cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Cover Image Dropzone */}
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Cover Image
                </label>
                {coverUrl ? (
                  <div className="mt-2 flex flex-wrap items-center gap-4 rounded-xl border border-warm-border bg-canvas p-3">
                    <img
                      src={coverUrl}
                      alt="Cover preview"
                      className="h-24 w-36 rounded-lg object-cover border border-warm-border"
                    />
                    <div className="flex gap-2">
                      <label className="cursor-pointer rounded-lg border border-warm-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink-primary hover:border-accent">
                        Replace
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleCoverDrop(e.target.files)}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setCoverUrl("")}
                        className="rounded-lg border border-warm-border bg-stone px-3 py-1.5 text-xs font-semibold text-ink-primary cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleCoverDrop(e.dataTransfer.files);
                    }}
                    className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-warm-border bg-canvas px-4 py-7 text-center hover:border-accent"
                  >
                    <Upload className="h-6 w-6 text-accent" />
                    <span className="mt-2 text-xs font-semibold text-ink-primary">
                      Drag &amp; drop cover image, or click to browse
                    </span>
                    <span className="mt-0.5 text-[11px] text-ink-secondary">
                      JPG, PNG, WEBP up to 15MB
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleCoverDrop(e.target.files)}
                    />
                  </label>
                )}
              </div>

              {/* Multi-Image Gallery Uploader */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-ink-primary">
                    Multi-Image Gallery ({gallery.length} photos)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent hover:bg-accent hover:text-surface transition-colors">
                    <ImagePlus className="h-3.5 w-3.5" />
                    <span>Add Multiple Photos</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={(e) => handleGalleryBatch(e.target.files)}
                    />
                  </label>
                </div>

                {gallery.length > 0 && (
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {gallery.map((img, idx) => (
                      <div
                        key={img.id}
                        className="rounded-xl border border-warm-border bg-canvas p-2.5 space-y-2"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                          <img
                            src={img.url}
                            alt={img.caption || `Gallery ${idx + 1}`}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <input
                          value={img.caption || ""}
                          onChange={(e) => {
                            const next = [...gallery];
                            next[idx] = { ...img, caption: e.target.value };
                            setGallery(next);
                          }}
                          placeholder="Short caption..."
                          className="w-full rounded-lg border border-warm-border bg-surface px-2 py-1 text-[11px]"
                        />
                        <input
                          value={img.gearTag || ""}
                          onChange={(e) => {
                            const next = [...gallery];
                            next[idx] = { ...img, gearTag: e.target.value };
                            setGallery(next);
                          }}
                          placeholder="Camera / lens tag"
                          className="w-full rounded-lg border border-warm-border bg-surface px-2 py-1 text-[11px]"
                        />
                        <div className="flex items-center justify-between pt-0.5">
                          <div className="flex gap-1">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveGalleryItem(idx, -1)}
                              className="rounded border border-warm-border bg-surface p-1 disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowLeft className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === gallery.length - 1}
                              onClick={() => moveGalleryItem(idx, 1)}
                              className="rounded border border-warm-border bg-surface p-1 disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setGallery(gallery.filter((g) => g.id !== img.id))
                            }
                            className="text-ink-secondary hover:text-ink-primary cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Video / Reel Upload Section */}
              <div className="rounded-xl border border-warm-border bg-canvas p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-ink-primary">
                    <Film className="h-4 w-4 text-accent" />
                    <span>Video / Highlight Reel</span>
                  </div>
                  <div className="inline-flex rounded-lg border border-warm-border bg-surface p-0.5 text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => setVideoMode("upload")}
                      className={cn(
                        "rounded-md px-2.5 py-1 cursor-pointer",
                        videoMode === "upload"
                          ? "bg-accent text-surface"
                          : "text-ink-secondary"
                      )}
                    >
                      Upload Video File
                    </button>
                    <button
                      type="button"
                      onClick={() => setVideoMode("url")}
                      className={cn(
                        "rounded-md px-2.5 py-1 cursor-pointer",
                        videoMode === "url"
                          ? "bg-accent text-surface"
                          : "text-ink-secondary"
                      )}
                    >
                      Paste Video URL
                    </button>
                  </div>
                </div>

                {videoMode === "upload" ? (
                  <div>
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-warm-border bg-surface px-4 py-5 text-center hover:border-accent">
                      <Upload className="h-5 w-5 text-accent" />
                      <span className="mt-1.5 text-xs font-semibold text-ink-primary">
                        Drop .mp4 or .mov file here, or click to upload
                      </span>
                      <input
                        type="file"
                        accept="video/mp4,video/quicktime,video/*"
                        className="hidden"
                        onChange={(e) => handleVideoFile(e.target.files)}
                      />
                    </label>
                    {uploadProgress !== null && (
                      <div className="mt-2">
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone">
                          <div
                            className="h-full bg-trust transition-all duration-300"
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                        <span className="text-[11px] text-trust font-semibold">
                          {uploadProgress === 100
                            ? "Video ready for preview"
                            : `Uploading... ${uploadProgress}%`}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <input
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="Paste public MP4, YouTube, or Vimeo URL..."
                    className="w-full rounded-xl border border-warm-border bg-surface px-3.5 py-2 text-xs"
                  />
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    placeholder="Reel title (e.g. Wedding Highlight Reel · 4K)"
                    className="rounded-xl border border-warm-border bg-surface px-3 py-2 text-xs"
                  />
                  <select
                    value={videoChapter}
                    onChange={(e) =>
                      setVideoChapter(
                        e.target.value as
                          | "Teaser"
                          | "Highlight"
                          | "Behind the Scenes"
                      )
                    }
                    className="rounded-xl border border-warm-border bg-surface px-3 py-2 text-xs"
                  >
                    <option value="Teaser">Chapter: Teaser</option>
                    <option value="Highlight">Chapter: Highlight</option>
                    <option value="Behind the Scenes">
                      Chapter: Behind the Scenes
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-warm-border bg-canvas px-6 py-4">
              <button
                type="button"
                onClick={() => onPreview(buildPayload("Draft"))}
                className="rounded-xl border border-warm-border bg-surface px-4 py-2 text-xs font-semibold text-ink-primary hover:border-accent cursor-pointer"
              >
                Preview as Client
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSave(buildPayload("Draft"))}
                  className="rounded-xl border border-warm-border bg-surface px-4 py-2 text-xs font-semibold text-ink-secondary hover:text-ink-primary cursor-pointer"
                >
                  Save as Draft
                </button>
                <button
                  type="button"
                  onClick={() => onSave(buildPayload("Published"))}
                  className="rounded-xl bg-accent px-5 py-2 text-xs font-semibold text-surface hover:bg-accent-hover cursor-pointer"
                >
                  Publish Portfolio
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
