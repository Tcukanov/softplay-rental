import Link from "next/link";
import { AREAS, FOOTER_LINKS, PARTNERS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h4>Contacts</h4>
          <p>
            Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            Phone: <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            <br />
            IG: <a href={SITE.instagram} target="_blank" rel="noopener">{SITE.instagramHandle}</a>
          </p>
        </div>
        <div>
          <h4>Areas We Serve:</h4>
          <p>
            <strong>NYC :</strong> {AREAS.nyc}
          </p>
          <p>
            <strong>NJ :</strong> {AREAS.nj}
          </p>
        </div>
        <div>
          <h4>PARTNERS:</h4>
          <ul>
            {PARTNERS.map((p) => (
              <li key={p.href}>
                <a href={p.href} target="_blank" rel="noopener">{p.label}</a>
              </li>
            ))}
          </ul>
          <ul className="footer-links">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="copyright">softplayrental© 2026 {SITE.name}</p>
    </footer>
  );
}
