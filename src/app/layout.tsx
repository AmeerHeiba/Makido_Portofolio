import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgressAndGlow } from "@/components/ScrollProgressAndGlow";
import { FloatingWhatsAppBar } from "@/components/FloatingWhatsAppBar";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

export const metadata: Metadata = {
  title: "MAKIDO — Marketing And Advertising Agency & Graduates Portfolio Hub",
  description:
    "Discover certified creative portfolios from MAKIDO graduates in Marketing, Graphic Design, and Reel Making — plus agency services and academy courses. Your brand deserves to be seen.",
  openGraph: {
    title: "MAKIDO — Graduates Portfolio & Creative Agency",
    description:
      "Certified portfolios in Marketing, Graphic Design & Reel Making. Your brand deserves to be seen.",
    type: "website",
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
