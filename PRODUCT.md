# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js + React (user's choice), built as a static export. Animation with GSAP; smooth scrolling with Lenis.

## Users

The streetwear crowd: young adults who follow drops and street culture, mostly browsing on their phones, deciding quickly whether a new label is worth their attention and money.

## Product Purpose

KAFI is a new casual and streetwear clothing brand. Its range is open: it will make whatever it can produce next. Today it is Drop 01: 12 pieces in seven categories (jeans, hoodies, tees, knitwear, sweatshirts, sweatpants, tracksuits): the first three (a jean, a hoodie, a tee) photographed on their own with 3D models made from them, and nine newer pieces photographed worn. Every piece is priced in Egyptian pounds, three are on sale, and two multi-buy offers run across the whole range. The website is its shop: it shows the clothes at once, lets a visitor dress one outfit in 3D from the brand's own pieces, and lets them pick a size and add pieces to a bag. Success is a visitor knowing within a second that KAFI sells clothes, and wanting one of the pieces.

## Positioning

A casual and streetwear brand with an open range. The current range is Drop 01, and the site calls it that. The brand never claims the range is fixed, and the site takes a new category or piece without a redesign.

## Operating Context

A multi-page shop: a home page that opens on one piece printed large (the Burgundy Knit, on sale) with the look builder further down, one shop page, a product page per piece, and a bag. An Ink offers bar runs along the top of every page. The user asked for a slick site that does not feel like a traditional e-commerce store, and (2026-11-14) for it to read as a clothing brand at a glance: an earlier transit-network concept was dropped because visitors had to read before they understood what was sold.

## Capabilities and Constraints

- Browse the pieces, open a product, see the views it has (its front; its back and a 3D model where there are ones), choose a size, add to a bag held in the browser. "Wear it with" pairs complements (tops with bottoms; tops with a tracksuit) through each category's `role`.
- Build a look: put pieces with a 3D model (for now the jean, the hoodie and the tee) on one outfit, turn it, see its price with the offers, and add the whole look to the bag (sizes already in the bag are filled in).
- Prices: every piece has one, in Egyptian pounds. On sale now: the Black Crew Sweat (EGP 1,000, now 850), the Burgundy Knit (1,400, now 1,190) and the Grey Zip Tracksuit (1,800, now 1,500).
- Offers: "Buy 2, get 1 free" and "Buy 3, get 2 free". Any pieces mix, sale pieces count at their sale price, and the free pieces are always the cheapest in the bag; the offers decide how many go free (3 pieces free 1, 5 free 2, 6 free 2, 8 free 3, and so on). They run as a rule, not a section: an Ink bar at the top of every page opens a sheet on how they work (with a worked example), the shop grid has one offer tile, a product page names them in a line under its price, adding a piece says how close the bag is to a free one, and the bag shows the deal as a row of pieces with the free ones banded, the nudge, every saving and the total.
- Share a bag: "Copy my bag link" copies a link (`?bag=slug:size:qty,…`) that brings the same bag back on any device; it merges into whatever bag is there.
- No payment or checkout backend exists yet; the buy step and the bag say so honestly: prices are in Egyptian pounds, ordering opens at launch, nothing is charged yet. The bag ends on "Copy my bag link", not a dead button. The copy says "Drop 01", never "sample" or "sample prices".
- Undecided: final product names, fabrics, shipping and returns terms, launch date, social accounts, domain.

## Brand Commitments

- Name: **KAFI** (renamed from Voskel on 2026-11-28 by the owner). No trademark search has been done yet.
- From the brand kit in `/Users/cofo/kafi-logo`, the name, the woven-K logo and drawn wordmark (never retyped as the logo), the icons and the palette are binding: Ink #1B1A18, Clay #C2613C, Sage #6F8A7A, Oat #F3EEE4, Stone #6B655C, Mustard #D19A2E. The logo rules hold: keep the gaps where threads cross; the dark logo on Ink; one-colour Oat on Sage.
- The site's look is the woodblock-print world the owner picked in Impeccable's picker on 2026-11-28, in the KAFI palette (Big Shoulders Display for headlines, Young Serif for piece names, Work Sans for text). The 3D builder is a feature lower on the home page, never the hero (owner's instruction).
- No founder names or founder count on the site (owner's choice, 2026-11-28).

## Evidence on Hand

The brand's own front and back photographs of the first three pieces (in `products/`), and cut-outs, thumbnails and 3D models made from them; and ten photographs of the nine newer pieces worn (`products/new-sample-*.webp`, the Black Sweatpant from the front and the back). Two of the first pieces carry printed artwork naming third parties (a Brooklyn Nets tee, an Edinburgh varsity hoodie); the user has been told this and has not asked for them to be removed. The prices, sale and offers are set in `lib/catalogue.ts` and `lib/pricing.ts`. There are no customers, reviews or press. Future work must not fabricate reviews, customer numbers, press or stock claims. Only pieces with real photographs are shown; no stand-in photography is used (the recoloured stand-in colourways were taken out on 2026-11-29).

## Product Principles

1. Clothes first: a garment is visible in the first screen of every page, before any reading.
2. A clothing brand built to grow: categories and pieces are data, so adding one is adding an entry, not rebuilding pages.
3. Fast to a decision: a phone visitor should reach a product and its sizes in very few steps.
4. Honest about what is not built or not real yet.

