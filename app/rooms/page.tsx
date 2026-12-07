import type { Metadata } from "next";
import Image from "next/image";
import terracePhoto from "@/public/images/hero/3-1770422066866.webp";
import doublePhoto from "@/public/images/rooms/standard-double.webp";
import triplePhoto from "@/public/images/rooms/standard-triple.webp";
import familyPhoto from "@/public/images/rooms/family.webp";
import { RoomFeature } from "./room-feature";

export const metadata: Metadata = {
  title: "Rooms in Rethymno, Crete | May Beach Hotel",
  description:
    "Compare double, triple and family rooms at May Beach Hotel in Rethymno, Crete. Each has a private balcony, and family rooms have two bedrooms.",
};

const rooms = [
  {
    name: "Double Room",
    roomHref: "/rooms/double-room",
    bookingCode: "DBL",
    detail: "2 guests · 21 m²",
    description:
      "Linger over morning coffee on a private balcony overlooking the gardens. Inside, there’s a double bed or two singles.",
    photo: doublePhoto,
    photoAlt: "Double bed with a blue bedspread beside sliding balcony doors",
  },
  {
    name: "Triple Room",
    roomHref: "/rooms/triple-room",
    bookingCode: "TRIPLE",
    detail: "3 guests · 23 m²",
    description:
      "For a group of three, choose three single beds or a double and a single. Step out onto a private balcony overlooking the gardens.",
    photo: triplePhoto,
    photoAlt: "Beds with turquoise bedding and open doors to the balcony",
    photoOnRight: true,
  },
  {
    name: "Family Room",
    roomHref: "/rooms/family-room",
    bookingCode: "FAMILY",
    detail: "4 guests · 28 m²",
    description:
      "Two separate bedrooms give the family space to wind down after a day at the beach. The private balcony overlooks the gardens or the pool, depending on the room.",
    photo: familyPhoto,
    photoAlt: "Double bed beneath a tropical mural in one of the family room bedrooms",
  },
];

export default function RoomsPage() {
  return (
    <div className="-mt-20 bg-white text-[#2c2420]">
      <section className="relative grid min-h-svh place-items-center overflow-hidden bg-[#2c2420] px-5">
        <Image
          src={terracePhoto}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/40 to-black/20" />
        <h1 className="relative max-w-6xl text-center text-4xl leading-tight font-extralight tracking-[0.13em] text-balance text-white sm:text-5xl lg:text-7xl">
          DISCOVER OUR ROOMS
        </h1>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <h2 className="text-3xl leading-tight font-extralight text-balance sm:text-5xl">
          From the beach to your balcony
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#6e5e50] sm:text-lg">
          Spend the day by the sea and come back to the palm gardens of May Beach
          Hotel in Rethymno, Crete. Our double, triple and family rooms each have a
          private balcony.
        </p>
        <div className="mx-auto mt-8 h-px w-14 bg-[#c4a87c]" aria-hidden="true" />
      </section>

      <div className="grid gap-16 px-6 pb-20 md:gap-24 md:px-0 lg:gap-28 lg:pb-28">
        {rooms.map((room) => <RoomFeature key={room.name} {...room} />)}
      </div>
    </div>
  );
}
