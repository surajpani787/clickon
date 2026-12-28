"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Aperture,
  Camera,
  Clapperboard,
  HeartHandshake,
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
import { ViewfinderFrame } from "@/components/viewfinder/ViewfinderFrame";
import { cn } from "@/lib/utils/cn";
import type { UserRole } from "@/types";

const authSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().optional(),
});

type AuthFormValues = z.infer<typeof authSchema>;

const ROLES: {
  id: UserRole;
  title: string;
  desc: string;
  icon: typeof HeartHandshake;
}[] = [
  {
    id: "event_client",
    title: "Event Client",
    desc: "Planning a wedding, birthday, family, or corporate event.",
    icon: HeartHandshake,
  },
  {
    id: "industry_client",
    title: "Industry / Hiring Client",
    desc: "Producer, casting director, fashion brand, or manager hiring DoPs or editorial talent.",
    icon: Clapperboard,
  },
  {
    id: "creator",
    title: "Creator",
    desc: "Photographer, videographer, cinematographer, drone pilot, or studio building a dual portfolio.",
    icon: Camera,
  },
];

function AuthPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect");
  const initialMode = searchParams.get("mode") === "signup" ? "signup" : "signin";
  const signIn = useClickonStore((s) => s.signIn);
  const [mode, setMode] = useState<"signin" | "signup">(initialMode);
  const [selectedRole, setSelectedRole] = useState<UserRole>("event_client");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
  });

  const completeAuth = (email: string, name?: string) => {
    const derivedName =
      name && name.trim().length > 0
        ? name.trim()
        : email.split("@")[0].replace(/[._-]/g, " ");
    signIn({
      name: derivedName,
      email,
      role: selectedRole,
      city: "Mumbai",
      onboarded: mode === "signin",
    });
    if (mode === "signup") {
      router.push("/onboarding");
    } else if (redirectTarget) {
      router.push(redirectTarget);
    } else {
      router.push(
        selectedRole === "creator"
          ? "/dashboard/creator"
          : selectedRole === "industry_client"
          ? "/dashboard/industry"
          : "/dashboard/event"
      );
    }
  };

  const handleGoogleAuth = () => {
    completeAuth("alex.studio@gmail.com", "Alex Mercer");
  };

  const onSubmit = (values: AuthFormValues) => {
    completeAuth(values.email, values.name);
  };

  return (
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl lg:grid-cols-2">
      {/* Left Panel: Editorial Monochrome Frame */}
      <div className="relative hidden lg:flex flex-col justify-between border-r border-hairline bg-surface p-8">
        <ViewfinderFrame
          alwaysShowBrackets
          frameLabel="ISO 400 · LEICA M11 MONOCHROM · 35MM"
          className="relative flex-1 overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85"
            alt="Analog camera studio"
            className="h-full w-full object-cover grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 z-10">
            <span className="telemetry text-[11px] uppercase text-accent">
              DIRECT VISUAL ACCESS
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-ink-primary">
              No Agencies. No Escrow. Just Craft.
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Whether you are hiring a DoP for a 2.39:1 commercial or booking a
              candid wedding storyteller, CLICKON connects you directly.
            </p>
          </div>
        </ViewfinderFrame>
      </div>

      {/* Right Panel: Recessed Matte-Dark Auth Card */}
      <div className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md border border-hairline bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div className="flex items-center gap-2">
              <Aperture className="h-5 w-5 text-accent" strokeWidth={1.5} />
              <span className="font-display text-lg font-bold text-ink-primary">
                {mode === "signup" ? "Create CLICKON Account" : "Welcome Back"}
              </span>
            </div>
            <div className="inline-flex border border-hairline bg-canvas p-0.5 font-mono text-[10px]">
              <button
                type="button"
                onClick={() => setMode("signup")}
                className={cn(
                  "px-2.5 py-1 cursor-pointer transition-colors",
                  mode === "signup"
                    ? "bg-accent text-canvas font-semibold"
                    : "text-ink-secondary"
                )}
              >
                SIGN UP
              </button>
              <button
                type="button"
                onClick={() => setMode("signin")}
                className={cn(
                  "px-2.5 py-1 cursor-pointer transition-colors",
                  mode === "signin"
                    ? "bg-accent text-canvas font-semibold"
                    : "text-ink-secondary"
                )}
              >
                LOG IN
              </button>
            </div>
          </div>

          {/* Mandatory 3-Role Picker */}
          <div className="mt-5">
            <label className="telemetry block text-[10px] uppercase text-ink-secondary">
              SELECT YOUR ROLE {mode === "signup" ? "(REQUIRED)" : ""}
            </label>
            <div className="mt-2 space-y-2">
              {ROLES.map((r) => {
                const Icon = r.icon;
                const active = selectedRole === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRole(r.id)}
                    className={cn(
                      "flex w-full items-start gap-3 border p-3 text-left transition-colors cursor-pointer",
                      active
                        ? "border-accent bg-accent-soft"
                        : "border-hairline bg-canvas/50 hover:border-accent/50"
                    )}
                  >
                    <Icon
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        active ? "text-accent" : "text-ink-secondary"
                      )}
                      strokeWidth={1.5}
                    />
                    <div>
                      <div className="text-xs font-semibold text-ink-primary">
                        {r.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-ink-secondary">
                        {r.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Google OAuth */}
          <button
            type="button"
            onClick={handleGoogleAuth}
            className="mt-5 flex w-full items-center justify-center gap-2.5 border border-hairline bg-elevated py-2.5 text-xs font-semibold text-ink-primary transition-colors hover:border-accent cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
              />
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
              />
              <path
                fill="#FBBC05"
                d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 12.3s.6 3.3 1.6 5.3l3.7-2.8z"
              />
              <path
                fill="#34A853"
                d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5L1.6 16.6C3.5 20.4 7.4 23.5 12 23.5z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="my-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-hairline" />
            <span className="telemetry text-[10px] text-ink-secondary">
              OR WITH EMAIL
            </span>
            <div className="h-px flex-1 bg-hairline" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {mode === "signup" && (
              <div>
                <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                  FULL NAME / STUDIO NAME
                </label>
                <input
                  type="text"
                  placeholder="e.g., Priya Sharma"
                  {...register("name")}
                  className="mt-1 w-full border border-hairline bg-canvas px-3 py-2 text-xs text-ink-primary placeholder:text-ink-secondary/50 focus:border-accent focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                EMAIL ADDRESS
              </label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-2.5 h-3.5 w-3.5 text-ink-secondary" />
                <input
                  type="email"
                  placeholder="you@studio.com"
                  {...register("email")}
                  className="w-full border border-hairline bg-canvas py-2 pl-9 pr-3 text-xs text-ink-primary placeholder:text-ink-secondary/50 focus:border-accent focus:outline-none"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-[11px] text-rec">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="telemetry block text-[10px] uppercase text-ink-secondary">
                PASSWORD
              </label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-2.5 h-3.5 w-3.5 text-ink-secondary" />
                <input
                  type="password"
                  placeholder="••••••••"
                  {...register("password")}
                  className="w-full border border-hairline bg-canvas py-2 pl-9 pr-3 text-xs text-ink-primary placeholder:text-ink-secondary/50 focus:border-accent focus:outline-none"
                />
              </div>
              {errors.password && (
                <p className="mt-1 text-[11px] text-rec">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 bg-accent py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas hover:bg-accent-hover transition-colors cursor-pointer"
            >
              <span>
                {mode === "signup" ? "Continue to Onboarding" : "Sign In"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 telemetry text-xs text-ink-secondary">
          LOADING AUTHENTICATION...
        </div>
      }
    >
      <AuthPageContent />
    </Suspense>
  );
}
