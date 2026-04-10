"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Fine printing grain — high-frequency, monochrome
const GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";

// Paper fiber — lower frequency, longer strokes, gives a linen/card-stock feel
const FIBER_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012 0.35' numOctaves='2' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='0.6'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E\")";

const BRAND_RED = "#ee473a";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [focused, setFocused] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();

    if (!EMAIL_RE.test(trimmed)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Something went wrong.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div
      className="relative flex min-h-[100svh] flex-col bg-brand-cream text-brand-dark"
      style={{ fontFamily: "Satoshi, system-ui, sans-serif" }}
    >
      {/* Layer 1 — warm top glow, like a lamp on aged card stock */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 110% 70% at 50% 0%, rgba(247, 166, 44, 0.13) 0%, rgba(249, 245, 237, 0) 55%)",
        }}
      />
      {/* Layer 2 — cool shadow in the lower opposite corner, adds depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 15% 100%, rgba(9, 87, 201, 0.07) 0%, rgba(249, 245, 237, 0) 55%)",
        }}
      />
      {/* Layer 3 — vignette, darkens the edges toward SAVO Dark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(10, 10, 18, 0) 55%, rgba(10, 10, 18, 0.08) 100%)",
        }}
      />
      {/* Layer 4 — paper fiber (linen weave) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: FIBER_SVG,
          backgroundSize: "420px 420px",
          opacity: 0.11,
          mixBlendMode: "multiply",
        }}
      />
      {/* Layer 5 — fine printing grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: GRAIN_SVG,
          backgroundSize: "160px 160px",
          opacity: 0.1,
          mixBlendMode: "multiply",
        }}
      />
      {/* Layer 6 — second grain pass, lighter, blended the other way for dimensionality */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: GRAIN_SVG,
          backgroundSize: "320px 320px",
          opacity: 0.06,
          mixBlendMode: "overlay",
        }}
      />

      {/* ─── Header bar ─────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.0, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 h-8 w-full bg-brand-dark text-brand-cream"
      >
        <div
          className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 font-mono uppercase tracking-[0.14em]"
          style={{ fontSize: "10px" }}
        >
          <span className="shrink-0">SAVO — LOS ANGELES</span>
          <span className="hidden shrink-0 sm:inline">NO BAD MEALS</span>
          <span className="shrink-0">EST. 2026</span>
        </div>
      </motion.header>

      {/* ─── Main hero ──────────────────────────────────────────── */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-8 text-center">
        {/* Spicy Buffalo eyebrow — red, prominent */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 font-mono uppercase"
          style={{ color: BRAND_RED, fontSize: "12px", letterSpacing: "0.22em" }}
        >
          <span
            aria-hidden
            className="inline-block h-[1px] w-8"
            style={{ backgroundColor: BRAND_RED }}
          />
          <span className="font-bold">Spicy Buffalo · First Drop</span>
          <span
            aria-hidden
            className="inline-block h-[1px] w-8"
            style={{ backgroundColor: BRAND_RED }}
          />
        </motion.div>

        {/* SAVO wordmark — actual logo SVG */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/savo-logo-blue.svg"
            alt="SAVO"
            className="h-auto w-[200px] sm:w-[260px] md:w-[300px]"
            draggable={false}
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-8 max-w-[16ch] text-balance text-brand-dark"
          style={{
            fontSize: "clamp(40px, 6.8vw, 88px)",
            lineHeight: 0.98,
            letterSpacing: "-0.015em",
          }}
        >
          A sauce worth waiting for.
        </motion.h1>

        {/* Protein claim — prominent sub-line */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-5 text-brand-dark"
          style={{
            fontSize: "clamp(18px, 2.2vw, 26px)",
            letterSpacing: "0.01em",
          }}
        >
          12g of protein per 1.5oz.
        </motion.p>

        {/* ─── CTA block ──────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 w-full max-w-[480px]"
        >
          {/* Explainer */}
          <p
            className="text-center text-brand-dark/80"
            style={{ fontSize: "15px", lineHeight: 1.55 }}
          >
            Sign up for the first drop before it&apos;s sold out.
            <br />
            The first 500 members unlock exclusive founders perks.
          </p>

          {/* Form */}
          <div className="mt-5">
            <AnimatePresence mode="wait" initial={false}>
              {status === "success" ? (
                <motion.p
                  key="confirm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-center text-brand-dark"
                  style={{ fontSize: "16px", lineHeight: 1.5 }}
                >
                  Welcome to the SAVO family.
                </motion.p>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex w-full flex-col items-stretch gap-4 sm:flex-row sm:items-end sm:gap-3"
                >
                  <div className="relative flex-1 text-left">
                    <input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      placeholder="your.email@domain.com"
                      aria-label="Email address"
                      aria-invalid={status === "error"}
                      className="w-full bg-transparent px-0 py-2 text-brand-dark placeholder:text-brand-dark/40 focus:outline-none"
                      style={{
                        fontFamily: "Satoshi, system-ui, sans-serif",
                        fontSize: "16px",
                        borderBottom: `${focused ? 2 : 1}px solid #0a0a12`,
                        transition: "border-width 150ms ease",
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="coming-soon-btn shrink-0 px-6 py-3 font-mono uppercase tracking-[0.12em] disabled:opacity-60"
                    style={{
                      fontSize: "12px",
                      backgroundColor: "#0957c9",
                      color: "#f9f5ed",
                      borderRadius: "2px",
                      transition: "background-color 200ms ease",
                    }}
                  >
                    {status === "submitting" ? "Sending…" : "Lock in my spot"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {status === "error" && errorMsg && (
              <p
                className="mt-3 font-mono uppercase tracking-[0.1em]"
                style={{ fontSize: "10px", color: BRAND_RED }}
              >
                {errorMsg}
              </p>
            )}
          </div>
        </motion.div>

        {/* ─── Claims strip ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex items-center gap-5 font-mono uppercase text-brand-dark sm:gap-8"
          style={{ fontSize: "11px", letterSpacing: "0.2em" }}
        >
          <span className="flex items-center gap-2">
            <span
              aria-hidden
              className="inline-block h-[6px] w-[6px] rotate-45"
              style={{ backgroundColor: "#0957c9" }}
            />
            Non-Dairy
          </span>
          <span
            aria-hidden
            className="inline-block h-3 w-[1px]"
            style={{ backgroundColor: "rgba(10,10,18,0.3)" }}
          />
          <span className="flex items-center gap-2">
            <span
              aria-hidden
              className="inline-block h-[6px] w-[6px] rotate-45"
              style={{ backgroundColor: "#0957c9" }}
            />
            All Natural
          </span>
          <span
            aria-hidden
            className="inline-block h-3 w-[1px]"
            style={{ backgroundColor: "rgba(10,10,18,0.3)" }}
          />
          <span className="flex items-center gap-2">
            <span
              aria-hidden
              className="inline-block h-[6px] w-[6px] rotate-45"
              style={{ backgroundColor: "#0957c9" }}
            />
            No Junk
          </span>
        </motion.div>
      </main>

      {/* ─── Footer bar ─────────────────────────────────────────── */}
      <motion.footer
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.0, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 h-8 w-full bg-brand-dark text-brand-cream"
      >
        <div
          className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 font-mono uppercase tracking-[0.14em]"
          style={{ fontSize: "10px" }}
        >
          <span className="shrink-0">SAVO</span>
          <span className="shrink-0">COMING SOON</span>
          <span className="shrink-0">© 2026</span>
        </div>
      </motion.footer>

      <style jsx>{`
        .coming-soon-btn:hover:not(:disabled) {
          background-color: #0a0a12 !important;
        }
      `}</style>
    </div>
  );
}
