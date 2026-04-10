"use client";

import Link from "next/link";
import { BRAND, NAV_LINKS } from "@/lib/constants";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-brand-dark/90 backdrop-blur-sm">
      <Link
        href="/"
        className="font-display text-2xl font-bold text-brand-cream tracking-tight"
      >
        {BRAND.name}
      </Link>

      <nav className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-body text-sm font-medium text-brand-cream/80 hover:text-brand-cream transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Link
        href="/shop"
        className="font-body text-sm font-semibold bg-brand-blue text-white px-4 py-2 rounded-full hover:bg-brand-blue/90 transition-colors"
      >
        Shop Now
      </Link>
    </header>
  );
}
