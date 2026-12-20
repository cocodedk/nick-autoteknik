import type { Metadata } from "next";
import "./globals.css";
import contentData from "@/data/content.da.json";

const { business } = contentData;

// The share picture; its source is scripts/og/og-card.html.
const OG_IMAGE = {
  url: "https://nick-autoteknik.dk/og.png",
  width: 1200,
  height: 630,
  alt: "Nick Autoteknik - autoværksted i Rødovre",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nick-autoteknik.dk"),
  title: "Nick Autoteknik - Autoværksted i Rødovre",
  description: `Professionel bilservice og reparation af alle bilmærker i Rødovre. Service, bremser, dæk, diagnose, AC og synsklargøring. Kontakt os på ${business.phone}.`,
  keywords: [
    "autoværksted",
    "bilservice",
    "Rødovre",
    "bilreparation",
    "service",
    "bremser",
    "dæk",
    "diagnose",
  ],
  authors: [{ name: "Nick Autoteknik" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "da_DK",
    url: "https://nick-autoteknik.dk",
    siteName: "Nick Autoteknik",
    title: "Nick Autoteknik - Autoværksted i Rødovre",
    description: "Professionel bilservice og reparation af alle bilmærker",
    images: [
      {
        url: OG_IMAGE.url,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nick Autoteknik - Autoværksted i Rødovre",
    description: "Professionel bilservice og reparation af alle bilmærker",
    images: [
      {
        url: OG_IMAGE.url,
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "@id": "https://nick-autoteknik.dk",
    name: business.name,
    logo: "https://nick-autoteknik.dk/logo/nick-autoteknik-logo.png",
    description: "Autoværksted - service og reparation af alle bilmærker",
    url: "https://nick-autoteknik.dk",
    telephone: business.phoneFormatted,
    email: business.email,
    sameAs: [
      contentData.reviews.facebookUrl,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.city,
      postalCode: business.postalCode,
      addressCountry: "DK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 55.6804,
      longitude: 12.4532,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    priceRange: "$$",
  };

  return (
    <html lang="da">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
