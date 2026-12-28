"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useClickonStore } from "@/store/useClickonStore";

export function ThemeModeSync() {
  const activeMode = useClickonStore((s) => s.activeMode);
  const setActiveMode = useClickonStore((s) => s.setActiveMode);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/studio")) {
      if (activeMode !== "cinema") setActiveMode("cinema");
    } else if (pathname.startsWith("/events")) {
      if (activeMode !== "events") setActiveMode("events");
    }
  }, [pathname, activeMode, setActiveMode]);

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", activeMode);
  }, [activeMode]);

  return null;
}
