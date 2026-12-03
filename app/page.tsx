import Image from "next/image";
import { ArrowDown, ArrowUpRight, CircleDot, Coffee, Waves } from "lucide-react";

import { HeroPhotos } from "@/components/landing/hero-photos";
import { LandingReveals } from "@/components/landing/landing-reveals";
import { Button } from "@/components/ui/button";
import { bookingUrl, directionsUrl, hotelName, hotelPhone } from "@/lib/hotel";

const rooms = [
  {
    name: "Standard Double Room",
    detail: "A comfortable option for two.",
    image: "/images/rooms/standard-double.webp",
  },
  {
    name: "Standard Triple Room",
    detail: "Extra space when travelling together.",
    image: "/images/rooms/standard-triple.webp",
  },
  {
    name: "Family Room",
    detail: "For families, with a garden or pool view.",
    image: "/images/rooms/family.webp",
  },
];

const amenities = [
  {
    icon: Waves,
    name: "Outdoor pools",
    detail: "A freshwater pool, a children's pool, and sun loungers.",
  },
  {
    icon: Coffee,
    name: "Restaurant and bars",
    detail: "Meals at the hotel and refreshments by the pool.",
  },
  {
    icon: CircleDot,
    name: "Play and sports",
    detail: "An outdoor playground, tennis, volleyball, and table tennis.",
  },
];

const bookingButtonClass =
  "rounded-none bg-[#c4a87c] px-7 font-semibold text-[#2c2420] hover:bg-[#dfc49b]";

export default function Home() {
  return (
    <LandingReveals>
      <section aria-labelledby="hotel-heading" className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center justify-center overflow-hidden bg-[#2c2420] px-4 py-28 text-center text-[#fffaf3]">
        <HeroPhotos />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-black/25 via-black/60 to-black/35" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="mb-5 text-xs font-medium tracking-[0.3em] uppercase sm:text-sm">
            Missiria, Rethymno, Crete
          </p>
          <h1 id="hotel-heading" className="mx-auto max-w-[14ch] text-5xl leading-[0.98] font-light tracking-tight sm:text-7xl lg:text-8xl">
            {hotelName}
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-white sm:text-lg">
            Palm-shaded gardens, pools for all ages, and the beach a short walk away.
          </p>
          <Button asChild size="lg" className={bookingButtonClass + " mt-8 h-12"}>
            <a href={bookingUrl}>Check availability <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>

        <a
          href="#about"
          aria-label="Explore the hotel"
          className="absolute bottom-4 left-4 z-10 grid size-11 place-items-center rounded-full border border-white/60 text-white hover:bg-black/50 sm:bottom-6 sm:left-6"
        >
          <ArrowDown aria-hidden="true" className="size-5" />
        </a>
      </section>

      <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="scroll-mt-20 bg-white px-4 py-20 text-center text-[#2c2420] sm:px-6 lg:py-28">
        <div data-reveal className="mx-auto max-w-2xl">
          <h2 id="about-heading" className="text-3xl font-light tracking-tight sm:text-5xl">
            A garden stay near the sea
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#6e5d50] sm:text-lg">
            In the neighbourhood of Missiria, May Beach Hotel is set among palm-lined gardens about 200 metres from the beach.
            Rethymno is about four kilometres away.
          </p>
        </div>
      </section>

      <section id="rooms" tabIndex={-1} aria-labelledby="rooms-heading" className="scroll-mt-20 bg-[#f5f0eb] px-4 py-20 text-[#2c2420] sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <h2 id="rooms-heading" className="text-3xl font-light tracking-tight sm:text-5xl">
              Rooms
            </h2>
            <a href={bookingUrl} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline underline-offset-4">
              View room availability <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>

          <ul className="grid gap-7 md:grid-cols-3 lg:gap-9">
            {rooms.map((room) => (
              <li key={room.name} data-reveal>
                <div className="relative aspect-[3/2] overflow-hidden bg-[#e7dcd0]">
                  <Image
                    src={room.image}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 390px, (min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 text-xl font-medium tracking-tight">{room.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#6e5d50]">{room.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="amenities" tabIndex={-1} aria-labelledby="amenities-heading" className="grid scroll-mt-20 bg-white text-[#2c2420] lg:grid-cols-2">
        <div className="relative aspect-[4/3] bg-[#e7dcd0] sm:aspect-video lg:aspect-auto">
          <Image
            src="/images/property/pool.webp"
            alt="Outdoor pool at May Beach Hotel"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div data-reveal className="px-4 py-16 sm:px-8 lg:px-16 lg:py-24">
          <h2 id="amenities-heading" className="text-3xl font-light tracking-tight sm:text-5xl">
            Around the hotel
          </h2>
          <ul className="mt-8 space-y-6">
            {amenities.map(({ icon: Icon, name, detail }) => (
              <li key={name} className="flex items-start gap-4">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#795c3f]" />
                <div>
                  <h3 className="font-medium">{name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#6e5d50]">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="location" tabIndex={-1} aria-labelledby="location-heading" className="scroll-mt-20 bg-[#f5f0eb] px-4 py-16 text-[#2c2420] sm:px-6 lg:px-8 lg:py-24">
        <div data-reveal className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-7">
          <div>
            <h2 id="location-heading" className="text-3xl font-light tracking-tight sm:text-5xl">
              Find us in Missiria
            </h2>
            <address className="mt-5 text-base leading-relaxed text-[#6e5d50] not-italic">
              122 Machis Kritis Street<br />
              Missiria, 741 00 Rethymno, Crete, Greece
            </address>
          </div>
          <Button asChild variant="outline" size="lg" className="h-11 rounded-none border-[#795c3f] bg-transparent text-[#2c2420]">
            <a href={directionsUrl}>Get directions <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </section>

      <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="scroll-mt-20 bg-[#2c2420] px-4 py-20 text-center text-[#f5f0eb] sm:px-6 lg:py-24">
        <div data-reveal className="mx-auto max-w-2xl">
          <h2 id="contact-heading" className="text-3xl font-light tracking-tight sm:text-5xl">
            Plan your stay
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#e7dcd0]">
            For questions about the hotel, call reception at{" "}
            <a href={hotelPhone.href} className="break-keep font-medium text-white underline underline-offset-4">
              {hotelPhone.label}
            </a>.
          </p>
          <Button asChild size="lg" className={bookingButtonClass + " mt-7 h-12"}>
            <a href={bookingUrl}>Book your stay <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
      </section>
    </LandingReveals>
  );
}
