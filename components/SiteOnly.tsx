"use client";

import { usePathname } from "next/navigation";

/** Leaves out the header, footer and tracking on pages shown inside other sites. */
export function SiteOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/embed/") ? null : children;
}
