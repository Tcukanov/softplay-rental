import type { Metadata } from "next";
import { PageTitle } from "@/components/Cards";
import HoneyBookForm from "@/components/HoneyBookForm";
import Hours from "@/components/Hours";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact NYC & NJ Soft Play Rental – (929) 290-9469",
  description:
    "Call (929) 290-9469 or email us about soft play, ball pit and bounce house rentals for kids' parties in New York City and New Jersey.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUs() {
  return (
    <div className="container">
      <PageTitle>Contact Us</PageTitle>
      <div className="contact-grid">
        <div>
          <h2 className="info-title">Contact information</h2>
          <p>
            <strong>{SITE.name}</strong>
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
          </p>
          <h2 className="info-title">Hours</h2>
          <Hours hours={Array(7).fill("09:00 am – 06:00 pm")} />
        </div>
        <div>
          <h2 className="section-title">Connect With Us</h2>
          <HoneyBookForm placement={2} />
        </div>
      </div>
    </div>
  );
}
