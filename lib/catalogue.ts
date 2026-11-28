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
  model: { kind: "bottom" | "top" | "outer"; height: number; from?: string; tint?: string };
  /** The piece the home page leads with. */
  featured?: boolean;
  /** The flat pigment this piece is always printed on, everywhere it shows: its own colour, not its place in a list. */
  pigment?: Pigment;
};
export type Pigment = "clay" | "sage" | "mustard";
/** `sizing`: how the category's size run is read ("Waist" or "Size"), and one honest line on how it fits, shown under every size run. */
export type Category = { id: string; name: string; singular: string; sizing: { label: string; note: string }; products: Product[] };

const waist = ["28", "30", "31", "32", "33", "34", "36", "38"];
const tops = ["S", "M", "L", "XL", "XXL"];

export const categories: Category[] = [
  {
    id: "jeans", name: "Jeans", singular: "jean",
    sizing: { label: "Waist", note: "Sized by waist, in inches. Cut wide with a low rise: take your usual waist." },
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
    sizing: { label: "Size", note: "Cut roomy with a dropped shoulder. Take your usual size for the loose fit shown, or one down for a closer fit." },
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
    sizing: { label: "Size", note: "Cut boxy and wide in the body. Take your usual size, or one down for a closer fit." },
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

// Order and pigments are chosen so New in's pages of three always show all three pigments, a shelf never puts
// two of one pigment side by side, and no piece is printed on its own colour (no sage hoodie on Sage).
// Stand-in colourways of the three photographed samples, recoloured from their photographs, so the shop shows a
// range of 21. Replace each with its own photographs (and model) as it is produced. Their 3D look reuses the base
// model, tinted; a tint can only darken, so the light and mid wash jeans turn as the dark indigo in 3D.
const way = (base: Product, slug: string, name: string, pigment: Pigment, colour: string, tint?: string): Product => ({
  ...base, slug, name, pigment, featured: false,
  detail: base.detail.replace(/^(A |Dark indigo )?(cream |white |dark indigo )?/i, (m) => (m.startsWith("A") ? `A ${colour.toLowerCase()} ` : `${colour} `)),
  close: { ...base.close, alt: base.close.alt.replace(base.name, name) },
  model: { ...base.model, from: base.slug, tint },
});
{
  const [jean] = categories[0].products, [hood] = categories[1].products, [tee] = categories[2].products;
  categories[0].products.push(
    way(jean, "black-jean", "Black Jean", "clay", "Black", "#3a3a3a"),
    way(jean, "olive-jean", "Olive Jean", "mustard", "Olive", "#7d8a5a"),
    way(jean, "khaki-jean", "Khaki Jean", "sage", "Khaki", "#b0a88f"),
    way(jean, "mid-wash-jean", "Mid Wash Jean", "clay", "Mid wash"),
    way(jean, "grey-jean", "Grey Jean", "sage", "Grey", "#9a9a9a"),
    way(jean, "light-wash-jean", "Light Wash Jean", "clay", "Light wash"));
  categories[1].products.push(
    way(hood, "stone-hoodie", "Stone Hoodie", "sage", "Stone", "#b9b0a2"),
    way(hood, "sage-hoodie", "Sage Hoodie", "mustard", "Sage", "#9db4a4"),
    way(hood, "mustard-hoodie", "Mustard Hoodie", "clay", "Mustard", "#e8b84f"),
    way(hood, "rust-hoodie", "Rust Hoodie", "sage", "Rust", "#d9805a"),
    way(hood, "forest-hoodie", "Forest Hoodie", "mustard", "Forest green", "#4f6b58"),
    way(hood, "ash-hoodie", "Ash Hoodie", "sage", "Ash grey", "#8a8a8a"));
  categories[2].products.push(
    way(tee, "sky-tee", "Sky Tee", "clay", "Sky blue", "#a9c4dc"),
    way(tee, "mustard-tee", "Mustard Tee", "sage", "Mustard", "#f0c76a"),
    way(tee, "stone-tee", "Stone Tee", "clay", "Stone", "#d6cec0"),
    way(tee, "clay-tee", "Clay Tee", "mustard", "Clay", "#e09a78"),
    way(tee, "black-tee", "Black Tee", "clay", "Black", "#3a3835"),
    way(tee, "sage-tee", "Sage Tee", "mustard", "Sage", "#a9c0b1"));
}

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
