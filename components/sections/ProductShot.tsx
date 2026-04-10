"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const EXPO = [0.22, 1, 0.36, 1] as [number, number, number, number];

const DETAILS = [
  { label: "Format", value: "Single-serve sachet" },
  { label: "Size", value: "1 oz / 28g" },
  { label: "Protein", value: "7g per sachet" },
  { label: "Shelf Life", value: "12 months" },
  { label: "Carry-on", value: "TSA approved" },
];

export default function ProductShot() {
  return (
    <section className="bg-brand-cream py-24 lg:py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: photo */}
          <motion.div
            initial={{ y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EXPO }}
            className="relative"
          >
            <div
              className="relative w-full overflow-hidden"
              style={{
                aspectRatio: "4 / 3",
                borderRadius: "1.75rem",
                boxShadow: "0 24px 64px rgba(10,10,18,0.12)",
              }}
            >
              <Image
                src="/images/lifestyle/251028_HANDLOST_SAVO_35mm70094-B6-0024.jpg"
                alt="SAVO sauce being poured over takeout"
                fill
                sizes="(max-width: 1024px) 90vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Secondary photo — fries + wrap detail — tucked bottom-right */}
            <motion.div
              initial={{ y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: EXPO }}
              className="absolute -bottom-6 -right-4 lg:-right-8 w-40 lg:w-52 overflow-hidden"
              style={{
                borderRadius: "1.25rem",
                boxShadow: "0 16px 40px rgba(10,10,18,0.18)",
                aspectRatio: "3 / 4",
              }}
            >
              <Image
                src="/images/lifestyle/251028_HANDLOST_SAVO_Fuji645_70094-B3-0009.jpg"
                alt="Fries and wrap with SAVO sauce"
                fill
                sizes="220px"
                className="object-cover object-center"
              />
            </motion.div>
          </motion.div>

          {/* Right: copy + spec list */}
          <motion.div
            initial={{ y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.12, ease: EXPO }}
          >
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-brand-blue mb-5">
              The Product
            </p>
            <h2
              className="font-display font-bold text-brand-dark leading-[1.0] tracking-[-0.03em] mb-6"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
            >
              One Sachet.<br />Everything Changes.
            </h2>
            <p className="font-body text-base text-brand-dark/60 leading-[1.8] mb-10 max-w-[52ch]">
              Engineered to go where you go. Tear it open, squeeze it on —
              no utensils, no prep, no regret. Pocket-sized flavor upgrade
              for every meal, every day.
            </p>

            {/* Spec list */}
            <div className="border-t-2 border-dashed border-brand-dark/10 mb-8" />
            <div className="space-y-0 divide-y-2 divide-dashed divide-brand-dark/[7%] mb-10">
              {DETAILS.map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between py-3">
                  <span className="font-mono text-[9.5px] tracking-[0.18em] uppercase text-brand-dark/40">
                    {label}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-brand-dark/75">
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t-2 border-dashed border-brand-dark/10 mb-10" />

            <Link
              href="/shop"
              className="inline-flex items-center font-mono text-[11px] tracking-[0.18em] uppercase bg-brand-blue text-brand-cream px-7 py-3.5 rounded-full hover:bg-brand-dark transition-colors duration-300"
            >
              Shop Spicy Buffalo →
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
