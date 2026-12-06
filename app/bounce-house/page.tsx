import type { Metadata } from "next";
import { PackageCard } from "@/components/Cards";
import { BOUNCE_HOUSES } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Bounce House Rental NYC & NJ – Toddler & Slide Houses From $250",
  description:
    "White toddler, large and slide bounce houses for rent in NYC & NJ from $250, or add one to any soft play set from $99. Up to 4 hours, blower and tarp included.",
  alternates: { canonical: "/bounce-house" },
};

export default function BounceHouse() {
  return (
    <div className="container">
      {/* The live page's H1 is the first bounce house name */}
      <h1 className="page-title">Bounce House Rental in NYC &amp; NJ</h1>
      <div className="pkg-list">
        {BOUNCE_HOUSES.map((b) => (
          <PackageCard key={b.name} {...b} intro={null} cta="BOOK NOW" />
        ))}
      </div>
    </div>
  );
}
