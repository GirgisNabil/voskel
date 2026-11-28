---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/shop/page.tsx","app/product/[slug]/page.tsx"]
---

# Surface brief: KAFI shop (home, shop, product page, bag)

Scope: the whole shop. Visitor mode: Persuade.
Audience: young people buying casual and streetwear online, mostly on phones. Job: see the clothes first, reach a piece, pick a size, add it to the bag; optionally try pieces on together in 3D.
Proof on hand: the brand's own front and back photographs of three sample pieces, and 3D models built from them. No reviews, press, prices or checkout. No founders on the site.
Constraint: KAFI is a casual and streetwear brand with an open range; the three photographed pieces are samples. Nothing may depend on how many categories or pieces exist. The 3D builder is a feature, not the hero.
Replaced: the Topstitch look (and a rejected Fraunces/Nunito restyle), 2026-11-28, by the owner's pick in Impeccable's picker.
Unresolved: real range, product names, prices, checkout, licensed artwork for the printed sample pieces, trademark search for KAFI.

## Direction contract

THESIS: Every KAFI piece is presented like a folk woodblock print: a flat pigment block behind the garment, the Ink keyblock line laid over it a hair off register, on a quietly flecked paper ground. The clothes lead every screen; the category's white grid and lifestyle banner are refused.

OWN-WORLD: The KAFI palette as printing inks: Oat paper with a shell-fleck tooth, flat Clay, Sage and Mustard blocks, Ink keyblock lines (3px) and double printed rules, arched print panels, round stamped seals, framed cards with pigment header bands. The woven K is the one folk motif. Young Serif headings, Work Sans text. Primary buttons are printed twice: Ink over an off-register Clay block.

STORY: The visitor sees a hoodie printed large in an arch and three ways in (the piece, the other pieces, Shop all), reads that KAFI is casual and streetwear with sample pieces and more to come, then opens a piece, picks a size and adds it to the bag, or tries pieces on together further down.

FIRST VIEWPORT: Desktop: headline "Casual streetwear, made to be noticed." (the category word in the h1) with a lead naming the sample count and two buttons in the left third; the featured piece centred in a Clay arch with a Mustard sun behind and the Ink keyblock off register, a round seal stamped on its corner; the next pieces as small framed prints down the right, ending in a "More soon" Ink block. Phone: the print first, then the words and buttons.

FORM: folk woodblock print on shell-ground paper (catalog world posters-covers-sleeves-dong-ho-shell-ground, chosen by the owner in the picker over Daylight Room, Drop Board and Print Shop); seed:4b787b51bee8d2e7 (bolder re-roll). Signature interaction: the hero print is pulled layer by layer on load (sun, arch, keyblock landing off register and settling, piece, stamped seal); on hover a print's keyblock slides into register. Motion grammar: one GSAP clock with Lenis, short eased layer arrivals, no bounce, reduced motion shows the finished print.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Note, 2026-11-28: street push and critique fixes

The contract above stands. This records what changed under it later the same day, after the critique (`.impeccable/critique/2026-11-28T20-46-06Z__app-page-tsx.md`). Where a detail below differs from the contract, the detail wins; DESIGN.md has the full values.

- Street push: every headline and stamped label is cut in Big Shoulders Display 900 in capitals (`--font-street`); buttons are its 800 cut at 21px; chips, the card category tag, the builder tile's "On" tag and the seal use it too. Young Serif now names pieces and sets the About statement only. The keyblock line is 4px (not 3px); cards, chips, secondary buttons, view tabs and inner page frames have 3px borders; the stamped tags are Ink with 6px corners; the seal is solid Ink with Oat letters and a printed ring, 120px (96px on phones).
- Pigment: each piece owns its pigment in `lib/catalogue.ts` (hoodie clay, jean sage, tee mustard) and keeps it on its card, the hero print, the hero minis and its product page.
- Naming: the builder is "Build a look" everywhere (nav, footer, section head, the hero's second button, "Build a look with them"); its own button is "Start a look"; "Buy this look" is now "Add the look to bag". The size error names the missing pieces and sits beside the button.
- First viewport: two small prints down the right; the "More soon" block is gone. The lead no longer promises drops; "New pieces drop as we make them." is said once, as the closing h2. On phones the print is 34svh and both buttons share one row, so the hero fits the first screen.
- Home: About shows the brand-mark print (Mustard sun, Ink arch with the woven K, Clay keyline, "Drop 01 / samples" seal) instead of the rack of back views. The builder section has no "Shop all pieces" button. Each section after the hero is one screen at desktop and on phones. The close is two columns on desktop; footer links are one wrapping row.
- Bag: no disabled checkout. It ends on a printed "Your bag waits here for launch." note, "Wear it with" pieces not in the bag, and "Keep looking"; minus at quantity 1 offers "Put it back". On phones and tablets Bag (n) stays in the bar beside the menu button.
- Product page: the view tabs sit in the first screen at 1440×900, and "Turn it" has a turning-arrow icon. Shop: a smaller page head.

## Note, 2026-11-29: range of 21 and critique pass 2

The contract above stands. This records what changed under it after the second critique (`.impeccable/critique/2026-11-28T21-33-18Z__app-page-tsx.md`) and the finish gate. Where a detail below differs from the contract or the earlier note, the detail wins; DESIGN.md has the full values.

- Range of 21: `lib/catalogue.ts` adds 18 stand-in colourways of the three photographed samples, recoloured from their photographs (proof on hand is still the three samples' own photographs). In 3D each wears its base model, tinted (`model.from`, `model.tint`, read by `three/stage.ts`). Order and pigments are chosen so every New in page of three shows all three pigments, a shelf never puts the same pigment side by side, and no piece is printed on its own colour. Each category carries `sizing: { label, note }`.
- First viewport: the side minis are the first piece of each other category. On phones the print is 41svh, the h1 44px, and the seal (86px) sits at the print's top right over the sun, off the garment.
- New in (`components/Rail.tsx`): the 9 newest pieces, interleaved by category. Desktop shows three cards at a time inside the margins, a "1–3 of 9" count on the left and two printed round arrows on the right that slide the row one card per click, carousel style (clipped at the margins, no scroll-snap); phones keep one swipeable row. The link reads "Shop all 21", counted from the catalogue.
- Fit: every size run, on the product page and in the builder, has one honest fit line under it (`.vk-sizes__note`, 15px Stone).
- Builder: "Build a look with the {name}" on a product page goes to `/?with=<slug>#build` and the builder starts wearing that piece (a top takes the outer layer off so it shows). Its button is "Pick sizes"; the size step has its own intro; runs are separate wrapping 52px cells with "Waist" or "Size" legends; a run missing its size gets a Clay ring on each cell and its own line, and the summary error stays beside the button.
- Product page on phones: the view tabs on one row; Add to bag is a sticky bar at the foot of the screen (`.vk-addto` is `display: contents`); "See your bag" is a secondary button.
- About: the emphasis is Clay (large type only); the highlight finishes earlier (`data-moment-opts` from 1, to 0.8).
- One split per page: every desktop split's right column starts on column 8 (x 841 at 1440): About's brand mark and the closing call's paragraph and button. The close's columns are top-aligned; the motif above the closing h2 is gone.
- Shop: a compact head (h1 left, intro right), sticky category chips (`components/ShopChips.tsx`) with the shelf in view pressed (`aria-current="location"`) over a 6px double Ink rule, one shelf per category with no counts in the headings, and no category tag on Shop cards.
- Cards: the foot is two fixed lines (fit, sizes); the link has one aria-label (name, kind, fit, sizes); the image alt is empty.
- Phone menu: a printed sheet (paper, 2px Ink rules between items, links in Big Shoulders 900 at 34px, a 3px Ink border on the toggle).
- Bag: no woven K in the head. The body scrolls (lines, then "Wear it with", one piece from each category not in the bag); the foot holds the launch note and "Keep looking". A removed line leaves "Took out the X, size Y. Put it back" in its own place, focus moving to Put it back and, after an undo, back to the line. Item names carry a 2px Clay underline; the Bag count has a fixed width.
- Phone headings: section h2s 38px under the 44px hero h1; the closing h2 40px.
- The woven K: the nav logo plus at most one more woven K per screen (this replaces "once per screen").

## Note, 2026-11-29: prices, offers and the real range

The contract above stands. This records what changed under it later on 2026-11-29. Where a detail below differs from the contract, the brief's header or an earlier note, the detail wins. The header's "no prices" and the earlier note's "range of 21" are out of date; DESIGN.md has the full values.

- Prices: every piece has a price in Egyptian pounds (`price` in `lib/catalogue.ts`, formatted by `egp()` in `lib/pricing.ts` as "EGP 1,200"). On sale, `was` holds the old price: Black Crew Sweat 1,000 to 850, Burgundy Knit 1,400 to 1,190, Grey Zip Tracksuit 1,800 to 1,500. `components/Price.tsx` sets the price now in the street cut, the old price struck in Stone with an Ink line, and a Mustard "−15%" stamp (Ink border, 6px corners); screen readers hear "EGP 850, was EGP 1,000". The notes read "Prices in Egyptian pounds. Ordering opens at launch; nothing is charged yet.", never "sample prices", which the taste kit's guard flags as placeholder copy.
- Cards: the price leads the foot, one line of fit in Stone under it; sizes left the card face but stay in its aria-label. A sale stamps "−n%" on the print.
- First viewport: the seal shows the kind, the price and the size range; the minis read category · price. On phones the print is `min(100%, 41svh × 0.8)` wide, and the hero clips sideways overflow.
- Offers: "Buy 2, get 1 free" and "Buy 3, get 2 free"; any pieces mix, the cheapest go free, sale pieces count at their sale price (`deal()`, dynamic programming over the units dearest first, with a `next` nudge). Home has a new `#offers` section after New in: the h2 is the offer itself, the words and "Shop all pieces" in columns 1 to 7, two punched tickets in 8 to 12 (Oat face, Ink keyline, side punches, a pigment block 8px off, straight down on phones; the deal, a dashed perforation, real pieces with the free ones stamped "Free", and the worked sum). The nav gains "Offers". The product page has a large price, "You save EGP n" and an offer line printed twice over Clay. The bag shows each line's price and free stamp, a nudge, the sums with each offer group, the total in the street cut, "You save EGP n" and the launch note over Mustard. Both offset blocks are `::before`/`::after` layers, as the primary button is, not shadows. The builder's summary gives the look's total with offers, the deal it triggers, and "Put on one more piece and the cheapest is free."
- The real range: the 18 recoloured colourways are gone. Nine new samples are photographed worn (`shot: "worn"`, `isNew`, no 3D model) beside the three cut-out pieces, which keep their models: 12 pieces in Jeans, Hoodies, Tees, Knitwear, Sweatshirts, Sweatpants and Tracksuits. Worn photos sit inside the pigment arch with a margin of pigment, `object-fit: cover`. The product view shows only the views a piece has, and no tabs for one view. The builder dresses only the three modelled pieces, and "Build a look with the X" shows only for them. New in shows exactly the nine new samples, ordered so every three cards show all three pigments. "Wear it with" shows the first piece of up to four other categories. A long kind on the seal steps down to 21px (16px on phones).
- New in: one card per click (0.5s, power3.inOut), clipped inside `.vk-rail__view`; the arrows are "Previous piece" and "Next piece".
- Fixes: `.vk-card`, `.vk-rail__list` and `.vk-price` are positioned so screen-reader text stays inside them; the builder stage clips (12px clip margin).

## Note, 2026-11-29: offers as a running rule, critique pass 4

The contract above stands. This records what changed under it after the third and fourth critiques (`.impeccable/critique/2026-11-28T22-57-07Z__app-page-tsx.md`, `.impeccable/critique/2026-11-28T23-34-17Z__app-page-tsx.md`). Where a detail below differs from the contract, the brief's header or an earlier note, the detail wins; DESIGN.md has the full values. Gone, and superseded wherever an earlier note names them: the home `#offers` section and its `OfferTicket` tickets, the "Offers" nav link, `OfferLine` printed twice over Clay, the product page's "You save" stamp, Shop shelves with headings, the bag's launch-note stamp, the "sample" wording, the `model.from` / `model.tint` fields, and the `Motif` component.

- Offers, a running rule, not a section: an Ink bar at the top of every page, part of the nav. `--bar` is 30px (44px up to 639px) and `--nav` and `--padt` grow by it; the bar's box keeps the page container, and its Ink ground is the nav's top background band. It holds one button, "Buy 2, get 1 free · Buy 3, get 2 free · Mix anything" (" · Mix anything" hidden on phones) and "How it works", which opens `components/OfferSheet.tsx`, a popover: the two rules, the mix line, a worked example (Loose Jean + Pullover Hoodie + Box Tee: pay EGP 2,200, struck EGP 2,850), "Shop all pieces" (primary) and Close; focus moves to its h2. The shop grid has one full-width `OfferTile` row after the first four cards (both deals, the worked example, "How it works"), opening the same sheet. The product page has `OfferNote`, a plain 15px line under the price. After adding, AddToBag's status reads the bag ("Add n more pieces and one goes free", or "Your bag's offer is on").
- Pricing: `deal()` always frees the cheapest pieces; the offers decide only how many (3 pieces free 1, 5 free 2, 6 free 2, 8 free 3, and so on).
- Bag: a deal row of piece squares, dearest first, the free ones banded "Free" in Mustard, dashed "+" slots for what the next free piece needs; then the nudge; the sums (pieces at full price, Sale, each offer, Total with the struck full sum); a "You save EGP n" Mustard stamp; and the end, "Copy my bag link" (secondary) and one line, "Ordering opens at launch; nothing is charged yet." The link is `?bag=slug:size:qty,…`; `BagProvider` merges it, saves it, tidies the URL and opens the bag.
- First viewport: the featured piece is the Burgundy Knit, a worn photograph inside its Sage arch, with a Mustard "−15%" stamp on the print (`.vk-print__sale`) and the seal showing the price with the old price struck. The side prints are the other two sale pieces (Black Crew Sweat, Grey Zip Tracksuit), each with its category and price. The lead reads "Drop 01 is 12 pieces, from chunky knits…". The entrance is `fromTo` with `clearProps` (`components/Motion.tsx`), so the print settles exactly. New in shows the other six new pieces, ordered so every three cards show all three pigments.
- Shop: one continuous grid of four (two on phones); each card's foot names its category (`footKind`), with no band tag. The chips follow scroll order, lock on tap, and scroll the pressed chip into view; the chip bar sits at `top: var(--nav)`, and on phones fades at its edge with a mask that spares the double rule.
- Product page: the seal at the frame's top right reads "n% off" or "Drop 01"; the crumb reads "{category} · Drop 01"; the button reads "Add to bag · EGP n"; the picture column is sticky on desktop. "Wear it with" pairs complements: categories carry a `role` (top, bottom or set) and `wearWith()` is in the catalogue; its thumbs are 64px. Old prices are struck with a 1.5px Stone line.
- Builder: tiles show prices and an "Under" tag for a piece worn under another, wider on desktop; the size step shows a ring on each missing run plus one summary error; sizes are prefilled from the bag; totals show the struck full sum; the nudge names the missing piece.
- Colours: white raglan Clay, grey raglan Mustard, Burgundy Knit Sage, Sky Knit Clay, black crew Mustard, cream crew Sage, sweatpant Mustard, grey zip Clay, navy zip Sage. The crew sweat photographs keep focus 50% 46%.
- Copy: what said "sample" now says Drop 01 (About adds "See all 12 pieces in Drop 01", its seal reads "Drop 01 / 12 pieces"). The honest notes stay at the buy step and in the bag.
