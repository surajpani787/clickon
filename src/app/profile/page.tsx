"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Camera,
  Check,
  Lock,
  Save,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { cn } from "@/lib/utils/cn";
import type { TurnaroundSpeed } from "@/types";

export default function MyProfilePage() {
  const user = useClickonStore((s) => s.user);
  const detectedCity = useClickonStore((s) => s.detectedCity);
  const updateProfile = useClickonStore((s) => s.updateProfile);

  const role = user?.role ?? "event_client";

  // Shared fields
  const [name, setName] = useState(user?.name || "");
  const [city, setCity] = useState(user?.city || detectedCity);
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");
  const [coverUrl, setCoverUrl] = useState(user?.coverUrl || "");
  const [phone, setPhone] = useState(user?.phone || "");

  // Event Client fields
  const [budgetRange, setBudgetRange] = useState(
    user?.budgetRange || "₹50k–₹1L"
  );
  const [eventNeeds, setEventNeeds] = useState<string[]>(
    user?.eventNeeds || ["Wedding Ceremony"]
  );

  // Industry Client fields
  const [designation, setDesignation] = useState(
    user?.designation || "Producer"
  );
  const [companyName, setCompanyName] = useState(user?.companyName || "");
  const [website, setWebsite] = useState(user?.website || "");
  const [socialUrl, setSocialUrl] = useState(user?.socialUrl || "");
  const [operatingRegions, setOperatingRegions] = useState(
    user?.operatingRegions || "Pan-India & UAE"
  );
  const [hiringType, setHiringType] = useState(
    user?.hiringType || "Project"
  );
  const [gstNumber, setGstNumber] = useState(user?.gstNumber || "");
  const [industryRoles, setIndustryRoles] = useState<string[]>(
    user?.industryRoles || ["Fashion & Editorial", "Ad Film"]
  );

  // Creator fields
  const [studioName, setStudioName] = useState(user?.studioName || "");
  const [bio, setBio] = useState(
    user?.bio ||
      "Documentary & editorial visual storyteller capturing honest light across India."
  );
  const [travelWillingness, setTravelWillingness] = useState<
    "Local" | "National" | "International"
  >(user?.travelWillingness || "National");
  const [languages, setLanguages] = useState<string[]>(
    user?.languages || ["English", "Hindi"]
  );
  const [experienceYears, setExperienceYears] = useState(
    user?.experienceYears || "6 Years"
  );
  const [startingPrice, setStartingPrice] = useState(
    user?.startingPrice || "₹65,000"
  );
  const [deliverables, setDeliverables] = useState<string[]>(
    user?.deliverables || ["Same-Day Edit", "Hardbound Album"]
  );
  const [turnaround, setTurnaround] = useState<TurnaroundSpeed>(
    user?.creatorTurnaround || "24h Teaser"
  );
  const [availableThisWeek, setAvailableThisWeek] = useState(
    user?.creatorAvailableThisWeek ?? true
  );
  const [specialties, setSpecialties] = useState<string[]>(
    user?.creatorSpecialties || ["Events: Wedding", "Cinema: Fashion Editorial"]
  );
  const [gearBodies, setGearBodies] = useState(
    (user?.gearBodies || ["Sony A7R V", "Sony FX6"]).join(", ")
  );
  const [gearLenses, setGearLenses] = useState(
    (user?.gearLenses || ["50mm f/1.2 GM", "85mm f/1.4 GM"]).join(", ")
  );
  const [privateWhatsapp, setPrivateWhatsapp] = useState(
    user?.privateWhatsapp || "+91 98204 71290"
  );
  const [privatePhone, setPrivatePhone] = useState(
    user?.privatePhone || "+91 98204 71290"
  );
  const [privateEmail, setPrivateEmail] = useState(
    user?.privateEmail || user?.email || "studio@shutterwork.in"
  );

  // Settings
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  // Real-time anti-leak warning for Creator Bio (no phone numbers or @handles)
  const bioHasLeak = useMemo(() => {
    const phonePattern = /(\+?\d[\d\s-]{6,}\d)/;
    const handlePattern = /@[a-zA-Z0-9._]{2,}/;
    return phonePattern.test(bio) || handlePattern.test(bio);
  }, [bio]);

  // Completion % for Hiring Partner & Creator
  const completionPct = useMemo(() => {
    if (role === "industry_client") {
      const checks = [
        name.trim(),
        designation.trim(),
        companyName.trim(),
        website.trim() || socialUrl.trim(),
        phone.trim(),
        city.trim(),
        operatingRegions.trim(),
      ];
      return Math.round((checks.filter(Boolean).length / checks.length) * 100);
    }
    if (role === "creator") {
      const checks = [
        name.trim(),
        studioName.trim(),
        bio.trim() && !bioHasLeak,
        city.trim(),
        startingPrice.trim(),
        gearBodies.trim(),
        privateWhatsapp.trim(),
        privateEmail.trim(),
      ];
      return Math.round((checks.filter(Boolean).length / checks.length) * 100);
    }
    return 100;
  }, [
    role,
    name,
    designation,
    companyName,
    website,
    socialUrl,
    phone,
    city,
    operatingRegions,
    studioName,
    bio,
    bioHasLeak,
    startingPrice,
    gearBodies,
    privateWhatsapp,
    privateEmail,
  ]);

  const handleImageUpload = (
    file: File | undefined,
    setter: (url: string) => void
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setter(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleItem = (
    list: string[],
    setList: (v: string[]) => void,
    item: string
  ) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      city,
      avatarUrl,
      coverUrl,
      phone,
      budgetRange,
      eventNeeds,
      designation,
      companyName,
      website,
      socialUrl,
      operatingRegions,
      hiringType,
      gstNumber,
      industryRoles,
      studioName,
      bio,
      travelWillingness,
      languages,
      experienceYears,
      startingPrice,
      deliverables,
      creatorTurnaround: turnaround,
      creatorAvailableThisWeek: availableThisWeek,
      creatorSpecialties: specialties,
      gearBodies: gearBodies
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      gearLenses: gearLenses
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      privateWhatsapp,
      privatePhone,
      privateEmail,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-warm-border bg-surface p-8">
          <h1 className="font-display text-2xl font-bold text-ink-primary">
            Sign in to view your profile
          </h1>
          <p className="mt-2 text-sm text-ink-secondary">
            Manage your account details, preferences, and privacy settings.
          </p>
          <Link
            href="/auth?redirect=/profile"
            className="mt-5 inline-block rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-surface"
          >
            Log In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header + Completion Banner (for Mandatory Roles) */}
      <div className="border-b border-warm-border pb-6">
        <h1 className="font-display text-2xl font-bold text-ink-primary sm:text-3xl">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          {role === "creator"
            ? "Complete your Creator profile so clients can discover your work and unlock your direct contact."
            : role === "industry_client"
            ? "Complete your Hiring Partner profile to unlock Casting Boards and verified crew details."
            : "Update your event preferences anytime—optional for browsing."}
        </p>

        {role !== "event_client" && (
          <div className="mt-5 rounded-xl border border-warm-border bg-surface p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-ink-primary">
                Profile Completion ({completionPct}%)
              </span>
              <span
                className={
                  completionPct === 100 ? "text-trust" : "text-accent"
                }
              >
                {completionPct === 100
                  ? "Ready for Publishing"
                  : "Complete required fields"}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone">
              <div
                className={cn(
                  "h-full transition-all duration-300",
                  completionPct === 100 ? "bg-trust" : "bg-accent"
                )}
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Avatar & Cover Upload */}
        <section className="rounded-2xl border border-warm-border bg-surface p-6 space-y-4">
          <h2 className="font-display text-base font-bold text-ink-primary">
            {role === "industry_client"
              ? "Profile Photo / Company Logo"
              : "Profile Photo"}
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Avatar preview"
                className="h-16 w-16 rounded-full border border-warm-border object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-stone text-ink-secondary">
                <Camera className="h-6 w-6" />
              </div>
            )}
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-warm-border bg-canvas px-4 py-2 text-xs font-semibold text-ink-primary hover:border-accent">
              <Upload className="h-3.5 w-3.5 text-accent" />
              <span>Upload Photo</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleImageUpload(e.target.files?.[0], setAvatarUrl)
                }
              />
            </label>
          </div>

          {role === "creator" && (
            <div className="pt-2">
              <label className="block text-xs font-semibold text-ink-primary">
                Studio Cover Banner
              </label>
              <div className="mt-2 flex flex-wrap items-center gap-4">
                {coverUrl && (
                  <img
                    src={coverUrl}
                    alt="Studio cover"
                    className="h-16 w-28 rounded-xl border border-warm-border object-cover"
                  />
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-warm-border bg-canvas px-4 py-2 text-xs font-semibold text-ink-primary hover:border-accent">
                  <Upload className="h-3.5 w-3.5 text-accent" />
                  <span>Upload Studio Cover</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files?.[0], setCoverUrl)
                    }
                  />
                </label>
              </div>
            </div>
          )}
        </section>

        {/* EVENT CLIENT PROFILE */}
        {role === "event_client" && (
          <section className="rounded-2xl border border-warm-border bg-surface p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-ink-primary">
              Personal Details (Optional)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Full Name
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  City (Auto-detected)
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Email (Read-only)
                </label>
                <input
                  readOnly
                  value={user.email}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-stone/60 px-3.5 py-2.5 text-sm text-ink-secondary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98..."
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-primary">
                Preferred Event Types
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  "Wedding Ceremony",
                  "Pre-Wedding",
                  "Reception / Sangeet",
                  "Birthday / Family",
                  "Corporate Event",
                ].map((ev) => {
                  const active = eventNeeds.includes(ev);
                  return (
                    <button
                      key={ev}
                      type="button"
                      onClick={() => toggleItem(eventNeeds, setEventNeeds, ev)}
                      className={cn(
                        "rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer",
                        active
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-warm-border bg-canvas text-ink-secondary"
                      )}
                    >
                      {ev}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-primary">
                Budget Range
              </label>
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="mt-1 w-full max-w-xs rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
              >
                <option>Under ₹25k</option>
                <option>₹25k–₹50k</option>
                <option>₹50k–₹1L</option>
                <option>₹1L+</option>
              </select>
            </div>
          </section>
        )}

        {/* HIRING PARTNER PROFILE */}
        {role === "industry_client" && (
          <section className="rounded-2xl border border-warm-border bg-surface p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-ink-primary">
              Company &amp; Hiring Details (Mandatory)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Full Name *
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Role / Designation *
                </label>
                <input
                  required
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  placeholder="Producer, Casting Director, Brand Manager"
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Company / Production House / Brand *
                </label>
                <input
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Work Email
                </label>
                <input
                  readOnly
                  value={user.email}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-stone/60 px-3.5 py-2.5 text-sm text-ink-secondary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Website URL
                </label>
                <input
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourcompany.com"
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Instagram / LinkedIn URL
                </label>
                <input
                  value={socialUrl}
                  onChange={(e) => setSocialUrl(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Direct Phone *
                </label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98..."
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Primary City &amp; Operating Regions *
                </label>
                <input
                  required
                  value={operatingRegions}
                  onChange={(e) => setOperatingRegions(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Typical Hiring Type
                </label>
                <select
                  value={hiringType}
                  onChange={(e) => setHiringType(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                >
                  <option>Freelance</option>
                  <option>Retainer</option>
                  <option>Project</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Company Verification / GST (Optional)
                </label>
                <input
                  value={gstNumber}
                  onChange={(e) => setGstNumber(e.target.value)}
                  placeholder="e.g., 27AABCU9603R1ZM"
                  className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-primary">
                Typical Project Types
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {["Fashion", "Ad Film", "Cinema", "Product", "Music Video"].map(
                  (pt) => {
                    const active = industryRoles.includes(pt);
                    return (
                      <button
                        key={pt}
                        type="button"
                        onClick={() =>
                          toggleItem(industryRoles, setIndustryRoles, pt)
                        }
                        className={cn(
                          "rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer",
                          active
                            ? "border-accent bg-accent-soft text-accent"
                            : "border-warm-border bg-canvas text-ink-secondary"
                        )}
                      >
                        {pt}
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          </section>
        )}

        {/* CREATOR PROFILE */}
        {role === "creator" && (
          <>
            <section className="rounded-2xl border border-warm-border bg-surface p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-ink-primary">
                Studio Identity &amp; Bio (Mandatory)
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Full Name *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Studio Name *
                  </label>
                  <input
                    required
                    value={studioName}
                    onChange={(e) => setStudioName(e.target.value)}
                    placeholder="e.g., Sen & Co. Visual Atelier"
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Base City (Auto-detected)
                  </label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Travel Willingness
                  </label>
                  <select
                    value={travelWillingness}
                    onChange={(e) =>
                      setTravelWillingness(
                        e.target.value as "Local" | "National" | "International"
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  >
                    <option value="Local">Local</option>
                    <option value="National">National</option>
                    <option value="International">International</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Years of Experience
                  </label>
                  <input
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Starting Package Price (INR / USD) *
                  </label>
                  <input
                    required
                    value={startingPrice}
                    onChange={(e) => setStartingPrice(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Tagline / Bio (No phone numbers or @handles)
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className={cn(
                    "mt-1 w-full rounded-xl border bg-canvas px-3.5 py-2.5 text-sm focus:outline-none",
                    bioHasLeak
                      ? "border-ink-primary"
                      : "border-warm-border focus:border-accent"
                  )}
                />
                {bioHasLeak && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-ink-primary">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>
                      Anti-leak warning: Please remove phone numbers or @handles
                      from your public bio. Use the Private Contact section
                      below.
                    </span>
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Turnaround Promise
                  </label>
                  <select
                    value={turnaround}
                    onChange={(e) =>
                      setTurnaround(e.target.value as TurnaroundSpeed)
                    }
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  >
                    <option value="24h Teaser">24h Teaser</option>
                    <option value="3-Day Teaser">3-Day Teaser</option>
                    <option value="15-Day Album">15-Day Album</option>
                  </select>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-4 py-3">
                  <div>
                    <div className="text-xs font-bold text-ink-primary">
                      Available This Week
                    </div>
                    <div className="text-[11px] text-ink-secondary">
                      Open for urgent bookings
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={availableThisWeek}
                    onChange={(e) => setAvailableThisWeek(e.target.checked)}
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Languages Spoken
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["English", "Hindi", "Odia", "Marathi", "Tamil", "Malayalam"].map(
                    (lang) => {
                      const active = languages.includes(lang);
                      return (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => toggleItem(languages, setLanguages, lang)}
                          className={cn(
                            "rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer",
                            active
                              ? "border-accent bg-accent-soft text-accent"
                              : "border-warm-border bg-canvas text-ink-secondary"
                          )}
                        >
                          {lang}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Deliverables Included
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[
                    "Drone",
                    "Same-Day Edit",
                    "Hardbound Album",
                    "Raw Footage",
                  ].map((del) => {
                    const active = deliverables.includes(del);
                    return (
                      <button
                        key={del}
                        type="button"
                        onClick={() =>
                          toggleItem(deliverables, setDeliverables, del)
                        }
                        className={cn(
                          "rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer",
                          active
                            ? "border-accent bg-accent-soft text-accent"
                            : "border-warm-border bg-canvas text-ink-secondary"
                        )}
                      >
                        {del}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Gear Kit & Categories */}
            <section className="rounded-2xl border border-warm-border bg-surface p-6 space-y-4">
              <h2 className="font-display text-base font-bold text-ink-primary">
                Gear Kit &amp; Category Checklist
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Camera Bodies (comma separated)
                  </label>
                  <input
                    value={gearBodies}
                    onChange={(e) => setGearBodies(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Lenses (comma separated)
                  </label>
                  <input
                    value={gearLenses}
                    onChange={(e) => setGearLenses(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-primary">
                  Categories (Events + Cinema &amp; Art)
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[
                    "Events: Wedding",
                    "Events: Pre-Wedding",
                    "Events: Birthday & Family",
                    "Cinema: Fashion Editorial",
                    "Cinema: Ad Film / DoP",
                    "Cinema: Wildlife & Drone",
                  ].map((cat) => {
                    const active = specialties.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          toggleItem(specialties, setSpecialties, cat)
                        }
                        className={cn(
                          "rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer",
                          active
                            ? "border-accent bg-accent-soft text-accent"
                            : "border-warm-border bg-canvas text-ink-secondary"
                        )}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Private Contact Section */}
            <section className="rounded-2xl border border-warm-border bg-surface p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-ink-primary">
                  Private Contact Details
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-trust-soft px-2.5 py-1 text-[11px] font-semibold text-trust">
                  <Lock className="h-3 w-3" />
                  Locked behind subscription gate
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    WhatsApp Number *
                  </label>
                  <input
                    required
                    value={privateWhatsapp}
                    onChange={(e) => setPrivateWhatsapp(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Direct Phone *
                  </label>
                  <input
                    required
                    value={privatePhone}
                    onChange={(e) => setPrivatePhone(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-primary">
                    Studio Email *
                  </label>
                  <input
                    required
                    value={privateEmail}
                    onChange={(e) => setPrivateEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </section>
          </>
        )}

        {/* Account Settings */}
        <section
          id="settings"
          className="rounded-2xl border border-warm-border bg-surface p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-trust" />
            <h2 className="font-display text-base font-bold text-ink-primary">
              Account Settings &amp; Notifications
            </h2>
          </div>
          <div className="space-y-2.5">
            <label className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-4 py-3 text-xs font-medium text-ink-primary cursor-pointer">
              <span>Email alerts for new contact unlocks &amp; messages</span>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="accent-[var(--accent)]"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-warm-border bg-canvas px-4 py-3 text-xs font-medium text-ink-primary cursor-pointer">
              <span>WhatsApp notifications for urgent bookings</span>
              <input
                type="checkbox"
                checked={whatsappAlerts}
                onChange={(e) => setWhatsappAlerts(e.target.checked)}
                className="accent-[var(--accent)]"
              />
            </label>
          </div>
        </section>

        <div className="flex items-center justify-end gap-3">
          <button
            type="submit"
            disabled={role === "creator" && bioHasLeak}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-surface hover:bg-accent-hover disabled:opacity-50 cursor-pointer transition-colors"
          >
            {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            <span>{saved ? "Profile Saved" : "Save Profile Changes"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
