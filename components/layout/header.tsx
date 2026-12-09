"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState, type Ref } from "react";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { bookingUrl } from "@/lib/booking";
import goldHotelLogo from "@/public/images/logo/may-beach-hotel-gold.webp";
import hotelLogo from "@/public/images/logo/may-beach-hotel.webp";
import poolPhoto from "@/public/images/property/pool.webp";
import { HeaderRooms, roomsPopoverId } from "./header-rooms";
import styles from "./header-menu.module.css";

const navigation = [
  { name: "About", href: "/#about" },
  { name: "Rooms", href: "/rooms" },
  { name: "Amenities", href: "/#amenities" },
  { name: "Gallery", href: "/#gallery" },
  { name: "Location", href: "/#location" },
  { name: "Contact", href: "/#contact" },
];

function LanguagePicker() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Languages (English)"
          className="grid size-11 shrink-0 place-items-center text-base font-medium hover:opacity-70 sm:text-2xl"
        >
          EN
        </button>
      </DialogTrigger>
      <DialogPortal>
        <div aria-hidden="true" className="pointer-events-auto fixed inset-0 z-[70] bg-[#25282b]/70" />
        <DialogPrimitive.Content className="fixed top-1/2 left-1/2 z-[71] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-[#ded3c6] bg-[#f5f0eb] p-6 text-center text-[#2c2420] shadow-xl outline-none motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out motion-safe:fade-in motion-safe:fade-out sm:p-9">
          <DialogTitle className="text-2xl font-light sm:text-3xl">
            Select a language
          </DialogTitle>
          <ul className="mt-5 divide-y divide-[#ded3c6] border-y border-[#ded3c6] text-lg sm:mt-6 sm:text-xl">
            <li className="py-2.5">Greek</li>
            <li className="py-2.5" lang="de">Deutsch</li>
            <li className="py-2.5" lang="fr">Français</li>
            <li className="py-2.5" lang="it">Italiano</li>
          </ul>
          <DialogDescription className="mt-4 text-sm text-[#6e5e50]">
            Translations coming soon.
          </DialogDescription>
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close language selection"
              className="mx-auto mt-3 grid size-11 place-items-center hover:bg-[#e8dfd3]"
            >
              <X aria-hidden="true" className="size-6" strokeWidth={1.5} />
            </button>
          </DialogClose>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

function HeaderBar({
  inMenu = false,
  onHome,
  menuTrigger,
}: {
  inMenu?: boolean;
  onHome?: () => void;
  menuTrigger?: Ref<HTMLButtonElement>;
}) {
  const MenuToggle = inMenu ? DialogClose : DialogTrigger;

  return (
    <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 xl:px-16 ">
      <div className="flex h-24 items-center justify-between gap-2">
        <Link href="/" aria-label="May Beach Hotel" className="grid shrink-0 translate-y-1" onNavigate={onHome}>
          <Image
            src={hotelLogo}
            alt=""
            loading="eager"
            unoptimized
            className={`${styles.lightLogo} col-start-1 row-start-1 h-16 w-auto max-w-[35vw] justify-self-start object-contain object-left drop-shadow-md motion-safe:transition-opacity sm:h-19`}
          />
          <Image
            src={goldHotelLogo}
            alt=""
            loading="eager"
            unoptimized
            className={`${styles.goldLogo} col-start-1 row-start-1 h-16 w-auto max-w-[35vw] justify-self-start object-contain object-left motion-safe:transition-opacity sm:h-19`}
          />
        </Link>

        {!inMenu && (
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navigation.map(({ name, href }) =>
              href === "/rooms" ? (
                <Fragment key={href}>
                  <button
                    type="button"
                    popoverTarget={roomsPopoverId}
                    className={`${styles.roomsTrigger} inline-flex items-center gap-1.5 transition-opacity hover:opacity-70 xl:text-lg`}
                  >
                    {name}
                    <ChevronDown aria-hidden="true" size={14} strokeWidth={1.5} />
                  </button>
                  <Link href={href} className={`${styles.legacyRoomsLink} xl:text-lg`}>{name}</Link>
                </Fragment>
              ) : (
                <Link key={href} href={href} className="transition-opacity hover:opacity-70 xl:text-lg">
                  {name}
                </Link>
              ),
            )}
          </nav>
        )}

        {!inMenu && <Link href="/rooms" className={styles.roomsFallback}>Rooms</Link>}

        <div className="flex shrink-0 items-center gap-1 sm:gap-4">
          {!inMenu && <div className={styles.requiresScript}><LanguagePicker /></div>}
          <Button
            asChild
            className={`${styles.booking} h-9 rounded-none px-3 text-xs tracking-[0.18em] sm:h-10 sm:px-5 sm:text-base`}
          >
            <a href={bookingUrl}>BOOK</a>
          </Button>
          <MenuToggle asChild>
            <button
              ref={menuTrigger}
              type="button"
              aria-label={inMenu ? "Close menu" : "Open menu"}
              className={`${styles.toggle} ${styles.requiresScript} grid size-11 shrink-0 place-items-center hover:opacity-70 sm:size-12`}
            >
              <span className={`${styles.menuIcon} w-7 sm:w-12`} aria-hidden="true">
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
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const roomsPanel = useRef<HTMLElement>(null);
  const showRoomsAfterMenu = useRef(false);
  const solid = pathname !== "/" || scrolled;

  const closeRooms = () => roomsPanel.current?.hidePopover?.();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    const frame = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleBackOrForward = () => roomsPanel.current?.hidePopover?.();
    window.addEventListener("popstate", handleBackOrForward);
    return () => window.removeEventListener("popstate", handleBackOrForward);
  }, []);

  return (
    <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
      <header
        data-solid={solid}
        className={`${styles.header} fixed inset-x-0 top-0 z-50 border-b motion-safe:transition-colors motion-safe:duration-300`}
      >
        <HeaderBar menuTrigger={menuTrigger} onHome={closeRooms} />
        <HeaderRooms ref={roomsPanel} onNavigate={closeRooms} />
      </header>

      <DialogPortal>
        {/* Radix's overlay locks page scrolling. The opaque menu panel lets the page scroll behind it. */}
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            if (!showRoomsAfterMenu.current) return;
            showRoomsAfterMenu.current = false;
            event.preventDefault();
            menuTrigger.current?.focus();
            roomsPanel.current?.showPopover();
            roomsPanel.current?.querySelector("a")?.focus();
          }}
          className={`${styles.panel} fixed inset-0 z-[60] flex flex-col overflow-clip bg-[#f5f0eb] text-[#2c2420] outline-none motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out motion-safe:fade-in motion-safe:fade-out motion-safe:duration-250`}
        >
          <DialogTitle className="sr-only">Site navigation</DialogTitle>
          <div className="shrink-0 border-b border-[#ded3c6]">
            <HeaderBar inMenu onHome={() => setMenuOpen(false)} />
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
                  {navigation.map(({ name, href }) => {
                    const className = `${styles.menuLink} group flex w-full items-center justify-between gap-6 px-1 py-3.5 text-start text-2xl font-light transition-colors hover:text-[#80603b] md:text-3xl lg:py-4`;
                    const iconClassName = "size-4 shrink-0 text-[#80603b]";
                    return (
                      <li key={href}>
                        {href === "/rooms" && (
                          <button
                            type="button"
                            aria-controls={roomsPopoverId}
                            onClick={() => {
                              showRoomsAfterMenu.current = true;
                              setMenuOpen(false);
                            }}
                            className={`${className} ${styles.roomsTrigger}`}
                          >
                            {name}
                            <ChevronDown aria-hidden="true" className={iconClassName} strokeWidth={1.5} />
                          </button>
                        )}
                        <Link
                          href={href}
                          onNavigate={() => setMenuOpen(false)}
                          className={href === "/rooms" ? `${className} ${styles.legacyRoomsLink}` : className}
                        >
                          {name}
                          <ArrowUpRight aria-hidden="true" className={`${iconClassName} motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5`} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
