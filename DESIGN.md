---
name: KAFI
description: A casual and streetwear shop printed like a folk woodblock and cut street. Flat Clay, Sage and Mustard blocks behind each garment, the Ink keyblock a hair off register, heavy condensed capitals for every headline, on flecked Oat paper.
colors:
  ink: "#1b1a18"
  clay: "#c2613c"
  sage: "#6f8a7a"
  mustard: "#d19a2e"
  oat: "#f3eee4"
  oat-deep: "#e9e2d5"
  stone: "#6b655c"
  ink-raised: "#2a2825"
  muted-on-ink: "#c9c2b5"
  rule-on-ink: "#3a3733"
  backdrop: "rgba(27, 26, 24, .55)"
typography:
  display: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "clamp(56px, 5.5vw, 88px)", fontWeight: 900, lineHeight: 0.9, letterSpacing: "0.01em" }
  display-phone: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "44px", fontWeight: 900, lineHeight: 0.9, letterSpacing: "0.01em" }
  page-title: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "clamp(56px, 6vw, 88px)", fontWeight: 900, lineHeight: 0.92, letterSpacing: "0.01em" }
  product-title: { fontFamily: "Young Serif, Georgia, serif", fontSize: "clamp(44px, 5.4vw, 80px)", fontWeight: 400, lineHeight: 1.02, letterSpacing: "-0.015em" }
  closing-title: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "clamp(56px, 7.4vw, 116px)", fontWeight: 900, lineHeight: 0.88, letterSpacing: "0.01em" }
  closing-title-phone: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "40px", fontWeight: 900, lineHeight: 0.88, letterSpacing: "0.01em" }
  headline: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "clamp(48px, 5.2vw, 80px)", fontWeight: 900, lineHeight: 0.92, letterSpacing: "0.01em" }
  headline-phone: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "38px", fontWeight: 900, lineHeight: 0.92, letterSpacing: "0.01em" }
  shelf-title: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "clamp(36px, 3.4vw, 52px)", fontWeight: 900, lineHeight: 0.95, letterSpacing: "0.01em" }
  menu-link: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "34px", fontWeight: 900, lineHeight: 1, letterSpacing: "0.01em" }
  builder-title: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "clamp(44px, 4.2vw, 64px)", fontWeight: 900, lineHeight: 0.92, letterSpacing: "0.01em" }
  street-title: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "24px", fontWeight: 900, lineHeight: 1.1, letterSpacing: "0.04em" }
  statement: { fontFamily: "Young Serif, Georgia, serif", fontSize: "clamp(28px, 3.3vw, 48px)", fontWeight: 400, lineHeight: 1.16, letterSpacing: "-0.012em" }
  title: { fontFamily: "Young Serif, Georgia, serif", fontSize: "24px", fontWeight: 400, lineHeight: 1.1 }
  button: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "21px", fontWeight: 800, lineHeight: 1, letterSpacing: "0.04em" }
  chip-label: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "19px", fontWeight: 800, lineHeight: 1, letterSpacing: "0.05em" }
  tag: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "16px", fontWeight: 800, lineHeight: 1, letterSpacing: "0.08em" }
  seal: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "16px", fontWeight: 800, lineHeight: 1.1, letterSpacing: "0.06em" }
  seal-word: { fontFamily: "Big Shoulders Display, Impact, Arial Narrow, sans-serif", fontSize: "30px", fontWeight: 900, lineHeight: 0.95, letterSpacing: "0.01em" }
  lead: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "19px", fontWeight: 400, lineHeight: 1.55 }
  body: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "18px", fontWeight: 400, lineHeight: 1.5 }
  body-small: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "16px", fontWeight: 400, lineHeight: 1.5 }
  fit-note: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "15px", fontWeight: 400, lineHeight: 1.45 }
  label: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "17px", fontWeight: 600, lineHeight: 1 }
  label-small: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "15px", fontWeight: 600, lineHeight: 1 }
rounded:
  hairline: "2px"
  tag: "6px"
  control: "8px"
  tile: "10px"
  card: "12px"
  frame: "18px"
  round: "50%"
  pill: "999px"
  arch: "999px 999px 18px 18px"
  arch-small: "999px 999px 14px 14px"
  hand-cut: "14px 18px 12px 18px"
spacing:
  key-line: "4px"
  button-offset: "5px"
  stamp-offset: "6px"
  off-register: "7px"
  card-inset: "18px"
  gutter: "24px"
  drawer-inset: "24px"
  frame-inset: "clamp(24px, 4vw, 56px)"
components:
  button-primary: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}", typography: "{typography.button}", rounded: "{rounded.control}", height: "54px", padding: "0 26px" }
  button-primary-register: { backgroundColor: "{colors.clay}", rounded: "{rounded.control}" }
  button-secondary: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", typography: "{typography.button}", rounded: "{rounded.control}", height: "54px", padding: "0 26px" }
  button-secondary-hover: { backgroundColor: "{colors.oat-deep}" }
  button-disabled: { backgroundColor: "{colors.oat-deep}", textColor: "{colors.stone}" }
  chip: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", typography: "{typography.chip-label}", rounded: "{rounded.pill}", height: "44px", padding: "0 18px" }
  chip-hover: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}" }
  chip-pressed: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}" }
  rail-arrow: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.round}", size: "48px" }
  rail-arrow-hover: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}" }
  card: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.card}" }
  card-band: { backgroundColor: "{colors.clay}", textColor: "{colors.ink}", typography: "{typography.title}", padding: "12px 16px 10px" }
  card-category: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}", typography: "{typography.tag}", rounded: "{rounded.tag}", padding: "5px 10px 4px" }
  size-cell: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.control}", height: "52px" }
  size-cell-checked: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}" }
  size-cell-builder: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.control}", width: "52px", height: "48px" }
  size-note: { textColor: "{colors.stone}", typography: "{typography.fit-note}" }
  view-tab: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.pill}", height: "52px", padding: "0 18px 0 6px" }
  view-tab-pressed: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}" }
  tile: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.tile}" }
  tile-on: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}", typography: "{typography.tag}", rounded: "{rounded.tag}", padding: "5px 10px 4px" }
  seal: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}", typography: "{typography.seal}", rounded: "{rounded.round}", size: "120px" }
  print-arch: { backgroundColor: "{colors.clay}", rounded: "{rounded.arch}" }
  print-sun: { backgroundColor: "{colors.mustard}", rounded: "{rounded.round}" }
  brand-mark: { backgroundColor: "{colors.ink}", rounded: "{rounded.arch}" }
  builder-stage: { backgroundColor: "{colors.sage}", rounded: "{rounded.arch}" }
  nav: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}" }
  menu-sheet: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", typography: "{typography.menu-link}" }
  bag-drawer: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", width: "min(100vw, 460px)" }
  bag-note: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.tile}", padding: "14px 16px" }
  closing: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}" }
---

# Design System: KAFI

## Overview

**Creative North Star: "The Folk Woodblock Print"**

Every KAFI piece is shown the way a folk woodblock print is pulled: a flat pigment block laid down first, the garment's own photograph on it, and the Ink keyblock line printed over the top a hair off register, all on Oat paper with a faint shell-fleck tooth. The clothes lead every screen. Colour is a short run of printing inks, never a gradient; depth comes from blocks overlapping, never from blur.

The form comes from the catalog source `posters-covers-sleeves-dong-ho-shell-ground` (Dong Ho folk prints on shell-ground paper), which the owner chose in Impeccable's picker on 2026-11-28. It is the source of the form only; this system is not seeded from a catalog `world:` line. It replaces the earlier "Topstitch" look (stitching, slab type, patches, denim) entirely. The palette, logo and drawn wordmark are the binding KAFI brand kit.

Later the same day the print was pushed street: every headline, button and stamped label is cut in Big Shoulders Display, heavy, condensed and in capitals, like a poster block; the keyblock line got heavier (4px) and the frames thicker (3px). Young Serif stays only for the names of pieces and the About statement.

On 2026-11-29 the range grew to 21: the three photographed samples and 18 stand-in colourways of them, recoloured from their photographs, so every list, shelf and pager is built and checked at a real size. Each page then shows one split, on one shared column line.

Density is calm and poster-like: one large print per hero, framed card prints in a grid, generous Oat space between. Motion is one GSAP clock with Lenis: short eased layer arrivals, no looping decoration, and reduced motion shows the finished print.

**Key Characteristics:**
- Oat paper ground with a 360px tiling shell-fleck raster (`public/paper/oat-paper.webp`).
- Flat pigment blocks (Clay, Sage, Mustard) behind garments; each piece has its own pigment and keeps it everywhere.
- An Ink keyblock line (4px) offset by `--k-reg` (7px) right and up; on hover it slides into register.
- Arched print panels, solid Ink stamped seals, framed cards with pigment header bands, 3px frames, double printed rules.
- Three faces: Big Shoulders Display (900, capitals) for headlines and stamped labels, 800 for buttons; Young Serif for piece names; Work Sans for reading text.
- The woven K is the one folk motif: the nav logo, plus at most one more per screen.

## Colors

The KAFI brand kit read as printing inks: one warm black keyblock, three flat pigments, one paper.

### Primary
- **Keyblock Ink** (ink): all text, every keyline and rule, the primary button, the stamped seal, the card category and builder "On" tags, the pressed shelf chip, the New in arrows on hover, the About print's arch, the closing band and footer. The warm black of the logo's upright thread.

### Secondary
- **Clay Block** (clay): a pigment (the Pullover Hoodie's, so the hero arch while it is the featured piece, and some of the stand-in colourways'), the off-register block under the primary button, the About print's keyline, link underlines, the bag's item-name underline, the current phone-menu link's 4px underline, the caret, the size-cell focus ring, the ring on a builder size run still missing its size, the error dot, the flying add-to-bag dot, and the emphasised words of the About statement (large type only: 3.6:1 on Oat).
- **Sage Field** (sage): the 3D builder's arched stage and a pigment (the Loose Jean's, and some colourways').

### Tertiary
- **Mustard Sun** (mustard): the sun disc in the hero print and the About print, a pigment (the Box Tee's, and some colourways'), the offset block under the bag's launch note, text selection, and the footer link hover underline.

### Neutral
- **Oat Paper** (oat): page ground (under the paper raster), cards, chips, the New in arrows, size cells, builder tiles, the drawer and its launch note, the phone menu sheet, the letters and inner ring of the seal. Also the theme colour (`#F3EEE4`).
- **Deep Oat** (oat-deep): hover fill for secondary buttons, view tabs, round icon buttons and size cells; the disabled button; thumb grounds and the "Turn it" icon disc; the closing paragraph colour on Ink.
- **Stone** (stone): secondary text on Oat (fit lines, size ranges, the fit note under every size run, crumbs, notes, bag meta, the "Took out" line, the launch note's small print), disabled text, scrollbar thumb. 5.0:1 on Oat.
- **Raised Ink** (ink-raised): the inverse surface token for the kit (`--p-inv-surface`).
- **Muted on Ink** (muted-on-ink): secondary text on Ink (footer legal line, `--p-inv-muted`).
- **Rule on Ink** (rule-on-ink): the 2px rule above the footer links.
- **Drawer backdrop** (backdrop): Ink at 55% behind the open bag.
- Hairlines are mixes, not tokens: `--line` is Ink 16% in oklab, `--line-strong` Ink 40% (bag item dividers).

### Named Rules
**The Garments and Pigments Rule.** The only colour on a page is the garments' own photographs and the KAFI pigments. No other hue, no gradient, no tint over a photograph.

**The Large Type Only Rule.** No small text on Clay or Sage. Text printed straight on a Clay or Sage block is display size (24px or more, Ink: 4.2:1 on Clay, 4.6:1 on Sage). Anything smaller sits on an Oat chip, an Ink tag or the seal. The same holds for Clay as a text colour: only the About statement's emphasis (28px and up) is set in it.

**The Mustard Rule.** Mustard is for blocks and marks: the sun, a piece's pigment (the Box Tee's and some colourways'), the offset block under the bag's launch note, the selection, the footer hover underline. Text on it is Ink (6.9:1). Never body text, never a whole section.

**The Own Pigment Rule.** Each piece has its own fixed pigment, the `pigment` field in `lib/catalogue.ts` (Pullover Hoodie `clay`, Loose Jean `sage`, Box Tee `mustard`, and one for each stand-in colourway), and is printed on it everywhere it shows: its card band and block, the hero print's arch (through `data-pigment` and `--pig`), the hero minis and its product page frame. The order and pigments of the range are chosen together, so every New in page of three shows all three pigments, a shelf never puts the same pigment side by side, and no piece is printed on its own colour (no Sage Hoodie on Sage, no Mustard Tee on Mustard). `pigmentOf(product)` falls back to taking pigments in turn (clay, sage, mustard, by its place in the range) only for a piece added without one.

## Typography

**Street Font:** Big Shoulders Display (with Impact, "Arial Narrow", sans-serif), weights 800 and 900 from Google Fonts, `--font-street`
**Name Font:** Young Serif (with Georgia, serif), `--font-display`
**Body Font:** Work Sans (with system-ui, sans-serif), weights 400, 500, 600, 700 loaded, `--font-text`

**Character:** Big Shoulders Display is a heavy, condensed poster cut, always in capitals, so headlines and stamped labels read like a block cut for a street poster. Young Serif is a soft, ink-swollen serif kept for the name of a piece and the About statement. Work Sans is plain and even, so prices, sizes and instructions stay clear. Numbers are tabular site-wide.

One rule at the top of `kafi.css` sets the street cut (900, uppercase, 0.01em) for every headline and stamped label: the hero h1, section heads, page heads, the builder titles, the closing h2, "Wear it with", the bag head, the builder category and size heads, and the bag's "Wear it with" h3 (and anything given `.vk-street`). The Shop shelf heads and the open phone menu's links set the same cut in their own rules.

### Hierarchy
- **Display** (Big Shoulders 900, clamp(56px, 5.5vw, 88px), 0.9; 44px on phones, max 9ch): the home hero headline.
- **Page title** (900, clamp(56px, 6vw, 88px), 0.92; so 56px on phones): the Shop page head, "Shop all".
- **Headline** (900, clamp(48px, 5.2vw, 80px), 0.92; 38px on phones): section heads and the builder's title before it opens. On phones the headings step down by level under the 44px hero h1.
- **Builder title** (900, clamp(44px, 4.2vw, 64px), 0.92; 36px on phones): "Build a look" when the builder is open.
- **Closing title** (900, clamp(56px, 7.4vw, 116px), 0.88, max 13ch on phones, no max inside its desktop columns; 40px on phones): "New pieces drop as we make them." on the Ink close.
- **Shelf title** (900, clamp(36px, 3.4vw, 52px), 0.95): each Shop shelf's category name, with no count.
- **Menu link** (900, 34px, 1, capitals, 0.01em): the links in the open phone menu, each row 64px.
- **Street titles** (900, capitals): bag head 36px/1; "Wear it with" on a product page 34px/1; the bag's launch note 26px/1; builder category and "Pick your sizes" heads 24px/1.1 at 0.04em; the bag's "Wear it with" 22px/1 at 0.04em.
- **Button** (Big Shoulders 800, 21px, 1, capitals, 0.04em): every button; 19px in the phone hero, 18px for the Bag button in the phone bar.
- **Chip label** (800, 19px, 1, capitals, 0.05em): the Shop page's shelf chips.
- **Tag** (800, 16px, 1, capitals, 0.08em): the card category (home New in only) and the builder tile's "On".
- **Seal** (800, 16px, 1.1, capitals, 0.06em; its word 900 30px/0.95; 14px and 24px on phones, 14px and 20px on the phone hero's 86px seal): the stamped seal.
- **Product title** (Young Serif 400, clamp(44px, 5.4vw, 80px), 1.02, -0.015em): a piece's name on its page.
- **Statement** (Young Serif 400, clamp(28px, 3.3vw, 48px), 1.16, max 26ch): the about paragraph, its emphasised words in Clay.
- **Piece names** (Young Serif 400): card name 24px; mini print name 23px; bag item name 19px with a 2px Clay underline.
- **Lead** (Work Sans 400, 19px, 1.55, 34 to 48ch; 17px on phones): hero lead (16px/1.5 on phones), Shop intro (17px, right-aligned beside the h1 on desktop), builder note, closing paragraph.
- **Body** (400, 18px, 1.5 to 1.55, max 44ch): product detail, the open builder's intro, empty bag.
- **Body small** (16px): notes, bag meta, legends, errors, size labels, the "Took out" line; tile names and view tab labels at 600 (view tabs 14px on phones); the New in page count ("1–3 of 9") at 600, tabular.
- **Fit note** (400, 15px, 1.45, Stone, max 46ch): the one honest fit line under every size run, from the category's `sizing.note`.
- **Label** (600, 17px, 1): text links (1.3), footer and "Wear it with" links. Nav links 600.
- **Label small** (600, 15px, 1): the card's fit line (one line, cut with an ellipsis); card sizes line, crumb, legal line and the launch note's small print are 15px.
- Mini print line ("Jeans · sample") 15px, Stone. The side minis are hidden on phones.

### Named Rules
**The One Weight Rule.** Young Serif is set at 400 only, never bolded, and only for piece names (card, mini print, product h1, bag item) and the About statement; emphasis inside it is colour (Clay), not weight. Every headline is the heavy street cut instead: Big Shoulders Display 900 in capitals, from the one shared rule. Buttons, chips, tags and the seal's small line use the 800 cut. The street cut is never set in lowercase or lighter than 800.

**The Floor Rule.** Nothing KAFI sets is below 14px; only the phone seal's line and the phone view tab labels go that small.

## Layout

A 12-column grid from 900px up (gutter from the kit, 24px), single column below 899px. The kit's fixed nav sets `--nav` (56px, 72px wide) and every section pads under it. Every section after the hero is one screen at desktop and on phones.

- **Home hero:** words in columns 1 to 4, the print in 5 to 9, and in 10 to 12 a small print of the first piece of each other category. On phones the hero fits the first screen: the print comes first (41svh), then the 44px h1 and the words, and both buttons share one row; the side prints hide, and the seal shrinks to 86px and moves to the print's top right corner, over the sun's edge and off the garment.
- **New in:** the 9 newest pieces, interleaved by category (the newest jean, hoodie and tee, then the next of each), in `components/Rail.tsx`. On desktop it shows three cards at a time inside the page margins, with a "1–3 of 9" count on the left and two printed round arrow buttons on the right. Each click slides the row one card, like a carousel: the strip moves as one (0.5s, power3.inOut), the next card pushing in from one edge as the first leaves at the other, clipped at the page margins; there is no scroll-snap. Reduced motion steps without the slide. On phones every card is in one swipeable row at 78% width (snapping, arrows hidden), each card's print growing to the row's height. The head's link reads "Shop all {n}", counted from the catalogue (21 now).
- **Build a look:** a secondary section below New in; words and its one button ("Start a look") in columns 1 to 5, the Sage stage sticky in 7 to 12. Open, it becomes intro and buy block (1 to 4), stage (5 to 9), picker (10 to 12).
- **Inner pages (Shop, Product):** the content is framed like a print: a 3px Ink keyline, 18px corners, `frame-inset` padding, paper ground. The frame drops on phones. Product grid is 6fr / 5fr with a 64px gap; the view sticks under the nav, its frame capped at `calc(100svh - var(--nav) - 230px)` so the view tabs sit in the first screen at 1440×900.
- **Shop:** a compact head, the h1 on the left and the intro on the right (17px, right-aligned, max 40ch; stacked and left-aligned on phones), with no rule under it. Then the shelf chips, sticky under the nav (`top: calc(var(--nav) + 6px)`) on paper with a 6px double Ink rule under them; on phones they are one scrolling row. Then one shelf per category, its heading the category name only, its cards auto-filling at min 250px (four across at 1440).
- **Product page on phones:** the view tabs sit on one row (three equal 48px pills); the Add to bag bar is sticky at the foot of the screen (paper, a 3px Ink top rule, safe-area padding), and the AddToBag wrapper (`.vk-addto`) steps aside with `display: contents` so the bar sticks within the whole info column.
- **About:** the statement in columns 1 to 7, the brand-mark print from column 8 (x 841 at 1440), `width: min(100%, 60svh)`, set at the column's left edge, the two centred against each other; min(64%, 240px) on phones.
- **Close and footer:** one screen on Ink. On desktop the call is two columns, top-aligned: the h2 in 1 to 7, the paragraph and button (`.vk-close__act`) from column 8. There is no motif above the h2. Footer links are one wrapping row, 32px apart.
- Section heads gap clamp(24px, 3.4svh, 40px); card grid gap clamp(18px, 2.4vw, 32px).

### Named Rules
**The One Split Rule.** A page has one split. Every desktop two-column layout puts its right column on column 8 of the 12-column grid (x 841 at 1440): About's brand mark, and the closing call's paragraph and button. The closing call's two columns start at the top; About's statement and mark are centred against each other (`align-items: center`).

**The Open Range Rule.** The range is open, so nothing depends on counts. Pages, nav, footer, grids, pigments, the New in pager and the builder are built from `lib/catalogue.ts`; adding a category or piece is adding an entry. Grids auto-fill, each piece carries its own pigment (a piece added without one takes the next in turn), and a number in copy ("Shop all 21", "21 sample pieces") is counted from the catalogue, never typed.

**The Builder Is Not the Hero Rule.** The 3D builder is never the hero. It is a section further down the home page on the Sage field, its WebGL loaded only when it comes within 600px of view; the hero is always a garment printed large. It is called "Build a look" everywhere: nav, footer, its section head, the hero's secondary button and the product page's "Build a look with the {name}".

## Elevation & Depth

Flat. Depth is printed, not lit: blocks overlap and the Ink keyblock sits off register over its pigment block. There are no blurred shadows anywhere.

### Shadow Vocabulary
- **Seal ring** (`box-shadow: 0 0 0 4px var(--k-oat), 0 0 0 8px var(--k-ink)`): the printed ring round the solid Ink seal; on the phone hero's 86px seal `0 0 0 3px var(--k-oat), 0 0 0 6px var(--k-ink)`.
- **Pressed tile ring** (`box-shadow: 0 0 0 3px var(--k-oat), 0 0 0 5px var(--k-ink)`): a builder tile that is on.
- **Cell divider** (`box-shadow: inset 2px 0 0 var(--k-ink)`): between the cells of a product page's size strip.
- **Missing ring** (`box-shadow: inset 0 0 0 1px var(--k-clay)`, with a Clay border): each cell of a builder size run still missing its size, after a try to add.
- **Launch note block** (`box-shadow: 6px 6px 0 var(--k-mustard)`): the Mustard block under the bag's launch note, a hard offset with no blur.

### Named Rules
**The Off Register Rule.** The keyblock prints off register by `--k-reg`: `translate(7px, -7px)` for the 4px keyline (`--k-key`) over arches, the product frame and the stage. Cards use the same 4px line at `translate(6px, -5px)`; the hero minis a 3px line at `translate(5px, -4px)`. On hover it slides to `translate(0, 0)`, into register. The About print's keyline is Clay and stays off register.

**The Printed Twice Rule.** The primary button is printed twice: the Ink button over a Clay block of the same shape offset 5px right and down. Hover closes the gap to 3px, pressing closes it fully. The bag's launch note is printed the same way, an Oat label over a Mustard block 6px right and down. These are the only offset blocks outside a print.

## Shapes

- **Arch** (999px 999px 18px 18px): the hero print, the product view frame, the builder stage, the About print. Small prints use 999px 999px 14px 14px.
- **Hand-cut** (14px 18px 12px 18px): the hero's small side prints, slightly uneven like a cut block.
- **Round** (50%): the sun, seals, turn buttons, the New in arrows, close and quantity buttons, the error and fly dots, view-tab thumbs and the "Turn it" icon disc.
- **Pill** (999px): chips, view tabs, the builder's status line.
- **Tag** (6px): the stamped label tags, the card category and the builder tile's "On".
- **Soft rectangles:** buttons, the phone menu toggle, thumbs, the size strip and each builder size cell 8px; builder tiles and the bag's launch note 10px; cards 12px; inner page frames 18px.
- **Rules:** 3px Ink on cards and under their band, chips, the New in arrows, secondary buttons, the phone menu toggle, view tabs, inner page frames, the launch note, the drawer's head and foot, over "Wear it with", over the phone Add to bag bar and over the phone menu's actions; 2px on the nav, the drawer's left edge, the size strip and each builder size cell, tiles, thumbs, turn buttons, the buy bar and between the phone menu's items. The nav carries a double rule (2px, then 1px 7px below); the Shop's sticky shelf chips a 6px double rule.

## Components

### Buttons
- **Shape:** soft rectangle (8px), 54px tall (44px in the nav), 26px side padding, Big Shoulders Display 800 21px in capitals, 0.04em tracking.
- **Primary:** Ink with Oat text, printed over its Clay block (see The Printed Twice Rule). Hover nudges 2px down-right; active 5px.
- **Secondary:** Oat with a 3px Ink border; hover Deep Oat; active 1px down.
- **Disabled:** Deep Oat with Stone text, the Clay block removed ("Pick sizes" before any piece is on).
- **Round arrows (New in):** 48px Oat circles with a 3px Ink border and a 16px arrow; hover fills Ink with Oat; pressing scales to 0.94; disabled at 35% opacity.
- **Text link ("golink"):** Work Sans 600 17px with a 2px Clay underline at 7px offset and a 14px arrow that moves 4px on hover; underline turns Ink on hover. Min 44px tall.
- **Focus:** 3px Ink outline at 3px offset site-wide.

### Chips
- **Style:** Oat pills with a 3px Ink border, Big Shoulders 800 19px in capitals (0.05em), 44px min height; hover fills Ink with Oat text. Used for the Shop page's shelf chips (`components/ShopChips.tsx`), which jump to a shelf.
- **Pressed:** the chip for the shelf in view carries `aria-current="location"` and is filled Ink with Oat text, so the row reads as "where you are", not as filters.
- **Bar:** the row sticks under the nav on paper (14px padding) with a 6px double Ink rule under it; on phones it is one scrolling row.

### Cards (framed prints)
- **Corner Style:** 12px, 3px Ink border, Oat ground, no shadow.
- **Band:** the piece's own pigment as a header band (12px 16px 10px, 3px Ink rule under it) with the name in Young Serif 24px Ink. On the home page the category is stamped beside it on an Ink tag (6px corners, Oat Big Shoulders 800 16px, 0.08em); Shop cards carry no tag, since the shelf names the category.
- **Print:** an arch-small pigment block with the photo on it and the 4px keyline offset 6px, -5px; at least 220px tall (120px in New in); hover (fine pointers) lifts the card 2px, brings the keyline into register and scales the photo 1.03.
- **Foot:** two fixed lines so cards in a row match: the fit (600, one line, cut with an ellipsis), then the size range and "sample" in Stone, 15px.
- **Name for assistive tech:** the link has one `aria-label`, read once in order: name, kind, fit, sizes ("Loose Jean, jean. Wide leg, low rise. Waist 28 to 38, sample."). The image's alt is empty.

### Inputs / Fields (the size run)
- **Product page:** one strip of fixed cells (max 64px each, 52px tall) inside a 2px Ink border, 8px corners, Oat ground, like a run printed on a size label. Its legend reads "Waist" or "Size", from the category's `sizing.label`.
- **Builder:** separate cells that wrap, each 52px wide and 48px tall with its own 2px Ink border and 8px corners, 6px apart (the jean run is eight). Each legend shows the piece's thumb and name over "Waist" or "Size" and its fit ("Waist · Wide leg, low rise").
- **Fit note:** one honest fit line under every size run, on the product page and in the builder (`.vk-sizes__note`, 15px Stone, max 46ch), from the category's `sizing.note`.
- **Hover / Checked / Focus:** Deep Oat / Ink fill with Oat text / 3px Clay inset outline.
- **Error:** a 16px 600 line with a 10px Clay dot. On a product page: "Pick a size first, then add it to the bag.", under the run. In the builder, once the visitor tries to add, each run still missing its size gets a Clay ring on every cell and its own line ("Pick a size for the Loose Jean.", in Ink, in the fit note's place), and the summary error names all the missing pieces ("Pick a size for the Loose Jean and the Sage Tee.") in the buy block beside the button.

### Navigation
- Fixed, Oat with paper raster, horizontal logo 46px tall, links Work Sans 600 (Shop all, New in, Build a look, About); the current page carries a 3px Clay underline. The bag is a secondary button showing its count, which keeps one width whatever the number (`min-width: 2.6ch`); below 1024px "Bag (n)" stays in the bar beside the menu button (44px tall, 18px). Double printed rule under it.
- **Phone menu (below 1024px):** a printed sheet. The toggle has a 3px Ink border and 8px corners; open, the links sit on paper with a 2px Ink rule under each item, in Big Shoulders 900 at 34px in capitals (64px rows), the current page with a 4px Clay underline, and the actions under a 3px Ink rule.

### New in rail
`components/Rail.tsx`. On desktop the list shows three cards at a time, equal width, inside the page margins (the others are `display: none`), with no scroll-snap. Under it, the page count ("1–3 of 9", 16px 600, tabular, `aria-live="polite"`) sits on the left margin and the two round arrows ("Previous piece", "Next piece") on the right. Each click moves the row one card: for the slide, the cards on screen and the arriving one are laid side by side at their resting width inside `.vk-rail__view` (`overflow: clip`, 10px clip margin for the keylines) and the list is translated one card width plus the gap with GSAP; when it lands only three are laid out again. Clicks during a slide are ignored, and Next turns off at "7–9 of 9". On phones the step row hides and the list is one swipeable row.

### The Print (signature)
The hero's featured piece: a Mustard sun, an arch in the piece's own pigment, the Ink keyblock off register, the garment, and a 120px round seal (96px on phones) naming the category and size range: solid Ink, Oat street letters, a printed Oat-and-Ink ring. On the phone hero the print is 41svh and the seal is 86px at the print's top right, over the sun's edge and off the garment, with a 3px and 6px ring. Beside it on desktop, the first piece of each other category as a small hand-cut print, each on its own pigment. On load it is pulled layer by layer (sun from 0.6 scale, arch, keyblock landing a little off with `back.out(1.4)` and settling, piece rising 26px, seal stamped from 1.35 scale and -24 degrees), side prints staggered 0.09s. Product pages reuse the arch frame in the piece's pigment, with the seal, and Front, Back and "Turn it" pill tabs (52px, 3px Ink border; on phones one row of three equal 48px tabs with 14px labels); "Turn it" carries a turning-arrow icon on a 40px Deep Oat disc (`.vk-view__spin`, 34px on phones).

### Product page buying
Size run, fit note, then "Add to bag" (primary, min 220px). Once added, "See your bag" appears beside it as a secondary button, and a status line names the piece and size. On phones the button row is a sticky bar at the foot of the screen (see Layout). Under "Wear it with", the link "Build a look with the {name}" goes to `/?with=<slug>#build`.

### The brand-mark print (About)
The brand's own print beside the statement (`.vk-mark`): a Mustard sun, an Ink arch holding the dark woven-K symbol (56% of its width), a 4px Clay keyline off register, and a "Drop 01 / samples" seal. Decoration only. It is the About screen's one woven K besides the nav logo.

### Builder tiles and stage
Sage arch stage with the offset keyline; Oat tiles (10px, 2px Ink border) with an Oat/Ink double ring when on and an Ink "On" tag; round 48px Oat turn buttons; a sticky buy bar on paper with a 2px Ink top rule. "Start a look" opens it; "Pick sizes" leads to the size step, which has its own intro ("Pick a size for each piece, then add the whole look to your bag."); "Add {n} to bag" buys; "Change the look" goes back. Arriving from a product page (`/?with=<slug>#build`), the builder opens wearing that piece; a top takes the outer layer off so it shows. In 3D a stand-in colourway wears its base model (`model.from`), tinted (`model.tint`), read by `three/stage.ts`.

### Bag drawer and closing band
The bag is a right-hand dialog (max 460px) on paper with a 2px Ink left edge and 3px rules under its head and over its foot, sliding in 40px over 320ms. Its head is "Your bag" alone, with no woven K. There is no checkout button. The body scrolls: the lines (item names in Young Serif 19px with a 2px Clay underline), then "Wear it with", one piece from each category not in the bag. The foot holds the printed note, "Your bag waits here for launch." (Oat label, 3px Ink border, 10px corners, a 6px 6px Mustard offset block, Big Shoulders 900 26px head), then a "Keep looking" link. Taking a line out with minus at quantity 1 leaves "Took out the X, size Y. Put it back" in that line's own place (16px Stone, the link in Ink) until the bag closes or changes; focus moves to "Put it back", and after an undo back to the restored line. The closing band is Ink with Oat text, no motif, a Mustard underline on link hover, and the stacked dark logo (72px, 56px on phones), the close's one woven K besides the nav logo.

### Motion tokens
Ease `--k-ease` cubic-bezier(.16, 1, .3, 1); buttons 140ms, keyline 240 to 300ms, photos 400 to 500ms; GSAP defaults `expo.out` 0.8s; inner page titles rise by character, pictures open by clip from the bottom. The About word highlight runs on scroll with `data-moment-opts` `{"from":1,"to":0.8}`: the first word turns as the statement's top enters the screen, the last once its bottom is at 80% of the screen's height, so it finishes early (the kit's default is 0.85 to 0.45).

## Do's and Don'ts

### Do:
- **Do** use only the garments and the KAFI pigments for colour; print each piece on its own pigment from `lib/catalogue.ts`, the same everywhere it shows.
- **Do** keep text on Clay or Sage at 24px or more; put smaller words on an Oat chip, an Ink tag or the seal.
- **Do** keep Mustard to blocks and marks.
- **Do** print the keyblock off register by `--k-reg` (7px) with a 4px Ink line, and let hover bring it into register.
- **Do** set every headline and stamped label in the street cut (Big Shoulders Display, capitals) through the shared rule in `kafi.css`, and keep Young Serif for piece names and the About statement.
- **Do** keep the woven K to the nav logo plus at most one more per screen (About's brand mark, the footer's stacked logo), at 32px or more, drawn from `lib/logo.ts` (never retyped); the dark version on Ink, one-colour Oat on Sage, gaps between threads kept.
- **Do** build every list, grid and label from `lib/catalogue.ts`, so a new category or piece needs no redesign.
- **Do** keep the 3D builder as a secondary section that loads near view, with a still poster first, and call it "Build a look".
- **Do** lay the paper raster over Oat on every paper surface: `url("paper/oat-paper.webp") 0 0 / 360px 360px`.

### Don't:
- **Don't** set small text on Clay or Sage.
- **Don't** use Mustard for body text or large fields.
- **Don't** make the 3D builder the hero or load it with the first screen.
- **Don't** type a count of pieces or categories into copy or layout; a number shown is counted from the catalogue.
- **Don't** add blurred shadows, gradients or tints; depth is overlap and register.
- **Don't** bold Young Serif, set a headline in it, or add a fourth face; don't set the street cut in lowercase.
- **Don't** add a woven K to a screen that already has one besides the nav logo (no K in the bag head, no motif over a heading), or show it under 32px.
- **Don't** end the bag on a dead button; until launch it ends on the printed note and a next step.
