"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { bookHref, serviceForPath } from "@/lib/booking";

/** Link to /book-now that carries the current page's service, like the header's button. */
export default function BookLink({ children, className }: { children: ReactNode; className?: string }) {
  const pathname = usePathname();
  return <Link href={bookHref(serviceForPath(pathname))} className={className}>{children}</Link>;
}
