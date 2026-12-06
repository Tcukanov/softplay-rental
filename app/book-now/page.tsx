import type { Metadata } from "next";
import { PageTitle } from "@/components/Cards";
import HoneyBookForm from "@/components/HoneyBookForm";

export const metadata: Metadata = {
  title: "BOOK NOW",
  description:
    "Soft play rental services in NYC & NJ. Book your ball pit rental or bounce house rental today for a fun-filled experience!",
  alternates: { canonical: "/book-now" },
};

export default function BookNow() {
  return (
    <div className="container">
      <PageTitle>Book Your Soft Play Rental</PageTitle>
      <h3 style={{ textAlign: "center", fontFamily: "var(--sans)", color: "grey", fontWeight: 400 }}>
        Start your booking by calling (929) 290-9469 or submitting the form below.
      </h3>
      <HoneyBookForm placement={1} />
    </div>
  );
}
