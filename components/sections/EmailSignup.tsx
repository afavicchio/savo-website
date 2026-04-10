"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";

export default function EmailSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="bg-brand-cream border-t border-brand-dark/[6%] py-20 md:py-28 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        >
          <h2
            className="font-display font-normal text-brand-dark leading-[0.95] tracking-[-0.01em] mb-4"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            Stay in the loop.
          </h2>

          <p className="font-body text-brand-dark/50 text-lg mb-10">
            New flavors. Recipes. No spam.
          </p>

          {submitted ? (
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-brand-blue">
              ✓ You&apos;re on the list.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 bg-brand-dark/[4%] border border-brand-dark/12 rounded-full px-5 py-3 font-body text-sm text-brand-dark placeholder:text-brand-dark/30 focus:outline-none focus:border-brand-blue/50 transition-colors duration-200"
              />
              <button
                type="submit"
                className="font-mono text-[10px] tracking-[0.14em] uppercase bg-brand-blue text-brand-cream px-6 py-3 rounded-full hover:bg-brand-dark transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Sign Up
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
