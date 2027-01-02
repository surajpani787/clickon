"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight,
  Camera,
  Clapperboard,
  HeartHandshake,
  Lock,
  Mail,
} from "lucide-react";
import { useClickonStore } from "@/store/useClickonStore";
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
    desc: "Brand, producer, or manager hiring DoPs or editorial talent.",
    icon: Clapperboard,
  },
  {
    id: "creator",
    title: "Creator",
    desc: "Photographer, filmmaker, drone pilot, or studio.",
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
    defaultValues: { email: "", password: "", name: "" },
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
      onboarded: mode === "signin" || selectedRole === "creator",
    });

    if (selectedRole === "creator") {
      router.push("/dashboard/creator");
    } else if (mode === "signup") {
      router.push("/onboarding");
    } else if (redirectTarget) {
      router.push(redirectTarget);
    } else {
      router.push(
        selectedRole === "industry_client"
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
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl items-center justify-center px-4 py-12 sm:px-6">
      <div className="card-elevated w-full rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-warm-border pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-surface">
              <Camera className="h-4 w-4" />
            </span>
            <div>
              <h1 className="font-display text-xl font-bold text-ink-primary">
                {mode === "signup" ? "Join ShutterWork Free" : "Welcome Back"}
              </h1>
              <p className="text-xs text-ink-secondary">
                Direct contact · 0% commission
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-xl border border-warm-border bg-canvas p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={cn(
                "rounded-lg px-3 py-1.5 cursor-pointer transition-colors",
                mode === "signup"
                  ? "bg-accent text-surface"
                  : "text-ink-secondary hover:text-ink-primary"
              )}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={cn(
                "rounded-lg px-3 py-1.5 cursor-pointer transition-colors",
                mode === "signin"
                  ? "bg-accent text-surface"
                  : "text-ink-secondary hover:text-ink-primary"
              )}
            >
              Log In
            </button>
          </div>
        </div>

        {/* 3-Card Role Selection */}
        <div className="mt-5">
          <label className="block text-xs font-bold uppercase tracking-wider text-ink-secondary">
            I am joining as
          </label>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
            {ROLES.map((r) => {
              const Icon = r.icon;
              const active = selectedRole === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRole(r.id)}
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer",
                    active
                      ? "border-accent bg-accent-soft ring-1 ring-accent/40"
                      : "border-warm-border bg-canvas hover:border-accent/50"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-5 w-5",
                      active ? "text-accent" : "text-ink-secondary"
                    )}
                  />
                  <div className="mt-2 text-xs font-bold text-ink-primary">
                    {r.title}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-ink-secondary">
                    {r.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Continue with Google */}
        <button
          type="button"
          onClick={handleGoogleAuth}
          className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl border border-warm-border bg-surface py-3 text-sm font-semibold text-ink-primary shadow-xs transition-colors hover:border-accent cursor-pointer"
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

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-warm-border" />
          <span className="text-xs font-medium text-ink-secondary">
            or with email
          </span>
          <div className="h-px flex-1 bg-warm-border" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-semibold text-ink-primary">
                Full Name {selectedRole === "creator" ? "/ Studio Name" : ""}
              </label>
              <input
                type="text"
                placeholder="e.g., Priya Sharma"
                {...register("name")}
                className="mt-1 w-full rounded-xl border border-warm-border bg-canvas px-3.5 py-2.5 text-sm text-ink-primary focus:border-accent focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-ink-primary">
              Email Address
            </label>
            <div className="relative mt-1">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-ink-secondary" />
              <input
                type="email"
                placeholder="you@example.com"
                {...register("email")}
                className="w-full rounded-xl border border-warm-border bg-canvas py-2.5 pl-10 pr-3.5 text-sm text-ink-primary focus:border-accent focus:outline-none"
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-ink-primary">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-primary">
              Password
            </label>
            <div className="relative mt-1">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-ink-secondary" />
              <input
                type="password"
                placeholder="••••••••"
                {...register("password")}
                className="w-full rounded-xl border border-warm-border bg-canvas py-2.5 pl-10 pr-3.5 text-sm text-ink-primary focus:border-accent focus:outline-none"
              />
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-ink-primary">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-surface hover:bg-accent-hover transition-colors cursor-pointer"
          >
            <span>
              {mode === "signup"
                ? selectedRole === "creator"
                  ? "Enter Creator Studio"
                  : "Continue (2 Quick Steps)"
                : "Log In"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-16 text-center text-sm text-ink-secondary">
          Loading sign in...
        </div>
      }
    >
      <AuthPageContent />
    </Suspense>
  );
}
