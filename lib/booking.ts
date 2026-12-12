import { BALL_PITS, BOUNCE_HOUSES, SOFT_PLAY } from "@/lib/packages";
import { PLAN_LABELS } from "@/lib/space";

/**
 * "Check availability" links carry the service (and the package, when the
 * button sits on a package card) to /book-now, which preselects them in the
 * HoneyBook booking form. The query string also shows up in GA4 page views.
 */
export type Service = "soft-play" | "ball-pit" | "bounce-house";

/** Must match the option text of "What service you looking for?" in HoneyBook. */
export const SERVICE_OPTION: Record<Service, string> = {
  "soft-play": "Soft Play",
  "ball-pit": "Ball pit",
  "bounce-house": "Bounce House",
};

const PACKAGE_NAMES = new Set([...[...SOFT_PLAY, ...BALL_PITS, ...BOUNCE_HOUSES].map((p) => p.name), ...PLAN_LABELS]);

export function serviceForPath(path: string | null): Service | undefined {
  if (!path) return undefined;
  if (path.startsWith("/soft-play")) return "soft-play";
  if (path.startsWith("/ball-pits")) return "ball-pit";
  if (path.startsWith("/bounce-house") || path.startsWith("/white-bounce-house-rental")) return "bounce-house";
  return undefined;
}

export function bookHref(service?: Service, pkg?: string): string {
  const q = new URLSearchParams();
  if (service) q.set("service", service);
  if (pkg) q.set("package", pkg);
  const s = q.toString();
  return s ? `/book-now?${s}` : "/book-now";
}

const AD_TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "msclkid"];

/**
 * Tags for the HoneyBook frame's address, which HoneyBook stores with the
 * inquiry. Ad tags already on the page are kept; a package button adds
 * utm_campaign = service and utm_content = package.
 */
export function formTags(search: string, b: { service?: Service; pkg?: string }): [string, string][] {
  const page = new URLSearchParams(search);
  const out = new Map<string, string>();
  for (const k of AD_TAGS) {
    const v = page.get(k);
    if (v) out.set(k, v.slice(0, 200));
  }
  if (b.service) {
    if (!out.has("utm_source")) {
      out.set("utm_source", "website");
      out.set("utm_medium", "book-button");
    }
    if (!out.has("utm_campaign")) out.set("utm_campaign", b.service);
    if (b.pkg && !out.has("utm_content")) out.set("utm_content", b.pkg);
  }
  return [...out];
}

/** Reads ?service=&package= and keeps only values the site itself links with. */
export function readBooking(search: string): { service?: Service; pkg?: string } {
  const q = new URLSearchParams(search);
  const s = q.get("service");
  const service = s && s in SERVICE_OPTION ? (s as Service) : undefined;
  const p = q.get("package");
  const pkg = p && PACKAGE_NAMES.has(p) ? p : undefined;
  return { service, pkg };
}
