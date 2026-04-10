"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart } from "lucide-react";

const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "The Sauce", href: "/sauces" },
  { label: "Our Story", href: "/story" },
] as const;

const PROMO = "Free shipping on orders over $50 · 7g protein per sachet · Clean ingredients, real flavor";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* ── Fixed header: promo bar + nav ── */}
      <header className="fixed top-0 inset-x-0 z-50">

        {/* Promo bar */}
        <div className="bg-brand-dark h-9 flex items-center justify-center px-4 overflow-hidden">
          <p className="font-mono text-[9px] md:text-[10px] tracking-[0.18em] uppercase text-brand-cream/55 whitespace-nowrap truncate">
            {PROMO}
          </p>
        </div>

        {/* Nav */}
        <div
          className={`h-14 transition-all duration-300 ${
            scrolled
              ? "bg-brand-cream/95 backdrop-blur-md border-b border-brand-dark/8"
              : "bg-brand-cream"
          }`}
        >
          <div className="max-w-7xl mx-auto px-5 md:px-10 h-full grid grid-cols-3 items-center">

            {/* Left: logo */}
            <div className="flex items-center">
              <Link href="/" aria-label="SAVO home">
                <Image
                  src="/images/savo-logo-blue.svg"
                  alt="SAVO"
                  width={100}
                  height={32}
                  className="h-7 w-auto"
                  priority
                />
              </Link>
            </div>

            {/* Center: nav links */}
            <nav className="hidden md:flex items-center justify-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-[10px] tracking-[0.16em] uppercase text-brand-dark/50 hover:text-brand-dark transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right: cart + hamburger */}
            <div className="flex items-center justify-end gap-3">
              <Link
                href="/shop"
                aria-label="Cart"
                className="hidden md:flex items-center gap-1.5 text-brand-dark/50 hover:text-brand-dark transition-colors duration-200"
              >
                <ShoppingCart size={17} strokeWidth={1.5} />
              </Link>

              <Link
                href="/shop"
                className="hidden md:inline-flex items-center font-mono text-[10px] tracking-[0.14em] uppercase bg-brand-blue text-brand-cream px-4 py-2 rounded-full hover:bg-brand-dark transition-colors duration-200 ml-2"
              >
                Order Now
              </Link>

              <button
                className="md:hidden p-1.5 text-brand-dark hover:text-brand-blue transition-colors"
                onClick={() => setOpen(true)}
                aria-label="Open navigation"
              >
                <Menu size={20} strokeWidth={1.5} />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.36, ease: [0.32, 0, 0.67, 0] }}
            className="fixed inset-0 z-[100] bg-brand-blue flex flex-col"
          >
            <div className="flex items-center justify-between px-5 h-[92px] shrink-0">
              <Image
                src="/images/savo-logo-stacked-cream.svg"
                alt="SAVO"
                width={90}
                height={28}
                className="h-7 w-auto"
              />
              <button
                className="p-2 text-brand-cream/70 hover:text-brand-cream transition-colors"
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center px-8 gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block font-display font-bold text-brand-cream leading-[1.05] hover:text-brand-cream/60 transition-colors duration-200"
                    style={{ fontSize: "clamp(2.8rem, 10vw, 4.5rem)" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + NAV_LINKS.length * 0.07 + 0.06, duration: 0.3 }}
                className="mt-8"
              >
                <Link
                  href="/shop"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center font-mono text-[11px] tracking-[0.14em] uppercase bg-brand-cream text-brand-blue px-7 py-3.5 rounded-full hover:bg-brand-cream/90 transition-colors"
                >
                  Order Now
                </Link>
              </motion.div>
            </div>

            <div className="px-8 pb-10 shrink-0">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-brand-cream/20">
                Savor Life. Sauce First.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
