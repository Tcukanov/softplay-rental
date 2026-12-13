export type Pkg = {
  name: string;
  price: string;
  image?: string;
  lines: string[];
};

const SMALL = "For small Parties (up to 6 kids)";
const MEDIUM = "For Parties (up to 15 kids)";
const DELUXE = "For Parties (up to 25 kids)";
const DELIVERY = "*Delivery fee may apply";

export const SOFT_PLAY: (Pkg & { subtitle: string })[] = [
  {
    name: "Soft Play Pink Toddler Set",
    price: "$449.00",
    subtitle: SMALL,
    image: "/images/sp-pink-toddler.jpg",
    lines: ["8x8", "Pink ball pit (4x4 ft)", "500 Ball pit balls", "Off white/Pink foam mats", "White/Pink fence", "Climb, or tunnel", "2 bouncy hoppers", "Pink/white banana", "Soft foam blocks", "4 Hours of Rental"],
  },
  {
    name: "Soft Play Blue/Green Small Set",
    price: "$449.00",
    subtitle: SMALL,
    image: "/images/sp-blue-green-small.jpg",
    lines: ["8x8", "White ball pit (5x5)", "900 White Anti-bacterial balls", "Off white foam/Blue mats", "White fence", "Climb, or tunnel", "2 bouncy hoppers", "Soft foam blocks", "Slide", "4 Hours of Rental"],
  },
  {
    name: "Soft Play White/Grey Toddler Set",
    price: "$449.00",
    subtitle: SMALL,
    image: "/images/sp-white-grey-toddler.jpg",
    lines: ["8x8", "White ball pit (4x4 ft)", "500 White Anti-bacterial balls", "Off white foam mats", "White fence", "Cimber", "2 bounce hoppers", "Soft foam blocks", "Grey Banana", "4 Hours of Rental"],
  },
  {
    name: "Soft Play Pastel Toddler Set",
    price: "$449.00",
    subtitle: SMALL,
    image: "/images/sp-pastel-toddler.jpg",
    lines: ["8x8", "White ball pit (4x4 ft)", "500 Ball pit balls", "Foam mats", "White fence", "Cimber", "2 bounce hoppers", "Soft foam blocks", "Car (optional)", "4 Hours of Rental"],
  },
  {
    name: "Soft Play White Toddler Set",
    price: "$449.00",
    subtitle: SMALL,
    image: "/images/sp-white-toddler.jpg",
    lines: ["8x8", "White ball pit (4x4)", "500 White or Color", "Off white foam mats", "White fence", "Tunnel", "2 bouncy hoppers", "White Banana", "Soft house", "4 Hours of Rental"],
  },
  {
    name: "Soft Play White Yellow Set",
    price: "$449.00",
    subtitle: SMALL,
    image: "/images/sp-white-yellow.jpg",
    lines: ["8x8", "White ball pit (5x5)", "700 White or Color", "Off white/yellow foam mats", "White fence", "Tunnel or Climber", "2 bouncy hoppers", "Yellow Banana", "4 Hours of Rental"],
  },
  {
    name: "Soft Play Medium Brown Set",
    price: "$599.99",
    subtitle: MEDIUM,
    image: "/images/sp-medium-brown.jpg",
    lines: ["12x12 or 14x11", "White Ball pit (5x5)", "900 White Anti-bacterial balls", "Off White/Brown foam mats", "White fence", "Climb, tunnel. & slide combo", "2 hoppers", "2 cars", "Soft foam blocks", "Wooden white slide", "Up to 4 hours of fun"],
  },
  {
    name: "Soft Play Pink Medium Set",
    price: "$599.99",
    subtitle: MEDIUM,
    image: "/images/sp-pink-medium.jpg",
    lines: ["12x12 or 14x11", "White ball pit (5x5)", "1500 White Anti-bacterial balls", "Off White/pink foam mats", "White fence", "Pink fence (optional)", "Climb, tunnel. or slide balance", "3 hoppers", "Soft foam blocks", "Wooden white slide", "Up to 4 hours of fun", "Foam toy mushroom"],
  },
  {
    name: "Soft Play Medium Blue Set",
    price: "$599.99",
    subtitle: MEDIUM,
    image: "/images/sp-medium-blue.jpg",
    lines: ["12x12 or 14x11", "White ball pit (5x5)", "1500 White Anti-bacterial balls", "Off White foam mats", "White fence", "Climb, tunnel. or slide balance", "2 hoppers", "Slide", "Soft foam blocks", "Wooden white slide", "Up to 4 hours of fun", "Bounce house not include"],
  },
  {
    name: "Soft Play Medium Set Safari",
    price: "$599.99",
    subtitle: MEDIUM,
    image: "/images/sp-medium-safari.jpg",
    lines: ["12x12 or 14x11", "White ball pit (5x5)", "1500 Ball pit balls", "Mats", "White fence", "Climb, tunnel. or slide balance", "2 hoppers", "Slide with Step", "Soft foam blocks", "Banana", "Wooden white slide", "Up to 4 hours of fun"],
  },
  {
    name: "Soft Play Medium White Set",
    price: "$599.99",
    subtitle: MEDIUM,
    image: "/images/sp-medium-white.jpg",
    lines: ["12x12 or 14x11", "White ball pit (5x5)", "1500 White Anti-bacterial balls", "Off White foam mats", "White fence", "Climber", "Tunnel", "2 hoppers", "Soft foam blocks", "Banana", "Slide", "Wooden white slide", "Up to 4 hours of fun", "Bounce House not included"],
  },
  {
    name: "Soft Play Medium Black/White Set",
    price: "$599.99",
    subtitle: MEDIUM,
    image: "/images/sp-medium-black-white-2.jpg",
    lines: ["12x12 or 14x11", "White ball pit (5x5)", "1500 White Anti-bacterial balls", "Off White foam mats", "White fence", "Climb, tunnel. or slide balance", "2 hoppers", "Car", "Slide", "Soft foam blocks", "Wooden white slide", "Up to 4 hours of fun", "Bounce House not included"],
  },
  {
    name: "Soft Play Medium Pastel Set",
    price: "$650.00",
    subtitle: MEDIUM,
    image: "/images/sp-medium-pastel.jpg",
    lines: ["12x12 or 14x11", "Pastel ball pit (5x5ft)", "1500 White Anti-bacterial balls", "Off White foam mats", "White fence", "Pyramid climber", "2 hoppers", "Banana", "Soft foam blocks", "Wooden white slide", "Up to 4 hours of fun", "Bounce House not included"],
  },
  {
    name: "Soft Play Deluxe Premium White Set",
    price: "$1000",
    subtitle: DELUXE,
    image: "/images/sp-deluxe-white.jpg",
    lines: ["16x16", "White ball pit (5x5ft)", "1500 White Anti-bacterial balls", "White foam mats", "White fence", "Big Climb or slide balance", "2 hoppers", "2 cars", "Soft foam blocks", "Wooden white slide", "Up to 4 hours of fun", "Foam toy mushroom", "Bounce House (optional)"],
  },
  {
    name: "Soft Play Deluxe Premium Pink Set",
    price: "$1000",
    subtitle: DELUXE,
    image: "/images/sp-deluxe-pink.jpg",
    lines: ["16x16", "Pink Flower ball pit (7x7ft)", "2500 White Anti-bacterial balls", "White foam mats", "White-pink fence", "Big Climb or slide balance", "3 hoppers", "Wooden white slide", "Rainbow climber", "six set flower", "Up to 4 hours of fun", "Bounce House (optional)"],
  },
  {
    name: "Soft Play Deluxe Premium Black and White Set",
    price: "$1000",
    subtitle: DELUXE,
    image: "/images/sp-deluxe-black-white.jpg",
    lines: ["16x16", "White ball pit (5x5ft)", "Black/White Anti-bacterial balls", "White foam/Black mats", "White fence", "Pyramid climber", "3 hoppers", "Wooden white slide", "Ring climber", "White car", "White Banana", "Up to 4 hours of fun", "Bounce House (optional)"],
  },
];

export const SOFT_PLAY_NOTE = DELIVERY;

export const BALL_PITS: (Pkg & { intro?: string })[] = [
  {
    name: "5'x5' White Ball Pit",
    price: "$349 (delivery fee may apply)",
    image: "/images/bp-5x5.jpg",
    intro: "Includes:",
    lines: ["1 ~5x5ft and 19 inches deep White Ball Pit", "1,500 balls (base colors: white, translucent, and pearl) / Add up to 4 accent colors of your choice", "1 Large plastic slide", "Foam mats required when setting up on pavement"],
  },
  {
    name: "8'x8' White/Beige Ball Pit",
    price: "$499 (delivery fee may apply)",
    image: "/images/bp-8x8-beige.jpg",
    intro: "Includes:",
    lines: ["1 ~8x8ft and 19 inches deep White Ball Pit", "2,500 balls (base colors: white, translucent) / Add up to 4 accent colors of your choice", "1 Wooden white slide", "Foam mats required when setting up on pavement"],
  },
  {
    name: "8'x8' White Ball Pit with Base and Long Slide",
    price: "$699 (delivery fee may apply)",
    image: "/images/bp-8x8-slide.jpg",
    intro: "Includes:",
    lines: ["Square Ball Pit filled with", "over 2,500 White + Clear Balls", "Soft Foam Mats", "Shallow which makes it easy for the smallest guests to climb out of, but still fun for all Ages!"],
  },
  {
    name: "5'x10' White Ball Pit with Base and Long Slide",
    price: "$699 (delivery fee may apply)",
    image: "/images/bp-5x10.jpg",
    intro: "Includes:",
    lines: ["Square Ball Pit filled with", "over 2,000 Ball pit balls", "Soft Foam Mats (optionally)", "Shallow which makes it easy for the smallest guests to climb out of, but still fun for all Ages!"],
  },
  {
    name: "Flower Ball Pit with Base and Long Slide 7'x7'",
    price: "$699 (delivery fee may apply)",
    image: "/images/bp-flower.jpg",
    lines: ["Flower Ball Pit filled with", "over 2,500 White + Pink Balls", "Soft Foam Mats (Optionally)", "Shallow which makes it easy for the smallest guests to climb out of, but still fun for all Ages!", "Up to 5 hours of rental"],
  },
  {
    name: "Circle Ball Pit 10x10",
    price: "$599 (delivery fee may apply)",
    image: "/images/bp-circle.jpg",
    lines: ["Circle Ball Pit filled with", "over 3,500 Balls", "Soft Foam Mats (Optionally)", "Up to 4 hours of rental", "Shallow which makes it easy for the smallest guests to climb out of, but still fun for all Ages!"],
  },
  {
    name: "Double Slide with Ball Pit",
    price: "$899 (delivery fee may apply)",
    image: "/images/bp-double-slide.jpg",
    lines: ["Circle Ball Pit filled with", "over 3,500 White + Pink Balls", "Soft Foam Mats (Optionally)", "Shallow which makes it easy for the smallest guests to climb out of, but still fun for all Ages!", "Up to 4 hours of rental"],
  },
];

export type BounceHouse = {
  name: string;
  prices: string[];
  image: string;
  lines: string[];
};

const BH_INCLUDES =
  "Includes: Up to 4 hours rental, 1 Blower, 1 Tarp, 1 extension cord (if needed), and 1 rules sign";

export const BOUNCE_HOUSES: BounceHouse[] = [
  {
    name: "Pink/White Toddler Bounce House",
    prices: ["$250.00 (Delivery fee may apply)", "$99.00 (Add on to any soft play area)", "A travel fee will apply"],
    image: "/images/bh-pink-white-toddler.jpg",
    lines: ["9 x 9 x 9.5 ft White Toddler Bounce House", BH_INCLUDES, "Max weight 150 lbs or 4-5 toddlers at a time", "Recommended for ages 1-4 years old", "Toddlers must be supervised by an adult at all times"],
  },
  {
    name: "White Toddler Bounce House",
    prices: ["$250.00 (Delivery fee may apply)", "$99.00 (Add on to any soft play area)", "A travel fee will apply"],
    image: "/images/bh-white-toddler.jpg",
    lines: ["9 x 9 x 9.5 ft White Toddler Bounce House", BH_INCLUDES, "Max weight 150 lbs or 4-5 toddlers at a time", "Recommended for ages 1-4 years old", "Toddlers must be supervised by an adult at all times"],
  },
  {
    name: "White Large Bounce House",
    prices: ["$350.00", "$250.00 (Add on to any soft play area)", "A travel fee will apply"],
    image: "/images/bh-white-large.jpg",
    lines: ["13 x 13 x 10 ft White Large Bounce House", BH_INCLUDES, "Max weight 200 lbs or 4-5 children at a time", "Recommended for ages 3-8 years old", "Children must be supervised by an adult at all times"],
  },
  {
    name: "White Huge Bounce House With Slide",
    prices: ["$500.00", "$400.00 (Add on to any soft play area)", "A travel fee will apply"],
    image: "/images/bh-white-huge.jpg",
    lines: ["13 x 13 x 13 ft White Bounce House with Slide", BH_INCLUDES, "Max weight 350 lbs or 7-9 children at a time", "Recommended for ages 3-8 years old", "Children must be supervised by an adult at all times"],
  },
  {
    name: "Bubble House",
    prices: ["Price $350.00"],
    image: "/images/bh-bubble.jpg",
    lines: ["10ft", BH_INCLUDES, "Recommended for ages 3-8 years old", "Children must be supervised by an adult at all times"],
  },
];
