"use client";

import { useRoomTextReveal } from "./use-room-text-reveal";

export function RoomIntroduction() {
  const { containerRef, titleRef, descriptionRef, titleClassName, descriptionClassName } =
    useRoomTextReveal<HTMLParagraphElement>();

  return (
    <section ref={containerRef} className="mx-auto max-w-6xl px-6 py-20 text-center sm:py-28 md:text-left lg:px-10">
      <div className="grid items-start gap-5 md:grid-cols-2 md:gap-12 lg:gap-20">
        <h2 ref={titleRef} className={`text-3xl leading-tight font-extralight text-balance sm:text-5xl ${titleClassName}`}>
          From the beach to your balcony
        </h2>
        <p ref={descriptionRef} className={`mx-auto max-w-xl text-base leading-relaxed text-[#6e5e50] sm:text-lg md:mx-0 ${descriptionClassName}`}>
          Spend the day by the sea and come back to the palm gardens of May Beach
          Hotel in Rethymno, Crete. Our double, triple and family rooms each have a
          private balcony.
        </p>
      </div>
      <div className="mx-auto mt-8 h-px w-14 bg-[#c4a87c]" aria-hidden="true" />
    </section>
  );
}
