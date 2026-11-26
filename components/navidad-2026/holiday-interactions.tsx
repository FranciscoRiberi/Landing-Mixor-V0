"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { mountHoliday } from "@/lib/navidad-2026/behavior";

export function HolidayInteractions() {
  const marker = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = marker.current?.closest(".holiday-page");
    if (root) return mountHoliday(root);
  }, [pathname]);

  return <span ref={marker} hidden />;
}
