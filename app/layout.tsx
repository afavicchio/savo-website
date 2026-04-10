import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "SAVO — Coming Soon",
  description:
    "A protein sauce worth waiting for. Join the list for early access to the first drop.",
  openGraph: {
    title: "SAVO — Coming Soon",
    description:
      "A protein sauce worth waiting for. Join the list for early access to the first drop.",
    siteName: "SAVO",
    url: "https://heysavo.com",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SAVO — Coming Soon",
    description:
      "A protein sauce worth waiting for. Join the list for early access to the first drop.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0957c9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Advercase — local, preloaded for above-the-fold display type */}
        <link
          rel="preload"
          href="/fonts/Advercase-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Space Mono — Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Satoshi — Fontshare */}
        <link rel="preconnect" href="https://api.fontshare.com" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
