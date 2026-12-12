"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { MenuIcon, PhoneIcon } from "@/components/icons";
import { bookHref, serviceForPath } from "@/lib/booking";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = (href: string) => (pathname === href ? "page" : undefined);
  const book = bookHref(serviceForPath(pathname));

  return (
    <>
      <p className="promo">{SITE.promo}</p>
      <header className="site-header">
        <div className="container header-row">
          <Link href="/" className="logo" aria-label="Soft Play Rental, home">
            <Image src="/images/logo.png" alt="" width={60} height={60} priority />
          </Link>
          <nav className="main-nav" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={current(n.href)}>{n.label}</Link>
            ))}
          </nav>
          <div className="header-actions">
            <a href={SITE.phoneHref} className="header-phone">
              <PhoneIcon size={18} /> {SITE.phoneDisplay}
            </a>
            <Link href={book} className="btn">Check availability</Link>
          </div>
          <a href={SITE.phoneHref} className="icon-btn" aria-label={`Call ${SITE.phoneDisplay}`}>
            <PhoneIcon />
          </a>
          <div className="mobile-menu">
            <button
              type="button"
              className="icon-btn"
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <MenuIcon />
            </button>
            {open && (
              <nav id="mobile-menu" className="menu-panel" aria-label="Mobile">
                {NAV.map((n) => (
                  <Link key={n.href} href={n.href} aria-current={current(n.href)} onClick={() => setOpen(false)}>
                    {n.label}
                  </Link>
                ))}
                <Link href={book} aria-current={current("/book-now")} onClick={() => setOpen(false)}>Book now</Link>
              </nav>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
