"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { bookingUrl } from "@/lib/booking";
import { Menu, X } from "lucide-react";
import hotelLogo from "@/public/images/logo/may-beach-hotel.webp";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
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
          <Link href="/" className="shrink-0">
            <Image
              src={hotelLogo}
              alt="May Beach Hotel"
              loading="eager"
              unoptimized
              className={`h-12 w-auto sm:h-14 ${scrolled ? "brightness-0" : "drop-shadow-md"}`}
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
              className={`text-xl rounded-none
               ${
                 scrolled
                   ? "bg-gray-900 hover:bg-gray-800"
                   : "bg-white text-gray-900 hover:bg-gray-100 transition-all"
               }
              `}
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
                className="bg-gray-900 hover:bg-gray-800 w-full mt-4"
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
