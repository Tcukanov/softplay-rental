import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTitle } from "@/components/Cards";

export const metadata: Metadata = {
  title: "PACKAGES",
  description:
    "Rent luxury soft play packages, bounce houses, and ball pits for your next event in NYC & NJ. Book now for a fun-filled experience!",
  alternates: { canonical: "/packages" },
};

const ITEMS = [
  {
    title: "Soft Play",
    price: "Starts at $449",
    text: "Elevate the play experience at your next event with one of our luxury Soft Play areas.",
    href: "/soft-play",
    image: "/images/sp-medium-brown.jpg",
    alt: "Indoor play area with cow-themed toys and white fences.",
  },
  {
    title: "Bounce House",
    price: "Starts at $199",
    text: "Modern beautiful bounce houses to match the aesthetic of any event!",
    href: "/bounce-house",
    image: "/images/bh-white-large.jpg",
    alt: "White inflatable bounce house decorated with white and gray balloons outdoors.",
  },
  {
    title: "Ball Pits",
    price: "Starts at $299",
    text: "Luxury ball pits can be rented on their own or added to any bounce house rental.",
    href: "/ball-pits",
    image: "/images/pkg-ball-pits.jpg",
    alt: "A pink play area with a white slide and ball pit filled with white balls.",
  },
];

export default function Packages() {
  return (
    <div className="container">
      <PageTitle>About NYC &amp; NJ Soft Play Rental</PageTitle>
      <div className="grid">
        {ITEMS.map((i) => (
          <Link href={i.href} className="card" key={i.href} style={{ textDecoration: "none", color: "inherit" }}>
            <div className="card-img">
              <Image src={i.image} alt={i.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
            </div>
            <div className="card-body">
              <h4>{i.title}</h4>
              <p className="price">{i.price}</p>
              <p>{i.text}</p>
              <span className="btn">{i.title}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
