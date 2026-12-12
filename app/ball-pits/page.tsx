import type { Metadata } from "next";
import { PackageCard, PageTitle } from "@/components/Cards";
import { BALL_PITS } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Ball Pit Rental NYC & NJ – From $349 With 1,500+ Balls",
  description:
    "White, flower and circle ball pit rentals for parties in NYC & NJ. 5x5 ball pit with 1,500 anti-microbial balls and slide from $349; larger pits up to 3,500 balls. Choose your accent colors.",
  alternates: { canonical: "/ball-pits" },
};

export default function BallPits() {
  return (
    <div className="container">
      <PageTitle>Ball Pit Rental Packages in NYC &amp; NJ</PageTitle>
      <div className="pkg-list">
        {BALL_PITS.map((p) => (
          <PackageCard key={p.name} {...p} intro={p.intro ?? null} cta="Book now" service="ball-pit" />
        ))}
      </div>
    </div>
  );
}
