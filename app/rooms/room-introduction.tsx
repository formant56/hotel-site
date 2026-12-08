"use client";

import styles from "./room-reveal.module.css";
import { useRoomReveal } from "./use-room-reveal";

export function RoomIntroduction() {
  const { ref, isInView } = useRoomReveal<HTMLDivElement>();

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 text-center sm:py-28 md:text-left lg:px-10">
      <div ref={ref} data-revealed={isInView ? "" : undefined} className="grid items-start gap-5 md:grid-cols-2 md:gap-12 lg:gap-20">
        <h2 className={`text-3xl leading-tight font-extralight text-balance sm:text-5xl ${styles.reveal}`}>
          From the beach to your balcony
        </h2>
        <p className={`mx-auto max-w-xl text-base leading-relaxed text-[#6e5e50] sm:text-lg md:mx-0 ${styles.reveal} ${styles.second}`}>
          Spend the day by the sea and come back to the palm gardens of May Beach
          Hotel in Rethymno, Crete. Our double, triple and family rooms each have a
          private balcony.
        </p>
      </div>
      <div className="mx-auto mt-8 h-px w-14 bg-[#c4a87c]" aria-hidden="true" />
    </section>
  );
}
