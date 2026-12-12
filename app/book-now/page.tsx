import type { Metadata } from "next";
import { PageTitle } from "@/components/Cards";
import HoneyBookForm from "@/components/HoneyBookForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Soft Play, Ball Pit or Bounce House Rental – NYC & NJ",
  description:
    "Check your party date for soft play, ball pit and bounce house rentals in NYC & NJ. Call (929) 290-9469 or send the form and we'll confirm availability.",
  alternates: { canonical: "/book-now" },
};

export default function BookNow() {
  return (
    <div className="container">
      <PageTitle>Book Your Soft Play Rental</PageTitle>
      <p className="lead">
        Start your booking by calling <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> or sending the form below.
      </p>
      <HoneyBookForm placement={1} prefill />
    </div>
  );
}
