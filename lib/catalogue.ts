import { url } from "@/lib/base";
// The single source for the shop. Add a category or a piece here (plus its pictures in
// public/pieces and its model in public/models) and the nav, home, shop, product pages,
// look builder and bag all pick it up. Nothing may depend on how many there are.
export type Side = { w: number; h: number };
export type Product = {
  slug: string; name: string; fit: string; detail: string; sizes: string[];
  /** Trimmed cut-outs of the piece's own photographs: public/pieces/<slug>-front.webp and -back.webp. */
  front: Side; back: Side;
  /** The chapter on the home page: what follows the category name in its title, two lines, and what the back photograph shows (its alt text). */
  close: { title: string; alt: string; text: string; view?: "front" | "back" };
  /** The 3D model at public/models/<slug>.glb: where it is worn and how tall it is in metres. */
  model: { kind: "bottom" | "top" | "outer"; height: number };
  /** The piece the home page leads with. */
  featured?: boolean;
  /** The flat pigment this piece is always printed on, everywhere it shows: its own colour, not its place in a list. */
  pigment?: Pigment;
};
export type Pigment = "clay" | "sage" | "mustard";
export type Category = { id: string; name: string; singular: string; products: Product[] };

const waist = ["28", "30", "31", "32", "33", "34", "36", "38"];
const tops = ["S", "M", "L", "XL", "XXL"];

export const categories: Category[] = [
  {
    id: "jeans", name: "Jeans", singular: "jean",
    products: [{
      slug: "loose-jean", pigment: "sage", name: "Loose Jean", fit: "Wide leg, low rise",
      detail: "Dark indigo denim, cut wide through the thigh and left long so it stacks over a shoe. Five pockets, button and zip.",
      sizes: waist, front: { w: 598, h: 915 }, back: { w: 601, h: 915 },
      close: { title: "dark denim, wide leg", alt: "The Loose Jean from behind: two patch pockets and a wide leg in dark indigo denim", text: "The leg runs wide from the hip and stays that width to the hem. Two patch pockets sit low at the back." },
      model: { kind: "bottom", height: 1.04 },
    }],
  },
  {
    id: "hoodies", name: "Hoodies", singular: "hoodie",
    products: [{
      slug: "pullover-hoodie", featured: true, pigment: "clay", name: "Pullover Hoodie", fit: "Roomy fit, dropped shoulder",
      detail: "A cream pullover with a lined hood, a pocket across the front and a red varsity print on the chest.",
      sizes: tops, front: { w: 800, h: 916 }, back: { w: 783, h: 916 },
      close: { title: "cream fleece, lined hood", alt: "The Pullover Hoodie from behind: a plain cream back under a lined hood", text: "A roomy body with a dropped shoulder and a lined hood. The back is left plain; the red print is on the chest." },
      model: { kind: "outer", height: 0.7 },
    }],
  },
  {
    id: "tees", name: "Tees", singular: "tee",
    products: [{
      slug: "box-tee", pigment: "mustard", name: "Box Tee", fit: "Boxy fit, striped sleeve",
      detail: "A white tee, wide in the body, with a black chest print and two stripes round each sleeve.",
      sizes: tops, front: { w: 768, h: 916 }, back: { w: 768, h: 916 },
      // the back photo's white sleeve is lost against its off-white backdrop when cut out, so this chapter shows the front
      close: { title: "white jersey, striped sleeve", alt: "The Box Tee: a white tee with a black chest print and two black stripes round each sleeve", text: "Cut wide in the body with a short sleeve. Two black stripes ring each sleeve just above the hem.", view: "front" },
      model: { kind: "top", height: 0.72 },
    }],
  },
];

export const products = categories.flatMap((c) => c.products);
export const pic = (p: Product, view: "front" | "back" | "thumb") => url(`/pieces/${p.slug}${view === "thumb" ? "" : `-${view}`}.webp`);
export const findProduct = (slug: string) => {
  for (const category of categories) {
    const product = category.products.find((p) => p.slug === slug);
    if (product) return { category, product };
  }
};
export const listNames = (xs: string[]) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
/** "jeans, hoodies and tees", from whatever the catalogue holds. */
export const range = listNames(categories.map((c) => c.name.toLowerCase()));

/** The flat pigment a piece is printed on: its own, or (for a piece added without one) taken in turn by its place in the range. */
export const pigments: readonly Pigment[] = ["clay", "sage", "mustard"];
export const pigmentOf = (p: Product): Pigment => p.pigment ?? pigments[Math.max(0, products.indexOf(p)) % pigments.length];
export const featured = products.find((p) => p.featured) ?? products[0];
