"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { SITE } from "@/lib/site";
import { formTags, readBooking } from "@/lib/booking";

const noop = () => () => {};

/**
 * The same HoneyBook placement the GoDaddy site used, loaded in its own iframe
 * (public/honeybook-frame.html) so it loads fresh on every page visit,
 * including client-side navigation.
 * placement 1 = booking form (/book-now), placement 2 = contact form.
 *
 * HoneyBook starts every answer blank, so the form itself can't be prefilled.
 * Instead, with `prefill`, the service and package from ?service=&package=
 * (lib/booking) are passed to HoneyBook as utm_* tags on the frame's address,
 * which HoneyBook stores with the inquiry. Visitors don't see them.
 */
export default function HoneyBookForm({ placement, prefill = false }: { placement: 1 | 2; prefill?: boolean }) {
  const id = useId();
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(900);
  // null on the server and while hydrating, so the frame loads once, with its tags.
  const search = useSyncExternalStore(noop, () => window.location.search, () => null);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== ref.current?.contentWindow) return;
      const h = (e.data as { hbHeight?: number })?.hbHeight;
      if (typeof h === "number" && h > 0) setHeight(Math.ceil(h) + 20);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  if (search === null) return <div style={{ height }} />;

  const booking = prefill ? readBooking(search) : {};
  const q = new URLSearchParams({ pid: SITE.honeybookPid, placement: String(placement) });
  if (prefill) formTags(search, booking).forEach(([k, v]) => q.set(k, v));

  return (
    <iframe
      ref={ref}
      key={id}
      title={placement === 1 ? "Booking form" : "Contact form"}
      className="honeybook"
      src={`/honeybook-frame.html?${q}`}
      style={{ width: "100%", height, border: 0 }}
    />
  );
}
