import Link from "next/link";
import { SITE } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";

/** Fixed Call / Check availability bar, shown on phones only (see globals.css). */
export default function CallBar() {
  return (
    <div className="call-bar">
      <a href={SITE.phoneHref} className="btn btn-secondary">
        <PhoneIcon size={18} /> Call
      </a>
      <Link href="/book-now" className="btn">Check availability</Link>
    </div>
  );
}
