# DESIGN.md — softplay-rental.com

Who it's for: parents and party planners in NYC & NJ, mostly on a phone,
often arriving from a Google ad or search. The page has one job: get them
to **check a date** (booking form) or **call**.

Feeling: soft, airy and premium-playful, like the sets themselves (white,
blush and pastel foam). The photos do the selling; the design stays calm
around them.

Built from the existing brand: the logo's navy, blush pink and sky blue,
and the fonts already in use (Fraunces + DM Sans). Not based on a
comparison with other sites (no reference library was connected).

## Color

| Token | Value | Role |
|---|---|---|
| `--navy` | `#164a8a` | Primary: buttons, links, prices, focus ring. 8.8:1 on white |
| `--navy-deep` | `#0f3566` | Button hover, footer background |
| `--ink` | `#1d2433` | Body text and headings |
| `--muted` | `#5b6475` | Secondary text. 6:1 on white, 5.4:1 on blush |
| `--rose` | `#b4405a` | Accent text only: eyebrows, small labels. 5.5:1 on white |
| `--pink` | `#f4a7b6` | Decoration only (dots, underlines, badges' fill). Never text |
| `--sky` | `#5bb8e6` | Decoration only (logo balls). Never text |
| `--blush` | `#fdf1f4` | Alternate section background |
| `--mist` | `#f1f6fb` | Second alternate background, cards on blush |
| `--paper` | `#ffffff` | Page background |
| `--line` | `#ebe4e7` | Borders, dividers |
| `--star` | `#f5a623` | Rating stars only |
| `--ok` / `--error` | `#2e7d4f` / `#c0392b` | Form states |

No gradients on text, no purple, one accent (rose/pink).

## Typography

- Headings: **Fraunces** (soft serif, `SOFT 100`), weight 600.
- Body and UI: **DM Sans**, 400 / 500 / 700.
- Scale (px, clamp between phone and desktop):
  `display 40→60`, `h1 32→48`, `h2 28→38`, `h3 20→24`,
  `lead 18→20`, `body 16→17`, `small 14`, `label 13` (uppercase, +0.12em).
- Line height: headings 1.12, body 1.6. Text width ≤ 68ch.
- No ALL-CAPS headings. Uppercase only for small labels and nav.

## Spacing and layout

- 8-based scale: `4 8 12 16 24 32 48 64 96`.
- Section padding: 64 on phones, 96 on desktop.
- Content width 1180; text blocks 680.
- Layout varies: split hero, offset image/text rows, a wide photo strip.
  Not every section centered.

## Shape and depth

- Radius: `--r-sm 12` (inputs, chips), `--r-md 20` (cards, photos),
  `--r-lg 32` (hero photo, big panels), `999` (buttons, pills).
  Round corners echo the foam sets.
- One shadow: `--shadow 0 12px 32px rgba(22, 74, 138, .10)` for cards
  that lift on hover and the sticky call bar. Everything else is flat.

## Components

- **Buttons**: primary (navy fill, white text), secondary (white fill,
  navy border and text), quiet (text link with arrow). Min height 48,
  pill shape, sentence case ("Check availability", "Call (929) 290-9469").
  Hover darkens; visible 3px focus ring in navy with 2px offset.
- **Call bar (phones)**: fixed to the bottom on every page:
  `Call` + `Check availability`, 56px tall, safe-area aware.
- **Header**: one slim row. Desktop: logo, nav, phone, primary button.
  Phone: logo, call icon, menu. Promo is a one-line strip above.
- **Price card**: photo (4:3, radius 20), name, "from $X", who it fits
  (kids / size), quiet link.
- **Review card**: stars, quote, first name + initial, "Google review".
  Only real reviews.
- **Steps**: numbered, horizontal on desktop, stacked on phones.
- **FAQ**: `<details>` rows with a plus/minus marker.
- **Footer**: navy-deep background, contacts, areas, links, hours.

## Imagery and icons

- Real photos of their own setups only; no stock photos.
- Photos with radius 20–32, never with borders or drop shadows.
- Icons: simple inline SVG line icons (phone, check, star, map pin),
  2px stroke, currentColor. No emoji as icons.
