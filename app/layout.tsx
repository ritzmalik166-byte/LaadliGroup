import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Loader from "@/components/Loader";
import Motion from "@/components/Motion";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/lib/site";
import "./globals.css";

// Inter is used for both headings (semibold) and body text.
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#14100c", width: "device-width", initialScale: 1 };

// Runs before paint: turns on the opening titles and scroll-reveal styles.
// Without it (scripts blocked) the banner and all content show straight away.
// The timeout is a safety net so the page can never stay locked behind the loader.
const boot = `(function(){var c=document.documentElement.classList;c.add('js','is-loading');setTimeout(function(){c.remove('is-loading');c.add('is-loaded')},9000)})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <link rel="preload" as="image" href="/assets/brand/logo.png" />
        <link rel="preload" as="image" href="/assets/brand/mor-pankh-900.webp" />
        <link rel="preconnect" href="https://otherassets.blob.core.windows.net" />
      </head>
      <body>
        <Loader />
        {children}
        <Motion />
        <SmoothScroll />
      </body>
    </html>
  );
}
