import { url } from "@/lib/base";
// The single source for the shop. Add a line here (plus its photos) and the nav,
// the home network, the line page and the product pages all pick it up.
export type Photo = { src: string; w: number; h: number; alt: string; subject: string; pos?: string };
export type Product = { slug: string; name: string; fit: string; detail: string; sizes: string[];
  /** Set when a 3D model of the piece exists at public/models/<slug>.glb: where it is worn and how tall it is in metres. */
  model?: { kind: "bottom" | "top" | "outer"; height: number } };
export type Line = {
  id: string; letter: string; name: string; singular: string;
  color: string; ink: string; blurb: string; photos: Photo[]; products: Product[];
};

const waist = ["28", "30", "31", "32", "33", "34", "36", "38"];
const tops = ["S", "M", "L", "XL", "XXL"];
const img = (id: string, size: "500" | "960", w: number, h: number, alt: string, subject: string): Photo =>
  ({ src: url(`/assets/img/photo-${id}-${size}.jpg`), w, h, alt, subject });

export const lines: Line[] = [
  {
    id: "jeans", letter: "J", name: "Jeans", singular: "jean", color: "#1846C8", ink: "#F2F3EE",
    blurb: "Three cuts in dark denim, from a straight leg to a wide carpenter.",
    photos: [
      img("f79388517", "960", 960, 718, "Dark indigo jeans laid flat, showing the waistband, rivets and front pockets", "jeans"),
      img("f27105553", "500", 500, 750, "Dark jeans with turned-up cuffs worn over black lace-up boots", "jeans worn"),
      img("f15185510", "960", 960, 640, "The turned-up hem of a pair of jeans showing the woven selvedge edge", "denim hem"),
      img("f19950820", "500", 500, 750, "One leg of well-worn blue jeans with creased fade lines behind the knee", "denim fades"),
    ],
    products: [
      { slug: "straight-jean", name: "Straight Jean", fit: "Straight leg, mid rise", detail: "The one to start with. Straight from hip to hem, five pockets, button fly.", sizes: waist },
      { model: { kind: "bottom", height: 1.04 }, slug: "loose-jean", name: "Loose Jean", fit: "Wide leg, low rise", detail: "Cut wide through the thigh and left long, so it stacks over a shoe.", sizes: waist },
      { slug: "carpenter-jean", name: "Carpenter Jean", fit: "Relaxed leg, hammer loop", detail: "A relaxed leg with a hammer loop and a rule pocket on the right side.", sizes: waist },
    ],
  },
  {
    id: "hoodies", letter: "H", name: "Hoodies", singular: "hoodie", color: "#E8401C", ink: "#101112", blurb: "Three shapes of hooded sweatshirt: pullover, zip and a short boxy cut.",
    photos: [
      img("f202119467", "500", 500, 749, "A person seen from behind in a pale grey hoodie with the hood up, sitting outdoors", "hoodie worn"),
    ],
    products: [
      { model: { kind: "outer", height: 0.7 }, slug: "pullover-hoodie", name: "Pullover Hoodie", fit: "Regular fit, kangaroo pocket", detail: "A pullover with a double-layer hood and one pocket across the front.", sizes: tops },
      { slug: "zip-hoodie", name: "Zip Hoodie", fit: "Regular fit, full zip", detail: "The pullover opened down the front with a two-way zip.", sizes: tops },
      { slug: "boxy-hoodie", name: "Boxy Hoodie", fit: "Short and wide, dropped shoulder", detail: "Cropped at the waist and wide across the shoulder, made to sit over a tee.", sizes: tops },
    ],
  },
  {
    id: "tees", letter: "T", name: "Tees", singular: "tee", color: "#F2C200", ink: "#101112",
    blurb: "Three t-shirts: a boxy short sleeve, a long sleeve and a pocket tee.",
    photos: [
      { ...img("f58804308", "960", 960, 1280, "T-shirts in several colours hanging on wooden hangers along a metal rail", "t-shirts on a rail"), pos: "50% 100%" },
    ],
    products: [
      { model: { kind: "top", height: 0.72 }, slug: "box-tee", name: "Box Tee", fit: "Boxy fit, short sleeve", detail: "Wide in the body with a sleeve that ends just above the elbow.", sizes: tops },
      { slug: "long-sleeve-tee", name: "Long Sleeve Tee", fit: "Regular fit, ribbed cuff", detail: "The box tee's body with a full sleeve and a ribbed cuff.", sizes: tops },
      { slug: "pocket-tee", name: "Pocket Tee", fit: "Regular fit, chest pocket", detail: "A regular tee with one patch pocket on the left chest.", sizes: tops },
    ],
  },
];

export const pieceCount = lines.reduce((n, l) => n + l.products.length, 0);
export const findLine = (id: string) => lines.find((l) => l.id === id);
export const findProduct = (slug: string) => {
  for (const line of lines) {
    const i = line.products.findIndex((p) => p.slug === slug);
    if (i >= 0) return { line, product: line.products[i], index: i };
  }
};
const numberWords = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
export const word = (n: number) => numberWords[n] ?? String(n);
export const listNames = (xs: string[]) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
