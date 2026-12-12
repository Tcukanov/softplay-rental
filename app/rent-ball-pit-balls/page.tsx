import type { Metadata } from "next";
import Image from "next/image";
import { PageTitle } from "@/components/Cards";
import HoneyBookForm from "@/components/HoneyBookForm";
import Hours from "@/components/Hours";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ball Pit Balls Rental NYC & NJ – 500 to 50,000+ Balls",
  description:
    "Rent premium ball pit balls for unforgettable events in NYC & NJ. Perfect for parties, baby showers, and corporate events!",
  alternates: { canonical: "/rent-ball-pit-balls" },
};

export default function RentBallPitBalls() {
  return (
    <div className="container">
      <PageTitle>Ball Pit Balls Rental in New York &amp; New Jersey</PageTitle>
      <div className="contact-grid" style={{ alignItems: "start" }}>
        <div style={{ position: "relative", aspectRatio: "1" }}>
          <Image src="/images/balls.jpg" alt="Close-up of many blue plastic balls clustered together." fill style={{ objectFit: "cover", borderRadius: 8 }} sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
        <div>
          <p style={{ fontSize: 22, marginTop: 0, fontFamily: "var(--heading)", fontWeight: 600 }}>🎈 NYC &amp; NJ Soft Play Rental – Your Partner for Memorable Events</p>
          <p>Create the ultimate soft-play experience with premium ball pit balls for rent anywhere in New York City and New Jersey!</p>
          <p>Whether you’re planning a kids’ birthday, baby shower, photo shoot, or corporate event, our colorful, sanitized ball pit balls can transform any space into a fun, picture-perfect setup.</p>
          <p>We offer commercial-grade, crush-proof ball pit balls in multiple color themes:</p>
          <ul>
            <li>⚪ White balls – modern, clean, elegant look</li>
            <li>💗 Pink &amp; blush balls – perfect for baby showers or princess parties</li>
            <li>🔵 Blue &amp; aqua balls – great for boys’ birthdays or ocean themes</li>
            <li>✨ Gold &amp; silver balls – luxury aesthetic for weddings &amp; brand events</li>
            <li>🌈 Rainbow mix – ultimate fun for large play areas or family events</li>
          </ul>
          <p><strong>ANY COLOR</strong></p>
          <p>Mix and match any color combination to match your party theme.<br />We can also help design a custom color palette for your event!</p>
        </div>
      </div>

      <div className="prose">
        <h2>Available quantities</h2>
        <p>No order is too small or too large!<br />We rent from 500 balls to over 50,000 balls for large-scale setups.</p>
        <p>Ideal for:</p>
        <ul>
          <li>Backyard birthday parties</li>
          <li>Indoor play areas</li>
          <li>Soft play rentals</li>
          <li>Brand activations &amp; photo sets</li>
          <li>School &amp; community events</li>
        </ul>
        <h2>Delivery across NY &amp; NJ</h2>
        <p>We deliver and pick up directly to your location anywhere in:</p>
        <p>New York City, Brooklyn, Queens, Bronx, Long Island, Staten Island, Hoboken, Jersey City, Newark, and beyond.</p>
        <p>Fast delivery, easy setup, and flexible scheduling 7 days a week.</p>
      </div>

      <section className="section">
        <h2 className="section-title">Contact Us</h2>
        <div className="contact-grid">
          <div>
            <h3>Call us or send the form</h3>
            <p>We love our customers, so feel free to visit during normal business hours.</p>
            <p><strong>{SITE.name}</strong><br /><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></p>
            <h3>Hours</h3>
            <Hours hours={[...Array(5).fill("09:00 am – 05:00 pm"), "Closed", "Closed"]} />
          </div>
          <HoneyBookForm placement={2} />
        </div>
      </section>
    </div>
  );
}
