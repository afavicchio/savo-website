"use client";

import { motion } from "framer-motion";
import { FLAVORS } from "@/lib/constants";

export default function FlavorGrid() {
  return (
    <section className="py-24 px-6 bg-brand-cream">
      <div className="max-w-7xl mx-auto">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-brand-blue mb-3">
          The Lineup
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-bold text-brand-dark mb-16">
          Pick Your Flavor
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FLAVORS.map((flavor, i) => (
            <motion.div
              key={flavor.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative rounded-2xl overflow-hidden p-8 min-h-[340px] flex flex-col justify-end cursor-pointer"
              style={{ backgroundColor: flavor.primary }}
            >
              {/* Background gradient overlay */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  background: `linear-gradient(to top, ${flavor.secondary}, transparent)`,
                }}
              />

              <div className="relative z-10">
                <p className="font-mono text-xs tracking-widest uppercase text-white/60 mb-2">
                  Protein Sauce
                </p>
                <h3 className="font-display text-3xl font-bold text-white mb-2">
                  {flavor.name}
                </h3>
                <p className="font-body text-white/80">{flavor.tagline}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
