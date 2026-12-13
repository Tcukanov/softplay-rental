import Image from "next/image";
import Link from "next/link";
import { AREAS, PARTNERS, SITE } from "@/lib/site";
import BookLink from "@/components/BookLink";

const RENTALS = [
  { href: "/soft-play", label: "Soft play" },
  { href: "/ball-pits", label: "Ball pits" },
  { href: "/bounce-house", label: "Bounce houses" },
  { href: "/white-bounce-house-rental", label: "White bounce houses" },
  { href: "/rent-ball-pit-balls", label: "Ball pit balls" },
];

const MORE = [
  { href: "/packages", label: "All packages" },
  { href: "/space-calculator", label: "Space calculator" },
  { href: "/faq", label: "FAQ" },
  { href: "/gallery", label: "Gallery" },
  { href: "/waiver", label: "Waiver" },
  { href: "/contact-us", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/images/logo.png" alt="Soft Play Rental" width={72} height={72} />
            <p>Soft play, ball pit and bounce house rentals for kids&apos; parties in New York and New Jersey.</p>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a href={SITE.instagram} target="_blank" rel="noopener">Instagram {SITE.instagramHandle}</a></li>
              <li><a href={SITE.facebook} target="_blank" rel="noopener">Facebook</a></li>
            </ul>
          </div>
          <div>
            <h2>Rentals</h2>
            <ul>
              {RENTALS.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2>More</h2>
            <ul>
              {MORE.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
              <li><BookLink>Book now</BookLink></li>
            </ul>
          </div>
        </div>
        <div className="footer-areas">
          <p><strong>NYC:</strong> {AREAS.nyc}</p>
          <p><strong>NJ:</strong> {AREAS.nj}</p>
          <p>
            <strong>Partner sites:</strong>{" "}
            {PARTNERS.map((p, i) => (
              <span key={p.href}>
                {i > 0 && " · "}
                <a href={p.href} target="_blank" rel="noopener">{p.label}</a>
              </span>
            ))}
          </p>
        </div>
        <p className="copyright">© 2026 {SITE.name} · {SITE.legalName}</p>
      </div>
    </footer>
  );
}
