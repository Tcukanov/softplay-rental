import type { Metadata } from "next";
import Link from "next/link";
import { PackageCard, PageTitle } from "@/components/Cards";
import { SOFT_PLAY, SOFT_PLAY_NOTE } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Soft Play Rental NYC & NJ – Sets From $449 for 6–25 Kids",
  description:
    "Soft play rental packages for toddler parties in NYC & NJ: small sets from $449 (up to 6 kids), medium from $599.99 (up to 15), deluxe $1000 (up to 25). 4 hours of play, setup included.",
  alternates: { canonical: "/soft-play" },
};

export default function SoftPlay() {
  return (
    <div className="container">
      <PageTitle>Soft Play Rental Packages in NYC &amp; NJ</PageTitle>
      <p className="lead">
        Not sure which size fits your room? Try our <Link href="/space-calculator">soft play space calculator</Link>.
      </p>
      <div className="pkg-list">
        {SOFT_PLAY.map((p) => (
          <PackageCard key={p.name} {...p} note={SOFT_PLAY_NOTE} service="soft-play" />
        ))}
      </div>
    </div>
  );
}
