import type { Metadata } from "next";
import Image from "next/image";
import { diningVenues } from "@/lib/dining";

export const metadata: Metadata = {
  title: "Dining in Rethymno, Crete | May Beach Hotel",
  description: "Explore the buffet restaurant, pool bar, and garden lounge at May Beach Hotel in Rethymno, Crete.",
};

export default function DiningPage() {
  return (
    <div className="bg-white text-[#2c2420]">
      <section className="bg-[#f5f0eb] px-6 py-16 text-center sm:py-24">
        <h1 className="text-4xl font-extralight tracking-tight text-balance sm:text-6xl">Dining at May Beach Hotel</h1>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-6 py-12 sm:px-8 sm:py-20 lg:space-y-20">
        {diningVenues.map(({ id, name, description, photo, photoAlt }) => (
          <section
            id={id}
            key={id}
            aria-labelledby={id + "-heading"}
            className="grid scroll-mt-28 items-center gap-6 md:grid-cols-2 md:gap-12"
          >
            <div className="relative aspect-3/2 overflow-hidden bg-[#f5f0eb]">
              <Image
                src={photo}
                alt={photoAlt}
                fill
                sizes="(min-width: 72rem) 33rem, (min-width: 48rem) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 id={id + "-heading"} className="text-3xl font-light sm:text-4xl">{name}</h2>
              <p className="mt-3 max-w-md leading-relaxed text-[#6e5e50]">{description}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
