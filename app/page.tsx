/**
 * Landing Page - "Editorial with Cinematic Hero"
 *
 * Magazine-style layout with alternating split compositions.
 * Warm cream/stone palette instead of pure white. Elegant
 * letter-spacing and uppercase accents create an editorial feel.
 *
 * Design: Asymmetric grids, warm earth tones, stacked text hierarchy,
 * horizontal scroll room showcase on mobile.
 * Inspired by Villas Kamezí's refined minimalism.
 */
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { bookingUrl } from "@/lib/booking";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Star,
  Leaf,
  Wine,
  Sun,
  Waves,
} from "lucide-react";
import { useInView } from "@/hooks/use-in-view";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);

  const heroImages = [
    "/images/hero/1-1770422000726.webp",
    "/images/hero/3-1770422066866.webp",
  ];

  // Track scroll for parallax fade effect on hero image
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Rotate hero images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  // Scroll-triggered animation refs for each section (Kamezí-style reveals)
  const { ref: philosophyRef, isInView: philosophyInView } =
    useInView<HTMLElement>({ threshold: 0.2 });
  const { ref: roomsHeaderRef, isInView: roomsHeaderInView } =
    useInView<HTMLDivElement>({ threshold: 0.3 });
  const { ref: roomsFeaturedRef, isInView: roomsFeaturedInView } =
    useInView<HTMLDivElement>({ threshold: 0.2 });
  const { ref: roomsSmallRef, isInView: roomsSmallInView } =
    useInView<HTMLDivElement>({ threshold: 0.2 });
  const { ref: amenitiesImageRef, isInView: amenitiesImageInView } =
    useInView<HTMLDivElement>({ threshold: 0.2 });
  const { ref: amenitiesContentRef, isInView: amenitiesContentInView } =
    useInView<HTMLDivElement>({ threshold: 0.2 });
  const { ref: locationRef, isInView: locationInView } = useInView<HTMLElement>(
    { threshold: 0.3 },
  );
  const { ref: ctaRef, isInView: ctaInView } = useInView<HTMLElement>({
    threshold: 0.3,
  });

  return (
    <div className="flex flex-col -mt-20">
      {/* ═══ HERO — Full viewport with dark overlay, adapted from V1 cinematic style ═══ */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {heroImages.map((img, i) => (
          <div
            key={img}
            className="absolute inset-0 transition-opacity duration-1500"
            style={{
              opacity:
                currentImage === i ? Math.max(0.3, 1 - scrollY / 600) : 0,
            }}
          >
            <Image
              src={img}
              alt="Hotel hero"
              fill
              className="object-cover"
              priority={i === 0}
              sizes="100vw"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-black/10 " />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Thin horizontal rule as a luxury design accent */}
          <div className="w-16 h-px bg-white/40 mx-auto mb-8" />
          <p className="text-xs md:text-sm tracking-[0.4em] uppercase text-white/60 mb-6">
            A Retreat Like No Other
          </p>
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-extralight tracking-tight text-white mb-8 leading-[0.9]">
            Stillness
            <span className="block text-white/40 italic font-light">
              &amp; Splendor
            </span>
          </h1>
          <div className="w-16 h-px bg-white/40 mx-auto mt-8 mb-10" />
          <Button
            asChild
            size="lg"
            className="bg-transparent border border-white/30 text-white hover:bg-white hover:text-gray-900 transition-all duration-500 px-10 tracking-widest text-xs uppercase"
          >
            <a href={bookingUrl}>Reserve Your Stay</a>
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-5 w-5 text-[#f5f0eb]/40" />
        </div>
      </section>

      {/* ═══ PHILOSOPHY — Centered text on warm background ═══ */}
      <section ref={philosophyRef} className="py-24 md:py-40 bg-white px-4">
        <div
          className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${
            philosophyInView
              ? "animate-in fade-in slide-in-from-bottom-4"
              : "opacity-0 translate-y-4"
          }`}
        >
          <Star
            className="h-5 w-5 text-[#c4a87c] mx-auto mb-8"
            strokeWidth={1}
          />
          <blockquote className="text-2xl md:text-4xl font-extralight text-[#2c2420] leading-relaxed italic mb-8">
            &ldquo;Luxury is in each detail. It is equally as much about the
            things you don&apos;t see as much as those you do.&rdquo;
          </blockquote>
          <Separator className="w-16 mx-auto bg-[#c4a87c]/30 mb-6" />
          <p className="text-xs tracking-[0.4em] uppercase text-[#8a7968]">
            Our Philosophy
          </p>
        </div>
      </section>

      {/* ═══ ROOMS — Staggered cards with warm palette ═══ */}
      <section className="py-20 md:py-32 bg-[#f5f0eb] px-4">
        <div className="max-w-7xl mx-auto">
          <div
            ref={roomsHeaderRef}
            className={`flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-24 transition-all duration-700 ${
              roomsHeaderInView
                ? "animate-in fade-in slide-in-from-bottom-4"
                : "opacity-0 translate-y-4"
            }`}
          >
            <div>
              <p className="text-xs tracking-[0.4em] uppercase text-[#8a7968] mb-3">
                Accommodations
              </p>
              <h2 className="text-4xl md:text-5xl font-extralight text-[#2c2420] leading-tight">
                Rooms &amp; Suites
              </h2>
            </div>
            <Link
              href="/rooms"
              className="mt-4 md:mt-0 flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#8a7968] hover:text-[#2c2420] transition-colors group"
            >
              View All
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Staggered layout — first card is large, next two are smaller and offset */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            {/* Featured room — spans 7 columns */}
            <div
              ref={roomsFeaturedRef}
              className={`md:col-span-7 group cursor-pointer transition-all duration-700 delay-150 ${
                roomsFeaturedInView
                  ? "animate-in fade-in slide-in-from-bottom-6"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <div className="relative overflow-hidden mb-6">
                <div className="aspect-[4/3] bg-[url('https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1600')] bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-2xl font-extralight text-[#2c2420] mb-1">
                    The Grand Suite
                  </h3>
                  <p className="text-sm font-light text-[#8a7968]">
                    Panoramic views, private terrace, 85m²
                  </p>
                </div>
                <span className="text-xs tracking-wider text-[#c4a87c] mt-1">
                  From €480
                </span>
              </div>
            </div>

            {/* Two smaller rooms — stacked in 5 columns, offset down */}
            <div
              ref={roomsSmallRef}
              className={`md:col-span-5 flex flex-col gap-6 md:gap-8 md:pt-16 transition-all duration-700 delay-300 ${
                roomsSmallInView
                  ? "animate-in fade-in slide-in-from-bottom-6"
                  : "opacity-0 translate-y-6"
              }`}
            >
              {[
                {
                  name: "The Olive Room",
                  detail: "Garden views, king bed, 42m²",
                  image: "photo-1582719478250-c89cae4dc85b",
                  price: "From €260",
                },
                {
                  name: "The Stone Villa",
                  detail: "Private pool, full kitchen, 120m²",
                  image: "photo-1591088398332-8a7791972843",
                  price: "From €680",
                },
              ].map((room) => (
                <div key={room.name} className="group cursor-pointer">
                  <div className="relative overflow-hidden mb-4">
                    <div
                      className={`aspect-[3/2] bg-[url('https://images.unsplash.com/${room.image}?q=80&w=1200')] bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-extralight text-[#2c2420] mb-1">
                        {room.name}
                      </h3>
                      <p className="text-sm font-light text-[#8a7968]">
                        {room.detail}
                      </p>
                    </div>
                    <span className="text-xs tracking-wider text-[#c4a87c] mt-1">
                      {room.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ AMENITIES — Split: image left, list right ═══ */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[80vh]">
        {/* Left: atmospheric image */}
        <div
          ref={amenitiesImageRef}
          className={`relative min-h-[40vh] md:min-h-0 transition-all duration-1000 ${
            amenitiesImageInView
              ? "animate-in fade-in slide-in-from-left-8"
              : "opacity-0 -translate-x-8"
          }`}
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540555700478-4be289fbec6b?q=80&w=2940')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-[#2c2420]/10" />
        </div>

        {/* Right: amenities list with warm background */}
        <div
          ref={amenitiesContentRef}
          className={`flex items-center bg-white px-8 md:px-16 py-20 md:py-0 transition-all duration-1000 delay-200 ${
            amenitiesContentInView
              ? "animate-in fade-in slide-in-from-right-8"
              : "opacity-0 translate-x-8"
          }`}
        >
          <div className="max-w-md">
            <p className="text-xs tracking-[0.4em] uppercase text-[#8a7968] mb-3">
              Experiences
            </p>
            <h2 className="text-4xl md:text-5xl font-extralight text-[#2c2420] mb-12 leading-tight">
              Moments
              <br />
              Worth Savoring
            </h2>

            <div className="space-y-8">
              {[
                {
                  icon: Waves,
                  title: "Infinity Pool",
                  desc: "Heated year-round with panoramic views",
                },
                {
                  icon: Leaf,
                  title: "Botanical Spa",
                  desc: "Treatments using local botanicals",
                },
                {
                  icon: Wine,
                  title: "Wine Cellar",
                  desc: "Curated selection of regional vintages",
                },
                {
                  icon: Sun,
                  title: "Sunrise Yoga",
                  desc: "Daily sessions on the terrace",
                },
              ].map((amenity) => (
                <div
                  key={amenity.title}
                  className="flex items-start gap-5 group"
                >
                  <amenity.icon
                    className="h-5 w-5 text-[#c4a87c] mt-0.5 flex-shrink-0"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="text-base font-light text-[#2c2420] mb-1">
                      {amenity.title}
                    </h3>
                    <p className="text-sm font-light text-[#8a7968]">
                      {amenity.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Link href="/amenities">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-[#2c2420] text-[#2c2420] hover:bg-[#2c2420] hover:text-[#f5f0eb] transition-all duration-500 px-8 tracking-widest text-xs uppercase"
                >
                  Discover More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ LOCATION BANNER — Full-width with warm overlay ═══ */}
      <section
        ref={locationRef}
        className="relative h-[50vh] flex items-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2940')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-[#2c2420]/30" />
        <div
          className={`relative z-10 px-4 w-full transition-all duration-1000 ${
            locationInView
              ? "animate-in fade-in slide-in-from-bottom-6"
              : "opacity-0 translate-y-6"
          }`}
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-xs tracking-[0.4em] uppercase text-white/60 mb-3">
                Our Location
              </p>
              <h2 className="text-3xl md:text-4xl font-extralight text-white leading-tight">
                Where the Land Meets the Sea
              </h2>
            </div>
            <Link href="/location">
              <Button
                size="lg"
                className="bg-transparent border border-white/40 text-white hover:bg-white hover:text-[#2c2420] transition-all duration-500 px-8 tracking-widest text-xs uppercase"
              >
                Get Directions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ CTA — Warm earth-tone section ═══ */}
      <section ref={ctaRef} className="py-24 md:py-40 bg-[#2c2420] px-4">
        <div
          className={`max-w-3xl mx-auto text-center transition-all duration-1000 ${
            ctaInView ? "animate-in fade-in zoom-in-95" : "opacity-0 scale-95"
          }`}
        >
          <Star
            className="h-5 w-5 text-[#c4a87c] mx-auto mb-8"
            strokeWidth={1}
          />
          <h2 className="text-4xl md:text-6xl font-extralight text-[#f5f0eb] mb-6 leading-tight">
            Begin Your Story
          </h2>
          <p className="text-base font-light text-[#f5f0eb]/50 mb-10 max-w-xl mx-auto leading-relaxed">
            Every stay writes a new chapter. Let yours begin with us—where every
            detail is a thoughtful gesture of welcome.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-[#c4a87c] text-[#2c2420] hover:bg-[#d4b88c] transition-all duration-300 px-12 tracking-widest text-xs uppercase"
          >
            <a href={bookingUrl}>Reserve Now</a>
          </Button>
        </div>
      </section>
    </div>
  );
}
