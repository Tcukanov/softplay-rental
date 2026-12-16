import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import {
  AREA_LIST, FAQ, GALLERY, HERO, PRICES, RATING, REVIEW_SLOTS, REVIEWS, STEPS, WHY,
} from "@/lib/home";
import { ArrowIcon, CheckIcon, InstagramIcon, PhoneIcon, PinIcon, Stars } from "@/components/icons";
import s from "./home.module.css";

export const metadata: Metadata = {
  title: { absolute: "Soft Play & Ball Pit Rental NYC & NJ | Packages From $349" },
  description:
    "Soft play, ball pit & bounce house rentals for kids' parties in NYC & NJ. 5.0★ on Google. Ball pits from $349, soft play from $449. We deliver & set up.",
  alternates: { canonical: "/" },
};

// Marked review placeholders show only while developing; the live site never shows them.
const SHOW_PLACEHOLDERS = process.env.NODE_ENV !== "production";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className={s.hero}>
        <div className={`container ${s.heroGrid}`}>
          <div>
            <p className="eyebrow">Kids&apos; party rentals · NYC &amp; NJ</p>
            <h1 className={s.h1}>{HERO.title}</h1>
            <p className={s.lead}>{HERO.lead}</p>
            <div className={s.actions}>
              <Link href="/soft-play" className="btn">Check sets</Link>
              <a href={SITE.phoneHref} className="btn btn-secondary">
                <PhoneIcon size={18} /> Call {SITE.phoneDisplay}
              </a>
            </div>
            <p className={s.rating}>
              <Stars className={s.stars} />
              <span><strong>{RATING.score}</strong> on Google reviews</span>
            </p>
          </div>
          <div className={s.heroMedia}>
            <div className={s.heroImg}>
              <Image src="/images/hero.jpg" alt="Pink soft play set by a window overlooking Manhattan" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className={s.heroNote}>
              <strong>Delivered &amp; set up</strong>
              <span>in about 40 minutes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Prices */}
      <section className={s.section}>
        <div className="container">
          <div className={s.sectionHead}>
            <div>
              <p className="eyebrow">Packages</p>
              <h2 className={s.h2}>Pick your setup</h2>
            </div>
            <Link href="/packages" className="quiet">See all packages <ArrowIcon /></Link>
          </div>
          <div className={s.priceGrid}>
            {PRICES.map((p) => (
              <Link key={p.href} href={p.href} className={s.priceCard}>
                <div className={s.priceImg}>
                  <Image src={p.image} alt={p.alt} fill sizes="(max-width: 760px) 120px, 33vw" />
                </div>
                <h3 className={s.h3}>{p.title}</h3>
                <p className={s.from}>from <strong>{p.from}</strong></p>
                <p className={s.fits}>{p.fits}</p>
                <span className={s.more}>View sets <ArrowIcon /></span>
              </Link>
            ))}
          </div>
          <p className={s.fitLink}>
            Not sure what fits your room? <Link href="/space-calculator" className="quiet">Try the space calculator <ArrowIcon /></Link>
          </p>
        </div>
      </section>

      {/* Reviews */}
      <section className={`${s.section} ${s.blush}`}>
        <div className="container">
          <div className={s.sectionHead}>
            <div>
              <p className="eyebrow">Reviews</p>
              <h2 className={s.h2}>{RATING.score} stars from {RATING.count} Google reviews</h2>
            </div>
          </div>
          {REVIEWS.length > 0 ? (
            <div className={s.reviewGrid}>
              {REVIEWS.map((r) => (
                <figure key={r.name} className={s.review}>
                  <Stars className={s.stars} />
                  <blockquote>{r.quote}</blockquote>
                  <figcaption>{r.name} · Google review</figcaption>
                </figure>
              ))}
            </div>
          ) : SHOW_PLACEHOLDERS ? (
            <div className={s.reviewGrid}>
              {Array.from({ length: REVIEW_SLOTS }, (_, i) => (
                <figure key={i} className={`${s.review} ${s.placeholder}`}>
                  <span className={s.tag}>Placeholder</span>
                  <Stars className={s.stars} />
                  <blockquote>A real Google review goes here, 2 to 3 sentences.</blockquote>
                  <figcaption>First name, last initial · Google review</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* How it works */}
      <section className={s.section}>
        <div className="container">
          <p className="eyebrow">How it works</p>
          <h2 className={s.h2}>Three steps, no heavy lifting</h2>
          <ol className={s.steps}>
            {STEPS.map((st, i) => (
              <li key={st.title}>
                <span className={s.stepNum}>{i + 1}</span>
                <h3 className={s.h3}>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why us */}
      <section className={`${s.section} ${s.mist}`}>
        <div className={`container ${s.whyGrid}`}>
          <div className={s.whyImg}>
            <Image src="/images/sp-deluxe-pink.jpg" alt="Pink deluxe soft play set in a hotel ballroom" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div>
            <p className="eyebrow">Why parents book us</p>
            <h2 className={s.h2}>Clean, safe and set up for you</h2>
            <ul className={s.checks}>
              {WHY.map((w) => (
                <li key={w.title}>
                  <span className={s.checkIcon}><CheckIcon size={18} /></span>
                  <div>
                    <strong>{w.title}</strong>
                    <p>{w.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/book-now" className="btn">Check availability</Link>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={s.section}>
        <div className="container">
          <div className={s.sectionHead}>
            <div>
              <p className="eyebrow">Gallery</p>
              <h2 className={s.h2}>Recent parties</h2>
            </div>
            <a href={SITE.instagram} className="quiet" target="_blank" rel="noopener">More on Instagram {SITE.instagramHandle} <ArrowIcon /></a>
          </div>
          <div className={s.gallery}>
            {GALLERY.slice(0, 7).map((g, i) => (
              <a
                key={g.src}
                href={SITE.instagram}
                target="_blank"
                rel="noopener"
                className={`${s.galleryItem} ${i === 0 ? s.galleryBig : ""}`}
              >
                <Image src={g.src} alt={g.alt} fill sizes={i === 0 ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 50vw, 25vw"} />
                <span className={s.galleryOverlay}>
                  <InstagramIcon size={i === 0 ? 40 : 30} />
                  <span>View on Instagram</span>
                </span>
                <span className={s.galleryBadge} aria-hidden="true"><InstagramIcon size={16} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + areas */}
      <section className={`${s.section} ${s.tightTop}`}>
        <div className={`container ${s.faqGrid}`}>
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className={s.h2}>What parents ask first</h2>
            <div className={`faq ${s.faq}`}>
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <Link href="/faq" className="quiet">All questions <ArrowIcon /></Link>
          </div>
          <aside className={s.areas}>
            <h3 className={s.h3}><PinIcon /> Areas we serve</h3>
            <p className={s.areaLabel}>New York</p>
            <p>{AREA_LIST.nyc.join(" · ")}</p>
            <p className={s.areaLabel}>New Jersey counties</p>
            <p>{AREA_LIST.nj.join(" · ")}</p>
          </aside>
        </div>
      </section>

      {/* Closing */}
      <section className={`${s.section} ${s.tightTop}`}>
        <div className="container">
          <div className={s.cta}>
            <h2 className={s.h2}>Planning a party? Check your date.</h2>
            <p>Tell us the date, the address and how many kids. We&apos;ll confirm the set and the delivery fee.</p>
            <div className={s.actions}>
              <Link href="/book-now" className="btn btn-light">Check availability</Link>
              <a href={SITE.phoneHref} className="btn btn-ghost"><PhoneIcon size={18} /> {SITE.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>
      <meta name="business-profile-verification" content="6Q0MedNFk2__LdcfWG8ftoXIb10HtvTeinNOBRTOqa8">
    </>
  );
}
