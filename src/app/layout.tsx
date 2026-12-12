import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer, { PartnerStrip } from "@/components/Footer";
import Reveal from "@/components/Reveal";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const DESCRIPTION =
  "Teqball Mumbai is India's high-performance teqball club: a national-standard squad, the Mumbai Teq League, and the training ground behind India's first Asian Youth Games teqball representative.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.teqballmumbai.com"),
  title: {
    default: "Teqball Mumbai | India's High-Performance Teqball Club",
    template: "%s | Teqball Mumbai",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Teqball Mumbai",
    locale: "en_IN",
    title: "Teqball Mumbai | India's High-Performance Teqball Club",
    description: DESCRIPTION,
    images: [{ url: "/images/nationals-nashik-2025.jpg", width: 1280, height: 854, alt: "Teqball Mumbai squad at the 2025 National Championship, Nashik" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior: lets Next.js switch off our CSS smooth scrolling while it changes page, so a new
    // page always opens at the very top (otherwise it lands with the hero hidden under the sticky header).
    <html lang="en" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <PartnerStrip />
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
