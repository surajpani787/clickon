"use client";

import { useState } from "react";
import { Check, Save, Wrench } from "lucide-react";
import { cn } from "@/lib/utils/cn";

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

const DRONES_LIGHTING = [
  "DJI Mavic 3 Cine",
  "DJI Inspire 3",
  "Custom Cinelifter FPV",
  "Profoto Pro-11",
  "Aputure 1200D Pro",
  "Astera Titan Tubes",
];

const EDITING_SUITES = [
  "DaVinci Resolve Studio",
  "Adobe Premiere Pro",
  "Lightroom Classic",
  "Capture One Pro",
  "Final Cut Pro",
];

export default function CreatorGearPage() {
  const [selectedBodies, setSelectedBodies] = useState([
    "Sony A7R V",
    "Sony FX6",
  ]);
  const [selectedLenses, setSelectedLenses] = useState([
    "50mm f/1.2 GM",
    "85mm f/1.4 GM",
  ]);
  const [selectedLighting, setSelectedLighting] = useState([
    "DJI Mavic 3 Cine",
    "Aputure 1200D Pro",
  ]);
  const [selectedSoftware, setSelectedSoftware] = useState([
    "DaVinci Resolve Studio",
    "Capture One Pro",
  ]);
  const [saved, setSaved] = useState(false);

  const toggle = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const renderGroup = (
    title: string,
    items: string[],
    selected: string[],
    setSelected: (v: string[]) => void
  ) => (
    <div className="border border-hairline bg-surface p-5">
      <h2 className="telemetry text-[11px] uppercase text-accent">{title}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => {
          const active = selected.includes(item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => toggle(selected, setSelected, item)}
              className={cn(
                "inline-flex items-center gap-1.5 border px-3 py-2 text-xs cursor-pointer transition-colors",
                active
                  ? "border-accent bg-accent-soft text-accent font-semibold"
                  : "border-hairline bg-canvas text-ink-secondary hover:text-ink-primary"
              )}
            >
              {active && <Check className="h-3 w-3" />}
              <span>{item}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2 text-accent">
            <Wrench className="h-4 w-4" strokeWidth={1.5} />
            <span className="telemetry text-[11px] uppercase">
              EQUIPMENT &amp; STUDIO PROFILE
            </span>
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
            Gear Kit &amp; Technical Specs
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 1800);
          }}
          className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas cursor-pointer"
        >
          {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          <span>{saved ? "Kit Saved" : "Save Gear Kit"}</span>
        </button>
      </div>

      {renderGroup("CAMERA BODIES", CAMERA_BODIES, selectedBodies, setSelectedBodies)}
      {renderGroup("PRIME & CINEMA LENSES", LENSES, selectedLenses, setSelectedLenses)}
      {renderGroup(
        "DRONES & LIGHTING RIGS",
        DRONES_LIGHTING,
        selectedLighting,
        setSelectedLighting
      )}
      {renderGroup(
        "POST-PRODUCTION & GRADING",
        EDITING_SUITES,
        selectedSoftware,
        setSelectedSoftware
      )}
    </div>
  );
}
