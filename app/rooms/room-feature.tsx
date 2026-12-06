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

const reveal = "motion-safe:animate-in fade-in slide-in-from-bottom-6 duration-1000 ease-out";
const revealOptions = { rootMargin: "0px 0px -64px", threshold: 0, triggerOnce: true };

export function RoomFeature({
  name,
  bookingCode,
  detail,
  description,
  photo,
  photoAlt,
  photoOnRight = false,
}: RoomFeatureProps) {
  const { ref: roomRef, isInView: roomApproaching } = useInView<HTMLElement>({
    ...revealOptions,
    rootMargin: "0px 0px 64px",
  });
  const { ref: photoTriggerRef, isInView: photoInView } = useInView<HTMLSpanElement>(revealOptions);
  const { ref: titleTriggerRef, isInView: titleInView } = useInView<HTMLSpanElement>(revealOptions);
  const { ref: descriptionTriggerRef, isInView: descriptionInView } = useInView<HTMLSpanElement>(revealOptions);
  const pendingReveal = roomApproaching ? "motion-safe:opacity-0" : "";
  const roomBookingUrl = new URL(bookingUrl);
  roomBookingUrl.searchParams.set("room", bookingCode);

  return (
    <article ref={roomRef} className="relative grid items-center gap-y-6 overflow-clip md:grid-cols-2">
      <span ref={photoTriggerRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
      <div className={photoOnRight ? "md:order-last" : undefined}>
        <div className={`relative aspect-[3/2] overflow-clip bg-[#e8dfd3] ${photoInView ? reveal : pendingReveal}`}>
          <Image
            src={photo}
            alt={photoAlt}
            fill
            sizes="(min-width: 48rem) 50vw, calc(100vw - 3rem)"
            className="object-cover"
          />
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-md py-2 md:static md:w-5/6 md:py-6">
        {/* The markers start 128px and 192px into the desktop row. On mobile they follow the stacked photo. */}
        <span ref={titleTriggerRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-0 md:top-[128px]" />
        <span ref={descriptionTriggerRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-[64px] md:top-[192px]" />
        <h2 className={`text-3xl font-extralight lg:text-5xl ${titleInView ? reveal : pendingReveal}`}>{name}</h2>
        <div className={`mt-3 motion-safe:focus-within:animate-none motion-safe:focus-within:opacity-100 ${descriptionInView ? reveal : pendingReveal}`}>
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
