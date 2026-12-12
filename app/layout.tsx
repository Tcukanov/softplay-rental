import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CallBar from "@/components/CallBar";
import Analytics from "@/components/Analytics";
import { AREAS, SITE } from "@/lib/site";
import { BALL_PITS, BOUNCE_HOUSES, SOFT_PLAY } from "@/lib/packages";
import "./globals.css";

const heading = Fraunces({ subsets: ["latin"], variable: "--font-heading", axes: ["SOFT", "opsz"] });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

/** First dollar amount in a price string: "$599.99" -> "599.99". */
const amount = (p: string) => p.match(/\$([\d,]+(?:\.\d+)?)/)?.[1].replace(",", "");

const offers = [
  ...SOFT_PLAY.map((p) => ({ name: p.name, price: p.price, category: "Soft play rental" })),
  ...BALL_PITS.map((p) => ({ name: p.name, price: p.price, category: "Ball pit rental" })),
  ...BOUNCE_HOUSES.map((p) => ({ name: p.name, price: p.prices[0], category: "Bounce house rental" })),
]
  .filter((o) => amount(o.price))
  .map((o) => ({
    "@type": "Offer",
    category: o.category,
    price: amount(o.price),
    priceCurrency: "USD",
    itemOffered: { "@type": "Service", name: o.name },
  }));

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  legalName: SITE.legalName,
  description:
    "Soft play, ball pit and white bounce house rentals for kids' parties and events in New York City and New Jersey. Delivery, setup and breakdown by our team.",
  url: SITE.url,
  logo: `${SITE.url}/images/logo.png`,
  image: `${SITE.url}/images/hero.jpg`,
  telephone: "+1-929-290-9469",
  email: SITE.email,
  priceRange: "$250 - $1000",
  // Must match the Google Business Profile that links to this site.
  address: {
    "@type": "PostalAddress",
    streetAddress: "500 Plaza Dr",
    addressLocality: "Secaucus",
    addressRegion: "NJ",
    postalCode: "07094",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 40.7878337, longitude: -74.0449298 },
  hasMap: "https://www.google.com/maps?cid=5343300494145838014",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: [
    ...AREAS.nyc.split(",").map((s) => s.trim()),
    ...AREAS.nj.split(",").map((s) => `${s.trim()} County, NJ`),
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Soft play, ball pit and bounce house rentals",
    itemListElement: offers,
  },
  sameAs: [SITE.instagram, SITE.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <CallBar />
        <Analytics />
      </body>
    </html>
  );
}
