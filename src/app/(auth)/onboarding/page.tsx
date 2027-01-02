"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { cn } from "@/lib/utils/cn";

const EVENT_NEEDS = [
  "Wedding Ceremony",
  "Pre-Wedding",
  "Reception / Sangeet / Engagement",
  "Birthday / Private Party",
  "Naming Ceremony / Maternity",
  "Religious / Cultural Function",
  "Corporate Event",
];

const EVENT_STYLE_CARDS = [
  {
    id: "Candid",
    label: "Candid",
    img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=500&q=75",
  },
  {
    id: "Traditional",
    label: "Traditional",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=500&q=75",
  },
  {
    id: "Cinematic",
    label: "Cinematic",
    img: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=500&q=75",
  },
  {
    id: "Editorial",
    label: "Editorial",
    img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=500&q=75",
  },
];

const INDUSTRY_ROLES = [
  "Fashion & Editorial Photographer",
  "Cinematographer / DoP",
  "Commercial / Ad Film Videographer",
  "Brand / Product Photographer",
  "Music Video / Short Film Crew",
  "Drone / Aerial Operator",
  "Wildlife / Documentary",
  "Editor / Colorist",
];

export default function OnboardingPage() {
  const router = useRouter();
  const user = useClickonStore((s) => s.user);
  const updateProfile = useClickonStore((s) => s.updateProfile);

  const role = user?.role ?? "event_client";
  const [step, setStep] = useState<1 | 2>(1);

  // Event Client state
  const [eventNeeds, setEventNeeds] = useState<string[]>(["Wedding Ceremony"]);
  const [preferredStyles, setPreferredStyles] = useState<string[]>(["Candid"]);
  const [city, setCity] = useState(user?.city || "Mumbai");
  const [budgetRange, setBudgetRange] = useState("₹50k–₹1L");

  // Industry Client state
  const [industryRoles, setIndustryRoles] = useState<string[]>([
    "Fashion & Editorial Photographer",
  ]);
  const [travelScope, setTravelScope] = useState("Pan-India + International");
  const [hiringType, setHiringType] = useState("One-Time Project");

  const toggleItem = (
    list: string[],
    setList: (v: string[]) => void,
    item: string
  ) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const finish = () => {
    updateProfile({
      onboarded: true,
      city,
      eventNeeds,
      preferredStyles,
      budgetRange,
      industryRoles,
      hiringType,
    });
    router.push(
      role === "industry_client" ? "/dashboard/industry" : "/dashboard/event"
    );
  };

  const handleSkip = () => {
    updateProfile({ onboarded: true });
    router.push(
      role === "industry_client" ? "/dashboard/industry" : "/dashboard/event"
    );
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {/* Progress Header */}
      <div className="card-elevated mb-6 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              {role === "industry_client"
                ? "Industry & Brand Setup"
                : "Event Preferences"}
            </span>
            <p className="text-xs text-ink-secondary">
              Step {step} of 2 · Used to pre-fill your WhatsApp briefs
            </p>
          </div>
          <button
            type="button"
            onClick={handleSkip}
            className="rounded-lg border border-warm-border bg-canvas px-3 py-1.5 text-xs font-semibold text-ink-secondary hover:text-ink-primary cursor-pointer"
          >
            Skip for now
          </button>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="h-1.5 rounded-full bg-accent" />
          <div
            className={cn(
              "h-1.5 rounded-full transition-colors",
              step === 2 ? "bg-accent" : "bg-warm-border"
            )}
          />
        </div>
      </div>

      {/* Main Card */}
      <div className="card-elevated rounded-2xl p-6 sm:p-8">
        {role === "event_client" ? (
          step === 1 ? (
            <div className="space-y-4">
              <h1 className="font-display text-2xl font-bold text-ink-primary">
                What events are you planning?
              </h1>
              <p className="text-sm text-ink-secondary">
                Select all that apply so we can match the right studios.
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {EVENT_NEEDS.map((need) => {
                  const checked = eventNeeds.includes(need);
                  return (
                    <button
                      key={need}
                      type="button"
                      onClick={() =>
                        toggleItem(eventNeeds, setEventNeeds, need)
                      }
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer",
                        checked
                          ? "border-accent bg-accent-soft text-ink-primary font-semibold"
                          : "border-warm-border bg-canvas text-ink-secondary hover:text-ink-primary"
                      )}
                    >
                      <span>{need}</span>
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-md border",
                          checked
                            ? "border-accent bg-accent text-surface"
                            : "border-warm-border bg-surface"
                        )}
                      >
                        {checked && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl font-bold text-ink-primary">
                  Style, City &amp; Budget
                </h1>
                <p className="mt-1 text-sm text-ink-secondary">
                  Pick your preferred photography styles.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {EVENT_STYLE_CARDS.map((card) => {
                    const active = preferredStyles.includes(card.id);
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() =>
                          toggleItem(
                            preferredStyles,
                            setPreferredStyles,
                            card.id
                          )
                        }
                        className={cn(
                          "group overflow-hidden rounded-xl border text-left cursor-pointer transition-all",
                          active
                            ? "border-accent ring-2 ring-accent/30"
                            : "border-warm-border"
                        )}
                      >
                        <div className="aspect-[4/5] overflow-hidden">
                          <img
                            src={card.img}
                            alt={card.label}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex items-center justify-between bg-surface px-3 py-2">
                          <span className="text-xs font-semibold text-ink-primary">
                            {card.label}
                          </span>
                          {active && <Check className="h-3.5 w-3.5 text-accent" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Event City
                  </label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Udaipur, Mumbai"
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm text-ink-primary focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Rough Budget Range
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm text-ink-primary focus:border-accent focus:outline-none"
                  >
                    <option>Under ₹25k</option>
                    <option>₹25k–₹50k</option>
                    <option>₹50k–₹1L</option>
                    <option>₹1L+</option>
                  </select>
                </div>
              </div>
            </div>
          )
        ) : step === 1 ? (
          <div className="space-y-4">
            <h1 className="font-display text-2xl font-bold text-ink-primary">
              Who are you looking to hire?
            </h1>
            <p className="text-sm text-ink-secondary">
              Select all roles you need for your upcoming shoots.
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {INDUSTRY_ROLES.map((item) => {
                const checked = industryRoles.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      toggleItem(industryRoles, setIndustryRoles, item)
                    }
                    className={cn(
                      "flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer",
                      checked
                        ? "border-accent bg-accent-soft text-ink-primary font-semibold"
                        : "border-warm-border bg-canvas text-ink-secondary hover:text-ink-primary"
                    )}
                  >
                    <span>{item}</span>
                    <span
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-md border",
                        checked
                          ? "border-accent bg-accent text-surface"
                          : "border-warm-border bg-surface"
                      )}
                    >
                      {checked && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <h1 className="font-display text-2xl font-bold text-ink-primary">
              Location &amp; Hiring Type
            </h1>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Primary City
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm text-ink-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Travel Scope
                </label>
                <select
                  value={travelScope}
                  onChange={(e) => setTravelScope(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm text-ink-primary"
                >
                  <option>Local Crew Only</option>
                  <option>Pan-India + International</option>
                  <option>Remote Post-Production</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-primary">
                Hiring Type
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {["One-Time Project", "Freelance Crew", "Monthly Retainer"].map(
                  (ht) => (
                    <button
                      key={ht}
                      type="button"
                      onClick={() => setHiringType(ht)}
                      className={cn(
                        "rounded-xl border px-4 py-2.5 text-xs font-semibold cursor-pointer",
                        hiringType === ht
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-warm-border bg-canvas text-ink-secondary"
                      )}
                    >
                      {ht}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* Footer Buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-warm-border pt-5">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-warm-border px-4 py-2.5 text-xs font-semibold text-ink-secondary hover:text-ink-primary disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          {step === 1 ? (
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-surface hover:bg-accent-hover cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={finish}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-surface hover:bg-accent-hover cursor-pointer"
            >
              <span>Go to Dashboard</span>
              <Check className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
