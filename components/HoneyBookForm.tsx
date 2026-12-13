"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { SITE } from "@/lib/site";
import { SERVICE_OPTION, formTags, readBooking } from "@/lib/booking";

const noop = () => () => {};

/**
 * The same HoneyBook placement the GoDaddy site used, loaded in its own iframe
 * (public/honeybook-frame.html) so it loads fresh on every page visit,
 * including client-side navigation.
 * placement 1 = booking form (/book-now), placement 2 = contact form.
 *
 * With `prefill`, the package (or service) from ?service=&package=
 * (lib/booking) goes to the frame as ?pkg= / ?svc=, which puts it in the
 * form's "Event Details" (or "Package") question and answers the service
 * question if the form has one, hiding them from the visitor (see the
 * frame's comment).
 * They also go as utm_* tags, which HoneyBook keeps but doesn't show.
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
  if (prefill) {
    if (booking.pkg) q.set("pkg", booking.pkg);
    if (booking.service) q.set("svc", SERVICE_OPTION[booking.service]);
    formTags(search, booking).forEach(([k, v]) => q.set(k, v));
  }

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
