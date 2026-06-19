import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE } from "@/data/content";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/ui/Cursor";

// Self-hosted fonts (bundled in /src/app/fonts). No network fetch — works offline.
const inter = localFont({
  src: [
    { path: "./fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/inter-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const bebas = localFont({
  src: "./fonts/bebas-neue-400.woff2",
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
  fallback: ["Impact", "sans-serif"],
});

const anton = localFont({
  src: "./fonts/anton-400.woff2",
  weight: "400",
  variable: "--font-anton",
  display: "swap",
  fallback: ["Impact", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Heinrich Steev | Graphic Designer & Video Editor",
  description:
    "Portfolio of Heinrich Steev showcasing graphic design, branding, motion graphics, e-learning design, and creative experiences.",
  keywords: [
    "Heinrich Steev",
    "Graphic Designer",
    "Video Editor",
    "Branding",
    "Motion Graphics",
    "Portfolio",
  ],
  authors: [{ name: "Heinrich Steev" }],
  openGraph: {
    title: "Heinrich Steev | Graphic Designer & Video Editor",
    description:
      "Portfolio of Heinrich Steev showcasing graphic design, branding, motion graphics, and creative experiences.",
    type: "website",
    url: SITE.url,
    siteName: "Heinrich Steev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Heinrich Steev | Graphic Designer & Video Editor",
    description: "Portfolio showcasing branding, motion graphics, and creative design.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1F2027",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${bebas.variable} ${anton.variable}`}>
      <body className="grain font-sans antialiased">
        <Cursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
