"use client";

import { Menu, X } from "lucide-react";
import { useRef } from "react";

import { sectionLinks } from "@/lib/hotel";

export function MobileNavigation() {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details
      ref={menu}
      className="group md:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          closeMenu();
          toggle.current?.focus();
        }
      }}
    >
      <summary ref={toggle} className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 px-1 text-sm [&::-webkit-details-marker]:hidden">
        <Menu aria-hidden="true" className="size-5 group-open:hidden" />
        <X aria-hidden="true" className="hidden size-5 group-open:block" />
        Menu
      </summary>
      <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full max-h-[calc(100svh-4.5rem)] overflow-y-auto border-b border-[#e7dcd0] bg-[#f5f0eb] px-4 py-2 shadow-lg sm:px-6">
        {sectionLinks.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            onClick={closeMenu}
            className="flex min-h-11 items-center border-b border-[#e7dcd0] py-2 text-sm last:border-0"
          >
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}
