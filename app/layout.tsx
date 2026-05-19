import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://karthiknaidu.com"),
  title: "Karthik Naidu – Founder, SaaS Universe & White Petals",
  description:
    "Karthik Naidu is the founder of SaaS Universe (India's #1 B2B SaaS platform, 8,000+ businesses) and White Petals preschool chain. Building the infrastructure for India's next million software businesses from Bangalore.",
  keywords: [
    "Karthik Naidu",
    "SaaS Universe",
    "India SaaS",
    "B2B SaaS India",
    "White Petals Preschool",
    "Indian entrepreneur",
    "bootstrapped SaaS",
  ],
  authors: [{ name: "Karthik Naidu" }],
  creator: "Karthik Naidu",
  openGraph: {
    title: "Karthik Naidu – Founder, SaaS Universe",
    description:
      "8,000+ businesses. $1M+ year one. Zero VC funding. Built from Bangalore.",
    type: "website",
    locale: "en_IN",
    url: "https://karthiknaidu.com",
    siteName: "Karthik Naidu",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karthik Naidu – Founder, SaaS Universe",
    description:
      "8,000+ businesses. $1M+ year one. Zero VC funding. Built from Bangalore.",
  },
  robots: { index: true, follow: true },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Karthik Naidu",
  jobTitle: "Founder & CEO",
  worksFor: {
    "@type": "Organization",
    name: "SaaS Universe",
  },
  description:
    "Founder of SaaS Universe and White Petals. Building software for India's 63 million small businesses.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        {children}
        <Script
          id="person-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
