"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { bookHref } from "@/lib/booking";
import { BALL_PIT_SIZES, BOUNCE, SETS, check, plan, type Box, type Room, type SpaceOption } from "@/lib/space";
import s from "./SpacePlanner.module.css";

const feet = (v: string) => {
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) && n > 0 && n <= 300 ? n : null;
};

const GROUPS: { title: string; items: SpaceOption[] }[] = [
  { title: "Soft play sets", items: SETS },
  { title: "Bounce houses", items: BOUNCE },
  { title: "Ball pits (pit only, slides need extra room)", items: BALL_PIT_SIZES },
];

export default function SpacePlanner() {
  const [length, setLength] = useState("15");
  const [width, setWidth] = useState("12");
  const [ceiling, setCeiling] = useState("8");
  const [outdoors, setOutdoors] = useState(false);
  const [kids, setKids] = useState(10);
  const [bounce, setBounce] = useState(false);

  const L = feet(length);
  const W = feet(width);
  const C = outdoors ? null : feet(ceiling);
  const room: Room | null = L && W && (outdoors || C) ? { length: L, width: W, ceiling: C } : null;
  const p = room ? plan(room, kids, bounce) : null;
  const withBounce = !!p?.boxes.some((b) => b.kind === "bounce");

  return (
    <div className={s.tool}>
      <form className={s.form} onSubmit={(e) => e.preventDefault()}>
        <fieldset className={s.fieldset}>
          <legend className={s.legend}>Your room or yard</legend>
          <div className={s.row}>
            <Field label="Length" value={length} onChange={setLength} />
            <span className={s.times} aria-hidden>×</span>
            <Field label="Width" value={width} onChange={setWidth} />
          </div>
          <div className={s.row}>
            <Field label="Ceiling height" value={ceiling} onChange={setCeiling} disabled={outdoors} />
            <label className={s.check}>
              <input type="checkbox" checked={outdoors} onChange={(e) => setOutdoors(e.target.checked)} />
              Outdoors, no ceiling
            </label>
          </div>
        </fieldset>

        <div className={s.kids}>
          <label htmlFor="kids" className={s.label}>
            Number of kids <output htmlFor="kids" className={s.kidsOut}>{kids}{kids === 30 ? "+" : ""}</output>
          </label>
          <input id="kids" type="range" min={1} max={30} value={kids} onChange={(e) => setKids(Number(e.target.value))} className={s.range} />
        </div>

        <label className={`${s.check} ${s.addon}`}>
          <input type="checkbox" checked={bounce} onChange={(e) => setBounce(e.target.checked)} />
          <span>Add a toddler bounce house <small>$99 with any soft play set</small></span>
        </label>
      </form>

      <div className={s.result} aria-live="polite">
        {!room || !p ? (
          <p className={s.empty}>Enter the length, width and ceiling height in feet to see what fits.</p>
        ) : (
          <>
            <Drawing room={room} boxes={p.boxes} />
            {p.set ? (
              <div className={s.best}>
                <p className="eyebrow">Best fit for {kids}{kids === 30 ? "+" : ""} kids</p>
                <p className={s.bestName}>
                  {p.set.name}
                  {withBounce && " + toddler bounce house"}
                </p>
                <p className={s.meta}>
                  {p.set.size} · up to {p.set.kids} kids · from {p.set.from}
                </p>
                {withBounce && <p className={s.meta}>Toddler bounce house: 9 × 9 ft, 7 ft tall · $99 with soft play</p>}
                {p.notes.map((n) => (
                  <p key={n} className={s.note}>{n}</p>
                ))}
                <div className={s.actions}>
                  <Link href={bookHref("soft-play", p.label)} className="btn">Check availability</Link>
                  <Link href="/soft-play" className="quiet">See the sets <ArrowIcon /></Link>
                </div>
              </div>
            ) : (
              <div className={s.best}>
                {p.notes.map((n) => (
                  <p key={n} className={s.note}>{n}</p>
                ))}
              </div>
            )}

            <div className={s.fits}>
              <p className={s.fitsTitle}>Everything we rent, for this space</p>
              {GROUPS.map((g) => (
                <div key={g.title}>
                  <p className={s.group}>{g.title}</p>
                  <ul className={s.list}>
                    {g.items.map((o) => {
                      const c = check(o, room);
                      return (
                        <li key={o.id} className={c.ok ? s.yes : s.no}>
                          {c.ok ? <CheckIcon size={18} className={s.icon} /> : <Cross />}
                          <span className={s.name}>
                            <Link href={o.href}>{o.name}</Link>
                            <small>{o.size}</small>
                          </span>
                          <span className={s.status}>{c.ok ? (o.from ? `from ${o.from}` : "Fits") : c.reason}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, disabled }: { label: string; value: string; onChange: (v: string) => void; disabled?: boolean }) {
  const id = `f-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div className={s.field}>
      <label htmlFor={id} className={s.label}>{label}</label>
      <div className={s.inputWrap}>
        <input
          id={id}
          className={s.input}
          inputMode="decimal"
          value={disabled ? "" : value}
          placeholder={disabled ? "—" : undefined}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className={s.unit}>ft</span>
      </div>
    </div>
  );
}

function Cross() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" className={s.icon} aria-hidden fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/** Top-down plan of the room, drawn to scale in feet. */
function Drawing({ room, boxes }: { room: Room; boxes: { label: string; kind: "set" | "bounce"; box: Box }[] }) {
  const { length: L, width: W } = room;
  const big = Math.max(L, W);
  const fs = big * 0.045;
  const pad = fs * 2.4;
  const step = big > 60 ? 5 : big > 30 ? 2 : 1;
  const xs = Array.from({ length: Math.floor((L - 0.001) / step) }, (_, i) => (i + 1) * step);
  const ys = Array.from({ length: Math.floor((W - 0.001) / step) }, (_, i) => (i + 1) * step);
  const desc = boxes.length
    ? `${L} by ${W} ft space with ${boxes.map((b) => b.label).join(" and ")}`
    : `${L} by ${W} ft space`;

  return (
    <figure className={s.figure}>
      <svg viewBox={`${-pad} ${-pad} ${L + pad * 1.5} ${W + pad * 1.5}`} role="img" aria-label={desc} className={s.svg}>
        <rect x={0} y={0} width={L} height={W} fill="#fff" />
        {xs.map((x) => (
          <line key={`x${x}`} x1={x} y1={0} x2={x} y2={W} className={s.grid} />
        ))}
        {ys.map((y) => (
          <line key={`y${y}`} x1={0} y1={y} x2={L} y2={y} className={s.grid} />
        ))}
        <rect x={0} y={0} width={L} height={W} className={s.room} />
        <text x={L / 2} y={-fs * 0.9} fontSize={fs} textAnchor="middle" className={s.dim}>{L} ft</text>
        <text x={-fs * 0.9} y={W / 2} fontSize={fs} textAnchor="middle" transform={`rotate(-90 ${-fs * 0.9} ${W / 2})`} className={s.dim}>{W} ft</text>
        {boxes.map(({ label, kind, box }) => {
          const size = Math.min(fs, (box.w * 0.9) / (label.length * 0.56));
          return (
            <g key={label}>
              <rect x={box.x} y={box.y} width={box.w} height={box.l} rx={Math.min(box.w, box.l) * 0.04} className={kind === "set" ? s.set : s.bounce} />
              <text x={box.x + box.w / 2} y={box.y + box.l / 2} fontSize={size} textAnchor="middle" dominantBaseline="middle" className={s.boxLabel}>
                {label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className={s.caption}>Drawn to scale from above. Each square is {step} ft.</figcaption>
    </figure>
  );
}
