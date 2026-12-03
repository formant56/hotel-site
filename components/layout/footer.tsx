import Link from "next/link";

import { hotelName, sectionLinks } from "@/lib/hotel";

export function Footer() {
  return (
    <footer className="border-t border-[#e7dcd0] bg-[#f5f0eb] px-4 py-10 text-[#2c2420] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="text-lg font-semibold tracking-tight">
            {hotelName}
          </Link>
          <p className="mt-1 text-sm text-[#6e5d50]">Missiria, Rethymno, Crete</p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {sectionLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="text-sm hover:underline underline-offset-4">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
