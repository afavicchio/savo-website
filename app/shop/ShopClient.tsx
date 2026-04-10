"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Check, Minus, Plus, Zap, Leaf, Clock } from "lucide-react";

// ─── Product data ──────────────────────────────────────────────────────────────

const PACKS = [
  { id: "single", label: "Single", count: 1, price: 4.99, perUnit: 4.99, badge: null },
  { id: "6pack", label: "6-Pack", count: 6, price: 24.99, perUnit: 4.17, badge: "Most Popular" },
  { id: "12pack", label: "12-Pack", count: 12, price: 44.99, perUnit: 3.75, badge: "Best Value" },
] as const;

type PackId = (typeof PACKS)[number]["id"];

const NUTRITION = [
  { label: "Calories", value: "190" },
  { label: "Protein", value: "7g" },
  { label: "Total Fat", value: "18g" },
  { label: "Total Carbs", value: "3g" },
  { label: "Sodium", value: "420mg" },
  { label: "Serving Size", value: "1 oz" },
];

const HIGHLIGHTS = [
  { Icon: Zap, text: "7g protein per sachet" },
  { Icon: Leaf, text: "No artificial colors or flavors" },
  { Icon: Clock, text: "Shelf stable · No refrigeration needed" },
];

const COMING_SOON = [
  {
    id: "goddess-ranch",
    name: "Goddess Ranch",
    flight: "GR-002",
    tagline: "Cool, creamy, unstoppable.",
    primary: "#59934e",
    secondary: "#215f2f",
    stats: "7g Protein · 170 Cal · 1oz",
  },
  {
    id: "hot-honey-mustard",
    name: "Hot Honey Mustard",
    flight: "HM-003",
    tagline: "Sweet fire in every drop.",
    primary: "#f7a62c",
    secondary: "#7b5120",
    stats: "7g Protein · 180 Cal · 1oz",
  },
];

const EXPO = [0.22, 1, 0.36, 1] as [number, number, number, number];

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function ShopClient() {
  const [selectedPack, setSelectedPack] = useState<PackId>("6pack");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const pack = PACKS.find((p) => p.id === selectedPack)!;
  const total = (pack.price * qty).toFixed(2);

  function handleAddToCart() {
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="min-h-screen bg-brand-cream">

      {/* ── Page header ─────────────────────────────────────────────────── */}
      <div className="bg-brand-dark border-b border-brand-cream/[6%]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <p className="font-mono text-[9px] tracking-[0.28em] uppercase text-brand-cream/30">
              Departure Gate
            </p>
            <span className="w-px h-4 bg-brand-cream/10" />
            <p className="font-mono text-[9px] tracking-[0.28em] uppercase text-brand-cream/30">
              Shop
            </p>
          </div>
          <p className="font-mono text-[9px] tracking-[0.2em] uppercase text-brand-cream/20 hidden sm:block">
            SAVO Air · Flight Shop
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">

        {/* ── Main product section ─────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-20 lg:mb-28">

          {/* Left: sachet visual */}
          <motion.div
            initial={{ y: 32, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: EXPO }}
            className="sticky top-24"
          >
            <SachetDisplay qty={pack.count * qty} />
          </motion.div>

          {/* Right: product info + purchase */}
          <motion.div
            initial={{ y: 24 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EXPO }}
          >
            {/* Status pill */}
            <div className="flex items-center gap-2 mb-5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand-dark/45">
                Now Boarding · Flight SB-001
              </span>
            </div>

            {/* Name */}
            <h1
              className="font-display font-bold text-brand-dark leading-[0.95] tracking-[-0.03em] mb-3"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              Spicy Buffalo
            </h1>
            <p className="font-body text-brand-dark/50 text-lg mb-7 leading-relaxed">
              Heat that hits different. A bold, tangy buffalo sauce with
              real protein — built for the real world, not the salad bar.
            </p>

            {/* Feature highlights */}
            <div className="flex flex-wrap gap-3 mb-8">
              {HIGHLIGHTS.map(({ Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 bg-brand-dark/[4%] rounded-full px-3.5 py-2"
                >
                  <Icon size={12} className="text-brand-blue shrink-0" strokeWidth={2} />
                  <span className="font-mono text-[9.5px] tracking-[0.1em] text-brand-dark/60">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Dashed divider */}
            <div className="border-t-2 border-dashed border-brand-dark/10 mb-8" />

            {/* Pack selector */}
            <div className="mb-6">
              <p className="font-mono text-[9px] tracking-[0.26em] uppercase text-brand-dark/40 mb-3">
                Pack Size
              </p>
              <div className="grid grid-cols-3 gap-3">
                {PACKS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPack(p.id)}
                    className={`relative border-2 rounded-xl px-3 py-3.5 text-left transition-all duration-200 ${
                      selectedPack === p.id
                        ? "border-brand-blue bg-brand-blue/[5%]"
                        : "border-brand-dark/12 hover:border-brand-dark/25"
                    }`}
                  >
                    {p.badge && (
                      <span
                        className={`absolute -top-2.5 left-1/2 -translate-x-1/2 font-mono text-[7px] tracking-[0.14em] uppercase px-2 py-0.5 rounded-full whitespace-nowrap ${
                          selectedPack === p.id
                            ? "bg-brand-blue text-brand-cream"
                            : "bg-brand-dark/10 text-brand-dark/50"
                        }`}
                      >
                        {p.badge}
                      </span>
                    )}
                    <p
                      className={`font-display font-bold text-base leading-none mb-1 ${
                        selectedPack === p.id ? "text-brand-blue" : "text-brand-dark"
                      }`}
                    >
                      {p.label}
                    </p>
                    <p className="font-mono text-[10px] text-brand-dark/50">
                      ${p.price.toFixed(2)}
                    </p>
                    <p className="font-mono text-[8px] tracking-[0.1em] text-brand-dark/30 mt-0.5">
                      ${p.perUnit.toFixed(2)}/ea
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + price row */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-mono text-[9px] tracking-[0.26em] uppercase text-brand-dark/40 mb-2">
                  Quantity
                </p>
                <div className="flex items-center gap-0 border-2 border-brand-dark/12 rounded-xl overflow-hidden w-fit">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-brand-dark/[5%] transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={13} strokeWidth={2.5} />
                  </button>
                  <span className="w-10 text-center font-mono text-sm font-bold text-brand-dark">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-brand-dark/[5%] transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus size={13} strokeWidth={2.5} />
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="font-mono text-[9px] tracking-[0.26em] uppercase text-brand-dark/40 mb-1">
                  Total
                </p>
                <p
                  className="font-display font-bold text-brand-dark tracking-[-0.02em]"
                  style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}
                >
                  ${total}
                </p>
                {pack.count > 1 && (
                  <p className="font-mono text-[8px] tracking-[0.1em] text-brand-dark/30 mt-0.5">
                    {pack.count * qty} sachets
                  </p>
                )}
              </div>
            </div>

            {/* Add to cart */}
            <motion.button
              onClick={handleAddToCart}
              whileTap={{ scale: 0.97 }}
              className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                added
                  ? "bg-emerald-500 text-white"
                  : "bg-brand-dark text-brand-cream hover:bg-brand-blue"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="flex items-center gap-2"
                  >
                    <Check size={15} strokeWidth={2.5} />
                    Added to Bag
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="flex items-center gap-2"
                  >
                    <ShoppingBag size={15} strokeWidth={1.75} />
                    Add to Bag
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Fine print */}
            <p className="font-mono text-[8px] tracking-[0.14em] uppercase text-brand-dark/25 text-center mt-3">
              Free shipping on orders over $35 · Ships in 2–3 business days
            </p>

            {/* Dashed divider */}
            <div className="border-t-2 border-dashed border-brand-dark/10 mt-8 mb-8" />

            {/* Nutrition ticket */}
            <NutritionTicket />
          </motion.div>
        </div>

        {/* ── Coming soon section ──────────────────────────────────────── */}
        <div>
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 border-t-2 border-dashed border-brand-dark/10" />
            <div className="text-center">
              <p className="font-mono text-[9px] tracking-[0.28em] uppercase text-brand-dark/30 mb-0.5">
                Upcoming Flights
              </p>
              <h2 className="font-display font-bold text-brand-dark text-2xl tracking-[-0.02em]">
                More Flavors Boarding Soon
              </h2>
            </div>
            <div className="flex-1 border-t-2 border-dashed border-brand-dark/10" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {COMING_SOON.map((flavor, i) => (
              <ComingSoonCard key={flavor.id} flavor={flavor} index={i} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

// ─── Sachet display ────────────────────────────────────────────────────────────

function SachetDisplay({ qty }: { qty: number }) {
  // Show up to 3 stacked sachets visually to represent the pack
  const stackCount = Math.min(qty, 3);

  return (
    <div className="relative flex items-center justify-center bg-brand-dark rounded-3xl aspect-square overflow-hidden">
      {/* Background grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: [
            "linear-gradient(to right,  rgba(255,255,255,1) 1px, transparent 1px)",
            "linear-gradient(to bottom, rgba(255,255,255,1) 1px, transparent 1px)",
          ].join(","),
          backgroundSize: "40px 40px",
        }}
      />

      {/* Color glow */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: "radial-gradient(ellipse at 60% 40%, #ee473a 0%, transparent 65%)",
        }}
        aria-hidden
      />

      {/* Stacked sachets */}
      <div className="relative flex items-center justify-center" style={{ height: 260 }}>
        {Array.from({ length: stackCount }).map((_, i) => {
          const isTop = i === stackCount - 1;
          const offset = (stackCount - 1 - i) * 10;
          const rotation = (i - Math.floor(stackCount / 2)) * 5;
          return (
            <div
              key={i}
              className="absolute"
              style={{
                width: 130,
                aspectRatio: "2 / 3",
                borderRadius: "1.5rem",
                background: "linear-gradient(160deg, #ee473a 0%, #90191c 100%)",
                boxShadow: isTop
                  ? "0 24px 60px rgba(238,71,58,0.45), 0 8px 24px rgba(0,0,0,0.5)"
                  : "0 8px 24px rgba(0,0,0,0.4)",
                transform: `translateX(${offset}px) rotate(${rotation}deg)`,
                zIndex: i,
              }}
            >
              {/* Shine */}
              <div
                className="absolute inset-0 rounded-[1.5rem]"
                style={{
                  background:
                    "linear-gradient(130deg, rgba(255,255,255,0.22) 0%, transparent 55%)",
                }}
                aria-hidden
              />
              {/* Stripe texture */}
              <div
                className="absolute inset-0 rounded-[1.5rem] opacity-[0.06]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, rgba(255,255,255,1) 0px, rgba(255,255,255,1) 1px, transparent 1px, transparent 7px)",
                }}
                aria-hidden
              />
              {/* Label */}
              <div className="relative h-full flex flex-col justify-between p-3.5">
                <p className="font-display text-[13px] font-bold text-white/90 leading-none tracking-tight">
                  SAVO
                </p>
                <div>
                  <div className="border-t border-white/20 mb-2" />
                  <p className="font-display text-[15px] font-bold text-white leading-[1.1] tracking-tight">
                    Spicy
                  </p>
                  <p className="font-display text-[15px] font-bold text-white leading-[1.1] tracking-tight">
                    Buffalo
                  </p>
                  <p className="font-mono text-[7px] tracking-[0.2em] uppercase text-white/45 mt-1">
                    Protein Sauce
                  </p>
                  <div className="border-t border-white/20 mt-2" />
                </div>
                <p className="font-mono text-[7.5px] tracking-[0.15em] uppercase text-white/55">
                  7g protein
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Flight tag */}
      <div className="absolute bottom-5 left-5 right-5">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[8px] tracking-[0.22em] uppercase text-brand-cream/25">
            Flight SB-001
          </p>
          <p className="font-mono text-[8px] tracking-[0.22em] uppercase text-brand-cream/25">
            1 oz · Sachet
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Nutrition ticket ──────────────────────────────────────────────────────────

function NutritionTicket() {
  return (
    <div className="border-2 border-dashed border-brand-dark/12 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="bg-brand-dark px-5 py-3 flex items-center justify-between">
        <p className="font-mono text-[9px] tracking-[0.26em] uppercase text-brand-cream/50">
          Nutrition Facts
        </p>
        <p className="font-mono text-[8px] tracking-[0.18em] uppercase text-brand-cream/25">
          Per 1 Sachet
        </p>
      </div>

      {/* Facts grid */}
      <div className="divide-y-2 divide-dashed divide-brand-dark/8">
        {NUTRITION.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between px-5 py-2.5">
            <p className="font-mono text-[10px] tracking-[0.08em] text-brand-dark/55">{label}</p>
            <p className="font-mono text-[10px] font-bold text-brand-dark">{value}</p>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <div className="px-5 py-3 border-t-2 border-dashed border-brand-dark/10">
        <p className="font-mono text-[7.5px] tracking-[0.1em] uppercase text-brand-dark/25 text-center">
          * Percent daily values based on a 2,000 calorie diet
        </p>
      </div>
    </div>
  );
}

// ─── Coming soon card ──────────────────────────────────────────────────────────

function ComingSoonCard({
  flavor,
  index,
}: {
  flavor: (typeof COMING_SOON)[number];
  index: number;
}) {
  const [notified, setNotified] = useState(false);

  return (
    <motion.div
      initial={{ y: 28 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: EXPO }}
      className="border-2 border-dashed border-brand-dark/12 rounded-2xl overflow-hidden"
    >
      {/* Color strip */}
      <div
        className="h-2"
        style={{
          background: `linear-gradient(to right, ${flavor.primary}, ${flavor.secondary})`,
        }}
      />

      <div className="p-6">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="font-mono text-[8px] tracking-[0.22em] uppercase text-brand-dark/30 mb-0.5">
              {flavor.flight}
            </p>
            <h3 className="font-display font-bold text-brand-dark text-xl tracking-[-0.02em]">
              {flavor.name}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-1 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
            <span className="font-mono text-[7.5px] tracking-[0.14em] uppercase text-amber-700">
              Coming Soon
            </span>
          </span>
        </div>

        <p className="font-body text-sm text-brand-dark/55 leading-relaxed mb-5 italic">
          &ldquo;{flavor.tagline}&rdquo;
        </p>

        <p className="font-mono text-[8.5px] tracking-[0.1em] uppercase text-brand-dark/35 mb-4">
          {flavor.stats}
        </p>

        {/* Notify button */}
        <button
          onClick={() => setNotified(true)}
          className={`w-full py-2.5 rounded-xl border-2 font-mono text-[9px] tracking-[0.18em] uppercase transition-all duration-300 ${
            notified
              ? "border-emerald-400/40 bg-emerald-50 text-emerald-700"
              : "border-brand-dark/12 text-brand-dark/50 hover:border-brand-dark/30 hover:text-brand-dark"
          }`}
        >
          {notified ? "✓ You're on the list" : "Notify Me When Available"}
        </button>
      </div>
    </motion.div>
  );
}
