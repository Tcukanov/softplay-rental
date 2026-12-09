import type { Metadata } from "next";
import { PageTitle } from "@/components/Cards";
import { AREAS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Soft Play Rental FAQ – Prices, Ages, Space & Delivery Areas",
  description:
    "Soft play rental prices, kids' ages, space needed, setup time and delivery areas in NYC & NJ. Soft play from $449, ball pits from $349, bounce houses from $250.",
  alternates: { canonical: "/faq" },
};

// Short, direct answers first: Google AI Overviews and AI assistants quote
// pages that state prices, sizes and areas plainly. Keep these in sync with
// lib/packages.ts when prices change.
const FAQ: { q: string; a: string[] }[] = [
  {
    q: "How much does soft play rental cost in NYC & NJ?",
    a: [
      "Soft play rental starts at $449. Small toddler sets (8x8 ft, up to 6 kids) are $449, medium sets (12x12 or 14x11 ft, up to 15 kids) are $599.99–$650, and deluxe premium sets (16x16 ft, up to 25 kids) are $1000. Every package includes up to 4 hours of play plus setup and breakdown by our team; a delivery fee may apply depending on your location.",
    ],
  },
  {
    q: "How much does a ball pit rental cost?",
    a: [
      "Ball pit rental starts at $349 for a 5x5 ft white ball pit with 1,500 balls and a slide. An 8x8 ft ball pit with 2,500 balls is $499, the 10x10 circle ball pit with 3,500 balls is $599, flower and long-slide ball pits are $699, and the double slide ball pit is $899. You can add up to 4 accent ball colors. A delivery fee may apply.",
    ],
  },
  {
    q: "How much does a bounce house rental cost?",
    a: [
      "White toddler bounce houses are $250, the large white bounce house and the bubble house are $350, and the huge white bounce house with slide is $500. Added to any soft play set, a bounce house costs $99–$400. Rentals include up to 4 hours, a blower, a tarp and a rules sign; a travel fee applies.",
    ],
  },
  {
    q: "How much space do I need for soft play?",
    a: [
      "Small soft play sets need about 8x8 ft, medium sets 12x12 or 14x11 ft, and deluxe sets 16x16 ft of flat floor. A 5x5 ball pit needs about 5x5 ft, and a large white bounce house needs about 13x13 ft with 10–13 ft of ceiling height. Tell us your room size and we can adjust or customize the set to fit.",
    ],
  },
  {
    q: "Which areas do you deliver to?",
    a: [
      `We deliver and set up across New York City and nearby: ${AREAS.nyc}. In New Jersey we serve ${AREAS.nj} counties. We have locations in Manhattan and Secaucus, NJ, and the delivery fee depends on distance.`,
    ],
  },
  {
    q: "Are the ball pit balls clean and safe?",
    a: [
      "Yes. We use anti-microbial plastic balls in our ball pits and soft play sets, and the play areas use soft foam mats and fences. We are a fully insured company and can provide a certificate of liability insurance if your venue requests one.",
    ],
  },
  {
    q: "How to Book?",
    a: [
      'Please fill out a booking inquiry form by clicking on the "Click to book" tab and submit an inquiry form. We do need all the info on the form to be able to review logistics in relation to other existing bookings on a given date. You will hear back from our team, usually within 24hrs Monday-Thursday. Inquiries submitted Friday-Sunday may not receive a response until Monday as we are usually busy with weekend events. Be sure to keep an eye out in your junk/spam folder because sometimes our response makes its way there.',
    ],
  },
  {
    q: "Additional operating hours?",
    a: [
      "Our packages include up to 4 hours of play in the rental cost (this does not include set-up or breakdown time). The cost per extra hour of equipment rental is $100 if requested at least 7 business days prior to the date of your event. If additional time is requested on the DAY OF the event, the fee is $100 per extra hour.",
    ],
  },
  {
    q: "Delivery fee?",
    a: [
      "There is a delivery fee for every rental, and it will vary on location/distance from our locations in Manhattan and Secaucus, NJ. If there will be any restrictions that may delay set up (like stairs, elevators, lack of parking within 20 yards, etc.) please let us know prior to the event so that we may plan accordingly.",
    ],
  },
  {
    q: "Age of kids?",
    a: [
      "Our Soft Play packages are designed for ages 5 and under.",
      "Adults may enter the play areas (without shoes) but may not sit/play on the equipment (excluding floor mats and extra-large ball pits). They should only be in there to support and supervise the little ones.",
      "Our large bounce houses are for ages 2-10, and our toddler bounce houses are for ages 2-6.  Most inflatable safety experts agree that children under the age of 2 should not be on inflatables; they are not made for this age.",
    ],
  },
  {
    q: "How long does it take to set up ?",
    a: ["Setup normally takes around 40 minutes; however, it varies depending on the package size. For extra-large packages, it may take up to two hours."],
  },
  {
    q: "Can you customize soft play sets?",
    a: ["Yes, we can customize sets depending on your needs and sizes."],
  },
  {
    q: "Is deposit for your service refundable?",
    a: ["Yes, the deposit for the service is refundable; however, this applies only if the request is made at least 48 hours before your event."],
  },
  {
    q: "Where can I view your previous soft play setups?",
    a: [`Please visit our Instagram page ${SITE.instagramHandle} or our Gallery page.`],
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
  })),
};

export default function Faq() {
  return (
    <div className="container prose">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PageTitle>Frequently Asked Questions</PageTitle>
      <p>
        Please reach us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> if you cannot find an answer to your question.
      </p>
      <div className="faq">
        {FAQ.map((f) => (
          <details key={f.q} open>
            <summary>{f.q}</summary>
            {f.a.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </details>
        ))}
      </div>
    </div>
  );
}
