"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/use-in-view";
import { getRoomBookingUrl } from "@/lib/booking";
import { revealMotion, revealOptions, useRoomTextReveal } from "./use-room-text-reveal";

type RoomFeatureProps = {
  name: string;
  roomHref: string;
  bookingCode: string;
  detail: string;
  description: string;
  photo: StaticImageData;
  photoAlt: string;
  photoOnRight?: boolean;
};

const photoReveal = `${revealMotion} slide-in-from-bottom-6 duration-[1600ms]`;

export function RoomFeature({
  name,
  roomHref,
  bookingCode,
  detail,
  description,
  photo,
  photoAlt,
  photoOnRight = false,
}: RoomFeatureProps) {
  const { containerRef, titleRef, descriptionRef, titleClassName, descriptionClassName, pendingReveal } =
    useRoomTextReveal<HTMLDivElement>();
  const { ref: photoTriggerRef, isInView: photoInView } = useInView<HTMLSpanElement>(revealOptions);

  return (
    <article ref={containerRef} className="relative grid items-center gap-y-6 overflow-clip md:grid-cols-2">
      <span ref={photoTriggerRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
      <div className={photoOnRight ? "md:order-last" : undefined}>
        <div className={`relative aspect-[3/2] overflow-clip bg-[#e8dfd3] ${photoInView ? photoReveal : pendingReveal}`}>
          <Image
            src={photo}
            alt={photoAlt}
            fill
            sizes="(min-width: 48rem) 50vw, calc(100vw - 3rem)"
            className="object-cover"
          />
        </div>
      </div>
      <div className="mx-auto w-full max-w-md py-2 md:w-5/6 md:py-6">
        <h2 ref={titleRef} className={`text-3xl font-extralight lg:text-5xl ${titleClassName}`}>{name}</h2>
        <div ref={descriptionRef} className={`mt-3 motion-safe:focus-within:animate-none motion-safe:focus-within:opacity-100 ${descriptionClassName}`}>
          <p className="text-xs font-medium tracking-wide text-[#6e5e50]">{detail}</p>
          <p className="mt-4 leading-relaxed text-[#6e5e50]">{description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-none border-[#80603b] bg-transparent text-xs tracking-widest text-[#2c2420] uppercase hover:bg-[#2c2420] hover:text-white"
            >
              <a href={getRoomBookingUrl(bookingCode)}>Check dates</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-none border-[#80603b] bg-[#f5f0eb] text-xs tracking-widest text-[#2c2420] uppercase hover:bg-[#2c2420] hover:text-white"
            >
              <Link href={roomHref} aria-label={`View room details for the ${name}`}>
                View room
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
