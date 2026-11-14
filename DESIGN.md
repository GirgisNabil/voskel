---
name: Voskel
description: A clothing brand's shop built like a garment. Cloth grounds, copper stitching, tan patches, and the clothes themselves in 3D.
colors:
  cloth: "#2f4c94"
  cloth-deep: "#26407f"
  raw-indigo: "#161d36"
  raw-indigo-raised: "#1f2848"
  ecru: "#e9e2d0"
  ecru-deep: "#dcd3bc"
  thread: "#d6843a"
  patch: "#c0935f"
  muted-on-cloth: "#c9cde0"
  muted-on-raw: "#b4b9cf"
  muted-on-ecru: "#4a5068"
  drawer-shadow: "rgba(10, 14, 30, .6)"
  drawer-backdrop: "rgba(22, 29, 54, .6)"
typography:
  display:
    fontFamily: "Alfa Slab One, Rockwell, Roboto Slab, serif"
    fontSize: "clamp(60px, 20.4vw, 372px)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "-0.02em"
  page-title:
    fontFamily: "Alfa Slab One, Rockwell, Roboto Slab, serif"
    fontSize: "clamp(64px, 13vw, 200px)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.02em"
  product-title:
    fontFamily: "Alfa Slab One, Rockwell, Roboto Slab, serif"
    fontSize: "clamp(40px, 5.6vw, 84px)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  closing:
    fontFamily: "Alfa Slab One, Rockwell, Roboto Slab, serif"
    fontSize: "clamp(44px, 8.6vw, 132px)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Alfa Slab One, Rockwell, Roboto Slab, serif"
    fontSize: "clamp(40px, 6.2vw, 92px)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  subhead:
    fontFamily: "Alfa Slab One, Rockwell, Roboto Slab, serif"
    fontSize: "clamp(32px, 4.4vw, 68px)"
    fontWeight: 400
    lineHeight: 0.98
  title:
    fontFamily: "Alfa Slab One, Rockwell, Roboto Slab, serif"
    fontSize: "clamp(24px, 2.2vw, 32px)"
    fontWeight: 400
    lineHeight: 1.05
  small-title:
    fontFamily: "Alfa Slab One, Rockwell, Roboto Slab, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.2
  lead:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.4
  action:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1
rounded:
  xs: "2px"
  inner-seam: "3px"
  sm: "4px"
  md: "6px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
  nav: "72px"
  gutter: "80px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.thread}"
    textColor: "{colors.raw-indigo}"
    rounded: "{rounded.sm}"
    height: "56px"
    padding: "0 26px"
  button-primary-on-ecru:
    backgroundColor: "{colors.raw-indigo}"
    textColor: "{colors.ecru}"
    rounded: "{rounded.sm}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ecru}"
    rounded: "{rounded.sm}"
  patch:
    backgroundColor: "{colors.patch}"
    textColor: "{colors.raw-indigo}"
    rounded: "{rounded.sm}"
    padding: "22px 26px"
  tag:
    backgroundColor: "{colors.patch}"
    textColor: "{colors.raw-indigo}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "5px 10px"
  size-cell:
    backgroundColor: "transparent"
    textColor: "{colors.raw-indigo}"
    height: "52px"
  size-cell-selected:
    backgroundColor: "{colors.raw-indigo}"
    textColor: "{colors.ecru}"
  piece-tile:
    backgroundColor: "{colors.ecru}"
    textColor: "{colors.raw-indigo}"
    rounded: "{rounded.sm}"
  thumb:
    backgroundColor: "{colors.ecru-deep}"
    rounded: "{rounded.sm}"
    size: "48px"
  bag-drawer:
    backgroundColor: "{colors.ecru}"
    textColor: "{colors.raw-indigo}"
    width: "min(100vw, 460px)"
---

# Design System: Voskel

## Overview

**Creative North Star: "Topstitch"**

The site is built like a garment. Its grounds are cloth: denim blue on the outside (the home hero, the nav on the home page, the up-close section), ecru lining on the inside (the first-drop cards, the about statement, the shop and product pages, the bag drawer), and raw indigo at the hem (the closing call and footer). Rules are rows of copper stitching. Labels are tan waistband patches. Names are set in a heavy slab, reading text in a plain grotesque. The only other colour on a page belongs to the garments, in their photographs and 3D models.

The home page opens on the clothes: a live 3D outfit stands in the middle of the first screen, in front of the brand name, and the look builder is the same hero with its label and actions swapped for a picker. Surfaces are flat. Motion runs on one clock (GSAP's ticker drives Lenis; ScrollTrigger reads Lenis) and visitors who prefer reduced motion get the static page with native scrolling.

The Voskel layer sits on a third-party base, the design-taste kit in `public/assets` (`system.css`, `ui/cards.css`, `motion/motion.css`, `layout/layout.css`, the word-highlight moment, and the kit scripts `system.js` and `motion/motion.js`). The kit supplies the `.wrap` container, nav bar, `.btn`, footer shell and the spacing scale, is set to `data-radius="sharp"` and `data-buttons="solid"`, and is re-skinned through its `--p-*` palette tokens. Everything specific to Voskel is in `public/voskel.css` (classes prefixed `vk-`) and the React components. Every list on the site is generated from `lib/catalogue.ts`; nothing in the design may depend on how many categories or pieces exist.

**Key Characteristics:**
- Three cloth grounds, used by position: outside, lining, hem.
- One accent, copper thread, always dashed when it draws a rule.
- Tan patches carry names and category labels.
- The garments are shown large: 3D in the hero, photographs front and back everywhere else.
- Flat surfaces; one shadow in CSS (the bag drawer) and one on the 3D floor.

## Colors

Denim, ecru and indigo are the grounds; copper and tan are the trims; three muted tints exist only for secondary text.

### Primary
- **Denim Cloth** (`cloth`): the outside ground. Home hero, nav on the home page, up-close section, the sticky buy block and the turn buttons in the builder.
- **Copper Thread** (`thread`): every stitched rule, the primary button on cloth and on raw indigo, dashed underlines, the selected-tile outline, the size-cell focus ring, the error marker, text selection, caret and scrollbar thumb.

### Secondary
- **Waistband Patch** (`patch`): patches, tags, the "On" marker on a builder tile, the marker that flies to the bag.

### Neutral
- **Ecru Lining** (`ecru`): text on cloth and raw indigo; the ground of lining sections, the bag drawer, builder tiles and up-close picture frames.
- **Ecru Deep** (`ecru-deep`): surfaces on ecru (thumbnails, hover fill of icon buttons, disabled button).
- **Raw Indigo** (`raw-indigo`): the hem ground and all text on ecru and on patches. `--vk-raw` and `--vk-ink` hold the same value.
- **Raw Indigo Raised** (`raw-indigo-raised`): surface on the hem.
- **Denim Deep** (`cloth-deep`): surface on cloth; hover fill of the turn buttons.
- **Muted on cloth / on raw / on ecru** (`muted-on-cloth`, `muted-on-raw`, `muted-on-ecru`): secondary text on each ground. Used only for the footer legal note and disabled controls.
- **Drawer shadow and backdrop** (`drawer-shadow`, `drawer-backdrop`): the bag drawer's edge shadow and the dimmed page behind it. Used nowhere else.
- Hairlines `--line` and `--line-strong` are `color-mix` of the ground's ink at 16 to 42 percent; they add no new colour.

### Named Rules
**The Garment Colour Rule.** The garments are the only colour besides cloth, thread and patch. No category colours, no status colours, no tinted panels.

**The Ground By Position Rule.** Denim is the outside, ecru is the inside, raw indigo closes the page. A section picks its ground by where it sits, with `.vk-ecru` or `.vk-raw`, which also remap ink, surface, action and hairline tokens.

## Typography

**Display Font:** Alfa Slab One (with Rockwell, Roboto Slab, serif)
**Body Font:** Archivo (with system-ui, sans-serif)

**Character:** One weight of heavy slab, like lettering on a leather patch, against a plain grotesque. Both load from Google Fonts in `app/layout.tsx`. All headings are weight 400 (the slab has one weight) with balanced wrapping; numerals are tabular.

### Hierarchy
- **Display** (`display`): the brand name in the home hero, edge to edge, uppercase, split into characters for its entrance.
- **Page title** (`page-title`): the h1 of the shop page. Uppercase.
- **Product title** (`product-title`): the product name on its page. Uppercase.
- **Closing** (`closing`): the call in the footer, max 12ch. Sentence case.
- **Headline** (`headline`): section headings ("The first drop", "The pieces, up close"). Sentence case.
- **Subhead** (`subhead`): the heading of each up-close panel, max 12ch. The builder heading (clamp(32px, 3.6vw, 54px)) and shelf headings (clamp(28px, 3.4vw, 48px)) are the same role, a step smaller.
- **Title** (`title`): a piece's name on its card. The patch name is the same role (clamp(24px, 2.3vw, 34px), 1).
- **Small title** (`small-title`): category headings in the builder (20px), "Wear it with" (22px), the bag heading (28px), the nav wordmark (26px, uppercase).
- **Statement**: the about paragraph is set in the display face at the kit's h2 size, 1.12, with the key phrase underlined in dashed copper.
- **Lead** (`lead`): one or two sentences under a heading, 34 to 46ch. Product detail copy is 18px at 1.55, max 44ch.
- **Body** (`body`): fit notes, bag meta, status text. 16px is the smallest size in the Voskel layer.
- **Action** (`action`): text links with an arrow, footer links, large buttons (600, 18px).
- **Label** (`label`): tags and the "On" marker (700, 16px); size cells are 700 at 17px (16px in the builder).

### Named Rules
**The Capitals Rule.** Uppercase is for the brand name and page or product titles only: the nav wordmark, the hero name, the shop h1, the product h1. Everything else, including buttons, tags and labels, is sentence case.

**The Plain Words Rule.** No transit vocabulary (line, station, stop, ride) anywhere in the interface. Pieces are pieces, groups are categories, the range is a drop.

## Layout

- **Container:** the kit's `.wrap`, 1280px wide with an 80px gutter at desktop, reducing on phones; nav height 72px.
- **Breakpoint:** the Voskel layer has one, 900px (`min-width: 900px` / `max-width: 899px`), plus one height query (900px and wider, 800px and shorter) that turns builder tiles into rows. The kit underneath uses its own 640px and 1024px.
- **Sections:** `.vk-auto` sections are content-height with padding of clamp(88px, 14svh, 136px) above and clamp(72px, 12svh, 112px) below. The home hero and the shop and product heroes are at least 100svh.
- **Home hero:** below 900px a single column: name behind, stage (47svh), patch, actions. From 900px three columns of 3fr / 6fr / 3fr with a 32px gap: patch bottom left, sticky stage in the middle, actions bottom right.
- **Section head:** from 900px a 7fr / 5fr row, heading left and lead right, aligned to the bottom.
- **Piece cards:** `auto-fit` columns of at least 280px, gap clamp(20px, 3vw, 40px). The shop shows one wall of cards up to six pieces; beyond that each category becomes a shelf with its own heading and a stitched rule between shelves, cards capped at 380px.
- **Product page:** from 900px a 6fr / 5fr grid with a 64px gap; the picture column is sticky.
- **Up close:** stacked panels below 900px; from 900px (with motion allowed) each panel is 100vw wide in one pinned row, picture 7fr and text 5fr.
- **Footer:** the closing call, then a stitched rule, then patch and link columns (side by side from 900px).
- Spacing uses the kit's 4/8 steps: 8, 12, 16, 24, 32, 48, 64.

## Elevation & Depth

Flat. Depth comes from the ground changing (cloth, lining, hem) and from the garments sitting in front of the brand name in the hero.

### Shadow Vocabulary
- **Drawer edge** (`box-shadow: -24px 0 60px -30px rgba(10, 14, 30, .6)`): the bag drawer only, over a backdrop of `rgba(22, 29, 54, .6)`.
- **Outfit shadow** (three.js, not CSS): one directional light casts the garments' shadow onto a transparent floor, opacity 0.42 in the home hero and 0.2 on a product page.

### Named Rules
**The Flat Cloth Rule.** No card shadows, gradients or glows. Hover lifts are a 2px translate with no shadow.

## Shapes

Small, tight corners, like pressed cloth edges. The radius scale as used in `public/voskel.css`:

- **2px** (`xs`): tags, the "On" marker, the stitch row inside a patch, the thumbnail inside a selected view tab.
- **3px** (`inner-seam`): the inner row of the hero's twin seam only.
- **4px** (`sm`): buttons, patches, builder tiles, thumbnails, the size run, view tabs, icon buttons, the marker that flies to the bag.
- **6px** (`md`): picture frames (piece cards, product view, up-close pictures) and the hero's outer seam.

The seam across the top of the shop and product pages is square (0).

**The Stitch Rule.** Only stitching draws rules: `2px dashed` copper (`--vk-stitch`). It frames pictures, separates shelves and footer blocks, tops the builder's buy block, heads and foots the bag, runs down the left page edge, and underlines links and the current nav item. Solid borders are used only for control boundaries: the size run and the product view tabs (2px solid ink), and the focus ring (3px solid ink, 3px offset).

**The Twin Seam Rule.** The home hero is framed by two concentric stitched rows, 6px apart (6px and 3px radii). Inner pages carry the same seam as two parallel rows, 8px tall, straight across under the nav.

## Components

### Buttons
- **Shape:** 4px radius, weight 600. Kit height 44px; hero, closing and add-to-bag buttons are 56px tall at 18px.
- **Primary:** copper with indigo text on cloth and raw indigo; indigo with ecru text on ecru. An inner dashed outline in the button's own text colour at 50 percent, inset 7px, sews it like a patch.
- **Secondary:** transparent with a stitched copper border; hover fills with ink at 10 percent.
- **States:** colour changes over 150ms, press is `translateY(1px) scale(.985)` over 120ms. Disabled: surface fill, muted text, no inner stitch.
- **Text link with arrow:** 600 at 18px with a dashed copper underline (2px, 7px offset) that turns solid on hover; the arrow moves 4px. Minimum height 44px.

### Patch (the label component)
A tan block (4px radius, 22px by 26px padding) with a dashed indigo stitch row inset 7px, a name in the slab face and one supporting sentence at 18px, weight 600. Used for "Clothing brand" in the hero and for the brand in the footer. Its small form is the **tag**: tan, 2px radius, 700 at 16px, naming a category on a card and linking back to the category on a product page. Anything that names a thing is a patch or a tag.

### Piece card
The piece's own front photograph in a 4:5 frame with a stitched border (6px radius), inset 7 percent; then a tag, the name and the fit. On hover (fine pointers only) the card lifts 2px, the picture scales to 1.03 over 500ms, the front fades to the back photograph over 220ms, and the name takes a dashed copper underline.

### Size run
A single strip of fixed cells: a grid of `--n` equal columns (one per size in the catalogue), at most 64px each, inside one 2px solid ink border with 4px radius and 2px dividers. Cells are 52px tall (48px in the builder), 700 at 17px. Each cell is a radio input: hover fills with ink at 12 percent, checked inverts to ink with ground-coloured text, focus draws a 3px copper outline inside the cell. The legend reads "Size" or "Waist size". A missing size shows an alert sentence marked with a 10px copper square.

### Navigation
The kit's bar on the page's ground (cloth on home, ecru on inner pages): wordmark in the slab face at 26px uppercase, links at weight 600, the current page underlined in dashed copper, and the bag as a secondary button showing its count.

### Home hero and look builder
- **Stage.** A transparent canvas draws only the garments and their shadow, over the cloth ground and in front of the brand name. A still of the outfit shows first; the 3D look replaces it once loaded (started when the page is idle). Without WebGL the still or stacked front photographs stand in.
- **Starting look.** The first piece of each category, leaving out a top that an outer layer would hide.
- **Turning.** The outfit turns slowly by itself until the visitor drags it or uses the turn buttons (48px, stitched border, shown in the builder); it does not auto-turn under reduced motion.
- **Opening the builder.** "Build a look" (or any link to `#build`) scrolls to the top if needed (0.35s), then the brand name drops behind its mask (0.3s, power3.in, 0.014s per character) while the patch and actions fade (0.2s, power2.in). The outfit stays where it stands. The builder heading rises per character (0.6s, expo.out, 0.022s stagger) and the picker parts fade up 18px (0.55s, 0.05s stagger). Focus moves to the heading. Scrolling is held during the swap.
- **Closing.** Escape or "Close the builder": picker parts fade (0.16s, linear), the name rises back (0.8s, 0.035s stagger), patch and actions return (0.5s, 0.07s stagger). Focus returns to "Build a look".
- **Picker.** One group per category that has pieces, each a row of ecru tiles (photo, name). Tapping a tile puts the piece on or takes it off; one piece per category. A worn tile gets a dashed copper outline and an "On" marker. The tile's photograph flies to the middle of the stage (0.38s, power3.inOut), fading over its last 0.14s, and the 3D piece lands 0.2s after the tap: it settles down into place over 0.45s (expo.out) while fading in over 0.2s. A piece taken off lifts and fades in 0.2s.
- **Buying.** A sticky block with a stitched top rule: thumbnails and "Wearing N pieces.", then "Buy this look", which swaps the picker for one size run per worn piece and "Add N pieces to bag". The bag opens when every size is picked.
- **Layout.** From 900px: intro left, stage middle, picker right. Below 900px the stage sticks under the nav at 44svh and the categories scroll sideways beneath it.

### Product view
A 4:5 stitched frame holding the front photograph, the back photograph (200ms cross-fade) and, where WebGL is available, the piece as a model the visitor can drag ("Turn it"). The tabs are 56px controls with a 2px solid border and a thumbnail; the pressed tab inverts to ink.

### Bag drawer
A native `dialog` on ecru, at most 460px wide, full height, from the right: slides in 40px over 320ms while the backdrop fades over 240ms. Stitched rules under the heading and above the foot; items show a 56px thumbnail, name, size and a quantity stepper with 44px buttons. The foot states that checkout is not connected, with a disabled button. Adding from a product page sends a small patch-coloured marker to the bag button (0.7s, power3.inOut).

### Motion grammar
- **Clock.** Lenis (`lerp` 0.11, wheel multiplier 0.95) runs off the GSAP ticker and stops while the bag is open. GSAP defaults: `expo.out`, 0.8s. CSS state changes use `cubic-bezier(.16, 1, .3, 1)` at 120 to 220ms.
- **Names rise.** The hero name rises from behind a mask per character (yPercent 108, 1.05s, 0.055s stagger); inner-page titles do the same (0.9s, 0.03s stagger).
- **Seams are sewn.** Seams wipe in from the left (clip-path, 1.2s, power3.inOut). The hero patch and actions follow at 0.55s (0.7s, 0.12s stagger). Shop and product pictures open upward (0.9s, 0.08s stagger).
- **One thread down the page.** A stitched row at the left edge of `main` is revealed top to bottom with the scroll (scrub 0.6).
- **Sideways travel.** From 900px the up-close section pins and its panels move sideways with the scroll (scrub 1) while a twin seam under the heading sews across from 4 percent to full width.
- **Words.** The about paragraph uses the kit's word-highlight moment.
- **Reduced motion.** None of the above runs; no Lenis, no pinning, no flying photographs, no auto-turn, instant swaps. The bag's CSS animation is also gated.

## Do's and Don'ts

### Do:
- **Do** draw every divider and frame as `2px dashed` copper stitching (`--vk-stitch`).
- **Do** name things with a patch or a tag: tan ground, indigo text, a stitch row inside the large form.
- **Do** show a piece with its own photograph or model, large, on cloth or ecru, and let it be the only other colour.
- **Do** choose the ground by position: cloth outside, ecru inside, raw indigo at the hem.
- **Do** set sizes as one strip of fixed cells sized by the catalogue's size list.
- **Do** build every list from `lib/catalogue.ts` so a new category or piece needs no layout change.
- **Do** keep controls at 44px or taller and text at 16px or larger.
- **Do** put new motion inside the single `gsap.matchMedia` in `components/Motion.tsx` so reduced motion stays static.

### Don't:
- **Don't** add a colour for a category, a state or decoration; only cloth, thread, patch and the garments carry colour.
- **Don't** draw solid hairline dividers; rules are stitching.
- **Don't** set buttons, tags, labels or section headings in uppercase; capitals belong to the brand name and page or product titles.
- **Don't** use transit vocabulary (line, station, stop, ride) in any copy or label.
- **Don't** add card shadows, gradients or glows; the bag drawer holds the only CSS shadow.
- **Don't** move the outfit when the builder opens; the hero's words and actions leave and the picker arrives round it.
- **Don't** hard-code three categories, three pieces or a fixed number of sizes anywhere.
- **Don't** add bounce or overshoot; states swap fast and settle.
