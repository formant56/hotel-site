import Link from "next/link";

import { Button } from "@/components/ui/button";
import { bookingUrl, hotelName, sectionLinks } from "@/lib/hotel";

import { MobileNavigation } from "./mobile-navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e7dcd0] bg-[#f5f0eb] text-[#2c2420]">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 text-base font-semibold tracking-tight sm:text-lg">
          {hotelName}
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex lg:gap-9">
          {sectionLinks.map(({ href, label }) => (
            <a key={href} href={href} className="py-2 text-sm hover:underline underline-offset-4">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <Button asChild className="h-10 rounded-none bg-[#2c2420] px-3 text-white hover:bg-[#4a3a31] sm:px-5">
            <a href={bookingUrl}>Book now</a>
          </Button>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
