---
name: Voskel
description: A streetwear shop drawn as a transit network. Each product line is a coloured line, each product a station.
colors:
  enamel-white: "#f2f3ee"
  enamel-shade: "#e5e6e1"
  sign-black: "#101112"
  plate-black-raised: "#1c1d1e"
  muted-ink: "#5b5c5b"
  muted-ink-inverse: "#a3a4a1"
  line-cobalt: "#1846C8"
  line-vermilion: "#E8401C"
  line-signal-yellow: "#F2C200"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(56px, 10.8vw, 158px)"
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 118"
  line-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(64px, 12.5vw, 196px)"
    fontWeight: 900
    lineHeight: 0.82
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 118"
  sign-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(38px, 5.4vw, 88px)"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 116"
  stop-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(48px, 7.4vw, 112px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 116"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(30px, 1.72vw + 23.3px, 48px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(26px, 2.6vw, 40px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  station-name:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(20px, 1.7vw, 24px)"
    fontWeight: 700
    lineHeight: 1.15
    fontVariation: "'wdth' 108"
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0em"
rounded:
  plate: "4px"
  circle: "50%"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  gutter-phone: "24px"
  gutter-tablet: "48px"
  gutter-desktop: "80px"
  band: "clamp(14px, 3.6svh, 34px)"
components:
  button-primary:
    backgroundColor: "{colors.sign-black}"
    textColor: "{colors.enamel-white}"
    rounded: "{rounded.plate}"
    height: "44px"
    padding: "0 24px"
  button-primary-disabled:
    backgroundColor: "{colors.enamel-shade}"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.plate}"
  button-secondary:
    backgroundColor: "color-mix(in oklab, #101112 8%, #f2f3ee)"
    textColor: "{colors.sign-black}"
    rounded: "{rounded.plate}"
    height: "44px"
    padding: "0 24px"
  button-secondary-hover:
    backgroundColor: "color-mix(in oklab, #101112 14%, #f2f3ee)"
  station-plate:
    backgroundColor: "{colors.sign-black}"
    textColor: "{colors.enamel-white}"
    typography: "{typography.title}"
    rounded: "{rounded.plate}"
    height: "96px"
    padding: "0 20px"
  line-bullet:
    typography: "{typography.title}"
    rounded: "{rounded.circle}"
    size: "44px"
  size-chip:
    textColor: "{colors.sign-black}"
    rounded: "{rounded.plate}"
    height: "56px"
    padding: "0 12px"
  size-chip-selected:
    backgroundColor: "{colors.sign-black}"
    textColor: "{colors.enamel-white}"
    rounded: "{rounded.plate}"
  bag-drawer:
    backgroundColor: "{colors.enamel-white}"
    textColor: "{colors.sign-black}"
    width: "min(100vw, 460px)"
---

# Design System: Voskel

## Overview

**Creative North Star: "The Enamel Network"**

Voskel's shop is drawn as a transit network. A product line (jeans, hoodies, tees) is a coloured line; a product is a station on it; the visitor picks a line, rides it to a station, reads the size board and adds to the bag. The surface is vitreous-enamel signage: an enamel-white ground, sign-black lettering and plates, and one thick painted band per line. Everything a visitor reads is black on white or white on black. Colour appears only where a line is being pointed at.

The system is dense in type and sparse in ornament. Lettering is one variable family, Archivo, pushed wide and heavy for names and held at normal width for reading. Surfaces are flat. There are no cards, no gradients and no tinted panels; a thing is either the ground, a black plate, a band, a bullet or a photograph. Motion runs on one clock: lines draw, titles rise, states swap quickly.

The Voskel world sits on a third-party base layer, the design-taste-frontend kit in `public/assets` (`system.css` grid, spacing scale, buttons, nav, footer, the word-highlight moment). The kit is configured with `data-radius="sharp"` and `data-buttons="solid"` and re-skinned through its `--p-*` palette tokens. Everything specific to Voskel is in `public/voskel.css` (classes prefixed `vk-`) and the React components. This document describes the Voskel layer and names the kit only where it shows through.

**The Lines Are Data Rule.** Product lines live in `lib/catalogue.ts` and nowhere else. Each line record carries its own `color`, contrast `ink`, `letter` and `name`, and every surface (nav, hero network, ride panels, line page, product page, bag, footer) is generated by mapping over that array. A new line is a new record: a new colour, a new letter bullet and a new band from the same family of saturated enamel sign colours. Nothing in the system may depend on there being exactly three lines; counts shown in copy are computed (`lines.length`, `pieceCount`), and layouts are functions of the count.

**Key Characteristics:**
- Enamel-white ground, sign-black text and plates, colour reserved for line marks.
- One thick band, one lettered round bullet and one black plate per line, all generated from catalogue data.
- Archivo only: wide, heavy and uppercase for names; regular width for reading.
- Flat surfaces, 4px plate corners, perfect circles for every line mark.
- Motion draws lines and raises titles; reduced-motion visitors get the finished static page.

## Colors

A two-value signage palette (enamel white and sign black) plus one saturated enamel colour per product line.

### Primary
- **Sign Black** (`sign-black`): all reading text on the light ground, station plates, the primary button, selected size chips, 2px structural rules, focus rings, and the full ground of the dark "ride" section.
- **Enamel White** (`enamel-white`): the page ground, text on black plates and on the dark section, the hollow centre of station dots and interchange rings.

### Secondary
Line colours. These are the current values of `color` in `lib/catalogue.ts`; the catalogue, not this file, is where a line is added or changed.
- **Cobalt** (`line-cobalt`): the Jeans line. Bullet letter is set in enamel white.
- **Vermilion** (`line-vermilion`): the Hoodies line. Bullet letter is set in sign black.
- **Signal Yellow** (`line-signal-yellow`): the Tees line. Bullet letter is set in sign black.

Each line also stores an `ink` value, the colour of anything printed on top of the line colour (bullet letter, a hovered plate's text). It is chosen per line for contrast: light ink on dark lines, sign black on bright ones.

### Neutral
- **Enamel Shade** (`enamel-shade`): photo placeholders behind loading images, hover fill on icon buttons in the bag, the disabled checkout button.
- **Plate Black Raised** (`plate-black-raised`): photo placeholder inside the dark ride section.
- **Muted Ink** (`muted-ink`): footer column headings and legal line, disabled button text.
- **Muted Ink Inverse** (`muted-ink-inverse`): the "More lines will be added" note on the dark section.
- **Hairlines** are sign black (or the current text colour) mixed toward transparent: 28% between stations, 16% between bag items, 30% for an unselected size chip border.

### Named Rules
**The Line Mark Rule.** A line colour is applied through two inline custom properties, `--line` and `--line-ink`, set from the catalogue by `lineVars()`. It appears only in line marks: bands, bullets, station dot rings, the underline of a link that travels along a line, the flying dot on add-to-bag, and the fill of a station plate on hover. It is never a text colour, a section background or a button colour.

**The Same Family Rule.** A new line's colour is a saturated, opaque enamel sign colour that reads clearly against both enamel white and sign black and is distinct from the lines already running. It ships with its own `ink` chosen for contrast on that colour.

## Typography

**Display Font:** Archivo variable (width 62 to 125, weight 400 to 900), with system-ui fallback
**Body Font:** Archivo at normal width, with system-ui fallback

**Character:** One grotesque used two ways. Stretched wide and set heavy and tight it behaves like painted station lettering; at normal width and regular weight it is a plain, quiet reading face. Numerals are tabular everywhere.

### Hierarchy
- **Display** (900, clamp(56px, 10.8vw, 158px), line-height 0.8, width 118%, uppercase, -0.04em): the brand name in the home hero only.
- **Line title** (900, clamp(64px, 12.5vw, 196px), 0.82, width 118%, uppercase): the line name on a line page, beside its bullet.
- **Sign title** (900, clamp(38px, 5.4vw, 88px), 0.9, width 116%, uppercase): the product name on a product page.
- **Stop title** (800, clamp(48px, 7.4vw, 112px), 0.9, width 116%, mixed case): the line name heading each panel of the ride.
- **Headline** (800, clamp(30px, 1.72vw + 23.3px, 48px), 1.1, width 112%, -0.025em): section headings and the closing call. The home statement paragraph uses the same size at weight 700, width 108%.
- **Title** (800, clamp(26px, 2.6vw, 40px), 1, width 112%): the name on a station plate. Station names in lists step down to 700, clamp(20px, 1.7vw, 24px), width 108%.
- **Lead** (400, 18px, 20px from 1024px, line-height 1.45): the one or two sentences under a title. Kept to 34 to 44ch.
- **Body** (400, 16px, 1.55): supporting copy, notes, bag meta. 16px is the floor; nothing in the Voskel layer is set smaller.
- **Label** (600, 18px, width 100%): breadcrumb ("Jeans line, stop 1 of 3"), "Change here for", line links. Button labels are 500 at 16px. Labels are sentence case, never uppercase or letterspaced.

### Named Rules
**The Width Is The Voice Rule.** Hierarchy is carried by width and weight, not by a second typeface. Names (brand, line, product, station) are wide (104% to 118%) and heavy (700 to 900). Reading text is always width 100%.

**The Uppercase Is For Names Rule.** Uppercase appears only on the brand name and on the page-level line and product titles. Headings, plates, labels and buttons are sentence or title case.

## Layout

The kit supplies the frame: a centred container of 1280px with side gutters of 24px on a phone, 48px from 640px and 80px from 1024px; a fixed top nav 72px tall (56px on a phone); and sections sized to one screen with 120px top and 72px bottom padding (96px and 48px on a phone). Voskel sections that hold variable amounts of catalogue content opt out of the fixed screen and grow (`height: auto; min-height: 100svh`).

The Voskel layer switches layout at one breakpoint, 900px.

- **Home hero.** From 900px: copy is anchored top left (at most 62% wide), an SVG network fills the section behind it, and the station plates are absolutely placed down the right edge (each `min(32%, 420px)` wide). Band paths and plate positions come from one function of the line count: bands share a trunk at about two thirds of the height, spaced 4.6% apart, then fan out to plates spread evenly between 30% and 84% of the height. Below 900px the network and rings are hidden and the plates become a stacked list under the copy, bleeding off the left edge.
- **The ride.** A sign-black section with one panel per line. From 900px with motion allowed, the section pins and the panels (each 100vw: copy, station list, photograph in 4fr 5fr 3fr columns) travel sideways under the scroll. Otherwise the panels stack vertically with 64px between them.
- **Line page.** Band across the full width under the nav, bullet and title, lead, then two columns (5fr 6fr, 64px gap): the station board on the left, photographs on the right. One column below 900px.
- **Product page.** Same band and frame. Two columns (6fr 5fr): breadcrumb, title, fit, detail, size board, add to bag and next stop on the left; one 4:5 photograph on the right.
- **Closing.** The home page ends on the kit's full closing section with a photograph; inner pages end on a short footer with no photograph.

Spacing follows the kit's 4px-based scale (4, 8, 12, 16, 24, 32, 48, 64, 96). Rhythm is deliberately uneven: 8 to 20px inside a component, 28 to 56px between blocks, and a 2px black rule with 20 to 24px of padding where a page changes subject.

**The Count-Free Layout Rule.** Any layout that places lines must be a function of `lines.length`. The hero network already handles one line (a single plate at 57%) and spreads any number between fixed bounds; line pages handle one photograph or several; "Change here for" and the next-stop link disappear when there is nothing else to change to.

## Elevation & Depth

Flat. Depth is carried by value contrast: black plates on the white ground, the white ground giving way to a full black section, and bands passing behind plates. There is no shadow on plates, buttons, photographs or the nav.

### Shadow Vocabulary
- **Drawer edge** (`box-shadow: -24px 0 60px -30px rgba(16, 17, 18, .45)`): the bag drawer only, with a 50% sign-black backdrop over the page.
- **Train halo** (`box-shadow: 0 0 0 3px #f2f3ee`): a solid ring around the ride's progress marker. It is an outline, not a cast shadow.

### Named Rules
**The Painted Flat Rule.** Enamel signs do not float. Only something that genuinely sits over the page (the bag drawer) may cast a shadow.

## Shapes

Three shapes, each with one meaning.

- **Circle** (50%): anything that marks a line or a point on a line. Line bullets, station dots (white centre, 5px line-colour ring), board markers (9px ring), interchange rings, the ride's train marker, the add-to-bag flying dot.
- **Plate** (4px radius): rectangular things a visitor reads or presses. Station plates, size chips, photograph frames, icon buttons in the bag.

Bands are square-ended rectangles with no radius; SVG band paths use butt caps. Structural rules are 2px sign black; list dividers are 1px hairlines. The "more to come" stub is an 8px dashed rule 120px long.

## Components

### Line bullet
The line's identity at any size: a filled circle in the line colour with the line's single letter in the line's ink (Archivo 800, width 100%, letter height half the diameter).
- **Sizes in use:** 18px footer, 22px nav, 32 to 40px inline links and bag rows, 44px default, 56px on hero plates, up to 104px on ride panels and 168px beside a line title. Size is set with `--b`.
- **Behaviour:** decorative (`aria-hidden`); the line name always appears as text beside it.

### Band
A solid bar of the line colour. Height is `clamp(14px, 3.6svh, 34px)` as a page band and 10px in the ride's rail. On line and product pages one band runs edge to edge under the nav and scales in from the left on load. In the home hero the bands are 34-unit SVG strokes that draw themselves.

### Station plate
The primary action for a line or a product. Tactile, blunt, sign-like.
- **Shape:** 4px corners, 96px tall (80px on a phone), 20px side padding.
- **Colour:** sign-black fill, enamel-white text. Bullet at left, name in Title type, "Shop jeans" with a 14px arrow at right.
- **Hover (fine pointers):** the plate fills with its line colour and its text takes the line's ink; the bullet inverts to sign black; the arrow moves 4px right. 150ms. On the home hero the plates also lean slightly toward the pointer.
- **Active:** scales to 0.985.
- **Board variant (line page):** auto height (104px minimum), a ringed station marker instead of a bullet, the product name with its fit on a second line at 16px.

### Station list
Rows separated by 28% hairlines, 64px minimum height. Each row: station dot, station name, fit description right-aligned (hidden below 900px). Hover fills the dot with the line colour and underlines the name (2px, 5px offset).

### Line link
An inline link that travels along a line: 600 weight, 18px, 2px underline in the line colour, 14px arrow that moves 4px on hover. Used for "See the jeans line", next stop, and the bag's empty state.

### Buttons
From the kit, in its solid configuration with the same 4px corner as the plates.
- **Primary:** sign-black fill, enamel-white label (500, 16px), 44px tall, 24px side padding, a small chevron after the label that moves 3px on hover. One per view: Add to bag on a product, Shop jeans in the closing.
- **Secondary:** enamel-white fill with a sign-black hairline border; a faint fill on hover. Used for the Bag button in the nav.
- **Disabled:** enamel-shade fill, muted-ink label, not-allowed cursor. Used for "Checkout opens at launch".
- **Active:** 1px down and 0.985 scale.

### Size board
Radio inputs drawn as chips.
- **Style:** 56px square minimum, 4px corners, 2px border of sign black at 30%, transparent fill, 700 weight 18px numerals.
- **Hover:** border goes to full sign black. **Selected:** solid sign-black fill with enamel-white text.
- **Focus:** 3px sign-black outline at 3px offset, the system-wide focus ring.
- **Error:** a 600-weight sentence preceded by a 12px sign-black dot ("Pick a size first, then add it to the bag."). No red is used; colour belongs to lines.
- **Confirmation:** the note under the button becomes "Loose Jean, size 32, is in your bag." and a "See your bag" line link appears. A dot in the line colour flies from the button to the Bag button (GSAP Flip, 0.7s).

### Navigation
The kit's fixed split nav: line links with 22px bullets on the left, the wordmark (Archivo 800, width 118%, uppercase) centred, the Bag button on the right, a 1px hairline beneath. Current line carries a 2px underline. Below 1024px the links collapse behind a round menu toggle. The nav links are generated from the catalogue.

### Bag drawer
A native `dialog` anchored to the right edge, `min(100vw, 460px)` wide and full height, enamel white. Header and footer are separated by 2px sign-black rules; items are divided by 16% hairlines. Each item: 40px line bullet, product name, size, and 44px quantity buttons. The footer states that checkout is not connected and holds the disabled primary button. Opens with a 40px slide and fade over 320ms; page scrolling stops while it is open.

### Change here for
The cross-line switch at the foot of line and product pages: a 2px rule, the phrase "Change here for", then every other line as a 32px bullet and its name. It lists all other lines, however many there are.

### Photographs
Framed at 4px radius, cropped by `object-fit: cover` with an optional per-photo focal point from the catalogue (`pos`). Ratios in use: 4:3 lead, 4:5 portrait. Photographs drift slightly slower than the page inside their frames. All current photographs are stand-ins and are marked `data-source="stand-in"`.

### Motion
Lenis smooth scrolling is driven by the GSAP ticker and ScrollTrigger reads from it, so the site has one clock. Defaults are `expo.out` at 0.8s; line drawing uses `power3.inOut`.
- **Lines draw.** Hero bands draw with DrawSVG (1.25s, 0.12s apart); page bands scale in from the left (1.1s).
- **Titles rise.** Display and page titles are split into characters that rise from below their baseline (SplitText, 0.9 to 0.95s).
- **Plates arrive as their band lands**, then supporting copy fades up 14 to 16px.
- **Scroll reveals** happen once, in reading order, 28px rise with 0.08s stagger.
- **The ride** pins and scrubs sideways from 900px; a ringed marker travels along the rail to show progress.
- **States swap fast:** hover and selection changes are 150 to 180ms colour swaps, with no bounce.
- **Reduced motion:** every animation above is inside one `matchMedia`; with reduced motion the page is static, natively scrolled, and the ride stacks vertically.

## Do's and Don'ts

### Do:
- **Do** add a line by adding one record to `lib/catalogue.ts` with its own `color`, `ink`, `letter`, `name`, photos and products. The nav, hero network, ride, line page, product pages, bag and footer pick it up.
- **Do** give a new line a saturated enamel colour from the same family as cobalt, vermilion and signal yellow, plus an `ink` that reads on it.
- **Do** apply line colour through `--line` and `--line-ink` on the nearest container, and only to line marks: bands, bullets, dot rings, line-link underlines, plate hover.
- **Do** set every piece of reading text in sign black on enamel white, or enamel white on sign black.
- **Do** compute any count shown in copy or layout from the catalogue (`lines.length`, `pieceCount`, `products.length`).
- **Do** use circles for line marks, 4px corners for plates and buttons alike.
- **Do** keep reading text at 16px or larger, at width 100%, and put width and weight on names.
- **Do** keep every animation inside the single `matchMedia` in `components/Motion.tsx` so reduced-motion visitors get the static page.
- **Do** mark stand-in photographs and say plainly what is not built (prices, checkout).

### Don't:
- **Don't** write the number of lines, or a line's name or colour, into a component, stylesheet or sentence. No "three lines", no `nth-child(3)`, no per-line class.
- **Don't** design a layout that only works for three lines. Test it in the mind with one line and with six.
- **Don't** use a line colour for text, for a section background, for a button fill or as a generic accent.
- **Don't** introduce a colour that is not a line. Errors, confirmations and disabled states are expressed in black, white and the two neutrals.
- **Don't** add shadows to plates, buttons or photographs; only the bag drawer casts one.
- **Don't** add a second typeface, uppercase labels or letterspaced small caps. Uppercase is for the brand, line and product titles.
- **Don't** round plates beyond 4px or give bands rounded ends.
- **Don't** state or imply that the range is fixed at its current size. The range will grow.

## Addendum: the look builder (2026-11-14)

- **What it is:** the home hero can swap to a 3D look builder (`components/dressup/FittingRoom.tsx`, `three/stage.ts`). The network hero stays the default and the fallback when WebGL is missing.
- **3D garments:** each is built from that product's own front and back photographs (`models3d/mesh/inflate.py`): the outline comes from the photo, the volume from inflating the outline, the surface is the photo. They are shown worn together on an invisible mannequin, on the enamel-white ground with a soft floor shadow.
- **Entry:** a station-plate button in the hero (`.vk-go`): sign black, 64px, a three-band mark drawn from the lines, an arrow that moves on hover. It belongs to the plate family, not the 44px button pair.
- **The switch:** one reversible GSAP timeline, about 1.4s in and 1.8x faster out. The name drops behind its mask and the bands retract; a three-band platform line draws across at floor level and ends in a terminus ring; the heading rises, the picker swaps in, and the outfit is revealed by a wipe up from the platform. The page's scroll is held meanwhile. If the models are late, a train ring runs the platform until they arrive; there is no loading text. Reduced motion gets a 200ms cross-fade.
- **Layers:** the hero carries both views. `data-view` on the hero is unset (network), `switching` (builder laid over the network at the hero's locked height) or `fitting` (builder alone, in flow).
- **Picker:** one block per line (bullet, name, count), each a sideways-scrolling row of photo tiles (`.vk-tile`). A tile is the product's own front cut-out (`public/pieces/<slug>.webp`, made by `models3d/mesh/thumbs.py`) on the surface grey with its name under it. Worn = sign-black frame plus an "On" chip carrying the line's dot. On a short laptop screen tiles become rows; on a phone the lines sit side by side in one strip under the pinned stage.
- **Putting on, taking off:** the tile's photo travels to the stage (Flip, 0.38s) and dissolves as the piece drops into place; a piece taken off lifts and fades in 0.2s.
- **Buying:** a sticky summary (thumbnails of what is worn, the count, "Buy this look"), then the size board (`.vk-size`) with each piece's thumbnail and fit.
- **Rule:** garment colour is the product's own. Line colour still appears only in bullets, dots and bands.
- **Rule:** a product joins the stage by having `public/models/<slug>.glb`, `public/pieces/<slug>.webp` and a `model` entry in `lib/catalogue.ts`; nothing in the stage depends on which lines exist.
