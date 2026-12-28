"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Aperture,
  ArrowLeft,
  ArrowRight,
  Check,
  Lock,
} from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { cn } from "@/lib/utils/cn";

const STYLE_CARDS = [
  {
    id: "Candid",
    label: "Candid",
    img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=500&q=75",
  },
  {
    id: "Cinematic",
    label: "Cinematic",
    img: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=500&q=75",
  },
  {
    id: "Traditional",
    label: "Traditional",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=500&q=75",
  },
  {
    id: "Editorial",
    label: "Editorial",
    img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=500&q=75",
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const user = useClickonStore((s) => s.user);
  const signIn = useClickonStore((s) => s.signIn);
  const updateProfile = useClickonStore((s) => s.updateProfile);

  const role = user?.role ?? "event_client";
  const totalSteps = role === "creator" ? 4 : 3;
  const [step, setStep] = useState(1);

  // Shared & Event Client state
  const [fullName, setFullName] = useState(user?.name || "");
  const [city, setCity] = useState(user?.city || "Mumbai");
  const [eventType, setEventType] = useState("Wedding");
  const [selectedStyles, setSelectedStyles] = useState<string[]>(["Candid"]);
  const [budgetRange, setBudgetRange] = useState("₹50k – ₹1L");
  const [eventMonth, setEventMonth] = useState("Feb 2027");

  // Industry Client state
  const [companyName, setCompanyName] = useState("");
  const [titleRole, setTitleRole] = useState("Executive Producer");
  const [projectTypes, setProjectTypes] = useState<string[]>(["Fashion Editorial"]);
  const [cameraTier, setCameraTier] = useState("RED / ARRI");
  const [travelNeed, setTravelNeed] = useState("Pan-India + International");

  // Creator state
  const [travelWillingness, setTravelWillingness] = useState("International");
  const [portfolioTrack, setPortfolioTrack] = useState("Both — Dual Portfolio");
  const [cameraSystem, setCameraSystem] = useState("Sony Alpha / FX");
  const [experienceYears, setExperienceYears] = useState("5+ Years");
  const [startingPackage, setStartingPackage] = useState("₹65,000 / day");
  const [whatsapp, setWhatsapp] = useState("+91 98200 11223");
  const [phone, setPhone] = useState("+91 98200 11223");
  const [contactEmail, setContactEmail] = useState(user?.email || "studio@creator.in");

  const toggleMulti = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const handleFinish = () => {
    if (!user) {
      signIn({
        name: fullName || "Guest User",
        email: contactEmail,
        role,
        city,
        onboarded: true,
        preferredStyles: selectedStyles,
        companyName,
      });
    } else {
      updateProfile({
        name: fullName || user.name,
        city,
        onboarded: true,
        preferredStyles: selectedStyles,
        companyName,
      });
    }

    router.push(
      role === "creator"
        ? "/dashboard/creator"
        : role === "industry_client"
        ? "/dashboard/industry"
        : "/dashboard/event"
    );
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {/* Camera Aperture Progress Rail */}
      <div className="mb-8 border border-hairline bg-surface p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-accent">
            <Aperture className="h-4 w-4" strokeWidth={1.5} />
            <span className="telemetry text-[11px] uppercase">
              {role === "creator"
                ? "CREATOR STUDIO SETUP"
                : role === "industry_client"
                ? "INDUSTRY CASTING SETUP"
                : "EVENT CLIENT SETUP"}
            </span>
          </div>
          <span className="telemetry text-xs text-ink-primary">
            STEP 0{step} / 0{totalSteps}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <div
              key={idx}
              className={cn(
                "h-1.5 transition-colors",
                idx + 1 <= step ? "bg-accent" : "bg-hairline"
              )}
            />
          ))}
        </div>
      </div>

      {/* Form Card */}
      <div className="border border-hairline bg-surface p-6 sm:p-8">
        {/* EVENT CLIENT BRANCH */}
        {role === "event_client" && (
          <>
            {step === 1 && (
              <div className="space-y-4">
                <h1 className="font-display text-2xl font-bold text-ink-primary">
                  Tell us about your upcoming event
                </h1>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      FULL NAME
                    </label>
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Riya & Arjun"
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      CITY / COUNTRY
                    </label>
                    <input
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g., Udaipur, India"
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                    EVENT TYPE
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      "Wedding",
                      "Pre-Wedding",
                      "Reception",
                      "Engagement",
                      "Birthday",
                      "Corporate",
                    ].map((ev) => (
                      <button
                        key={ev}
                        type="button"
                        onClick={() => setEventType(ev)}
                        className={cn(
                          "border px-3 py-2 text-xs cursor-pointer transition-colors",
                          eventType === ev
                            ? "border-accent bg-accent-soft text-accent font-semibold"
                            : "border-hairline bg-canvas text-ink-secondary hover:text-ink-primary"
                        )}
                      >
                        {ev}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h1 className="font-display text-2xl font-bold text-ink-primary">
                  Select your preferred visual aesthetic
                </h1>
                <p className="text-xs text-ink-secondary">
                  Tap one or more photography styles to personalize your Event
                  Dashboard.
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {STYLE_CARDS.map((card) => {
                    const active = selectedStyles.includes(card.id);
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() =>
                          toggleMulti(selectedStyles, setSelectedStyles, card.id)
                        }
                        className={cn(
                          "group relative overflow-hidden border text-left cursor-pointer",
                          active ? "border-accent" : "border-hairline"
                        )}
                      >
                        <div className="aspect-[4/5] overflow-hidden">
                          <img
                            src={card.img}
                            alt={card.label}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex items-center justify-between bg-canvas/90 px-2.5 py-2">
                          <span className="text-xs font-medium text-ink-primary">
                            {card.label}
                          </span>
                          {active && <Check className="h-3.5 w-3.5 text-accent" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h1 className="font-display text-2xl font-bold text-ink-primary">
                  Budget &amp; Event Month
                </h1>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      ESTIMATED BUDGET RANGE
                    </label>
                    <select
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    >
                      <option>₹25k – ₹50k ($300 – $650)</option>
                      <option>₹50k – ₹1L ($650 – $1.2k)</option>
                      <option>₹1L – ₹2.5L ($1.2k – $3k)</option>
                      <option>₹2.5L+ ($3k+)</option>
                    </select>
                  </div>
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      TARGET EVENT MONTH
                    </label>
                    <select
                      value={eventMonth}
                      onChange={(e) => setEventMonth(e.target.value)}
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    >
                      <option>Jan 2027</option>
                      <option>Feb 2027</option>
                      <option>Mar 2027</option>
                      <option>Nov 2027</option>
                      <option>Dec 2027</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* INDUSTRY CLIENT BRANCH */}
        {role === "industry_client" && (
          <>
            {step === 1 && (
              <div className="space-y-4">
                <h1 className="font-display text-2xl font-bold text-ink-primary">
                  Production &amp; Brand Profile
                </h1>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      FULL NAME
                    </label>
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Kabir Malhotra"
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      COMPANY / PRODUCTION HOUSE / BRAND
                    </label>
                    <input
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g., Atelier Noir Films"
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                    ROLE / TITLE
                  </label>
                  <input
                    value={titleRole}
                    onChange={(e) => setTitleRole(e.target.value)}
                    className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h1 className="font-display text-2xl font-bold text-ink-primary">
                  Project Types &amp; Camera Tier
                </h1>
                <div>
                  <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                    PROJECT TYPES
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      "Cinema / Film",
                      "Fashion Editorial",
                      "Ad Commercial",
                      "Music Video",
                      "Product",
                    ].map((pt) => (
                      <button
                        key={pt}
                        type="button"
                        onClick={() =>
                          toggleMulti(projectTypes, setProjectTypes, pt)
                        }
                        className={cn(
                          "border px-3 py-2 text-xs cursor-pointer",
                          projectTypes.includes(pt)
                            ? "border-accent bg-accent-soft text-accent font-semibold"
                            : "border-hairline bg-canvas text-ink-secondary"
                        )}
                      >
                        {pt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                    PREFERRED CAMERA TIER
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["Sony FX", "Canon Cinema", "RED / ARRI", "Studio Rig"].map(
                      (tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setCameraTier(tier)}
                          className={cn(
                            "border px-3 py-2 text-xs cursor-pointer",
                            cameraTier === tier
                              ? "border-accent bg-accent-soft text-accent font-semibold"
                              : "border-hairline bg-canvas text-ink-secondary"
                          )}
                        >
                          {tier}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h1 className="font-display text-2xl font-bold text-ink-primary">
                  Location &amp; Travel Requirements
                </h1>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      BASE CITY
                    </label>
                    <input
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      TRAVEL NEED
                    </label>
                    <select
                      value={travelNeed}
                      onChange={(e) => setTravelNeed(e.target.value)}
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    >
                      <option>Local Crew Only</option>
                      <option>Pan-India + International</option>
                      <option>Remote Post-Production</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* CREATOR BRANCH */}
        {role === "creator" && (
          <>
            {step === 1 && (
              <div className="space-y-4">
                <h1 className="font-display text-2xl font-bold text-ink-primary">
                  Creator &amp; Studio Identity
                </h1>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      FULL NAME / STUDIO NAME
                    </label>
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Sen & Co. Visual Atelier"
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      BASE CITY
                    </label>
                    <input
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                    TRAVEL WILLINGNESS
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["Local", "National", "International"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTravelWillingness(t)}
                        className={cn(
                          "border px-3 py-2 text-xs cursor-pointer",
                          travelWillingness === t
                            ? "border-accent bg-accent-soft text-accent font-semibold"
                            : "border-hairline bg-canvas text-ink-secondary"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h1 className="font-display text-2xl font-bold text-ink-primary">
                  Select Your Portfolio Tracks
                </h1>
                <p className="text-xs text-ink-secondary">
                  CLICKON keeps Events and Passion &amp; Cinema strictly isolated
                  so wedding clients and commercial producers see tailored work.
                </p>
                <div className="space-y-2">
                  {[
                    "Events Only (Weddings & Occasions)",
                    "Passion & Cinema Only (Fashion, Film, Wildlife)",
                    "Both — Dual Portfolio",
                  ].map((trk) => (
                    <button
                      key={trk}
                      type="button"
                      onClick={() => setPortfolioTrack(trk)}
                      className={cn(
                        "flex w-full items-center justify-between border px-4 py-3 text-left text-xs cursor-pointer",
                        portfolioTrack === trk
                          ? "border-accent bg-accent-soft text-accent font-semibold"
                          : "border-hairline bg-canvas text-ink-primary"
                      )}
                    >
                      <span>{trk}</span>
                      {portfolioTrack === trk && <Check className="h-4 w-4" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h1 className="font-display text-2xl font-bold text-ink-primary">
                  Camera System &amp; Starting Rates
                </h1>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      PRIMARY CAMERA SYSTEM
                    </label>
                    <select
                      value={cameraSystem}
                      onChange={(e) => setCameraSystem(e.target.value)}
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    >
                      <option>Sony Alpha / FX</option>
                      <option>Canon EOS R / Cinema</option>
                      <option>Nikon Z</option>
                      <option>Fujifilm GFX / X</option>
                      <option>RED / ARRI / Blackmagic</option>
                      <option>DJI Cinema Drone</option>
                    </select>
                  </div>
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      EXPERIENCE
                    </label>
                    <select
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    >
                      <option>1–3 Years</option>
                      <option>3–5 Years</option>
                      <option>5+ Years</option>
                      <option>10+ Years</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                    STARTING PACKAGE RANGE
                  </label>
                  <input
                    value={startingPackage}
                    onChange={(e) => setStartingPackage(e.target.value)}
                    className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h1 className="font-display text-2xl font-bold text-ink-primary">
                    Direct Contact Details
                  </h1>
                  <span className="telemetry inline-flex items-center gap-1.5 border border-accent/40 bg-accent-soft px-2.5 py-1 text-[10px] text-accent">
                    <Lock className="h-3 w-3" />
                    Hidden behind subscription gate
                  </span>
                </div>
                <p className="text-xs text-ink-secondary">
                  Your WhatsApp, phone, and email remain masked to unsubscribed
                  visitors until they unlock your contact with a paid credit.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      WHATSAPP NUMBER
                    </label>
                    <input
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                      DIRECT PHONE
                    </label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                    STUDIO EMAIL
                  </label>
                  <input
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="mt-1 w-full border border-hairline bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
                  />
                </div>
              </div>
            )}
          </>
        )}

        {/* Navigation Footer */}
        <div className="mt-8 flex items-center justify-between border-t border-hairline pt-5">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="inline-flex items-center gap-1.5 border border-hairline px-4 py-2 text-xs text-ink-secondary hover:text-ink-primary disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          {step < totalSteps ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
              className="inline-flex items-center gap-1.5 bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas hover:bg-accent-hover cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinish}
              className="inline-flex items-center gap-1.5 bg-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas hover:bg-accent-hover cursor-pointer"
            >
              <span>Enter Dashboard</span>
              <Check className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
