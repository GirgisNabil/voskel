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
