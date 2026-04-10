"use client";

import { motion } from "framer-motion";

const EXPO = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function BrandStory() {
  return (
    <section className="bg-brand-cream py-24 md:py-36 px-6">
      <div className="max-w-3xl mx-auto">

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-mono text-[10px] tracking-[0.3em] uppercase text-brand-blue mb-8"
        >
          The Case For SAVO
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.06, ease: EXPO }}
          className="font-display font-normal text-brand-dark leading-[1.0] tracking-[-0.01em] mb-10"
          style={{ fontSize: "clamp(2.75rem, 6vw, 5.5rem)" }}
        >
          Why Not?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
          className="font-body text-base md:text-lg text-brand-dark/60 leading-[1.8] max-w-[58ch]"
        >
          Most sauces work against you — loaded with seed oils, fillers, and ingredients you&apos;d need a chemistry degree to pronounce. SAVO is different. Real ingredients. Real flavor. And enough protein to actually keep you full. No crash. No bloat. Just a sauce that works as hard as you do.
        </motion.p>

      </div>
    </section>
  );
}
