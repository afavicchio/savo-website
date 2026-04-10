"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram } from "lucide-react";
import { FOOTER_LINKS, SOCIAL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-8">

        {/* ── Header row ── */}
        <div className="mb-14">
          <div className="mb-4">
            <Image
              src="/images/savo-logo-stacked-cream.svg"
              alt="SAVO"
              width={72}
              height={72}
              className="h-14 w-auto"
            />
          </div>
          <p className="font-body text-brand-cream/30 text-sm">
            Savor Life.
          </p>
        </div>

        {/* ── Divider ── */}
        <Divider />

        {/* ── Link columns ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 py-10">
          {(Object.entries(FOOTER_LINKS) as [string, readonly { label: string; href: string }[]][]).map(
            ([col, links]) => (
              <div key={col}>
                <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-brand-cream/30 mb-4">
                  {col}
                </p>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-body text-sm text-brand-cream/50 hover:text-brand-cream transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
        </div>

        {/* ── Divider ── */}
        <Divider />

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6">
          <div className="flex items-center gap-5">
            <SocialLink href={SOCIAL.instagram} label="SAVO on Instagram">
              <Instagram size={17} strokeWidth={1.5} />
            </SocialLink>
            <SocialLink href={SOCIAL.tiktok} label="SAVO on TikTok">
              <TikTokIcon />
            </SocialLink>
            <SocialLink href={SOCIAL.twitter} label="SAVO on X">
              <TwitterXIcon />
            </SocialLink>
          </div>

          <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-brand-cream/25">
            © {new Date().getFullYear()} SAVO &nbsp;·&nbsp; Made with real ingredients in the USA
          </p>
        </div>

      </div>
    </footer>
  );
}

function Divider() {
  return <div className="border-t border-brand-cream/[8%]" />;
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-brand-cream/35 hover:text-brand-cream transition-colors duration-300"
    >
      {children}
    </a>
  );
}

function TikTokIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.19a8.22 8.22 0 0 0 4.82 1.54V6.28a4.85 4.85 0 0 1-1.05-.41z" />
    </svg>
  );
}

function TwitterXIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
