import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgressAndGlow } from "@/components/ScrollProgressAndGlow";
import { FloatingWhatsAppBar } from "@/components/FloatingWhatsAppBar";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.makido.agency").replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MAKIDO — Marketing & Advertising Agency · Creative Academy",
    template: "%s | MAKIDO Agency",
  },
  description:
    "MAKIDO Marketing & Advertising Agency — Commercial Reels, Meta Performance Ads, Brand Identity, Social Media Management & Certified Creative Academy. Your brand deserves to be seen.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "MAKIDO Agency",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    title: "MAKIDO — Marketing & Advertising Agency · Creative Academy",
    description:
      "Commercial Reels, Performance Ads, Brand Identity & Certified Creative Academy — علامتك التجارية تستحق أن تُرى.",
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "MAKIDO — Marketing & Advertising Agency (www.makido.agency)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MAKIDO — Marketing & Advertising Agency",
    description:
      "Commercial Reels, Meta Ads, Branding & Creative Academy — Your brand deserves to be seen.",
    images: ["/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="makido-brand-bg antialiased selection:bg-[#5A1823] selection:text-[#F6F3EE]">
        <AnalyticsScripts />
        <LanguageProvider>
          <ScrollProgressAndGlow />
          <div className="relative z-20 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <FloatingWhatsAppBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
