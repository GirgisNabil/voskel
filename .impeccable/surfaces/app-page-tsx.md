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
