import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import MobileStickyCtaBar from "@/components/layout/mobile-sticky-cta";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://rizomatravessia.com"
  ),
  title: {
    default: "Rizoma Travessia — Esquizoanálise Online",
    template: "%s | Rizoma Travessia",
  },
  description:
    "Esquizoanálise online para brasileiros que estão em crise com o mundo — e consigo mesmos. Com Flávia, filósofa e esquizoanalista em Barcelona.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Rizoma Travessia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${sourceSans.variable}`}>
      <body
        className={`${playfair.variable} ${sourceSans.variable} font-sans antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
        >
          Ir para o conteúdo
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <MobileStickyCtaBar />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
