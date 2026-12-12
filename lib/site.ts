export const SITE = {
  url: "https://softplay-rental.com",
  name: "NYC & NJ Soft Play Rental",
  legalName: "NYC KIDS PARTY ENTERTAINMENT INC",
  phoneDisplay: "(929) 290-9469",
  phoneHref: "tel:+19292909469",
  email: "info@softplay-rental.com",
  instagram: "https://www.instagram.com/softplayrentalnyc",
  instagramHandle: "@softplayrentalnyc",
  facebook: "https://www.facebook.com/kidspartyentertainment.nyc",
  promo: "December promotion: free custom decal with medium and large sets",
  ga4: "G-LBFEJFGTBK",
  googleAds: "AW-16485477463",
  /** Second Google Ads tag, loaded on the GoDaddy home page via an embed */
  googleAds2: "AW-11404130219",
  honeybookPid: "66ecfa7460fe58002c3ab66d",
};

export const NAV = [
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact-us", label: "Contact" },
];

export const AREAS = {
  nyc: "Manhattan, Brooklyn, The Bronx, Queens, Staten Island, Long Island, Westchester, Rockland",
  nj: "Sussex, Passaic, Bergen, Hudson, Morris, Essex, Union, Warren, Hunterdon, Middlesex, Mercer, Monmouth",
};

export const PARTNERS = [
  { label: "softplaynyc.com", href: "https://softplaynyc.com" },
  { label: "ballpitrental.com", href: "https://ballpitrental.com" },
  { label: "minigolf-rental.com", href: "https://minigolf-rental.com" },
  { label: "ledscreen-rental.com", href: "https://ledscreen-rental.com" },
];

export const FOOTER_LINKS = [
  { href: "/waiver", label: "Waiver" },
  { href: "/rent-ball-pit-balls", label: "Rent Ball Pit Balls" },
  { href: "/white-bounce-house-rental", label: "White Bounce House Rental" },
];

/** Pages added after the move from GoDaddy. */
export const NEW_ROUTES = ["/space-calculator"];

/** Every public URL of the old GoDaddy site — keep these exactly. */
export const ROUTES = [
  "/",
  "/packages",
  "/soft-play",
  "/ball-pits",
  "/bounce-house",
  "/white-bounce-house-rental",
  "/rent-ball-pit-balls",
  "/faq",
  "/gallery",
  "/contact-us",
  "/book-now",
  "/waiver",
  "/thank-you",
];
