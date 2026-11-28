---
name: KAFI
description: A casual and streetwear shop printed like a folk woodblock. Flat Clay, Sage and Mustard blocks behind each garment, the Ink keyblock a hair off register, on flecked Oat paper.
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
  display: { fontFamily: "Young Serif, Georgia, serif", fontSize: "clamp(44px, 4.4vw, 64px)", fontWeight: 400, lineHeight: 1.04, letterSpacing: "-0.015em" }
  display-phone: { fontFamily: "Young Serif, Georgia, serif", fontSize: "40px", fontWeight: 400, lineHeight: 1.04, letterSpacing: "-0.015em" }
  page-title: { fontFamily: "Young Serif, Georgia, serif", fontSize: "clamp(52px, 7vw, 104px)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.01em" }
  product-title: { fontFamily: "Young Serif, Georgia, serif", fontSize: "clamp(44px, 5.4vw, 80px)", fontWeight: 400, lineHeight: 1.02, letterSpacing: "-0.015em" }
  closing-title: { fontFamily: "Young Serif, Georgia, serif", fontSize: "clamp(40px, 6vw, 88px)", fontWeight: 400, lineHeight: 1.04, letterSpacing: "-0.015em" }
  headline: { fontFamily: "Young Serif, Georgia, serif", fontSize: "clamp(36px, 4.2vw, 60px)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.01em" }
  builder-title: { fontFamily: "Young Serif, Georgia, serif", fontSize: "clamp(32px, 3.4vw, 48px)", fontWeight: 400, lineHeight: 1.05 }
  statement: { fontFamily: "Young Serif, Georgia, serif", fontSize: "clamp(28px, 3.3vw, 48px)", fontWeight: 400, lineHeight: 1.16, letterSpacing: "-0.012em" }
  title: { fontFamily: "Young Serif, Georgia, serif", fontSize: "24px", fontWeight: 400, lineHeight: 1.1 }
  lead: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "19px", fontWeight: 400, lineHeight: 1.55 }
  body: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "18px", fontWeight: 400, lineHeight: 1.5 }
  body-small: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "16px", fontWeight: 400, lineHeight: 1.5 }
  label: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "17px", fontWeight: 600, lineHeight: 1 }
  label-small: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "15px", fontWeight: 600, lineHeight: 1 }
  caption: { fontFamily: "Work Sans, system-ui, sans-serif", fontSize: "14px", fontWeight: 500, lineHeight: 1.3 }
rounded:
  hairline: "2px"
  control: "8px"
  tile: "10px"
  card: "12px"
  frame: "18px"
  round: "50%"
  pill: "999px"
  arch: "999px 999px 18px 18px"
  arch-small: "999px 999px 14px 14px"
  hand-cut: "14px 18px 12px 16px"
spacing:
  key-line: "3px"
  button-offset: "5px"
  off-register: "7px"
  card-inset: "18px"
  gutter: "24px"
  drawer-inset: "24px"
  frame-inset: "clamp(24px, 4vw, 56px)"
components:
  button-primary: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}", typography: "{typography.label}", rounded: "{rounded.control}", height: "54px", padding: "0 26px" }
  button-primary-register: { backgroundColor: "{colors.clay}", rounded: "{rounded.control}" }
  button-secondary: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", typography: "{typography.label}", rounded: "{rounded.control}", height: "54px", padding: "0 26px" }
  button-secondary-hover: { backgroundColor: "{colors.oat-deep}" }
  button-disabled: { backgroundColor: "{colors.oat-deep}", textColor: "{colors.stone}" }
  chip: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.pill}", height: "44px", padding: "0 18px" }
  chip-hover: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}" }
  card: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.card}" }
  card-band: { backgroundColor: "{colors.clay}", textColor: "{colors.ink}", typography: "{typography.title}", padding: "14px 18px 12px" }
  card-category: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.pill}", padding: "4px 10px" }
  size-cell: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.control}", height: "52px" }
  size-cell-checked: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}" }
  view-tab: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.pill}", height: "52px", padding: "0 18px 0 6px" }
  view-tab-pressed: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}" }
  tile: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", rounded: "{rounded.tile}" }
  tile-on: { backgroundColor: "{colors.mustard}", textColor: "{colors.ink}", typography: "{typography.label-small}", rounded: "{rounded.pill}", padding: "5px 10px" }
  seal: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", typography: "{typography.caption}", rounded: "{rounded.round}", size: "112px" }
  print-arch: { backgroundColor: "{colors.clay}", rounded: "{rounded.arch}" }
  print-sun: { backgroundColor: "{colors.mustard}", rounded: "{rounded.round}" }
  builder-stage: { backgroundColor: "{colors.sage}", rounded: "{rounded.arch}" }
  nav: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}" }
  bag-drawer: { backgroundColor: "{colors.oat}", textColor: "{colors.ink}", width: "min(100vw, 460px)" }
  closing: { backgroundColor: "{colors.ink}", textColor: "{colors.oat}" }
---

# Design System: KAFI

## Overview

**Creative North Star: "The Folk Woodblock Print"**

Every KAFI piece is shown the way a folk woodblock print is pulled: a flat pigment block laid down first, the garment's own photograph on it, and the Ink keyblock line printed over the top a hair off register, all on Oat paper with a faint shell-fleck tooth. The clothes lead every screen. Colour is a short run of printing inks, never a gradient; depth comes from blocks overlapping, never from blur.

The form comes from the catalog source `posters-covers-sleeves-dong-ho-shell-ground` (Dong Ho folk prints on shell-ground paper), which the owner chose in Impeccable's picker on 2026-11-28. It is the source of the form only; this system is not seeded from a catalog `world:` line. It replaces the earlier "Topstitch" look (stitching, slab type, patches, denim) entirely. The palette, logo and drawn wordmark are the binding KAFI brand kit.

Density is calm and poster-like: one large print per hero, framed card prints in a grid, generous Oat space between. Motion is one GSAP clock with Lenis: short eased layer arrivals, no looping decoration, and reduced motion shows the finished print.

**Key Characteristics:**
- Oat paper ground with a 360px tiling shell-fleck raster (`public/paper/oat-paper.webp`).
- Flat pigment blocks (Clay, Sage, Mustard) behind garments, assigned in turn.
- An Ink keyblock line (3px) offset by `--k-reg` (7px) right and up; on hover it slides into register.
- Arched print panels, round stamped seals, framed cards with pigment header bands, double printed rules.
- Young Serif for headings at one weight; Work Sans for reading text and labels.
- The woven K is the one folk motif.

## Colors

The KAFI brand kit read as printing inks: one warm black keyblock, three flat pigments, one paper.

### Primary
- **Keyblock Ink** (ink): all text, every keyline and rule, the primary button, the closing band and footer. The warm black of the logo's upright thread.

### Secondary
- **Clay Block** (clay): the hero arch, the first pigment in rotation, the off-register block under the primary button, link underlines, the caret, the size-cell focus ring, the error dot, the flying add-to-bag dot, and the highlighted words of the about statement (display size only).
- **Sage Field** (sage): the 3D builder's arched stage and the second pigment in rotation.

### Tertiary
- **Mustard Sun** (mustard): the hero's sun disc, the third pigment in rotation, the "On" tag on a builder tile, text selection, and the footer link hover underline.

### Neutral
- **Oat Paper** (oat): page ground (under the paper raster), cards, chips, seals, size cells, drawer. Also the theme colour (`#F3EEE4`).
- **Deep Oat** (oat-deep): hover fill for secondary buttons, view tabs, round icon buttons and size cells; the disabled button; thumb grounds; the closing paragraph colour on Ink.
- **Stone** (stone): secondary text on Oat (fit lines, size ranges, crumbs, notes, bag meta), disabled text, scrollbar thumb.
- **Raised Ink** (ink-raised): the inverse surface token for the kit (`--p-inv-surface`).
- **Muted on Ink** (muted-on-ink): secondary text on Ink (footer legal line, `--p-inv-muted`).
- **Rule on Ink** (rule-on-ink): the 2px rule above the footer links.
- **Drawer backdrop** (backdrop): Ink at 55% behind the open bag.
- Hairlines are mixes, not tokens: `--line` is Ink 16% in oklab, `--line-strong` Ink 40% (bag item dividers).

### Named Rules
**The Garments and Pigments Rule.** The only colour on a page is the garments' own photographs and the KAFI pigments. No other hue, no gradient, no tint over a photograph.

**The Large Type Only Rule.** No small text on Clay or Sage. Text printed straight on a Clay or Sage block is display size (24px or more, Ink: 4.2:1 on Clay, 4.6:1 on Sage). Anything smaller sits on an Oat chip or seal.

**The Mustard Rule.** Mustard is for small labels and pigment blocks: the sun, a pigment block, the "On" tag (Ink text, 6.9:1). Never body text, never a whole section.

**The Rotation Rule.** Pieces take pigments in turn (`clay`, `sage`, `mustard`, via `data-pigment` and `--pig`), so neighbouring prints never share one.

## Typography

**Display Font:** Young Serif (with Georgia, serif)
**Body Font:** Work Sans (with system-ui, sans-serif), weights 400, 500, 600, 700 loaded

**Character:** Young Serif is a soft, ink-swollen serif that reads like a cut block title; Work Sans is plain and even, so prices, sizes and instructions stay clear. Numbers are tabular site-wide.

### Hierarchy
- **Display** (400, clamp(44px, 4.4vw, 64px), 1.04; 40px on phones, max 11ch): the home hero headline.
- **Page title** (400, clamp(52px, 7vw, 104px), 1.05): the Shop page head.
- **Product title** (400, clamp(44px, 5.4vw, 80px), 1.02): a piece's name on its page.
- **Closing title** (400, clamp(40px, 6vw, 88px), 1.04, max 16ch): the Ink closing band.
- **Headline** (400, clamp(36px, 4.2vw, 60px), 1.05; 31px on phones): section heads and the builder title.
- **Builder title** (400, clamp(32px, 3.4vw, 48px), 1.05; 26px on phones): "Build a look" when the builder is open.
- **Statement** (400, clamp(28px, 3.3vw, 48px), 1.16, max 26ch): the about paragraph, its key words in Clay.
- **Titles** (Young Serif 400): drawer head 28px; "Wear it with" 26px; card name 24px; mini print name 23px (18px on phones); More soon 22px (17px on phones); builder category 21px; seal word 20px (17px on phones); bag item name 19px.
- **Lead** (Work Sans 400, 19px, 1.55, 34 to 48ch; 17px on phones): hero lead, page intros, closing paragraph.
- **Body** (400, 18px, 1.5 to 1.55, max 44ch): product detail, builder intro, empty bag.
- **Body small** (16px): notes, bag meta, legends, errors, size labels, footer of the drawer.
- **Label** (600, 17px, 1): buttons, text links (1.3), footer and "wear it with" links. Nav links 600.
- **Label small** (600, 15px, 1): card category pill, "On" tag; card foot, crumb and legal line are 15px.
- **Caption** (500, 14px, 1.3; 13px on phones): the seal's sample line. Mini print fit line 15px (14px on phones).

### Named Rules
**The One Weight Rule.** Young Serif is set at 400 only; h1, h2 and h3 are never bolded. Emphasis inside display text is colour (Clay), not weight.

**The Floor Rule.** Nothing on the site is set below 13px, and only the phone seal goes that small.

## Layout

A 12-column grid from 900px up (gutter from the kit, 24px), single column below 899px. The kit's fixed nav sets `--nav` (56px, 72px wide) and every section pads under it.

- **Home hero:** words in columns 1 to 4, the print in 5 to 9, the next pieces as small prints in 10 to 12 ending in a "More soon" Ink block. On phones the print comes first (38svh), then words and full-width buttons; the side prints hide.
- **New in:** cards auto-fill at min 280px; on phones they become a snap-scrolling row at 78% width.
- **Try pieces on:** a secondary section below New in; words in columns 1 to 5, the Sage stage sticky in 7 to 12. Open, it becomes intro and buy block (1 to 4), stage (5 to 9), picker (10 to 12).
- **Inner pages (Shop, Product):** the content is framed like a print: a 2px Ink keyline, 18px corners, `frame-inset` padding, paper ground. The frame drops on phones. Product grid is 6fr / 5fr with a 64px gap; the view sticks under the nav.
- **About:** the statement in columns 1 to 7, a rack of back views in 8 to 12, the middle print lifted 36px.
- Section heads gap clamp(24px, 3.4svh, 40px); card grid gap clamp(18px, 2.4vw, 32px).

### Named Rules
**The Open Range Rule.** The range is open, so nothing depends on counts. Pages, nav, footer, grids, pigments and the builder are built from `lib/catalogue.ts`; adding a category or piece is adding an entry. Grids auto-fill, pigments rotate, copy never states a fixed number of pieces.

**The Builder Is Not the Hero Rule.** The 3D builder is never the hero. It is a section further down the home page on the Sage field, its WebGL loaded only when it comes within 600px of view; the hero is always a garment printed large.

## Elevation & Depth

Flat. Depth is printed, not lit: blocks overlap and the Ink keyblock sits off register over its pigment block. There are no blurred shadows anywhere.

### Shadow Vocabulary
- **Seal ring** (`box-shadow: 0 0 0 4px var(--k-oat), 0 0 0 6px var(--k-ink)`): the stamped seal's outer double ring.
- **Pressed tile ring** (`box-shadow: 0 0 0 3px var(--k-oat), 0 0 0 5px var(--k-ink)`): a builder tile that is on.
- **Cell divider** (`box-shadow: inset 2px 0 0 var(--k-ink)`): between size cells.

### Named Rules
**The Off Register Rule.** The keyblock prints off register by `--k-reg`: `translate(7px, -7px)` for the 3px keyline over arches and the stage; small prints use 5px or 6px right, 4px or 5px up with a 2.5px line. On hover it slides to `translate(0, 0)`, into register.

**The Printed Twice Rule.** The primary button is printed twice: the Ink button over a Clay block of the same shape offset 5px right and down. Hover closes the gap to 3px, pressing closes it fully. This is the only offset block outside a print.

## Shapes

- **Arch** (999px 999px 18px 18px): the hero print, the product view frame, the builder stage. Small prints use 999px 999px 14px 14px.
- **Hand-cut** (14px 18px 12px 16px): the hero's small side prints, slightly uneven like a cut block.
- **Round** (50%): the sun, seals, turn buttons, close and quantity buttons, the error and fly dots, view-tab thumbs.
- **Pill** (999px): chips, card category, view tabs, the "On" tag.
- **Soft rectangles:** buttons, thumbs and the size run 8px; builder tiles 10px; cards 12px; inner page frames 18px; motif rules 2px.
- **Rules:** borders are 2px Ink (cards, chips, nav, drawer, size run); 1.5px on the category pill. The nav carries a double rule (2px, then 1px 7px below), page heads a 6px double rule.

## Components

### Buttons
- **Shape:** soft rectangle (8px), 54px tall (44px in the nav), 26px side padding, Work Sans 600 17px.
- **Primary:** Ink with Oat text, printed over its Clay block (see The Printed Twice Rule). Hover nudges 2px down-right; active 5px.
- **Secondary:** Oat with a 2px Ink border; hover Deep Oat; active 1px down.
- **Disabled:** Deep Oat with Stone text, the Clay block removed.
- **Text link ("golink"):** 600 17px with a 2px Clay underline at 7px offset and a 14px arrow that moves 4px on hover; underline turns Ink on hover. Min 44px tall.
- **Focus:** 3px Ink outline at 3px offset site-wide.

### Chips
- **Style:** Oat pills with a 2px Ink border, 600 weight, 44px min height; hover fills Ink with Oat text. Used for the Shop page's category links.

### Cards (framed prints)
- **Corner Style:** 12px, 2px Ink border, Oat ground, no shadow.
- **Band:** the piece's pigment as a header band with the name in Young Serif 24px Ink and the category on an Oat pill (15px).
- **Print:** an arch-small pigment block with the photo on it and the keyline offset 6px, -5px; hover (fine pointers) lifts the card 2px, brings the keyline into register and scales the photo 1.03.
- **Foot:** fit (600) and size range in Stone, 15px, "sample" stated.

### Inputs / Fields (the size run)
- **Style:** one strip of fixed cells (max 64px each, 52px tall) inside a 2px Ink border, 8px corners, Oat ground, like a run printed on a size label.
- **Hover / Checked / Focus:** Deep Oat / Ink fill with Oat text / 3px Clay inset outline.
- **Error:** a 16px 600 line with a 10px Clay dot.

### Navigation
- Fixed, Oat with paper raster, horizontal logo 46px tall, links Work Sans 600; the current page carries a 3px Clay underline. The bag is a secondary button showing its count. Double printed rule under it.

### The Print (signature)
The hero's featured piece: a Mustard sun, a Clay arch, the Ink keyblock off register, the garment, and a 112px round seal (92px on phones) naming the category and size range. On load it is pulled layer by layer (sun from 0.6 scale, arch, keyblock landing a little off with `back.out(1.4)` and settling, piece rising 26px, seal stamped from 1.35 scale and -24 degrees), side prints staggered 0.09s. Product pages reuse the arch frame with Front, Back and "Turn it" pill tabs.

### Builder tiles and stage
Sage arch stage with the offset keyline; Oat tiles (10px, 2px Ink border) with an Oat/Ink double ring when on and a Mustard "On" tag; round 48px Oat turn buttons; a sticky buy bar on paper with a 2px Ink top rule.

### Bag drawer and closing band
The bag is a right-hand dialog (max 460px) on paper with a 2px Ink left edge, sliding in 40px over 320ms; its checkout button stays disabled and says checkout opens at launch. The closing band is Ink with Oat text, the motif in its Oat-on-Ink form, a Mustard underline on link hover, and the stacked dark logo.

### Motion tokens
Ease `--k-ease` cubic-bezier(.16, 1, .3, 1); buttons 140ms, keyline 240 to 300ms, photos 400 to 500ms; GSAP defaults `expo.out` 0.8s; inner page titles rise by character, pictures open by clip from the bottom.

## Do's and Don'ts

### Do:
- **Do** use only the garments and the KAFI pigments for colour; put each piece on a flat pigment block, rotated clay, sage, mustard.
- **Do** keep text on Clay or Sage at 24px or more; put smaller words on an Oat chip or seal.
- **Do** keep Mustard to small labels and pigment blocks.
- **Do** print the keyblock off register by `--k-reg` (7px) with a 3px Ink line, and let hover bring it into register.
- **Do** show the woven K once per screen, at 32px or more, drawn from `lib/logo.ts` (never retyped); the dark version on Ink, one-colour Oat on Sage, gaps between threads kept.
- **Do** build every list, grid and label from `lib/catalogue.ts`, so a new category or piece needs no redesign.
- **Do** keep the 3D builder as a secondary section that loads near view, with a still poster first.
- **Do** lay the paper raster over Oat on every paper surface: `url("paper/oat-paper.webp") 0 0 / 360px 360px`.

### Don't:
- **Don't** set small text on Clay or Sage.
- **Don't** use Mustard for body text or large fields.
- **Don't** make the 3D builder the hero or load it with the first screen.
- **Don't** write a count of pieces or categories into copy or layout.
- **Don't** add blurred shadows, gradients or tints; depth is overlap and register.
- **Don't** bold Young Serif or add a second display face.
- **Don't** repeat the woven K on a screen or show it under 32px.
