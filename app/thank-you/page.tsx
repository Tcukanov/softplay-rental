import type { Metadata } from "next";
import Image from "next/image";
import { PageTitle } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Thank you",
  description:
    "Discover top-notch soft play rental services for unforgettable kids' parties! Explore our ball pit and bounce house rentals today!",
  alternates: { canonical: "/thank-you" },
  // Shown after a booking form: keep it out of Google so searchers can't land
  // on it (and set off form-submit conversions in Google Ads / GA4).
  robots: { index: false, follow: true },
};

export default function ThankYou() {
  return (
    <div className="container" style={{ textAlign: "center" }}>
      <div style={{ position: "relative", aspectRatio: "16 / 7", marginTop: 20 }}>
        <Image src="/images/hero.jpg" alt="A pink-themed indoor play area with a ball pit and slide near large windows." fill style={{ objectFit: "cover", borderRadius: 8 }} sizes="100vw" />
      </div>
      <PageTitle>Thank you</PageTitle>
      <p>We&apos;ve received your message.</p>
      <p>Someone from our team will contact you soon as possible.</p>
    </div>
  );
}
