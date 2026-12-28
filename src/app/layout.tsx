import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Manrope } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Pharmiq — AI for pharmacy operations",
    template: "%s · Pharmiq",
  },
  description:
    "Pharmiq is pharmacy operations software: batch and expiry control, FEFO dispensing, prescription workflows, reorder planning and an assistant that shows its sources.",
  icons: {
    icon: "/icon.svg",
  },
  keywords: [
    "pharmacy software",
    "pharmacy inventory",
    "medicine expiry tracking",
    "FEFO",
    "prescription management",
    "pharmacy AI",
  ],
  openGraph: {
    title: "Pharmiq — AI for pharmacy operations",
    description:
      "Batch-level inventory, expiry control, FEFO dispensing and an assistant that shows its sources, in one calm workspace.",
    url: SITE.url,
    siteName: "Pharmiq",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pharmiq — AI for pharmacy operations",
    description:
      "Inventory, expiry and dispensing intelligence for pharmacies that refuse to guess.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.company,
      url: SITE.url,
      logo: `${SITE.url}/icon.svg`,
      email: SITE.email,
      description: SITE.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lagos",
        addressCountry: "NG",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en",
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#040a08",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
