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
