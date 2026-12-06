import type { Metadata } from "next";
import { PackageCard, PageTitle } from "@/components/Cards";
import { BALL_PITS } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Ball Pits",
  description:
    "Discover top-quality ball pit rental packages for parties in NYC & NJ. Fun, safety, and customization options await!",
  alternates: { canonical: "/ball-pits" },
};

export default function BallPits() {
  return (
    <div className="container">
      <PageTitle>ball pit package</PageTitle>
      <div className="pkg-list">
        {BALL_PITS.map((p) => (
          <PackageCard key={p.name} {...p} intro={p.intro ?? null} cta="BOOK NOW" />
        ))}
      </div>
    </div>
  );
}
