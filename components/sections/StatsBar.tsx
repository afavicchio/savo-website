"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "20g", label: "Protein per serving" },
  { value: "3", label: "Flavors crafted" },
  { value: "<5g", label: "Sugar per bottle" },
  { value: "0", label: "Artificial junk" },
];

export default function StatsBar() {
  return (
    <section className="bg-brand-blue py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex flex-col items-center text-center"
          >
            <span className="font-display text-4xl md:text-5xl font-bold text-white leading-none">
              {stat.value}
            </span>
            <span className="font-mono text-xs tracking-widest uppercase text-white/60 mt-2">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
