"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          backgroundColor: "#f9f5ed",
          color: "#0a0a12",
          fontFamily: "Satoshi, system-ui, sans-serif",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          margin: 0,
        }}
      >
        <h2 style={{ fontSize: 24, fontWeight: 500 }}>Something went wrong</h2>
        <button
          onClick={reset}
          style={{
            marginTop: 16,
            padding: "8px 24px",
            backgroundColor: "#0957c9",
            color: "#f9f5ed",
            border: "none",
            borderRadius: 2,
            cursor: "pointer",
            fontFamily: "Space Mono, monospace",
            fontSize: 12,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
