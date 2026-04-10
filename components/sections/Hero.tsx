"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative bg-brand-dark overflow-hidden flex items-end"
      style={{ minHeight: "calc(100vh - 92px)" }}
    >
      {/* Background lifestyle photo */}
      <Image
        src="/images/lifestyle/251028_HANDLOST_SAVO_35mm70094-B7-0034.jpg"
        alt="Savoring life with SAVO"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
        style={{ filter: "saturate(0.9) brightness(0.92)" }}
      />

      {/* Gradient overlay — bottom-heavy for text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(10,10,18,0.88) 0%, rgba(10,10,18,0.45) 45%, rgba(10,10,18,0.08) 100%)",
        }}
        aria-hidden
      />

      {/* Warm tone */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "rgba(160, 110, 55, 0.05)" }}
        aria-hidden
      />

      {/* Text content — magazine cover, bottom-left */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-14 md:pb-20 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          {/* Pre-label */}
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-brand-cream/45 mb-5">
            Protein Sauce · 1oz Sachet
          </p>

          {/* Headline */}
          <h1
            className="font-display font-normal text-brand-cream leading-[0.92] tracking-[-0.01em] mb-6"
            style={{ fontSize: "clamp(4rem, 10vw, 9rem)" }}
          >
            Savor Life.
          </h1>

          {/* Subtitle */}
          <p
            className="font-body text-brand-cream/65 leading-relaxed mb-10 max-w-[38ch]"
            style={{ fontSize: "clamp(1rem, 1.8vw, 1.25rem)" }}
          >
            Protein sauce that goes where you go.
          </p>

          {/* CTA */}
          <Link
            href="/shop"
            className="inline-flex items-center font-mono text-[11px] tracking-[0.16em] uppercase bg-brand-cream text-brand-dark px-7 py-3.5 rounded-full hover:bg-brand-blue hover:text-brand-cream transition-colors duration-300"
          >
            Shop Spicy Buffalo →
          </Link>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 right-8 md:right-12 hidden lg:flex flex-col items-center gap-2 pointer-events-none">
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="block w-px h-8 bg-gradient-to-b from-brand-cream/30 to-transparent"
        />
        <span className="font-mono text-[8px] tracking-[0.28em] uppercase text-brand-cream/25 [writing-mode:vertical-rl]">
          Scroll
        </span>
      </div>
    </section>
  );
}
