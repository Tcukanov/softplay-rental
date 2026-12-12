import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { bookHref } from "@/lib/booking";
import { PackageCard } from "@/components/Cards";
import { BOUNCE_HOUSES } from "@/lib/packages";
import { AREAS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bounce House Rental NYC & NJ – Toddler & Slide Houses From $250",
  description:
    "White toddler, large and slide bounce houses for rent in NYC & NJ from $250, or add one to any soft play set from $99. Up to 4 hours, blower and tarp included.",
  alternates: { canonical: "/bounce-house" },
};

// Keep in sync with BOUNCE_HOUSES in lib/packages.ts.
const COMPARE = [
  { name: "Toddler bounce house (pink/white or white)", size: "9 × 9 ft, 9.5 ft high", kids: "4–5 toddlers", ages: "1–4", price: "$250", addOn: "$99" },
  { name: "White large bounce house", size: "13 × 13 ft, 10 ft high", kids: "4–5 children", ages: "3–8", price: "$350", addOn: "$250" },
  { name: "White huge bounce house with slide", size: "13 × 13 ft, 13 ft high", kids: "7–9 children", ages: "3–8", price: "$500", addOn: "$400" },
  { name: "Bubble house", size: "10 ft", kids: "—", ages: "3–8", price: "$350", addOn: "—" },
];

const PHOTOS = [
  { src: "/images/ig-07.jpg", alt: "White bounce house set up indoors at a party venue" },
  { src: "/images/ig-04.jpg", alt: "White bounce house in a backyard next to the kids' party table" },
  { src: "/images/white-bounce.jpg", alt: "White bounce house with a balloon garland on a lawn" },
  { src: "/images/ig-02.jpg", alt: "White bounce house behind a soft play area with a ball pit" },
  { src: "/images/gallery-16.jpg", alt: "White bounce house decorated with balloons at an outdoor party" },
  { src: "/images/ig-01.jpg", alt: "White bounce castle added to a pastel soft play set outdoors" },
];

const FAQ: [string, string][] = [
  [
    "How much does a bounce house rental cost in NYC & NJ?",
    "Toddler bounce houses rent for $250, the white large bounce house and the bubble house for $350, and the huge white bounce house with slide for $500. Added to a soft play set, a bounce house costs $99–$400. Each rental includes up to 4 hours, a blower, a tarp, an extension cord if needed and a rules sign; a travel fee depends on your location.",
  ],
  [
    "What ages are your bounce houses for?",
    "Toddler bounce houses are recommended for ages 1–4 (up to 4–5 toddlers at a time). The large, slide and bubble houses are recommended for ages 3–8. Children must be supervised by an adult at all times.",
  ],
  [
    "How much space does a bounce house need?",
    "A toddler bounce house needs about 9 × 9 ft of flat floor and 9.5 ft of height. The large white bounce house needs about 13 × 13 ft and 10 ft of height, and the bounce house with slide 13 × 13 ft and 13 ft of height. Leave a little room around it for the blower.",
  ],
  [
    "Can you set up a bounce house indoors?",
    "Yes. We set up indoors at homes, event spaces and banquet halls as long as the ceiling is high enough for the model you choose. The blower needs a standard power outlet nearby; we bring an extension cord if needed.",
  ],
  [
    "Can I add a bounce house to a soft play set?",
    "Yes. A toddler bounce house is $99 when added to any soft play package, the large white bounce house $250 and the bounce house with slide $400.",
  ],
  [
    "Do you deliver and set up?",
    `Yes. Our team delivers, sets up and picks up the bounce house. We serve ${AREAS.nyc} in New York and ${AREAS.nj} counties in New Jersey.`,
  ],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function BounceHouse() {
  return (
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <h1 className="page-title">Bounce House Rental in NYC &amp; NJ</h1>
      <p className="lead">
        We rent white bounce houses for kids&apos; parties across New York City and New Jersey: toddler bounce houses
        from <strong>$250</strong>, a large white bounce house for <strong>$350</strong> and a huge bounce house with
        slide for <strong>$500</strong>. Add one to any soft play set from <strong>$99</strong>. Every rental includes
        up to 4 hours, setup and pickup by our team, a blower and a tarp. Planning a wedding or luxury event? See
        our <Link href="/white-bounce-house-rental">white bounce house rentals</Link>.
      </p>

      <div className="pkg-list">
        {BOUNCE_HOUSES.map((b) => (
          <PackageCard key={b.name} {...b} intro={null} cta="Book now" service="bounce-house" />
        ))}
      </div>

      <section className="prose section">
        <h2>Which bounce house is right for your party?</h2>
        <div style={{ overflowX: "auto" }}>
          <table className="pricing">
            <thead>
              <tr><th>Bounce house</th><th>Size</th><th>At a time</th><th>Ages</th><th>Price</th><th>With soft play</th></tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.name}>
                  <td>{c.name}</td><td>{c.size}</td><td>{c.kids}</td><td>{c.ages}</td><td>{c.price}</td><td>{c.addOn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Will it fit? Check your room with our <Link href="/space-calculator">space calculator</Link>.</p>

        <h2>Our bounce houses at real parties</h2>
        <div className="ig-grid">
          {PHOTOS.map((p) => (
            <Image key={p.src} src={p.src} alt={p.alt} width={400} height={400} sizes="(max-width: 760px) 33vw, 270px" />
          ))}
        </div>

        <h2>Bounce house rental FAQ</h2>
        {FAQ.map(([q, a]) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}

        <p style={{ textAlign: "center", marginTop: 30 }}>
          <Link href={bookHref("bounce-house")} className="btn">Check availability</Link>
        </p>
      </section>
    </div>
  );
}
