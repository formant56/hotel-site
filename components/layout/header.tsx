"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { bookingUrl } from "@/lib/booking";
import { Menu, X } from "lucide-react";
import goldHotelLogo from "@/public/images/logo/may-beach-hotel-gold.webp";
import hotelLogo from "@/public/images/logo/may-beach-hotel.webp";

const goldBookingColors =
  "bg-[#ba9655] text-white text-shadow-[0_1px_2px_#634614,0_0_1px_#634614] hover:bg-[#c09c5f]";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    const frame = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navigation = [
    { name: "Rooms", href: "/rooms" },
    { name: "Amenities", href: "/amenities" },
    { name: "Gallery", href: "/gallery" },
    { name: "About", href: "/about" },
    { name: "Location", href: "/location" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-sm border-b border-gray-100" : "bg-transparent border-b border-transparent"}`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" aria-label="May Beach Hotel" className="grid shrink-0">
            <Image
              src={hotelLogo}
              alt=""
              loading="eager"
              unoptimized
              className={`col-start-1 row-start-1 h-14 w-auto justify-self-start drop-shadow-md motion-safe:transition-opacity sm:h-16 ${scrolled ? "opacity-0" : "opacity-100"}`}
            />
            <Image
              src={goldHotelLogo}
              alt=""
              loading="eager"
              unoptimized
              className={`col-start-1 row-start-1 h-14 w-auto justify-self-start motion-safe:transition-opacity sm:h-16 ${scrolled ? "opacity-100" : "opacity-0"}`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-4 md:flex lg:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-base font-normal transition-colors lg:text-xl ${scrolled ? "text-gray-700 hover:text-gray-900" : "text-white/90 hover:text-white"}`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <Button
              asChild
              size="lg"
              className={`rounded-none text-xl ${scrolled ? goldBookingColors : "bg-white text-gray-900 hover:bg-gray-100"}`}
            >
              <a href={bookingUrl}>BOOK</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              className={scrolled ? "text-gray-700" : "text-white"}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-base font-light text-gray-700 hover:text-gray-900"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button
                asChild
                size="lg"
                className={`mt-4 w-full ${scrolled ? goldBookingColors : "bg-gray-900 hover:bg-gray-800"}`}
              >
                <a href={bookingUrl}>Book Now</a>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
