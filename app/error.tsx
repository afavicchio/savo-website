"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      className="flex min-h-[100svh] flex-col items-center justify-center bg-brand-cream text-brand-dark"
      style={{ fontFamily: "Satoshi, system-ui, sans-serif" }}
    >
      <h2 className="font-display text-2xl">Something went wrong</h2>
      <button
        onClick={reset}
        className="mt-4 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em]"
        style={{
          backgroundColor: "#0957c9",
          color: "#f9f5ed",
          borderRadius: "2px",
        }}
      >
        Try again
      </button>
    </div>
  );
}
