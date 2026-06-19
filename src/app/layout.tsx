import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import { clinic, fullAddress, clusters } from "@/lib/clinic";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["500", "600", "700"],
  display: "swap",
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
  display: "swap",
});

const description =
  "Cyrus Medical Centre is a 4.9★ multi-speciality clinic in Choolaimedu, Chennai — general medicine, surgery, paediatrics, skin & hair, and an in-house Medall lab. ₹250 consults, open 8am–10pm six days, LGBTQ+ friendly and wheelchair accessible. Led by Dr. Rufus Ranjitsingh Edwin.";

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: {
    default:
      "Cyrus Medical Centre — Family Clinic in Choolaimedu, Chennai · ₹250 Consults",
    template: "%s · Cyrus Medical Centre",
  },
  description,
  keywords: [
    "Cyrus Medical Centre",
    "clinic Choolaimedu",
    "doctor Chennai",
    "general physician Chennai",
    "piles fissure fistula treatment Chennai",
    "hair transplant Chennai",
    "Medall lab Choolaimedu",
    "Dr Rufus Ranjitsingh Edwin",
  ],
  authors: [{ name: clinic.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: clinic.url,
    siteName: clinic.name,
    title: "Cyrus Medical Centre — one clinic for the whole family",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyrus Medical Centre — Choolaimedu, Chennai",
    description,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${clinic.url}/#clinic`,
  name: clinic.name,
  description,
  url: clinic.url,
  telephone: clinic.tel,
  image: `${clinic.url}/images/storefront.svg`,
  priceRange: "₹250+",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinic.address.line1}, ${clinic.address.line2}`,
    addressLocality: clinic.address.city,
    addressRegion: clinic.address.region,
    postalCode: clinic.address.postalCode,
    addressCountry: clinic.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.latitude,
    longitude: clinic.geo.longitude,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "08:00",
    closes: "22:00",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.rating,
    reviewCount: clinic.reviewCount,
    bestRating: "5",
  },
  availableService: clusters.map((c) => ({
    "@type": "MedicalProcedure",
    name: c.name,
  })),
  isAcceptingNewPatients: true,
  physician: {
    "@type": "Physician",
    name: clinic.doctor.name,
    medicalSpecialty: "Surgical",
    description: `${clinic.doctor.quals} · ${clinic.doctor.experience} of experience`,
  },
  paymentAccepted: "Cash, Debit card, NFC / mobile payments",
  address_full: fullAddress,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${bricolage.variable} ${jakarta.variable} ${spaceMono.variable} bg-canvas font-body text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
