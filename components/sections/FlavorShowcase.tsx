"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const PACKS = [
  { label: "12 Pack", price: "$36", perUnit: "$3.00 / sachet" },
  { label: "24 Pack", price: "$66", perUnit: "$2.75 / sachet" },
  { label: "48 Pack", price: "$120", perUnit: "$2.50 / sachet" },
] as const;

const COMING_SOON = [
  { name: "Goddess Ranch", color: "#59934e", img: "/images/products/goddess-ranch-3stack.png" },
  { name: "Hot Honey Mustard", color: "#f7a62c", img: "/images/products/hot-honey-mustard-3stack.png" },
] as const;

const EXPO = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function FlavorShowcase() {
  const [selected, setSelected] = useState(1);

  return (
    <section className="bg-brand-cream py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* ── Product layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">

          {/* Left: product visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, ease: EXPO }}
            className="flex justify-center"
          >
            <div className="relative" style={{ width: "clamp(220px, 40vw, 380px)" }}>
              <Image
                src="/images/products/spicy-buffalo-3stack.png"
                alt="SAVO Spicy Buffalo — 3 sachet stack"
                width={760}
                height={760}
                className="w-full h-auto object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>

          {/* Right: product info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: EXPO }}
          >
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-brand-dark/40 mb-3">
              Protein Sauce · 1oz Sachet
            </p>

            <h3
              className="font-display font-normal text-brand-dark leading-[0.92] tracking-[-0.01em] mb-5"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              Spicy Buffalo
            </h3>

            <p className="font-body text-brand-dark/55 text-lg leading-relaxed mb-10 max-w-[36ch]">
              Heat that hits different. Collagen + pea protein in every sachet — no compromise on flavor, no compromise on macros.
            </p>

            {/* Pack selector */}
            <div className="mb-3">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-brand-dark/35 mb-3">
                Select Pack Size
              </p>
              <div className="grid grid-cols-3 gap-2.5 max-w-[340px]">
                {PACKS.map((pack, i) => {
                  const active = i === selected;
                  return (
                    <button
                      key={pack.label}
                      onClick={() => setSelected(i)}
                      className={`flex flex-col items-start px-4 py-3.5 rounded-xl border-[1.5px] transition-all duration-200 text-left ${
                        active
                          ? "border-brand-blue bg-brand-blue/[5%]"
                          : "border-brand-dark/12 hover:border-brand-dark/25"
                      }`}
                    >
                      <span className={`font-mono text-[9px] tracking-[0.12em] uppercase mb-1 ${active ? "text-brand-blue" : "text-brand-dark/35"}`}>
                        {pack.label}
                      </span>
                      <span className={`font-display font-bold text-lg leading-none ${active ? "text-brand-dark" : "text-brand-dark/35"}`}>
                        {pack.price}
                      </span>
                      <span className={`font-mono text-[7.5px] tracking-[0.1em] mt-1 ${active ? "text-brand-dark/40" : "text-brand-dark/20"}`}>
                        {pack.perUnit}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="font-mono text-[8px] tracking-[0.14em] uppercase text-brand-dark/30 mb-8">
              Free shipping on orders over $50
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center font-mono text-[11px] tracking-[0.16em] uppercase bg-brand-blue text-brand-cream px-7 py-3.5 rounded-full hover:bg-brand-dark transition-colors duration-300"
              >
                Shop Now →
              </Link>
              <Link
                href="/sauces"
                className="inline-flex items-center font-mono text-[11px] tracking-[0.16em] uppercase border-[1.5px] border-brand-dark/20 text-brand-dark/60 px-7 py-3.5 rounded-full hover:border-brand-dark hover:text-brand-dark transition-colors duration-300"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>

        {/* ── Coming soon strip ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="border-t border-brand-dark/8 pt-7 flex flex-wrap items-center gap-5"
        >
          <p className="font-mono text-[9px] tracking-[0.28em] uppercase text-brand-dark/30">
            More flavors coming soon
          </p>
          {COMING_SOON.map((f) => (
            <div key={f.name} className="flex items-center gap-3">
              <div className="relative w-10 h-10 shrink-0 opacity-50">
                <Image
                  src={f.img}
                  alt={f.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-brand-dark/35">
                {f.name}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

