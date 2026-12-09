"use client";

import { usePathname } from "next/navigation";

export function PageFade() {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden bg-white motion-safe:block motion-safe:animate-out motion-safe:duration-200 motion-safe:ease-out motion-safe:fade-out motion-safe:fill-mode-forwards"
    />
  );
}
