"use client";

import { motion } from "framer-motion";

const REVIEWS = [
  {
    id: 1,
    quote: "I put this on literally everything now. The Spicy Buffalo on scrambled eggs is life-changing.",
    name: "Jordan M.",
    context: "Meal Prep Convert",
    stars: 5,
  },
  {
    id: 2,
    quote: "Finally, a protein product that doesn't taste like protein. My gym bag always has 3–4 sachets.",
    name: "Sam K.",
    context: "Gym Bag Regular",
    stars: 5,
  },
  {
    id: 3,
    quote: "Brought these on a work trip. By day 2, three coworkers asked where to buy them.",
    name: "Riley T.",
    context: "Office MVP",
    stars: 5,
  },
  {
    id: 4,
    quote: "I was skeptical about 'protein sauce' but this actually tastes like really good buffalo sauce that happens to have protein.",
    name: "Casey L.",
    context: "Skeptic Turned Believer",
    stars: 5,
  },
] as const;

const EXPO = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function SocialProof() {
  return (
    <section className="bg-brand-dark py-20 md:py-28 overflow-hidden">

      {/* Header */}
      <div className="px-6 max-w-6xl mx-auto mb-12">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-mono text-[10px] tracking-[0.3em] uppercase text-brand-red mb-4"
        >
          From The Community
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.08, ease: EXPO }}
          className="font-display font-normal text-brand-cream leading-[0.95] tracking-[-0.01em]"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
        >
          What They&apos;re Saying
        </motion.h2>
      </div>

      {/* Cards — horizontal scroll */}
      <div
        className="flex gap-4 overflow-x-auto pb-2 px-6 lg:px-[max(1.5rem,calc((100vw-72rem)/2))]"
        style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
      >
        {REVIEWS.map((review, i) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: EXPO }}
            className="shrink-0 w-[280px] sm:w-[320px]"
            style={{ scrollSnapAlign: "start" }}
          >
            <div className="bg-brand-cream/[6%] border border-brand-cream/10 rounded-2xl p-7 h-full flex flex-col hover:bg-brand-cream/[9%] transition-colors duration-300">
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: review.stars }).map((_, j) => (
                  <svg key={j} width="12" height="12" viewBox="0 0 12 12" fill="#ee473a" aria-hidden>
                    <path d="M6 0.5L7.545 4.045L11.427 4.545L8.714 7.185L9.427 11.045L6 9.145L2.573 11.045L3.286 7.185L0.573 4.545L4.455 4.045L6 0.5Z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="flex-1 mb-6">
                <p className="font-body text-[0.9375rem] text-brand-cream/70 leading-[1.75] italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </blockquote>

              {/* Reviewer */}
              <div className="border-t border-brand-cream/10 pt-4">
                <p className="font-mono text-xs font-bold text-brand-cream/70">{review.name}</p>
                <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-brand-cream/30 mt-0.5">
                  {review.context}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
        <div className="shrink-0 w-6" aria-hidden />
      </div>

    </section>
  );
}
