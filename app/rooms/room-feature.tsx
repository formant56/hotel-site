"use client";

import Image, { type StaticImageData } from "next/image";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/use-in-view";
import { bookingUrl } from "@/lib/booking";

type RoomFeatureProps = {
  name: string;
  detail: string;
  description: string;
  photo: StaticImageData;
  photoAlt: string;
  photoOnRight?: boolean;
};

export function RoomFeature({
  name,
  detail,
  description,
  photo,
  photoAlt,
  photoOnRight = false,
}: RoomFeatureProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({
    threshold: 0.2,
    triggerOnce: true,
  });
  const slideDirection = photoOnRight ? "slide-in-from-right-8" : "slide-in-from-left-8";

  return (
    <article className="grid items-center gap-6 overflow-clip md:grid-cols-2 md:gap-10 lg:gap-16">
      <div ref={ref} className={photoOnRight ? "md:order-last" : undefined}>
        <div className={`relative aspect-[3/2] overflow-clip bg-[#e8dfd3] duration-1000 ${isInView ? `motion-safe:animate-in fade-in ${slideDirection}` : ""}`}>
          <Image
            src={photo}
            alt={photoAlt}
            fill
            sizes="(min-width: 1280px) 568px, (min-width: 768px) 50vw, calc(100vw - 3rem)"
            className="object-cover"
          />
        </div>
      </div>
      <div className="mx-auto w-full max-w-md py-2 md:py-6">
        <h2 className="text-3xl font-extralight lg:text-5xl">{name}</h2>
        <p className="mt-3 text-xs font-medium tracking-wide text-[#6e5e50]">
          {detail}
        </p>
        <p className="mt-4 leading-relaxed text-[#6e5e50]">{description}</p>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="mt-6 rounded-none border-[#80603b] bg-transparent text-xs tracking-widest text-[#2c2420] uppercase hover:bg-[#2c2420] hover:text-white"
        >
          <a href={bookingUrl}>Check availability</a>
        </Button>
      </div>
    </article>
  );
}
