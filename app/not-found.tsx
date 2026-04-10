import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center bg-brand-cream text-brand-dark">
      <h1
        className="font-display text-brand-dark"
        style={{ fontSize: "clamp(48px, 8vw, 96px)", lineHeight: 1 }}
      >
        404
      </h1>
      <p className="mt-4 font-body text-lg text-brand-dark/70">
        This page doesn&apos;t exist yet.
      </p>
      <Link
        href="/"
        className="mt-6 font-mono text-xs uppercase tracking-[0.12em] text-brand-blue underline underline-offset-4 hover:text-brand-dark"
      >
        Back to home
      </Link>
    </div>
  );
}
