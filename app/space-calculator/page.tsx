import type { Metadata } from "next";
import Link from "next/link";
import SpacePlanner from "@/components/SpacePlanner";
import { bookHref } from "@/lib/booking";
import { BALL_PIT_SIZES, BOUNCE, SETS } from "@/lib/space";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Soft Play Space Calculator – Will It Fit in My Room?",
  description:
    "Free space calculator: enter your room size and number of kids to see which soft play set, bounce house or ball pit fits. Rentals in NYC & NJ.",
  alternates: { canonical: "/space-calculator" },
};

const FAQ: [string, string][] = [
  [
    "How much space do you need for a soft play set?",
    "Our small soft play sets need 8 × 8 ft of open floor and are made for up to 6 kids. Medium sets need 12 × 12 ft or 14 × 11 ft (up to 15 kids), and deluxe sets need 16 × 16 ft (up to 25 kids). Measure the open floor after moving furniture, not the whole room.",
  ],
  [
    "How much space does a bounce house need?",
    "A toddler bounce house needs about 9 × 9 ft of floor and is about 7 ft tall. A medium bounce house needs about 10 × 10 ft and 10 ft of height, or 10 × 12 ft and 12 ft of height. Indoors, check the ceiling as well as the floor.",
  ],
  [
    "Can I fit a soft play set and a bounce house in one room?",
    "Yes, if the room is big enough for both side by side. A small set (8 × 8 ft) and a toddler bounce house (9 × 9 ft) need about 17 × 9 ft of floor and a ceiling of at least 7 ft. A toddler bounce house is $99 when added to any soft play set.",
  ],
  [
    "How big are your ball pits?",
    "Our ball pits are 5 × 5, 7 × 7, 8 × 8, 5 × 10 and 10 × 10 ft. Packages with a long slide need extra room in front of the slide.",
  ],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function SpaceCalculator() {
  return (
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <p className="eyebrow" style={{ textAlign: "center", marginTop: 48 }}>Free tool</p>
      <h1 className="page-title" style={{ marginTop: 0 }}>Soft play space calculator</h1>
      <p className="lead">
        Will a soft play set fit in your living room? Enter the size of your room or yard and the number of kids. We&apos;ll
        draw it to scale and show which set, bounce house or ball pit fits.
      </p>

      <SpacePlanner />

      <section className="prose section">
        <h2>How much space do you need for soft play?</h2>
        <p>
          Measure the open floor where the set will go, after moving the couch and coffee table. Our soft play sets
          come in three sizes:
        </p>
        <div style={{ overflowX: "auto" }}>
          <table className="pricing">
            <thead>
              <tr><th>Soft play set</th><th>Floor space</th><th>Kids</th><th>From</th></tr>
            </thead>
            <tbody>
              {SETS.map((s) => (
                <tr key={s.id}>
                  <td><Link href={s.href}>{s.name}</Link></td><td>{s.size}</td><td>Up to {s.kids}</td><td>{s.from}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Medium sets can be laid out 12 × 12 ft or 14 × 11 ft, so they also fit longer, narrower rooms.</p>

        <h2>How much space does a bounce house need?</h2>
        <p>Indoors, a bounce house needs a high enough ceiling as well as the floor space.</p>
        <div style={{ overflowX: "auto" }}>
          <table className="pricing">
            <thead>
              <tr><th>Bounce house</th><th>Space needed</th></tr>
            </thead>
            <tbody>
              {BOUNCE.map((b) => (
                <tr key={b.id}>
                  <td><Link href={b.href}>{b.name}</Link></td><td>{b.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Every bounce house comes with a blower, so it needs a power outlet nearby. A toddler bounce house can be
          added to any soft play set for $99.
        </p>

        <h2>Ball pit sizes</h2>
        <p>
          Our ball pits are {BALL_PIT_SIZES.map((b) => b.size.replace(" ft", "")).join(", ").replace(/, ([^,]*)$/, " and $1")} ft.
          Packages with a long slide need extra room in front of the slide. <Link href="/ball-pits">See all ball pits</Link>.
        </p>

        <h2>Questions about space</h2>
        <div className="faq">
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>

        <h2>Not sure what fits?</h2>
        <p>
          Call us at <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> and we&apos;ll help you pick, or{" "}
          <Link href={bookHref("soft-play")}>check your date</Link>. We deliver, set up and pack up across NYC and NJ.
        </p>
      </section>
    </div>
  );
}
