import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { getRoomBookingUrl } from "@/lib/booking";
import hero from "@/public/images/rooms/hero-room.webp";
import bedroom from "@/public/images/rooms/double-room/bedroom.webp";
import bedDetail from "@/public/images/rooms/double-room/bed-detail.webp";
import bathroom from "@/public/images/rooms/double-room/bathroom.webp";

export const metadata: Metadata = {
  title: "Double Room in Rethymno, Crete | May Beach Hotel",
  description:
    "Explore the Double Room at May Beach Hotel in Rethymno, Crete, with a private balcony, air conditioning and free Wi-Fi. Browse the photos and check dates.",
};

// Gallery photos from https://mayhotel.reserve-online.net/property/MAYBEACH/DBL.
const photos = [
  { src: bedroom, alt: "Double Room bedroom with a turquoise bedspread, tropical mural and TV" },
  { src: bedDetail, alt: "Close-up of the double bed with blue bedding and bedside lights" },
  { src: bathroom, alt: "Private bathroom with a tiled walk-in shower and a round mirror" },
];

const facilities = [
  {
    title: "In the room",
    items: [
      "Private balcony",
      "Individually controlled air conditioning",
      "Free Wi-Fi",
      "Private bathroom with shower",
      "Mini-fridge",
      "Satellite TV",
    ],
  },
  {
    title: "Hotel facilities and services",
    items: [
      "Outdoor swimming pool",
      "Daily housekeeping",
      "24-hour reception",
      "Restaurant and pool bar",
      "Luggage storage",
      "Parking",
    ],
  },
];

export default function DoubleRoomPage() {
  return (
    <div className="-mt-20 bg-white text-[#2c2420]">
      <section className="relative grid min-h-svh place-items-center overflow-hidden bg-[#2c2420] px-5">
        <Image
          src={hero}
          alt="Double Room with a turquoise bedspread and sliding doors to the balcony"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#44352b]/30 via-[#44352b]/10 to-transparent" />
        <h1 className="relative max-w-6xl text-center text-4xl leading-tight font-extralight tracking-[0.13em] text-balance text-white uppercase sm:text-5xl lg:text-7xl">
          Double Room
        </h1>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <h2 className="text-3xl leading-tight font-extralight text-balance sm:text-5xl">
          Slow mornings on the balcony
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-[#6e5e50] sm:text-lg">
          The Double Room at May Beach Hotel in Rethymno, Crete, has a private
          balcony for a quiet moment before the day begins. Spend the afternoon
          by the pool or head to the nearby sandy beach.
        </p>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="mt-8 rounded-none border-[#80603b] bg-transparent text-xs tracking-widest text-[#2c2420] uppercase hover:bg-[#2c2420] hover:text-white"
        >
          <a href={getRoomBookingUrl("DBL")}>Check dates</a>
        </Button>
      </section>

      <section aria-labelledby="double-room-gallery" className="mx-auto max-w-7xl px-6 pb-20 lg:px-10 lg:pb-28">
        <h2 id="double-room-gallery" className="text-center text-3xl font-extralight sm:text-5xl">
          Double Room gallery
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3 lg:mt-12">
          {photos.map(({ src, alt }) => (
            <li key={src.src} className="relative aspect-[3/2] overflow-hidden bg-[#f5f0eb]">
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(min-width: 80rem) 24rem, (min-width: 48rem) 33vw, calc(100vw - 3rem)"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="double-room-facilities" className="border-t border-[#ded3c6] bg-[#f5f0eb]">
        <div className="mx-auto max-w-5xl px-6 py-20 lg:px-10 lg:py-28">
          <h2 id="double-room-facilities" className="text-center text-3xl font-extralight sm:text-5xl">
            Facilities and services
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
            {facilities.map(({ title, items }) => (
              <div key={title}>
                <h3 className="text-2xl font-light">{title}</h3>
                <ul className="mt-4 divide-y divide-[#ded3c6] border-y border-[#ded3c6] text-[#6e5e50]">
                  {items.map((item) => <li key={item} className="py-3">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
