// Home page content. Every fact here also appears elsewhere on the site
// (packages, FAQ, Google Business Profile).
import { AREAS } from "@/lib/site";

// From the Google Business Profile (Dec 2026). Update the count as it grows.
export const RATING = {
  score: "5.0",
  count: 44,
  href: "https://www.google.com/maps?cid=5343300494145838014",
};


export const HERO = {
  title: "Soft play, ball pit & bounce house rentals for kids' parties in NYC & NJ",
  lead: "We deliver, set up and pack up. Soft play sets for 6 to 25 kids from $449, ball pits from $349 and bounce houses from $250.",
};

export const PRICES = [
  {
    title: "Soft play",
    from: "$449",
    fits: "Toddler to deluxe sets for 6 to 25 kids",
    href: "/soft-play",
    image: "/images/sp-medium-pastel.jpg",
    alt: "Pastel soft play set with a ball pit and bounce house in a ballroom",
  },
  {
    title: "Ball pits",
    from: "$349",
    fits: "1,500 to 3,500 anti-microbial balls, most with a slide",
    href: "/ball-pits",
    image: "/images/bp-circle.jpg",
    alt: "Round white ball pit with a double slide and pastel balloons",
  },
  {
    title: "Bounce houses",
    from: "$250",
    fits: "Toddler, large, slide and bubble houses",
    href: "/bounce-house",
    image: "/images/bh-white-large.jpg",
    alt: "White bounce house decorated with blue and white balloons",
  },
];

/**
 * Real Google reviews only, copied with the reviewer's first name and last
 * initial. Never invent quotes. While empty, the home page shows marked
 * placeholders in development and hides the cards in production.
 */
// Excerpts from the Google Business Profile (RATING.href), chosen with the owner, Dec 2026.
export const REVIEWS: { quote: string; name: string }[] = [
  {
    quote:
      "We rented the small soft play set for my daughter’s first birthday party. It was the highlight of the party for the kids. Perfect size, clean, and safe.",
    name: "Kaitlyn M.",
  },
  {
    quote:
      "Everything was clean and beautiful. It was a snow storm and the roads were covered and they still showed up on time and did an amazing job.",
    name: "Nia H.",
  },
  {
    quote:
      "Called them last minute and they did not disappoint. I was even able to customize the decor. Surpassed my expectations! Highly recommend!",
    name: "Crystal B.",
  },
];
export const REVIEW_SLOTS = 3;

export const STEPS = [
  {
    title: "Pick a set and your date",
    text: "Send the booking form or call us. We usually reply within 24 hours, Monday to Thursday.",
  },
  {
    title: "We deliver and set up",
    text: "Setup takes about 40 minutes, up to 2 hours for extra-large sets.",
  },
  {
    title: "Kids play, we pack up",
    text: "Up to 4 hours of play is included. Extra hours are $100 each.",
  },
];

export const WHY = [
  { title: "Fully insured", text: "We can send your venue a certificate of liability insurance." },
  { title: "Anti-microbial balls", text: "Every ball pit and soft play set uses anti-microbial plastic balls." },
  { title: "Over 1,000 parties", text: "Five years of kids' parties across New York and New Jersey." },
  { title: "Fits your room", text: "Tell us your space and colors, and we adjust the set to fit." },
];

export const GALLERY = [
  { src: "/images/hero.jpg", alt: "Pink soft play set by a window overlooking Manhattan" },
  { src: "/images/sp-deluxe-white.jpg", alt: "White deluxe soft play set with a castle bounce house and balloons in a garden" },
  { src: "/images/sp-deluxe-pink.jpg", alt: "Pink deluxe soft play set in a hotel ballroom" },
  { src: "/images/bp-double-slide.jpg", alt: "White ball pit with a double slide" },
  { src: "/images/home-g1.jpg", alt: "White soft play set with a castle bounce house on a lawn" },
  { src: "/images/sp-medium-brown.jpg", alt: "Cream soft play set with cow hoppers in an event hall" },
  { src: "/images/pkg-ball-pits.jpg", alt: "Pink ball pit with a white slide in a backyard" },
  { src: "/images/sp-medium-black-white.jpg", alt: "Black and white soft play set with a round ball pit" },
];

export const AREA_LIST = {
  nyc: AREAS.nyc.split(", "),
  nj: AREAS.nj.split(", "),
};

export const FAQ = [
  {
    q: "How much does it cost?",
    a: "Soft play starts at $449, ball pits at $349 and bounce houses at $250. Every rental includes up to 4 hours, setup and pack-up. A delivery fee depends on distance.",
  },
  {
    q: "How much space do I need?",
    a: "Small sets need about 8×8 ft, medium sets 12×12 ft and deluxe sets 16×16 ft of flat floor. Tell us your room size and we'll fit the set to it.",
  },
  {
    q: "Where do you deliver?",
    a: "All five boroughs, Long Island, Westchester and Rockland, and 12 counties in North and Central New Jersey, from our locations in Manhattan and Secaucus.",
  },
  {
    q: "What ages are the sets for?",
    a: "Soft play sets are for kids 5 and under. Toddler bounce houses are for ages 1 to 4; large, slide and bubble houses for ages 3 to 8.",
  },
];
