import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rent a Ball Pit or Soft Play for Your Next Event | NYC & NJ Soft Play Rental",
  description:
    "Looking for a fun and interactive activity for your event? Rent a ball pit from NYC & NJ Soft Play Rental and make your event memorable for kids and adults alike. Contact us today!",
  alternates: { canonical: "/" },
};

const FEATURES = [
  {
    title: "Fully Insured Company",
    text: "If your venue requests liability insurance, we would be happy to provide it.",
    image: "/images/why-insured.jpg",
  },
  {
    title: "Anti-microbial Pit Balls",
    text: "We are using anti-microbial plastic balls for our ball pits. It's really important to keep kids safe and healthy.",
    image: "/images/why-balls.jpg",
  },
  {
    title: "Over +1000 Parties Made",
    text: "For the last 5 years, we can proudly say that our company has hosted over a thousand parties.",
    image: "/images/why-parties.jpg",
  },
];

const FAVORITES = [
  "/images/home-g1.jpg",
  "/images/sp-white-toddler.jpg",
  "/images/bp-circle.jpg",
  "/images/home-g2.jpg",
  "/images/sp-medium-pastel.jpg",
  "/images/sp-deluxe-pink.jpg",
  "/images/bp-flower.jpg",
];

// Latest posts from @softplayrentalnyc, saved from the GoDaddy Instagram widget (Dec 2026).
const INSTAGRAM = Array.from({ length: 12 }, (_, i) => `/images/ig-${String(i + 1).padStart(2, "0")}.jpg`);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-img">
          <Image src="/images/hero.jpg" alt="Pink soft play area with a ball pit and slide" fill priority sizes="(max-width: 760px) 100vw, 55vw" />
        </div>
        <div className="hero-text">
          <h2 className="eyebrow">Welcome</h2>
          <h1>NYC AND NJ SOFT PLAY RENTAL - Ball pit rental, Bounce house Rental</h1>
          <p className="tagline">&quot;Plan Today, Soft Play Tomorrow!&quot;</p>
          <div>
            <Link href="/packages" className="btn">PACKAGES</Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title">WHY CHOOSE US?</h2>
        <div className="features">
          {FEATURES.map((f) => (
            <div className="feature" key={f.title}>
              <div className="feature-img">
                <Image src={f.image} alt={f.title} fill sizes="(max-width: 760px) 100vw, 33vw" />
              </div>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <h2 className="section-title">Party Time with NYC &amp; NJ Soft Play Rental: A Collection of Our Favorite Celebrations</h2>
        <div className="gallery">
          {FAVORITES.map((src) => (
            <Image key={src} src={src} alt="Soft play party setup by NYC & NJ Soft Play Rental" width={800} height={600} sizes="(max-width: 760px) 100vw, 33vw" />
          ))}
        </div>
        <p style={{ textAlign: "center", marginTop: 20 }}>
          <Link href="/soft-play" className="btn">SOFT PLAY PACKAGES (CLICK HERE)</Link>
        </p>
      </section>

      <section className="section container" style={{ textAlign: "center" }}>
        <h2 className="section-title">Instagram</h2>
        <div className="ig-grid">
          {INSTAGRAM.map((src) => (
            <a key={src} href={SITE.instagram} target="_blank" rel="noopener" aria-label="View on Instagram">
              <Image src={src} alt="Soft play setup from our Instagram" width={400} height={400} sizes="(max-width: 760px) 33vw, 200px" />
            </a>
          ))}
        </div>
        <a href={SITE.instagram} className="btn" target="_blank" rel="noopener">Follow me on Instagram</a>
      </section>
    </>
  );
}
