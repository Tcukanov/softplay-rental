import type { Metadata } from "next";
import { PageTitle } from "@/components/Cards";
import HoneyBookForm from "@/components/HoneyBookForm";
import Hours from "@/components/Hours";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact US",
  description:
    "NYC & NJ Soft Play Rental offers soft play rental, bounce house rental, and party rental services for unforgettable events.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUs() {
  return (
    <div className="container">
      <PageTitle>Contact Us</PageTitle>
      <div className="contact-grid">
        <div>
          <h4>Contact information</h4>
          <p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
          </p>
          <h4>{SITE.name}</h4>
          <h4>Hours</h4>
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
