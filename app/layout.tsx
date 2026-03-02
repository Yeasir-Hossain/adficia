import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Adficia — Influencer Marketing Agency",
    template: "%s | Adficia",
  },
  description:
    "Adficia engineers influence for brands that refuse to be background noise. Precision-matched creators, measurable outcomes, and cultural resonance that compounds.",
  keywords: ["influencer marketing", "creator economy", "brand partnerships", "influencer agency UK", "influencer marketing agency London"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Adficia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
