"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Dialog as DialogPrimitive, Popover } from "radix-ui";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { bookingUrl } from "@/lib/booking";
import goldHotelLogo from "@/public/images/logo/may-beach-hotel-gold.webp";
import hotelLogo from "@/public/images/logo/may-beach-hotel.webp";
import poolPhoto from "@/public/images/property/pool.webp";
import styles from "./header-menu.module.css";

const goldBookingColors =
  "bg-[#ba9655] text-white text-shadow-[0_1px_2px_#634614,0_0_1px_#634614] hover:bg-[#c09c5f]";

const navigation = [
  { name: "About", href: "/#about" },
  { name: "Rooms", href: "/#rooms" },
  { name: "Amenities", href: "/#amenities" },
  { name: "Gallery", href: "/#gallery" },
  { name: "Location", href: "/#location" },
  { name: "Contact", href: "/#contact" },
];

function LanguagePicker() {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button
          type="button"
          aria-label="Languages (English)"
          className="grid size-11 shrink-0 place-items-center text-sm font-medium hover:opacity-70 sm:text-base"
        >
          EN
        </button>
      </Popover.Trigger>
      <Popover.Content
        aria-label="Languages"
        align="end"
        sideOffset={10}
        className="z-10 min-w-44 border border-[#ded3c6] bg-white px-5 py-4 text-sm text-[#2c2420] shadow-lg motion-safe:data-[state=open]:animate-in motion-safe:fade-in"
      >
        <ul className="space-y-2">
          <li>Greek</li>
          <li lang="de">Deutsch</li>
          <li lang="fr">Français</li>
          <li lang="it">Italiano</li>
        </ul>
        <p className="mt-3 border-t border-[#ded3c6] pt-3 text-xs text-[#6e5e50]">
          Translations coming soon.
        </p>
      </Popover.Content>
    </Popover.Root>
  );
}

function HeaderBar({
  solid,
  inMenu = false,
  onHome,
}: {
  solid: boolean;
  inMenu?: boolean;
  onHome?: () => void;
}) {
  const MenuToggle = inMenu ? DialogClose : DialogTrigger;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-20 items-center justify-between gap-2">
        <Link href="/" aria-label="May Beach Hotel" className="grid shrink-0" onNavigate={onHome}>
          <Image
            src={hotelLogo}
            alt=""
            loading="eager"
            unoptimized
            className={`col-start-1 row-start-1 h-14 w-auto max-w-[35vw] justify-self-start object-contain object-left drop-shadow-md motion-safe:transition-opacity sm:h-16 ${solid ? "opacity-0" : "opacity-100"}`}
          />
          <Image
            src={goldHotelLogo}
            alt=""
            loading="eager"
            unoptimized
            className={`col-start-1 row-start-1 h-14 w-auto max-w-[35vw] justify-self-start object-contain object-left motion-safe:transition-opacity sm:h-16 ${solid ? "opacity-100" : "opacity-0"}`}
          />
        </Link>

        {!inMenu && (
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navigation.map(({ name, href }) => (
              <Link key={href} href={href} className="transition-opacity hover:opacity-70 xl:text-lg">
                {name}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-1 sm:gap-4">
          <LanguagePicker />
          <Button
            asChild
            className={`h-9 rounded-none px-3 text-xs tracking-[0.18em] sm:h-10 sm:px-5 sm:text-sm ${solid ? goldBookingColors : "bg-white text-[#2c2420] hover:bg-gray-100"}`}
          >
            <a href={bookingUrl}>BOOK</a>
          </Button>
          <MenuToggle asChild>
            <button
              type="button"
              aria-label={inMenu ? "Close menu" : "Open menu"}
              className={`${styles.toggle} grid size-11 shrink-0 place-items-center hover:opacity-70 sm:size-12`}
            >
              <span className={`${styles.menuIcon} w-7 sm:w-9`} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </MenuToggle>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    const frame = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b motion-safe:transition-colors motion-safe:duration-300 ${scrolled ? "border-gray-100 bg-white/95 text-[#2c2420] backdrop-blur-sm" : "border-transparent bg-transparent text-white"}`}
      >
        <HeaderBar solid={scrolled} />
      </header>

      <DialogPortal>
        {/* Radix's overlay locks page scrolling. The opaque menu panel lets the page scroll behind it. */}
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className={`${styles.panel} fixed inset-0 z-[60] flex flex-col overflow-clip bg-[#f5f0eb] text-[#2c2420] outline-none motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out motion-safe:fade-in motion-safe:fade-out motion-safe:duration-250`}
        >
          <DialogTitle className="sr-only">Site navigation</DialogTitle>
          <div className="shrink-0 border-b border-[#ded3c6]">
            <HeaderBar solid inMenu onHome={() => setMenuOpen(false)} />
          </div>
          <div className="min-h-0 flex-1">
            <div className={`${styles.menuLayout} mx-auto grid h-full max-w-7xl grid-rows-[minmax(0,1fr)] items-start px-6 py-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center md:gap-12 md:px-10 lg:gap-20 lg:py-14`}>
              <div className={`${styles.menuPhoto} relative hidden aspect-[5/4] max-h-full overflow-clip bg-[#e8dfd3] md:block`}>
                <Image
                  src={poolPhoto}
                  alt="Outdoor pool at May Beach Hotel"
                  fill
                  sizes="(min-width: 1280px) 650px, (min-width: 768px) 52vw, 1px"
                  className="object-cover"
                />
              </div>
              <nav aria-label="Explore May Beach Hotel">
                <ul className={`${styles.menuLinks} divide-y divide-[#ded3c6] border-y border-[#ded3c6]`}>
                  {navigation.map(({ name, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        onNavigate={() => setMenuOpen(false)}
                        className={`${styles.menuLink} group flex items-center justify-between gap-6 px-1 py-3.5 text-2xl font-light transition-colors hover:text-[#80603b] md:text-3xl lg:py-4`}
                      >
                        {name}
                        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-[#80603b] motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
