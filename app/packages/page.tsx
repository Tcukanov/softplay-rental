import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTitle } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Soft Play, Ball Pit & Bounce House Packages NYC & NJ",
  description:
    "Compare kids' party rentals in NYC & NJ: soft play from $449, ball pits from $349, bounce houses from $250. We deliver, set up and pack up.",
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
    price: "Starts at $250",
    text: "Modern beautiful bounce houses to match the aesthetic of any event!",
    href: "/bounce-house",
    image: "/images/bh-white-large.jpg",
    alt: "White inflatable bounce house decorated with white and gray balloons outdoors.",
  },
  {
    title: "Ball Pits",
    price: "Starts at $349",
    text: "Luxury ball pits can be rented on their own or added to any bounce house rental.",
    href: "/ball-pits",
    image: "/images/pkg-ball-pits.jpg",
    alt: "A pink play area with a white slide and ball pit filled with white balls.",
  },
];

export default function Packages() {
  return (
    <div className="container">
      <PageTitle>Soft Play, Ball Pit &amp; Bounce House Packages</PageTitle>
      <div className="grid">
        {ITEMS.map((i) => (
          <Link href={i.href} className="card" key={i.href} style={{ textDecoration: "none", color: "inherit" }}>
            <div className="card-img">
              <Image src={i.image} alt={i.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
            </div>
            <div className="card-body">
              <h2>{i.title}</h2>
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
