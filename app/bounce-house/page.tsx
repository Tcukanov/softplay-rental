import type { Metadata } from "next";
import { PackageCard } from "@/components/Cards";
import { BOUNCE_HOUSES } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Bounce House",
  description:
    "Bounce house rental services in NYC & NJ. Explore our packages for toddlers and soft play rentals. Book now for your next event!",
  alternates: { canonical: "/bounce-house" },
};

export default function BounceHouse() {
  return (
    <div className="container">
      {/* The live page's H1 is the first bounce house name */}
      <h1 className="page-title">{BOUNCE_HOUSES[0].name}</h1>
      <div className="pkg-list">
        {BOUNCE_HOUSES.map((b) => (
          <PackageCard key={b.name} {...b} intro={null} cta="BOOK NOW" />
        ))}
      </div>
    </div>
  );
}
