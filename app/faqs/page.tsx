import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | May Beach Hotel",
  description:
    "Find out how close May Beach Hotel is to the beach in Rethymno, what children can do at the hotel, and where to park.",
};

const faqs = [
  {
    question: "How far is May Beach Hotel from the beach?",
    answer:
      "The sandy beach is approximately 200 m from May Beach Hotel in Missiria, Rethymno.",
  },
  {
    question: "What can children do at May Beach Hotel?",
    answer:
      "Children can splash around in the children’s pool area with slides or play in the outdoor playground.",
  },
  {
    question: "Is there parking at May Beach Hotel?",
    answer: "Yes, guests can park in the hotel’s private car park free of charge.",
  },
];

export default function FaqsPage() {
  return (
    <div className="bg-white text-[#2c2420]">
      <section className="bg-[#8a7968] px-6 py-16 text-center text-[#f5f0eb] sm:py-24">
        <h1 className="mx-auto max-w-5xl text-4xl leading-tight font-extralight tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Frequently asked questions
        </h1>
        <h2 id="faq-heading" className="mt-4 text-2xl leading-snug font-light sm:text-3xl">
          We solve your doubts
        </h2>
      </section>

      <section aria-labelledby="faq-heading" className="mx-auto max-w-4xl px-6 py-14 sm:px-8 sm:py-20">
        <div className="divide-y divide-[#ded3c6] border-y border-[#ded3c6]">
          {faqs.map(({ question, answer }) => (
            <details key={question} name="hotel-faqs" className="group">
              <summary className="flex min-h-16 cursor-pointer scroll-mt-24 list-none items-center justify-between gap-5 py-5 text-lg leading-snug font-normal hover:text-[#80603b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80603b] sm:min-h-20 sm:text-xl [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#80603b] group-open:rotate-180 motion-safe:transition-transform"
                  strokeWidth={1.5}
                />
              </summary>
              <p className="max-w-2xl pb-6 pr-10 text-base leading-relaxed text-[#6e5e50]">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
