import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { AnalyticsConsent } from "@/components/sections/AnalyticsConsent";
import { LiveChatWidget } from "@/components/sections/LiveChatWidget";
import { COMPANY } from "@/data/company";
import {
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/schema";
import { getCmsSiteSettings } from "@/lib/payload";

const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans.woff2",
  variable: "--font-jakarta",
  display: "swap",
  weight: "200 800",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0d2c6e",
};

const baseMetadata: Metadata = {
  metadataBase: new URL(COMPANY.domain),
  title: {
    default: "Maagoi India | Corporate Event, MICE & Destination Management Partner",
    template: "%s | Maagoi India",
  },
  description:
    "Headquartered in Hyderabad since 2012, Maagoi India delivers corporate events, MICE conferences, destination management, corporate training, and business auxiliary services across India and Asia.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY.domain,
    siteName: COMPANY.name,
    title: "Maagoi India | Corporate Event, MICE & Destination Management Partner",
    description:
      "4,500+ events delivered since 2012. Integrated corporate event production, MICE, destination offsites, corporate training, and procurement support.",
    images: [
      {
        url: "/images/mice-event.jpg",
        width: 1200,
        height: 630,
        alt: "Maagoi India Corporate Event and MICE Production",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maagoi India | Corporate Event & MICE Management",
    description:
      "Integrated corporate event solutions from concept to execution across Hyderabad, India, and Asia.",
    images: ["/images/mice-event.jpg"],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getCmsSiteSettings();
  const { latitude, longitude, primaryCity } = settings.localSeo;

  return {
    ...baseMetadata,
    verification: {
      ...(settings.googleSiteVerification ? { google: settings.googleSiteVerification } : {}),
      other: {
        ...(settings.bingSiteVerification
          ? { "msvalidate.01": settings.bingSiteVerification }
          : {}),
      },
    },
    other: {
      "geo.region": "IN-TG",
      "geo.placename": primaryCity,
      "geo.position": `${latitude};${longitude}`,
      ICBM: `${latitude}, ${longitude}`,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getCmsSiteSettings();
  const orgSchema = buildOrganizationSchema();
  const localSchema = buildLocalBusinessSchema(settings.localSeo);
  const webSiteSchema = buildWebSiteSchema();

  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="flex min-h-full flex-col bg-ivory-100 text-ink-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-gold-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-950"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBottomBar />
        <AnalyticsConsent
          gaMeasurementId={settings.gaMeasurementId}
          gtmId={settings.gtmId}
        />
        <LiveChatWidget />
      </body>
    </html>
  );
}
