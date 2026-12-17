import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteNav } from "@/components/layout/SiteNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { HoverCursor } from "@/components/motion/HoverCursor";
import { PageTransition } from "@/components/motion/PageTransition";
import { SiteLoader } from "@/components/motion/SiteLoader";

export const metadata: Metadata = {
  title: {
    default: "Moten Villas — Residential Construction, DHA Karachi",
    template: "%s — Moten Villas",
  },
  description:
    "Moten Villas builds considered, enduring homes in Karachi: residential construction, renovation, interiors and project management.",
  openGraph: { siteName: "Moten Villas", locale: "en_PK", type: "website" },
};

export const viewport: Viewport = { themeColor: "#121110" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{`.mv-loader{display:none!important}html{overflow:auto!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">
          Skip to content
        </a>
        <MotionProvider>
          <SiteLoader />
          <SiteNav />
          <main id="main">{children}</main>
          <SiteFooter />
          <HoverCursor />
          <PageTransition />
        </MotionProvider>
      </body>
    </html>
  );
}
