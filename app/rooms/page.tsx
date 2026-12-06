import type { Metadata } from "next";
import Image from "next/image";
import terracePhoto from "@/public/images/hero/3-1770422066866.webp";
import doublePhoto from "@/public/images/rooms/standard-double.webp";
import triplePhoto from "@/public/images/rooms/standard-triple.webp";
import familyPhoto from "@/public/images/rooms/family.webp";
import { RoomFeature } from "./room-feature";

export const metadata: Metadata = {
  title: "Rooms & Accommodation | May Beach Hotel Rethymno",
  description:
    "Explore the double, triple, and family rooms at May Beach Hotel in Rethymno, Crete.",
};

const rooms = [
  {
    name: "Double Room",
    detail: "2 guests · 21 m²",
    description:
      "A room for two with a private balcony overlooking the garden. Choose a double bed or two singles for your stay in Rethymno.",
    photo: doublePhoto,
    photoAlt: "Double room with a blue bedspread and a balcony beyond the sliding doors",
  },
  {
    name: "Triple Room",
    detail: "3 guests · 23 m²",
    description:
      "Share a room with a private garden-view balcony. Choose one double and one single bed, or three singles.",
    photo: triplePhoto,
    photoAlt: "Triple room with blue bedding and open doors to the balcony",
    photoOnRight: true,
  },
  {
    name: "Family Room",
    detail: "4 guests · 28 m²",
    description:
      "Two separate bedrooms give the whole family space. The private balcony looks out over the gardens or pool, depending on the room.",
    photo: familyPhoto,
    photoAlt: "One of the family room bedrooms with a double bed and a tropical mural",
  },
];

export default function RoomsPage() {
  return (
    <div className="-mt-20 bg-[#f5f0eb] text-[#2c2420]">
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
          A room for every kind of stay
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#6e5e50] sm:text-lg">
          Stay among the gardens of May Beach Hotel in Rethymno, Crete. Choose a
          double or triple room for a getaway together, or a family room with two
          separate bedrooms.
        </p>
        <div className="mx-auto mt-8 h-px w-14 bg-[#c4a87c]" aria-hidden="true" />
      </section>

      <div className="mx-auto grid max-w-7xl gap-16 px-6 pb-20 md:gap-24 md:px-10 lg:gap-28 lg:pb-28">
        {rooms.map((room) => <RoomFeature key={room.name} {...room} />)}
      </div>
    </div>
  );
}
