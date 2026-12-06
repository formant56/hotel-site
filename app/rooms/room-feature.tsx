"use client";

import Image, { type StaticImageData } from "next/image";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/use-in-view";
import { bookingUrl } from "@/lib/booking";

type RoomFeatureProps = {
  name: string;
  bookingCode: string;
  detail: string;
  description: string;
  photo: StaticImageData;
  photoAlt: string;
  photoOnRight?: boolean;
};

export function RoomFeature({
  name,
  bookingCode,
  detail,
  description,
  photo,
  photoAlt,
  photoOnRight = false,
}: RoomFeatureProps) {
  const { ref: photoRef, isInView: photoInView } = useInView<HTMLDivElement>({
    threshold: 0,
    triggerOnce: true,
  });
  const { ref: textRef, isInView: textInView } = useInView<HTMLDivElement>({
    threshold: 0,
    triggerOnce: true,
  });
  const textReveal = textInView
    ? "motion-safe:animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-out fill-mode-backwards"
    : "";
  const roomBookingUrl = new URL(bookingUrl);
  roomBookingUrl.searchParams.set("room", bookingCode);

  return (
    <article className="grid items-center gap-y-6 overflow-clip md:grid-cols-2">
      <div ref={photoRef} className={photoOnRight ? "md:order-last" : undefined}>
        <div className={`relative aspect-[3/2] overflow-clip bg-[#e8dfd3] ${photoInView || textInView ? "motion-safe:animate-in fade-in slide-in-from-bottom-6 duration-1500 ease-out" : ""}`}>
          <Image
            src={photo}
            alt={photoAlt}
            fill
            sizes="(min-width: 48rem) 50vw, calc(100vw - 3rem)"
            className="object-cover"
          />
        </div>
      </div>
      <div ref={textRef} className="mx-auto w-full max-w-md py-2 md:w-5/6 md:py-6">
        <h2 className={`text-3xl font-extralight delay-500 lg:text-5xl ${textReveal}`}>{name}</h2>
        <div className={`mt-3 delay-[950ms] motion-safe:focus-within:animate-none ${textReveal}`}>
          <p className="text-xs font-medium tracking-wide text-[#6e5e50]">{detail}</p>
          <p className="mt-4 leading-relaxed text-[#6e5e50]">{description}</p>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="mt-6 rounded-none border-[#80603b] bg-transparent text-xs tracking-widest text-[#2c2420] uppercase hover:bg-[#2c2420] hover:text-white"
          >
            <a href={roomBookingUrl.href}>Check dates</a>
          </Button>
        </div>
      </div>
    </article>
  );
}
