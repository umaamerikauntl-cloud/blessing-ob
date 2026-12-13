# Second Chance Thrift

Design system for a secondhand shop website: warm paper grounds, navy structure, a teal band for browsing, and gold for every action.

"Second Chance Thrift" is the working name taken from the reference layout. Replace it with your shop name in this file, in `tokens.json` (`name`) and on the cover.

## Principles

- Paper, not glass. Pages sit on warm off-white and cream. No gradients, no glow.
- Navy frames the page. The header and footer are solid navy bands. Content lives between them.
- Gold means "do something". Buttons, the call-to-action band and step numbers use gold. Do not use gold for decoration.
- Teal marks the browse zone. One teal band per page, holding the category cards.
- Real photos of real items. Product and shop photos carry the warmth. Icons stay simple line drawings.
- Strips, not columns. The page is a stack of full-width horizontal bands, each with one job.

## Content and voice

- Short, plain, friendly. "Good finds, second chances." not "Discover our curated pre-loved collections."
- Lead with what the visitor can do: shop, donate, visit.
- Name items plainly: "Vintage denim jacket", "Brass lamp". Sentence case for item names and buttons.
- Steps are verbs: "Donate your pre-loved items", "We sort, clean and price them fairly", "You find a treasure and give it a new home".
- Checklist lines are single facts, one line each.
- No exclamation marks in headings. No hype words ("amazing", "unbeatable").

## Color

One light theme. Every token is in `tokens.json` with its usage note.

| Token | Value | Use |
| --- | --- | --- |
| `navy` | #0d1b36 | Header, footer, headings, button text on gold |
| `gold` | #d8aa45 | Primary buttons, CTA band, step number discs |
| `gold-ink` | #8a6418 | Line icons and check marks on white or cream |
| `teal` | #137a82 | Category band background |
| `cream` | #f8ecd5 | Hero background |
| `paper` | #fbf8f2 | Page background |
| `surface` | #ffffff | Cards, panels |
| `ink` | #16213a | Body text |
| `ink-muted` | #545b6a | Secondary text, captions |
| `on-dark` | #ffffff | Text on navy and teal |
| `border` | #e6dfd2 | Card and panel hairlines |

Pairs that pass contrast (4.5:1 for text):

- `navy` text on `gold`, `cream`, `paper`, `surface`.
- `gold` text on `navy` (wordmark, nav links, footer title).
- `on-dark` text on `navy` and `teal`.
- `ink-muted` on `paper` and `surface`.

Pairs to avoid:

- White text on `gold` (about 2.2:1). Gold buttons always take `navy` text.
- `gold` icons on white (about 2.2:1). Use `gold-ink` for line icons and check marks on light grounds. The reference used plain gold here; this system darkens it to reach 3:1.

## Typography

Two families, both from Google Fonts.

- Serif: Source Serif 4, for display and section headings.
- Sans: Inter, for navigation, body, labels and buttons.

| Style | Family | Size / line | Weight | Use |
| --- | --- | --- | --- | --- |
| `display` | serif | 48 / 52 | 600 | Hero headline |
| `h2` | serif | 32 / 40 | 600 | Section headings ("How it works") |
| `h3` | serif | 24 / 30 | 600 | Panel headings ("Donate & do good") |
| `wordmark` | sans | 14 / 18 | 600, uppercase, 0.04em | Logo text in header and footer |
| `nav` | sans | 15 / 20 | 500 | Header and footer links |
| `step-title` | sans | 18 / 24 | 600 | Step headlines |
| `body` | sans | 16 / 24 | 400 | Paragraphs, hero subline |
| `body-sm` | sans | 14 / 20 | 400 | Step details, checklist lines |
| `label` | sans | 15 / 20 | 500 | Category card names |
| `caption` | sans | 13 / 18 | 500 | Product tile names |
| `button` | sans | 16 / 20 | 600 | Button text |

Headings use sentence case. Section headings are centered; panel headings are left-aligned.

## Spacing and layout

Spacing runs on a 4px base: `space-1` 4, `space-2` 8, `space-3` 12, `space-4` 16, `space-6` 24, `space-8` 32, `space-12` 48, `space-16` 64.

- Content width: 1120px max, centered, `space-8` side padding (`space-4` on mobile).
- Band padding: `space-12` top and bottom; hero `space-12`.
- Card grids: `space-6` gaps.
- Inside cards and panels: `space-6` padding.

## Radius and depth

- `radius-sm` 6px: buttons, small image thumbnails.
- `radius-md` 10px: category cards, product tiles, photos.
- `radius-lg` 16px: the page frame on large screens.
- `radius-full` 9999px: step number discs, check discs.
- `shadow-card`: a soft lift for white cards on teal. Product tiles and panels on paper use a `border` hairline instead.

## Page structure

The reference page, top to bottom:

1. Header (navy). Recycle mark and wordmark in `gold` left; nav links in `gold`, `nav` style, right: Shop, Donate, About, Visit us.
2. Hero (cream). Photo of the shop floor left, `radius-md`. Headline in `display`, subline in `body`, one gold button ("Browse the shop").
3. Category band (teal). Four white cards in a row: Clothing, Books, Homeware, Toys & games. Each card: a `gold-ink` line icon above a `label`.
4. How it works (paper). `h2` centered, then three numbered steps: gold disc with navy number, `step-title`, `body-sm` detail.
5. Product grid (paper). Six tiles, three per row: photo with `radius-md`, `caption` centered below.
6. Donate panel. Photo left; white panel right with `h3` and a checklist of four lines, each with a gold-ink check.
7. CTA band (gold). One navy button, centered: "Plan your visit".
8. Footer (navy). Wordmark in `gold`, links in `on-dark` separated by middle dots.

## Components

- Primary button: `gold` fill, `navy` text, `button` style, `radius-sm`, 12px × 24px padding. Hover: darken fill to `gold-ink`, text `on-dark`.
- Dark button: `navy` fill, `gold` text, same size. Use only on the gold CTA band.
- Category card: `surface`, `radius-md`, `shadow-card`, 24px padding, icon 40px, label centered.
- Product tile: photo 4:3, `radius-md`, caption below with `space-2` gap.
- Step: number disc 28px, `gold` fill, `navy` number; title and detail stacked to its right.
- Checklist item: check disc 20px, `gold` fill, `navy` check; `body-sm` text.
- Nav link: `gold` on navy, underline on hover and focus.
- Focus ring: 2px `navy` outline, 2px offset. On navy and teal grounds use `on-dark`.

## Iconography

- Line icons, 1.5px stroke, rounded caps, drawn in `gold-ink` on light grounds and `gold` on navy.
- One idea per icon: hanger, open book, vase, toy blocks.
- Logo: the three-arrow recycle mark in `gold`. No logo file is in this system yet. Until one is added, use the wordmark alone.

## Imagery

- Real photos of the shop and the items, in warm daylight. Neutral backgrounds.
- Product photos: one item, centered, plain wall or table behind it.
- People photos: volunteers sorting donations, hands at work. Faces optional.
- Crop to 4:3 for tiles, 3:2 for hero and panel photos. Round corners with `radius-md`.

## Accessibility

- Body text 16px minimum. Never set text in `gold` on light grounds.
- Every photo gets alt text naming the item ("Vintage denim jacket on a hanger").
- Buttons are at least 44px tall.
- Links in the footer are underlined on hover and focus.
