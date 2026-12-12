import type { Service } from "@/lib/booking";

/**
 * Sizes for the space calculator (/space-calculator), in feet.
 * Soft play and ball pit sizes and prices come from lib/packages.ts.
 * Bounce house sizes are the owner's numbers (Dec 2026): toddler 9 × 9 ft
 * and 7 ft tall; medium 10 × 10 × 10 ft or 10 × 12 × 12 ft.
 */
export type Model = { w: number; l: number; h?: number };

export type SpaceOption = {
  id: string;
  service: Service;
  name: string;
  short: string;
  size: string;
  models: Model[];
  kids?: number;
  from?: string;
  href: string;
};

export const SETS: SpaceOption[] = [
  { id: "small", service: "soft-play", name: "Small soft play set", short: "Small set", size: "8 × 8 ft", models: [{ w: 8, l: 8 }], kids: 6, from: "$449", href: "/soft-play" },
  { id: "medium", service: "soft-play", name: "Medium soft play set", short: "Medium set", size: "12 × 12 or 14 × 11 ft", models: [{ w: 12, l: 12 }, { w: 14, l: 11 }], kids: 15, from: "$599.99", href: "/soft-play" },
  { id: "deluxe", service: "soft-play", name: "Deluxe soft play set", short: "Deluxe set", size: "16 × 16 ft", models: [{ w: 16, l: 16 }], kids: 25, from: "$1,000", href: "/soft-play" },
];

export const TODDLER_BOUNCE: SpaceOption = {
  id: "toddler-bounce", service: "bounce-house", name: "Toddler bounce house", short: "Bounce house",
  size: "9 × 9 ft, 7 ft tall", models: [{ w: 9, l: 9, h: 7 }], from: "$250", href: "/bounce-house",
};

export const BOUNCE: SpaceOption[] = [
  TODDLER_BOUNCE,
  {
    id: "medium-bounce", service: "bounce-house", name: "Medium bounce house", short: "Bounce house",
    size: "10 × 10 ft, 10 ft tall, or 10 × 12 ft, 12 ft tall",
    models: [{ w: 10, l: 10, h: 10 }, { w: 10, l: 12, h: 12 }], href: "/bounce-house",
  },
];

export const BALL_PIT_SIZES: SpaceOption[] = [
  { id: "bp-5x5", service: "ball-pit", name: "5 × 5 ft ball pit", short: "Ball pit", size: "5 × 5 ft", models: [{ w: 5, l: 5 }], from: "$349", href: "/ball-pits" },
  { id: "bp-7x7", service: "ball-pit", name: "7 × 7 ft flower ball pit", short: "Ball pit", size: "7 × 7 ft", models: [{ w: 7, l: 7 }], from: "$699", href: "/ball-pits" },
  { id: "bp-8x8", service: "ball-pit", name: "8 × 8 ft ball pit", short: "Ball pit", size: "8 × 8 ft", models: [{ w: 8, l: 8 }], from: "$499", href: "/ball-pits" },
  { id: "bp-5x10", service: "ball-pit", name: "5 × 10 ft ball pit", short: "Ball pit", size: "5 × 10 ft", models: [{ w: 5, l: 10 }], from: "$699", href: "/ball-pits" },
  { id: "bp-10x10", service: "ball-pit", name: "10 × 10 ft circle ball pit", short: "Ball pit", size: "10 × 10 ft", models: [{ w: 10, l: 10 }], from: "$599", href: "/ball-pits" },
];

/** ceiling null = outdoors, no ceiling to check. */
export type Room = { length: number; width: number; ceiling: number | null };
export type Box = { x: number; y: number; w: number; l: number };

const fitsFloor = (r: Room, w: number, l: number) =>
  (w <= r.length && l <= r.width) || (l <= r.length && w <= r.width);

export type Check = { ok: true; model: Model } | { ok: false; reason: string };

export function check(o: SpaceOption, r: Room): Check {
  const floor = o.models.filter((m) => fitsFloor(r, m.w, m.l));
  if (!floor.length) return { ok: false, reason: `Needs ${o.models.map((m) => `${m.w} × ${m.l}`).join(" or ")} ft of floor` };
  const model = floor.find((m) => r.ceiling === null || m.h === undefined || m.h <= r.ceiling);
  if (!model) return { ok: false, reason: `Needs a ${Math.min(...floor.map((m) => m.h ?? 0))} ft ceiling` };
  return { ok: true, model };
}

/** Centers one item in the room, long side along the room's long side. */
function placeOne(r: Room, m: Model): Box {
  const [w, l] = m.w <= r.length && m.l <= r.width ? [m.w, m.l] : [m.l, m.w];
  return { x: (r.length - w) / 2, y: (r.width - l) / 2, w, l };
}

/** Puts two items side by side, or returns null when they don't both fit. */
function placeTwo(r: Room, a: Model, b: Model): [Box, Box] | null {
  const turns = (m: Model): [number, number][] => [[m.w, m.l], [m.l, m.w]];
  for (const [aw, al] of turns(a)) {
    for (const [bw, bl] of turns(b)) {
      if (aw + bw <= r.length && Math.max(al, bl) <= r.width) {
        const gap = (r.length - aw - bw) / 3;
        return [
          { x: gap, y: (r.width - al) / 2, w: aw, l: al },
          { x: gap * 2 + aw, y: (r.width - bl) / 2, w: bw, l: bl },
        ];
      }
      if (al + bl <= r.width && Math.max(aw, bw) <= r.length) {
        const gap = (r.width - al - bl) / 3;
        return [
          { x: (r.length - aw) / 2, y: gap, w: aw, l: al },
          { x: (r.length - bw) / 2, y: gap * 2 + al, w: bw, l: bl },
        ];
      }
    }
  }
  return null;
}

export type Plan = {
  set?: SpaceOption;
  boxes: { label: string; kind: "set" | "bounce"; box: Box }[];
  notes: string[];
  label?: string;
};

/** Label sent to HoneyBook as utm_content, so the owner sees the lead came from here. */
export const planLabel = (set: SpaceOption, bounce: boolean) =>
  `Space calculator: ${set.name}${bounce ? " + toddler bounce house" : ""}`;

export const PLAN_LABELS = SETS.flatMap((s) => [planLabel(s, false), planLabel(s, true)]);

export function plan(r: Room, kids: number, withBounce: boolean): Plan {
  const fitting = SETS.map((s) => ({ s, c: check(s, r) })).filter((x) => x.c.ok) as { s: SpaceOption; c: { ok: true; model: Model } }[];
  if (!fitting.length) {
    return { boxes: [], notes: ["None of our soft play sets fit this floor. The smallest needs 8 × 8 ft of open floor."] };
  }
  const notes: string[] = [];
  let pick = fitting.find((x) => (x.s.kids ?? 0) >= kids);
  if (!pick) {
    pick = fitting[fitting.length - 1];
    if (kids > 25 && pick.s.id === "deluxe") {
      notes.push("Our largest set is made for up to 25 kids. For a bigger group, call us and we'll plan it with you.");
    } else {
      const bigger = SETS.find((s) => (s.kids ?? 0) >= kids);
      notes.push(
        `This room fits the ${pick.s.name.toLowerCase()}, made for up to ${pick.s.kids} kids.` +
          (bigger ? ` For ${kids} kids you'd need the ${bigger.name.toLowerCase()} (${bigger.size}).` : ""),
      );
    }
  }
  const set = pick.s;
  const setBox = { label: `${set.short} ${pick.c.model.w}×${pick.c.model.l}`, kind: "set" as const };

  if (withBounce) {
    const bh = TODDLER_BOUNCE.models[0];
    if (r.ceiling !== null && (bh.h ?? 0) > r.ceiling) {
      notes.push(`The toddler bounce house is ${bh.h} ft tall, so it needs a higher ceiling.`);
    } else {
      // Try the chosen set first, then smaller sets that leave room for the bounce house.
      const order = [pick, ...fitting.filter((x) => x !== pick).reverse()];
      for (const x of order) {
        for (const m of x.s.models) {
          const two = placeTwo(r, m, bh);
          if (!two) continue;
          if (x.s !== set) notes.push(`To fit the bounce house too, we'd use the ${x.s.name.toLowerCase()} (up to ${x.s.kids} kids).`);
          return {
            set: x.s,
            boxes: [
              { label: `${x.s.short} ${m.w}×${m.l}`, kind: "set", box: two[0] },
              { label: "Bounce house 9×9", kind: "bounce", box: two[1] },
            ],
            notes,
            label: planLabel(x.s, true),
          };
        }
      }
      notes.push("There isn't room for a toddler bounce house (9 × 9 ft) next to the set.");
    }
  }
  return { set, boxes: [{ ...setBox, box: placeOne(r, pick.c.model) }], notes, label: planLabel(set, false) };
}
