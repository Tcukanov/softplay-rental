import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import { AREAS, SITE } from "@/lib/site";
import "./globals.css";

const heading = Fraunces({ subsets: ["latin"], variable: "--font-heading", axes: ["SOFT", "opsz"] });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US" },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/images/logo.png`,
  image: `${SITE.url}/images/hero.jpg`,
  telephone: "+1-929-290-9469",
  email: SITE.email,
  priceRange: "$199 - $1000",
  areaServed: [
    ...AREAS.nyc.split(",").map((s) => s.trim()),
    ...AREAS.nj.split(",").map((s) => `${s.trim()} County, NJ`),
  ],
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
        <Analytics />
      </body>
    </html>
  );
}
