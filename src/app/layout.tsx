import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileContactBar } from "@/components/layout/MobileContactBar";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { CLINIC_INFO } from "@/content/clinic";
import {
  getClinicJsonLd,
  IS_INDEXABLE,
  METADATA_BASE,
  serializeJsonLd,
} from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: METADATA_BASE,
  title: `${CLINIC_INFO.name} | Traditional Siddha, Ayurveda & Naturopathy in Avadi`,
  description: CLINIC_INFO.heroSubheadline,
  applicationName: CLINIC_INFO.name,
  // Without a configured production domain, keep every page out of search.
  robots: IS_INDEXABLE ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0C281C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getClinicJsonLd();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-warm-ivory text-ink-forest">
        <LanguageProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-herbal-gold focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-deep-botanical"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" tabIndex={-1} className="flex-1 pb-16 outline-none md:pb-0">
          {children}
        </main>

        <Footer />
        <MobileContactBar />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
        </LanguageProvider>
      </body>
    </html>
  );
}

