import type { Metadata } from "next";
import { PackageCard, PageTitle } from "@/components/Cards";
import { SOFT_PLAY, SOFT_PLAY_NOTE } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Soft Play",
  alternates: { canonical: "/soft-play" },
};

export default function SoftPlay() {
  return (
    <div className="container">
      <PageTitle>SOFT PLAY PACKAGES</PageTitle>
      <div className="pkg-list">
        {SOFT_PLAY.map((p) => (
          <PackageCard key={p.name} {...p} note={SOFT_PLAY_NOTE} />
        ))}
      </div>
    </div>
  );
}
