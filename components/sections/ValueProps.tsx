"use client";

import { motion } from "framer-motion";

const PROPS = [
  {
    figure: "7g",
    label: "Protein Per Sachet",
    body: "Collagen + pea protein in every sachet. Real macros, real flavor — no trade-offs.",
  },
  {
    figure: "100%",
    label: "Clean Ingredients",
    body: "No seed oils. No fillers. No junk. Just real ingredients you can actually read.",
  },
  {
    figure: "1oz",
    label: "Goes Anywhere",
    body: "Your bag. Your desk. Your carry-on. Pocket-sized flavor upgrade for any meal.",
  },
] as const;

const EXPO = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function ValueProps() {
  return (
    <section className="bg-brand-cream py-20 md:py-28 px-6 border-t border-brand-dark/[6%]">
      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {PROPS.map((prop, i) => (
            <motion.div
              key={prop.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: i * 0.12, ease: EXPO }}
              className="flex flex-col"
            >
              {/* Large figure */}
              <span
                className="font-display font-normal text-brand-dark leading-none mb-4"
                style={{ fontSize: "clamp(3rem, 5vw, 4.5rem)" }}
              >
                {prop.figure}
              </span>

              {/* Accent rule */}
              <div className="w-10 h-[2px] bg-brand-blue rounded-full mb-4" />

              {/* Label */}
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand-dark/50 mb-3">
                {prop.label}
              </p>

              {/* Body */}
              <p className="font-body text-sm text-brand-dark/55 leading-[1.75]">
                {prop.body}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
