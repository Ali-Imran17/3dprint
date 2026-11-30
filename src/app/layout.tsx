import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { CartProvider } from "@/context/CartContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { QuickViewModal } from "@/components/QuickViewModal";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { JsonLd } from "@/components/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "3DPRINTU.AE | 3D Printers, Scanners & Prototyping Services in Dubai UAE",
    template: "%s | 3DPRINTU.AE",
  },
  description:
    "Largest 3D printer, 3D scanner, laser cutter, and desktop fabrication store in the Middle East. Local Dubai Al-Quoz stock, same-day delivery, and NDA-protected FDM, SLA, SLS, MJF & DMLS prototyping across UAE & GCC.",
  keywords: [...SITE_CONFIG.seoKeywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: "3DPRINTU.AE | 3D Printers, Scanners & Rapid Prototyping in Dubai UAE",
    description:
      "Authorized UAE & GCC distributor for Bambu Lab, Creality, Elegoo, Shining 3D, Flashforge, Phrozen & xTool. Same-day Dubai delivery & NDA custom 3D printing.",
    images: [
      {
        url: "/images/hero/hero-printers.webp",
        width: 1600,
        height: 900,
        alt: "3DPRINTU.AE — Multicolor 3D Printers and Digital Fabrication Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "3DPRINTU.AE | 3D Printers & Digital Fabrication Dubai UAE",
    description:
      "Local Dubai warehouse stock of 3D printers, 16K resin systems, wireless laser scanners, and NDA rapid prototyping.",
    images: ["/images/hero/hero-printers.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: SITE_CONFIG.name,
  legalName: SITE_CONFIG.legalName,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/images/brand/logo.webp`,
  image: `${SITE_CONFIG.url}/images/hero/hero-printers.webp`,
  telephone: SITE_CONFIG.phoneLandline,
  email: SITE_CONFIG.email,
  priceRange: "AED 79 – AED 42,500",
  currenciesAccepted: "AED",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.district}`,
    addressLocality: SITE_CONFIG.address.city,
    addressCountry: SITE_CONFIG.address.countryCode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE_CONFIG.address.geo.latitude,
    longitude: SITE_CONFIG.address.geo.longitude,
  },
  areaServed: ["AE", "SA", "OM", "QA", "BH", "KW"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:30",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "11:00",
      closes: "14:00",
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_CONFIG.url}/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AE"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#111827]">
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <CartProvider>
          <AnnouncementBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchModal />
          <QuickViewModal />
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  );
}
