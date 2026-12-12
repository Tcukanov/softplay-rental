"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";
import { bookHref, serviceForPath } from "@/lib/booking";

/** Fixed Call / Check availability bar, shown on phones only (see globals.css). */
export default function CallBar() {
  const pathname = usePathname();
  return (
    <div className="call-bar">
      <a href={SITE.phoneHref} className="btn btn-secondary">
        <PhoneIcon size={18} /> Call
      </a>
      <Link href={bookHref(serviceForPath(pathname))} className="btn">Check availability</Link>
    </div>
  );
}
