import type { Metadata } from "next";
import { PageTitle } from "@/components/Cards";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Soft play rental services for children's parties in NYC & NJ. Explore exciting soft play packages and bounce house rentals for unforgettable fun!",
  alternates: { canonical: "/faq" },
};

// Copied word-for-word from the GoDaddy site. Fix wording later, after launch.
const FAQ: { q: string; a: string[] }[] = [
  {
    q: "How to Book?",
    a: [
      'Please fill out a booking inquiry form by clicking on the "Click to book" tab and submit an inquiry form. We do need all the info on the form to be able to review logistics in relation to other existing bookings on a given date. You will hear back from the San Diego Soft Play team, usually within 24hrs Monday-Thursday. Inquiries submitted Friday-Sunday may not receive a response until Monday as we are usually busy with weekend events. Be sure to keep an eye out in your junk/spam folder because sometimes our response makes its way there.',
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
      "There is a delivery fee for every rental, and it will vary on location/distance from our location in 10019. If there will be any restrictions that may delay set up (like stairs, elevators, lack of parking within 20 yards, etc.) please let us know prior to the event so that we may plan accordingly.",
    ],
  },
  {
    q: "Age of kids?",
    a: [
      "Our Soft Play packages are designed for ages 5 and under, with the except of the Fairytale and Seascape packages that are for ages 3 and under. Children over the age of 3 should not enter the Fairytale of Seascape play areas as the equipment is not designed to sustain their weight.",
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
    a: ["Please visit our instagram page. @partynadshow"],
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
