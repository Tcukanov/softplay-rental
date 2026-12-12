import type { Metadata } from "next";
import Image from "next/image";
import { PageTitle } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Soft Play & Ball Pit Party Photos – NYC & NJ Gallery",
  description:
    "Explore our soft play rental gallery to see fun party options like ball pit and bounce house rentals for your next event!",
  alternates: { canonical: "/gallery" },
};

const PHOTOS = Array.from({ length: 16 }, (_, i) => `/images/gallery-${String(i + 1).padStart(2, "0")}.jpg`);

export default function Gallery() {
  return (
    <div className="container">
      <PageTitle>Soft Play &amp; Ball Pit Party Gallery</PageTitle>
      <p style={{ textAlign: "center" }}>If you like any photo from the gallery, you can book it with no extra charge.</p>
      <h2 className="section-title" style={{ marginTop: 30 }}>Photo Gallery</h2>
      <div className="gallery">
        {PHOTOS.map((src, i) => (
          <Image key={src} src={src} alt={`Soft play rental setup photo ${i + 1}`} width={800} height={600} sizes="(max-width: 760px) 100vw, 33vw" />
        ))}
      </div>
    </div>
  );
}
