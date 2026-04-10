"use client";

import { motion } from "framer-motion";
import { Zap, Leaf, FlaskConical, Award } from "lucide-react";

const PILLARS = [
  {
    icon: Zap,
    title: "Protein That Hits",
    body: "20 grams of premium protein per serving. Built for people who actually train.",
  },
  {
    icon: Leaf,
    title: "Real Ingredients",
    body: "No fillers, no fake colors. Just clean, bold-tasting sauce you can feel good about.",
  },
  {
    icon: FlaskConical,
    title: "Obsessively Crafted",
    body: "Every flavor was tested dozens of times until it was undeniably, stupidly delicious.",
  },
  {
    icon: Award,
    title: "Sauce First. Always.",
    body: "We didn't water down the flavor to hit a macro number. We did both. You're welcome.",
  },
];

export default function WhySavo() {
  return (
    <section className="py-24 px-6 bg-brand-dark">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="font-mono text-xs tracking-[0.3em] uppercase text-brand-red mb-3"
        >
          Why SAVO
        </motion.p>
        <motion.h2
          initial={{ y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-display text-4xl md:text-6xl font-bold text-brand-cream mb-16 max-w-xl"
        >
          Flavor shouldn&apos;t cost you your gains.
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-blue/20 flex items-center justify-center">
                  <Icon size={22} className="text-brand-blue" />
                </div>
                <h3 className="font-display text-xl font-bold text-brand-cream">
                  {pillar.title}
                </h3>
                <p className="font-body text-sm text-brand-cream/60 leading-relaxed">
                  {pillar.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
