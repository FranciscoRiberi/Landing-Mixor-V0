"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { mountSummer } from "@/lib/verano-2027/behavior";

export function SummerInteractions() {
  const marker = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = marker.current?.closest(".summer-page");
    if (root) return mountSummer(root);
  }, [pathname]);

  return <span ref={marker} hidden />;
}
