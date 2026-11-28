import { url } from "@/lib/base";
// The single source for the shop. Add a category or a piece here (plus its pictures in
// public/pieces and its model in public/models) and the nav, home, shop, product pages,
// look builder and bag all pick it up. Nothing may depend on how many there are.
export type Side = { w: number; h: number };
export type Product = {
  slug: string; name: string; fit: string; detail: string; sizes: string[];
  /** The piece's photographs: public/pieces/<slug>-front.webp, and -back.webp when there is a back view.
   *  `shot`: "cutout" (the garment alone, trimmed, printed on its pigment block) or "worn" (a photograph of it on a
   *  person, printed inside its pigment arch). */
  front: Side; back?: Side; shot: "cutout" | "worn";
  /** What the back photograph shows (its alt text), for pieces with a back view. */
  close?: { title: string; alt: string; text: string; view?: "front" | "back" };
  /** The 3D model at public/models/<slug>.glb, for pieces that can be worn in the look builder and turned on their
   *  page: where it is worn and how tall it is in metres. Pieces without one are photographs only. */
  model?: { kind: "bottom" | "top" | "outer"; height: number };
  /** A new sample: New in shows these. */
  isNew?: boolean;
  /** For a worn photograph: the point every crop keeps (CSS object-position), so crops land on the garment. */
  focus?: string;
  /** The piece the home page leads with. */
  featured?: boolean;
  /** Price in Egyptian pounds; `was` is the price before a sale (only set when the piece is on sale). */
  price: number; was?: number;
  /** The flat pigment this piece is always printed on, everywhere it shows: its own colour, not its place in a list. */
  pigment?: Pigment;
};
export type Pigment = "clay" | "sage" | "mustard";
/** `sizing`: how the category's size run is read ("Waist" or "Size"), and one honest line on how it fits, shown under every size run. */
/** `role`: where the category is worn, so suggestions pair complements (tops with bottoms). */
export type Category = { id: string; name: string; singular: string; role: "top" | "bottom" | "set"; sizing: { label: string; note: string }; products: Product[] };

const waist = ["28", "30", "31", "32", "33", "34", "36", "38"];
const tops = ["S", "M", "L", "XL", "XXL"];

/** A new sample photographed worn: one front photograph, no 3D model. Pigments and the order below are chosen so
 *  New in's every three cards show all three pigments and no shelf puts one pigment twice side by side. */
const worn = (slug: string, name: string, pigment: Pigment, price: number, fit: string, detail: string, front: Side): Product =>
  ({ slug, name, pigment, price, fit, detail, sizes: tops, front, shot: "worn", isNew: true });

export const categories: Category[] = [
  {
    id: "jeans", name: "Jeans", singular: "jean", role: "bottom",
    sizing: { label: "Waist", note: "Sized by waist, in inches. Cut wide with a low rise: take your usual waist." },
    products: [{
      slug: "loose-jean", shot: "cutout", pigment: "sage", price: 1200, name: "Loose Jean", fit: "Wide leg, low rise",
      detail: "Dark indigo denim, cut wide through the thigh and left long so it stacks over a shoe. Five pockets, button and zip.",
      sizes: waist, front: { w: 598, h: 915 }, back: { w: 601, h: 915 },
      close: { title: "dark denim, wide leg", alt: "The Loose Jean from behind: two patch pockets and a wide leg in dark indigo denim", text: "The leg runs wide from the hip and stays that width to the hem. Two patch pockets sit low at the back." },
      model: { kind: "bottom", height: 1.04 },
    }],
  },
  {
    id: "hoodies", name: "Hoodies", singular: "hoodie", role: "top",
    sizing: { label: "Size", note: "Cut roomy with a dropped shoulder. Take your usual size for the loose fit shown, or one down for a closer fit." },
    products: [{
      slug: "pullover-hoodie", shot: "cutout", pigment: "clay", price: 1000, name: "Pullover Hoodie", fit: "Roomy fit, dropped shoulder",
      detail: "A cream pullover with a lined hood, a pocket across the front and a red varsity print on the chest.",
      sizes: tops, front: { w: 800, h: 916 }, back: { w: 783, h: 916 },
      close: { title: "cream fleece, lined hood", alt: "The Pullover Hoodie from behind: a plain cream back under a lined hood", text: "A roomy body with a dropped shoulder and a lined hood. The back is left plain; the red print is on the chest." },
      model: { kind: "outer", height: 0.7 },
    }],
  },
  {
    id: "tees", name: "Tees", singular: "tee", role: "top",
    sizing: { label: "Size", note: "Take your usual size. The Box Tee is cut wide in the body: one down for a closer fit." },
    products: [{
      slug: "box-tee", shot: "cutout", pigment: "mustard", price: 650, name: "Box Tee", fit: "Boxy fit, striped sleeve",
      detail: "A white tee, wide in the body, with a black chest print and two stripes round each sleeve.",
      sizes: tops, front: { w: 768, h: 916 }, back: { w: 768, h: 916 },
      // the back photo's white sleeve is lost against its off-white backdrop when cut out, so this chapter shows the front
      close: { title: "white jersey, striped sleeve", alt: "The Box Tee: a white tee with a black chest print and two black stripes round each sleeve", text: "Cut wide in the body with a short sleeve. Two black stripes ring each sleeve just above the hem.", view: "front" },
      model: { kind: "top", height: 0.72 },
    },
    worn("white-raglan-tee", "White Raglan Tee", "clay", 750, "Long sleeve, raglan arm", "A white jersey body with grey raglan sleeves, long in the arm and cut straight.", { w: 1000, h: 1250 }),
    worn("grey-raglan-tee", "Grey Raglan Tee", "mustard", 750, "Long sleeve, raglan arm", "A grey marl body with black raglan sleeves, long in the arm and cut straight.", { w: 1000, h: 1250 })],
  },
  {
    id: "knitwear", name: "Knitwear", singular: "knit", role: "top",
    sizing: { label: "Size", note: "A chunky rib knit, cut relaxed with a dropped shoulder. Take your usual size." },
    products: [
      { ...worn("burgundy-knit", "Burgundy Knit", "sage", 1400, "Chunky rib, crew neck", "A burgundy jumper in a chunky rib knit, with a crew neck and a relaxed body.", { w: 999, h: 1250 }), featured: true },
      worn("sky-knit", "Sky Knit", "clay", 1400, "Chunky rib, crew neck", "A sky blue jumper in a chunky rib knit, cut loose with a dropped shoulder.", { w: 1000, h: 1250 })],
  },
  {
    id: "sweatshirts", name: "Sweatshirts", singular: "sweatshirt", role: "top",
    sizing: { label: "Size", note: "Cut boxy with a dropped shoulder. Take your usual size, or one down for a closer fit." },
    products: [
      { ...worn("black-crew-sweat", "Black Crew Sweat", "mustard", 1000, "Boxy crew, dropped shoulder", "A black crew-neck sweatshirt in a soft fleece, cut boxy to wear over a tee.", { w: 726, h: 1089 }), focus: "50% 46%" },
      { ...worn("cream-crew-sweat", "Cream Crew Sweat", "sage", 1000, "Boxy crew, dropped shoulder", "A cream crew-neck sweatshirt in a soft fleece, cut boxy to wear over a tee.", { w: 726, h: 1089 }), focus: "50% 46%" }],
  },
  {
    id: "sweatpants", name: "Sweatpants", singular: "sweatpant", role: "bottom",
    sizing: { label: "Size", note: "Cut wide and long, with an elastic waist. Take your usual size." },
    products: [
      { ...worn("black-sweatpant", "Black Sweatpant", "mustard", 900, "Wide leg, elastic waist", "Black fleece sweatpants, cut wide and long so they stack over a trainer, with an elastic waist and a back pocket.", { w: 832, h: 1248 }),
        back: { w: 832, h: 1248 }, focus: "50% 62%", close: { title: "black fleece, wide leg", alt: "The Black Sweatpant from behind: a wide black leg and a back pocket, worn with a black sweatshirt", text: "" } }],
  },
  {
    id: "tracksuits", name: "Tracksuits", singular: "tracksuit", role: "set",
    sizing: { label: "Size", note: "A zip hoodie and a cuffed jogger, sold as one in the same size. Take your usual size." },
    products: [
      { ...worn("grey-zip-tracksuit", "Grey Zip Tracksuit", "clay", 1800, "Zip hoodie, cuffed jogger", "A grey marl zip hoodie and a cuffed jogger in a soft fleece, as a set.", { w: 832, h: 1248 }), focus: "50% 30%" },
      { ...worn("navy-zip-tracksuit", "Navy Zip Tracksuit", "sage", 1800, "Zip hoodie, cuffed jogger", "A navy zip hoodie and a cuffed jogger in a soft fleece, as a set.", { w: 835, h: 1250 }), focus: "50% 30%" }],
  },
];

// The sale: these pieces sell at the "now" price, their old price kept as `was`.
const sale: Record<string, number> = { "black-crew-sweat": 850, "burgundy-knit": 1190, "grey-zip-tracksuit": 1500 };
for (const c of categories) for (const p of c.products) if (sale[p.slug]) { p.was = p.price; p.price = sale[p.slug]; }

export const products = categories.flatMap((c) => c.products);
/** The pieces the look builder can dress: those with a 3D model, by category (categories without one drop out). */
export type Dressable = Product & { model: NonNullable<Product["model"]> };
export const dressable = categories
  .map((c) => ({ ...c, products: c.products.filter((p): p is Dressable => !!p.model) }))
  .filter((c) => c.products.length);

export const pic = (p: Product, view: "front" | "back" | "thumb") => url(`/pieces/${p.slug}${view === "thumb" ? "" : `-${view}`}.webp`);
export const findProduct = (slug: string) => {
  for (const category of categories) {
    const product = category.products.find((p) => p.slug === slug);
    if (product) return { category, product };
  }
};
/** The new samples: the sale pieces first (the hero and its two side prints), then New in's six, in an order that
 *  puts all three pigments in every three cards. */
export const newIn = ["burgundy-knit", "black-crew-sweat", "grey-zip-tracksuit", "white-raglan-tee", "cream-crew-sweat", "grey-raglan-tee", "sky-knit", "navy-zip-tracksuit", "black-sweatpant"]
  .map((s) => findProduct(s)).filter((h): h is NonNullable<typeof h> => !!h);
/** Pieces to wear with these: complements first (bottoms for tops, tops for bottoms and sets), one from each
 *  category not already worn, then the rest. */
export const wearWith = (have: Category[], n: number): Product[] => {
  const roles = new Set(have.map((c) => c.role)), ids = new Set(have.map((c) => c.id));
  const want = (c: Category) => (roles.has("top") && c.role === "bottom") || ((roles.has("bottom") || roles.has("set")) && c.role === "top");
  const rest = categories.filter((c) => !ids.has(c.id) && c.products.length);
  return [...rest.filter(want), ...rest.filter((c) => !want(c))].map((c) => c.products[0]).slice(0, n);
};
export const listNames = (xs: string[]) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
/** "jeans, hoodies and tees", from whatever the catalogue holds. */
export const range = listNames(categories.map((c) => c.name.toLowerCase()));

/** The flat pigment a piece is printed on: its own, or (for a piece added without one) taken in turn by its place in the range. */
export const pigments: readonly Pigment[] = ["clay", "sage", "mustard"];
export const pigmentOf = (p: Product): Pigment => p.pigment ?? pigments[Math.max(0, products.indexOf(p)) % pigments.length];
export const featured = products.find((p) => p.featured) ?? products[0];
