"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const EXPO = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function EditorialBreak() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle parallax — photo moves slightly slower than scroll
  const photoY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-brand-dark"
      style={{ minHeight: "70vh" }}
    >
      {/* Full-bleed photo with parallax */}
      <motion.div
        className="absolute inset-x-0"
        style={{ y: photoY, top: "-8%", bottom: "-8%" }}
      >
        <Image
          src="/images/lifestyle/251028_HANDLOST_SAVO_35mm70094-B7-0013.jpg"
          alt="Savoring every bite"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Gradient overlays — left-to-dark for text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(10,10,18,0.88) 0%, rgba(10,10,18,0.55) 50%, rgba(10,10,18,0.18) 100%)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(10,10,18,0.6) 0%, transparent 40%)",
        }}
        aria-hidden
      />

      {/* Text content — left-anchored */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-32 flex items-center min-h-[70vh]">
        <div className="max-w-lg">
          <motion.p
            initial={{ y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="font-mono text-[10px] tracking-[0.32em] uppercase text-brand-cream/40 mb-6"
          >
            The Promise
          </motion.p>

          <motion.h2
            initial={{ y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, delay: 0.08, ease: EXPO }}
            className="font-display font-bold text-brand-cream leading-[0.95] tracking-[-0.03em] mb-6"
            style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.5rem)" }}
          >
            No Sad Meals.<br />Not on Our Watch.
          </motion.h2>

          <motion.p
            initial={{ y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.18, ease: "easeOut" }}
            className="font-body text-brand-cream/65 text-lg leading-[1.75] mb-10"
          >
            Life moves fast. That doesn&apos;t mean your food has to suck.
            One sachet is all it takes to make any meal worth savoring.
          </motion.p>

          <motion.div
            initial={{ y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.28, ease: "easeOut" }}
          >
            <Link
              href="/shop"
              className="inline-flex items-center font-mono text-[11px] tracking-[0.18em] uppercase bg-brand-cream text-brand-dark px-7 py-3.5 rounded-full hover:bg-brand-blue hover:text-brand-cream transition-colors duration-300"
            >
              Shop Now →
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom flight detail strip */}
      <div className="absolute bottom-0 inset-x-0 px-6 pb-6 flex items-center justify-end gap-6 pointer-events-none">
        <p className="font-mono text-[8px] tracking-[0.22em] uppercase text-brand-cream/20">
          SAVO · Est. 2025
        </p>
        <span className="w-px h-4 bg-brand-cream/10" />
        <p className="font-mono text-[8px] tracking-[0.22em] uppercase text-brand-cream/20">
          Savor Life. Sauce First.
        </p>
      </div>
    </section>
  );
}
