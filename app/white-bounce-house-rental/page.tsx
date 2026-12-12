import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { bookHref } from "@/lib/booking";

export const metadata: Metadata = {
  title: "White Bounce House Rental NYC & NJ – From $250",
  description:
    "Rent our luxury white bounce house in NYC for unforgettable events. Perfect for parties, weddings, and photo shoots. Book now!",
  alternates: { canonical: "/white-bounce-house-rental" },
};

const FAQ = [
  ["How much does a white bounce house rental cost?", "White bounce house rentals start at $250 for a toddler bounce house. The white large bounce house is $350 and the huge white bounce house with slide is $500, or add one to a soft play set from $99. A travel fee depends on your location."],
  ["Are white bounce houses safe?", "Yes. All of our bounce houses are professionally cleaned, sanitized, inspected, and installed according to safety guidelines."],
  ["Can white bounce houses be used indoors?", "Absolutely. Many clients rent our white bounce houses for indoor venues, event spaces, and banquet halls."],
  ["Do you deliver and set up?", "Yes. Our team handles delivery, setup, safety checks, and pickup."],
  ["How far in advance should I book?", "We recommend booking 2–8 weeks in advance, especially during spring and summer weekends."],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function WhiteBounceHouse() {
  return (
    <div className="container prose">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <h1 className="page-title">White Bounce House Rental in NYC &amp; New Jersey</h1>

      <h2>Elegant White Bounce House Rentals for Any Event</h2>
      <p>Looking for a beautiful white bounce house rental in New York City or New Jersey? Our luxury white bounce houses are designed for birthdays, baby showers, weddings, christenings, corporate events, and photo shoots.</p>
      <p>We provide premium white bounce castles with professional delivery, setup, and pickup throughout NYC, Brooklyn, Queens, Staten Island, Long Island, and New Jersey.</p>
      <p>Whether you&apos;re planning a toddler birthday party, a luxury event, or a modern celebration, our white bounce houses create the perfect centerpiece for unforgettable photos and entertainment.</p>

      <h2>Why Choose Our White Bounce House Rentals?</h2>
      <ul style={{ listStyle: "none", paddingLeft: 0 }}>
        <li>✅ Modern luxury white design</li>
        <li>✅ Professionally cleaned and sanitized</li>
        <li>✅ Safe for toddlers and children</li>
        <li>✅ Perfect for indoor and outdoor events</li>
        <li>✅ Fast delivery and professional setup</li>
        <li>✅ Available throughout NYC and New Jersey</li>
        <li>✅ Ideal for birthdays, weddings, and baby showers</li>
      </ul>

      <h2>Our White Bounce House Collection</h2>
      <h3>Classic White Bounce House</h3>
      <p>Our classic white bounce castle features a clean and elegant design that complements any event décor.</p>
      <p>Perfect for:</p>
      <ul>
        <li>Birthday parties</li>
        <li>Baby showers</li>
        <li>Christenings</li>
        <li>Family celebrations</li>
      </ul>
      <h3>Luxury White Bounce Castle</h3>
      <p>Our luxury white bounce house provides a premium look for upscale events and professional photography.</p>
      <p>Perfect for:</p>
      <ul>
        <li>Weddings</li>
        <li>Bridal showers</li>
        <li>Corporate events</li>
        <li>Luxury birthday parties</li>
        <li>Content creation and photo shoots</li>
      </ul>

      <h2>White Bounce House Rental Pricing</h2>
      <table className="pricing">
        <thead>
          <tr><th>Package</th><th>Includes</th><th>Starting Price</th></tr>
        </thead>
        <tbody>
          <tr><td>White Toddler Bounce House (9 × 9 ft)</td><td>Delivery, setup, pickup</td><td>$250</td></tr>
          <tr><td>White Large Bounce House (13 × 13 ft)</td><td>Delivery, setup, pickup</td><td>$350</td></tr>
          <tr><td>White Huge Bounce House With Slide (13 × 13 ft)</td><td>Delivery, setup, pickup</td><td>$500</td></tr>
          <tr><td>Add to any soft play set</td><td>Bounce house next to your soft play area</td><td>From $99</td></tr>
          <tr><td>Luxury Event Package</td><td>Bounce house + decorations</td><td>Ask for a quote</td></tr>
        </tbody>
      </table>
      <p>Pricing may vary based on location, event duration, and availability.</p>

      <h2>Perfect Events for White Bounce House Rentals</h2>
      <p>Our white bounce houses are popular for:</p>
      <ul>
        <li>White bounce house birthday parties</li>
        <li>White wedding bounce houses</li>
        <li>Baby shower bounce houses</li>
        <li>Christening celebrations</li>
        <li>First birthday parties</li>
        <li>Luxury children&apos;s parties</li>
        <li>Corporate family events</li>
        <li>Photo shoots and content creation</li>
      </ul>

      <h2>Areas We Serve</h2>
      <p>We offer white bounce house rentals throughout:</p>
      <ul>
        {["New York City", "Manhattan", "Brooklyn", "Queens", "Staten Island", "Bronx", "Long Island", "Jersey City", "Hoboken", "Newark", "North Bergen", "All surrounding New Jersey areas"].map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>

      <h2>Frequently Asked Questions</h2>
      {FAQ.map(([q, a]) => (
        <div key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}

      <h2>Book Your White Bounce House Rental Today</h2>
      <p>Looking for a luxury white bounce house rental in NYC or New Jersey? Contact us today for pricing, availability, and a free quote.</p>
      <p>Call us or submit an inquiry online to reserve your date.</p>
      <p><Link href={bookHref("bounce-house")} className="btn">Book now</Link></p>
      <div style={{ position: "relative", aspectRatio: "16 / 15", marginTop: 30 }}>
        <Image src="/images/white-bounce.jpg" alt="White bounce house rental in NYC" fill style={{ objectFit: "cover", borderRadius: 8 }} sizes="(max-width: 860px) 100vw, 820px" />
      </div>
    </div>
  );
}
