"use client";

import { useState } from "react";
import { Check, Clock, Save, Wrench, Zap } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { TurnaroundSpeed } from "@/types";

const SPECIALTIES = [
  "Wedding & Pre-Wedding",
  "Candid & Documentary",
  "Fashion & Editorial",
  "Commercial / Ad Film",
  "Product & Food",
  "Drone & Aerial",
  "Birthday & Family",
  "Cinema / Narrative DoP",
];

const CAMERA_BODIES = [
  "Sony A7R V",
  "Sony FX6",
  "ARRI Alexa Mini LF",
  "RED V-Raptor",
  "Canon EOS R5",
  "Hasselblad X2D",
  "Nikon Z9",
];

const LENSES = [
  "50mm f/1.2 GM",
  "85mm f/1.4 GM",
  "24-70mm f/2.8 GM II",
  "Atlas Orion Anamorphic Set",
  "Cooke Panchro Classics",
  "RF 35mm f/1.4L",
];

export default function CreatorGearPage() {
  const [specialties, setSpecialties] = useState<string[]>([
    "Wedding & Pre-Wedding",
    "Fashion & Editorial",
  ]);
  const [turnaround, setTurnaround] = useState<TurnaroundSpeed>("24h Teaser");
  const [availableThisWeek, setAvailableThisWeek] = useState(true);
  const [selectedBodies, setSelectedBodies] = useState([
    "Sony A7R V",
    "Sony FX6",
  ]);
  const [selectedLenses, setSelectedLenses] = useState([
    "50mm f/1.2 GM",
    "85mm f/1.4 GM",
  ]);
  const [saved, setSaved] = useState(false);

  const toggle = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-warm-border pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 text-accent">
            <Wrench className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Profile Setup
            </span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
            Specialty Checklist, Turnaround &amp; Gear
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 1800);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-surface hover:bg-accent-hover cursor-pointer"
        >
          {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          <span>{saved ? "Profile Saved" : "Save Profile"}</span>
        </button>
      </div>

      {/* Turnaround & Last-Minute Availability Toggle */}
      <div className="card-elevated grid gap-5 rounded-2xl p-5 sm:grid-cols-2">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-ink-primary">
            <Clock className="h-4 w-4 text-accent" />
            <span>Turnaround Speed Promise</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {(["24h Teaser", "3-Day Teaser", "15-Day Album"] as const).map(
              (spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setTurnaround(spd)}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer",
                    turnaround === spd
                      ? "border-accent bg-accent text-surface"
                      : "border-warm-border bg-canvas text-ink-secondary"
                  )}
                >
                  {spd}
                </button>
              )
            )}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas p-4">
          <div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-ink-primary">
              <Zap className="h-4 w-4 text-accent" />
              <span>Available This Week</span>
            </div>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Highlight your studio for urgent last-minute bookings.
            </p>
          </div>
          <input
            type="checkbox"
            checked={availableThisWeek}
            onChange={(e) => setAvailableThisWeek(e.target.checked)}
            className="h-5 w-5 accent-[var(--accent)] cursor-pointer"
          />
        </div>
      </div>

      {/* Specialty Checklist Strip */}
      <div className="card-elevated rounded-2xl p-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-accent">
          Specialty Checklist
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {SPECIALTIES.map((item) => {
            const active = specialties.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggle(specialties, setSpecialties, item)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer transition-colors",
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-warm-border bg-canvas text-ink-secondary hover:text-ink-primary"
                )}
              >
                {active && <Check className="h-3.5 w-3.5" />}
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Camera Bodies & Lenses */}
      <div className="card-elevated rounded-2xl p-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-accent">
          Camera Bodies
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {CAMERA_BODIES.map((item) => {
            const active = selectedBodies.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggle(selectedBodies, setSelectedBodies, item)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer",
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-warm-border bg-canvas text-ink-secondary"
                )}
              >
                {active && <Check className="h-3.5 w-3.5" />}
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card-elevated rounded-2xl p-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-accent">
          Lenses &amp; Optics
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {LENSES.map((item) => {
            const active = selectedLenses.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggle(selectedLenses, setSelectedLenses, item)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer",
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-warm-border bg-canvas text-ink-secondary"
                )}
              >
                {active && <Check className="h-3.5 w-3.5" />}
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
