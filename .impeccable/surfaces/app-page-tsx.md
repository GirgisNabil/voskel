---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/[line]/page.tsx","app/product/[slug]/page.tsx"]
---

# Surface brief: Voskel shop (home, line pages, product page, bag)

Scope: the whole first version of the shop. Visitor mode: Persuade.
Audience: streetwear crowd on phones. Job: see what Voskel sells, reach a product, pick a size, add it to the bag.
Proof on hand: none (no reviews, press or customers); demo products, placeholder prices, stand-in photographs.
Constraint: the launch range is jeans, hoodies and tees, and the range will grow; never say "only three".
Unresolved: real products, prices, photographs, checkout.

## Direction contract

THESIS: Voskel's shop is a transit network. Each product line is a coloured line, each product a station; the visitor rides a line to a garment. It refuses the black-and-white streetwear store with a campaign photo over a product grid.

OWN-WORLD: vitreous-enamel sign plates on an enamel-white ground (#F2F3EE), sign black (#101112) for all reading text, and one thick painted band per line: cobalt (#1846C8) jeans, vermilion (#E8401C) hoodies, signal yellow (#F2C200) tees. Round line bullets with a letter, black station plates, heavy sign lettering. Line colour lives only in line marks. A new line is a new colour and bullet from the same family.

STORY: The visitor understands Voskel sells jeans, hoodies and tees today, believes the range is a system that will grow, and picks a line, then a station, then a size, then adds to bag.

FIRST VIEWPORT: enamel-white screen. Top: slim nav (name left, lines and bag right). Upper left: VOSKEL in very large heavy sign lettering with a short line of copy under it. One thick band per line enters from the left edge at mid-height and sweeps right, fanning apart to end at black station plates stacked down the right edge; each plate carries the line bullet, the line name and "Shop the line", and is the primary action for that line. Interchange rings where the bands run parallel.

FORM: transit line diagram and station signage, position 3 on the ordered list; seed:9442852fd4b4e6d2. Signature interaction: the bands draw themselves on load and continue down the page with the scroll, the reading plane held still. Motion grammar: one clock, lines draw, states swap instantly, unlit states are designed.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Extension: the look builder (2026-11-14)

A "Build a look in 3D" station plate in the home hero switches the network for a look builder: the
visitor's outfit, made of garments built from the products' own photographs, worn on an invisible
mannequin that can be turned and bought as a look. The switch is carried by the lines: the bands
retract, a platform line draws across, and the outfit arrives standing on it, already wearing a
starter look. Pieces are picked from photo tiles grouped by line. It inherits the Three Lines world:
sign black carries every control and line colour stays in line marks; colour on the 3D garments is
product colour. A piece appears once it has a model and a thumbnail (see DESIGN.md, "the look builder").
