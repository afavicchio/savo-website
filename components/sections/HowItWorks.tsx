"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Briefcase, Flag, Globe2, type LucideIcon } from "lucide-react";
import Image from "next/image";

// ─── Data ─────────────────────────────────────────────────────────────────────

const DESTINATIONS = [
  {
    id: "desk",
    label: "At Your Desk",
    Icon: Briefcase,
    headline: "Turn your sad desk lunch into something worth savoring.",
    body: "That takeout salad? That leftover chicken? One sachet changes everything.",
    accent: "#ee473a",
    photo: "/images/lifestyle/251028_HANDLOST_SAVO_35mm70094-B7-0016.jpg",
    photoAlt: "Woman at desk eating with SAVO sauce",
  },
  {
    id: "course",
    label: "On The Course",
    Icon: Flag,
    headline: "Protein that keeps up with your round.",
    body: "Between the back nine and the clubhouse, SAVO fits in your bag and in your plan.",
    accent: "#59934e",
    photo: "/images/lifestyle/251028_HANDLOST_SAVO_35mm70094-B5-0003.jpg",
    photoAlt: "On the golf course with SAVO sauce",
  },
  {
    id: "move",
    label: "On The Move",
    Icon: Globe2,
    headline: "Wherever you land, eat well.",
    body: "Pocket-sized and ready to go. Toss a few sachets in your bag and upgrade any meal.",
    accent: "#f7a62c",
    photo: "/images/lifestyle/251028_HANDLOST_SAVO_Pentax67_70094-B1-0009.jpg",
    photoAlt: "Group at airport with SAVO sauce",
  },
] as const;

type Dest = Omit<(typeof DESTINATIONS)[number], "Icon"> & {
  Icon: LucideIcon;
  photo: string | null;
};

const EXPO = [0.22, 1, 0.36, 1] as [number, number, number, number];

// ─── Component ───────────────────────────────────────────────────────────────

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "end 0.6"],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-cream py-24 lg:py-32 px-6 overflow-hidden"
    >
      {/* Background grid */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: [
            "linear-gradient(to right,  rgba(10,10,18,0.025) 1px, transparent 1px)",
            "linear-gradient(to bottom, rgba(10,10,18,0.025) 1px, transparent 1px)",
          ].join(","),
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* ── Section header ── */}
        <div className="text-center mb-16 lg:mb-24">
          <motion.p
            initial={{ y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="font-mono text-[10px] tracking-[0.3em] uppercase text-brand-blue mb-5"
          >
            SAVO Goes With You
          </motion.p>
          <motion.h2
            initial={{ y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.08, ease: EXPO }}
            className="font-display font-normal text-brand-dark leading-[1.0] tracking-[-0.03em] mb-4"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.75rem)" }}
          >
            Wherever You Are.
          </motion.h2>
          <motion.p
            initial={{ y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.18, ease: "easeOut" }}
            className="font-body text-base md:text-lg text-brand-dark/50"
          >
            All the moments. All the sauce.
          </motion.p>
        </div>

        {/* ── Desktop layout ── */}
        <div className="hidden lg:block relative">
          {/* Animated route line */}
          <RouteLinebar progress={lineProgress} />

          <div className="grid grid-cols-3 gap-8 relative z-10 pt-6">
            {DESTINATIONS.map((dest, i) => (
              <DestinationCard key={dest.id} dest={dest} index={i} />
            ))}
          </div>
        </div>

        {/* ── Mobile: stacked with left route line ── */}
        <div className="lg:hidden flex flex-col">
          {DESTINATIONS.map((dest, i) => (
            <MobileDestinationCard
              key={dest.id}
              dest={dest}
              index={i}
              isLast={i === DESTINATIONS.length - 1}
              progress={lineProgress}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

// ─── Desktop route line ───────────────────────────────────────────────────────
// A simple scaleX-animated bar with a stop dot above each column.
// Avoids complex SVG path animation that has TS issues across framer versions.

function RouteLinebar({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="absolute left-[16.667%] right-[16.667%] top-[22px] h-px" aria-hidden>
      {/* Ghost track */}
      <div className="absolute inset-0 border-t-2 border-dashed border-brand-dark/10" />
      {/* Animated fill */}
      <motion.div
        className="absolute inset-0 border-t-2 border-dashed border-brand-blue/40 origin-left"
        style={{ scaleX: progress }}
      />
      {/* Stop dots — aligned at 0%, 50%, 100% of the bar */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-brand-blue bg-brand-cream"
          style={{ left: i === 0 ? 0 : i === 1 ? "50%" : "100%", transform: "translate(-50%, -50%)" }}
        />
      ))}
    </div>
  );
}

// ─── Desktop card ─────────────────────────────────────────────────────────────

function DestinationCard({ dest, index }: { dest: Dest; index: number }) {
  const { Icon, label, headline, body, accent, photo, photoAlt } = dest;

  return (
    <motion.div
      initial={{ y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, delay: 0.2 + index * 0.15, ease: EXPO }}
      className="flex flex-col group pt-10"
    >
      {/* Photo or placeholder */}
      <div
        className="relative w-full overflow-hidden mb-6"
        style={{
          aspectRatio: "4 / 3",
          borderRadius: "1.25rem",
          boxShadow: "0 8px 32px rgba(10,10,18,0.1)",
          background: photo ? undefined : `linear-gradient(135deg, ${accent}22 0%, ${accent}08 100%)`,
          border: photo ? undefined : `1px solid ${accent}18`,
        }}
      >
        {photo ? (
          <Image
            src={photo}
            alt={photoAlt}
            fill
            sizes="(max-width: 1024px) 90vw, 33vw"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon size={40} style={{ color: accent, opacity: 0.25 }} strokeWidth={1.25} />
          </div>
        )}
        {/* Icon badge */}
        <div
          className="absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm"
          style={{ backgroundColor: photo ? `${accent}cc` : `${accent}30`, border: `1.5px solid ${accent}40` }}
        >
          <Icon size={16} style={{ color: photo ? "white" : accent }} strokeWidth={1.75} />
        </div>
      </div>

      {/* Scenario name */}
      <h3 className="font-display font-normal text-brand-dark text-xl tracking-[-0.02em] mb-3">
        {label}
      </h3>

      {/* Accent rule */}
      <div
        className="w-8 h-[2px] rounded-full mb-4 transition-all duration-300 group-hover:w-12"
        style={{ backgroundColor: accent }}
      />

      {/* Copy */}
      <p className="font-body text-sm text-brand-dark/75 leading-[1.7] mb-2 font-medium">
        {headline}
      </p>
      <p className="font-body text-sm text-brand-dark/45 leading-[1.7]">
        {body}
      </p>
    </motion.div>
  );
}

// ─── Mobile card ──────────────────────────────────────────────────────────────

function MobileDestinationCard({
  dest,
  index,
  isLast,
  progress,
}: {
  dest: Dest;
  index: number;
  isLast: boolean;
  progress: MotionValue<number>;
}) {
  const { Icon, label, headline, body, accent } = dest;

  const segStart = index / DESTINATIONS.length;
  const segEnd = (index + 1) / DESTINATIONS.length;
  const lineScaleY = useTransform(progress, [segStart, segEnd], [0, 1]);

  return (
    <div className="flex gap-5">
      {/* Left: route column */}
      <div className="flex flex-col items-center pt-1 shrink-0">
        <div
          className="w-3 h-3 rounded-full border-2 border-brand-blue shrink-0 relative z-10"
          style={{ background: "#f9f5ed" }}
          aria-hidden
        />
        {!isLast && (
          <div className="flex-1 w-px my-2 relative overflow-hidden" style={{ minHeight: 80 }}>
            <div className="absolute inset-0 border-l-2 border-dashed border-brand-dark/10" />
            <motion.div
              className="absolute top-0 left-0 w-full border-l-2 border-dashed border-brand-blue/40 origin-top"
              style={{ scaleY: lineScaleY }}
            />
          </div>
        )}
      </div>

      {/* Right: content */}
      <motion.div
        initial={{ x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.55, delay: index * 0.12, ease: EXPO }}
        className="pb-10 flex-1"
      >
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${accent}18`, border: `1.5px solid ${accent}30` }}
          >
            <Icon size={18} style={{ color: accent }} strokeWidth={1.75} />
          </div>
          <h3 className="font-display font-normal text-brand-dark text-lg tracking-[-0.02em]">
            {label}
          </h3>
        </div>

        <div
          className="w-8 h-[2px] rounded-full mb-3"
          style={{ backgroundColor: accent }}
        />

        <p className="font-body text-sm text-brand-dark/75 leading-[1.7] mb-1.5 font-medium">
          {headline}
        </p>
        <p className="font-body text-sm text-brand-dark/45 leading-[1.7]">
          {body}
        </p>
      </motion.div>
    </div>
  );
}
