"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

interface VibeSectionProps {
  label: string;
  src: string;
  alt: string;
  /** Height as a CSS value, e.g. "50vh", "60vh". Defaults to "55vh". */
  height?: string;
  /** Text position. Defaults to left. */
  align?: "left" | "right";
  /** Shift the focal point of the image. Defaults to "center". */
  objectPosition?: string;
}

export default function VibeSection({
  label,
  src,
  alt,
  height = "55vh",
  align = "left",
  objectPosition = "center",
}: VibeSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{ minHeight: height }}
      aria-label={label}
    >
      {/* Parallax image */}
      <motion.div
        className="absolute inset-x-0"
        style={{ y: imgY, top: "-10%", bottom: "-10%" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover vibe-img"
          style={{ objectPosition }}
        />
      </motion.div>

      {/* Warm sepia overlay */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "rgba(160, 110, 55, 0.04)" }}
      />

      {/* Grain overlay */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`,
          backgroundSize: "180px 180px",
          opacity: 0.055,
          mixBlendMode: "overlay",
        }}
      />

      {/* Dev label */}
      <div
        className={`absolute bottom-4 ${align === "right" ? "right-6 md:right-10" : "left-6 md:left-10"} z-10 pointer-events-none`}
      >
        <span className="font-mono text-[8px] tracking-[0.22em] uppercase text-white/30 bg-black/20 backdrop-blur-sm px-2 py-1 rounded">
          {label}
        </span>
      </div>
    </div>
  );
}
