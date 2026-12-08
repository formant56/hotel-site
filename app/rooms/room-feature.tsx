"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getRoomBookingUrl } from "@/lib/booking";
import styles from "./room-reveal.module.css";
import { useRoomReveal } from "./use-room-reveal";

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
  const { ref, isInView } = useRoomReveal<HTMLElement>();

  return (
    <article ref={ref} data-revealed={isInView ? "" : undefined} className="grid items-center gap-y-6 md:grid-cols-2">
      <div className={photoOnRight ? "md:order-last" : undefined}>
        <div className={`relative aspect-[3/2] overflow-clip bg-[#e8dfd3] ${styles.reveal}`}>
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
        <h2 className={`text-3xl font-extralight lg:text-5xl ${styles.reveal} ${styles.second}`}>{name}</h2>
        <div className={`mt-3 ${styles.reveal} ${styles.third}`}>
          <p className="text-xs font-medium tracking-wide text-[#6e5e50]">{detail}</p>
          <p className="mt-4 leading-relaxed text-[#6e5e50]">{description}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            asChild
            variant="outline"
            size="lg"
            className={`rounded-none border-[#80603b] bg-transparent text-xs tracking-widest text-[#2c2420] uppercase hover:bg-[#2c2420] hover:text-white ${styles.action}`}
          >
            <a href={getRoomBookingUrl(bookingCode)}>Check dates</a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className={`rounded-none border-[#80603b] bg-[#f5f0eb] text-xs tracking-widest text-[#2c2420] uppercase hover:bg-[#2c2420] hover:text-white ${styles.action}`}
          >
            <Link href={roomHref} aria-label={`View room details for the ${name}`}>
              View room
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
