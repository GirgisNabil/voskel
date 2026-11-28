// Prices, sales and the multi-buy offers, in one place. Prices are set by the catalogue.

/** "EGP 1,200". Whole pounds; the site never shows piastres. */
export const egp = (n: number) => `EGP ${Math.round(n).toLocaleString("en-US")}`;

/** How much a sale takes off, in whole percent. */
export const percentOff = (price: number, was?: number) => (was && was > price ? Math.round((1 - price / was) * 100) : 0);

/** The multi-buy offers. Any pieces mix; in each group the cheapest go free. Sale pieces count at their sale price. */
export const offers = [
  { id: "b2g1", buy: 2, free: 1, name: "Buy 2, get 1 free" },
  { id: "b3g2", buy: 3, free: 2, name: "Buy 3, get 2 free" },
] as const;
export type OfferId = (typeof offers)[number]["id"];

export type Unit = { key: string; price: number; was?: number };
export type Deal = {
  /** price × quantity of every unit, at today's prices */
  subtotal: number;
  /** what the sales already take off (was − price) */
  saleSaving: number;
  /** the offer groups formed, each with what it takes off */
  groups: { offer: (typeof offers)[number]; saving: number }[];
  offerSaving: number;
  total: number;
  /** how many units of each line key end up free */
  freeByKey: Record<string, number>;
  /** the nearest next deal: add `add` more pieces (each at least as dear as the cheapest in the bag) and `freeMore` more go free */
  next: { add: number; freeMore: number } | null;
};

/** How the bag earns its free pieces. The offers decide how many pieces go free (the most a bag of this size can
 *  earn: 3 pieces free 1, 5 free 2, 6 free 2, 8 free 3 ...), and the free ones are always the cheapest in the bag,
 *  exactly as the offer says. */
export function deal(units: Unit[]): Deal {
  const n = units.length;
  // how many free, and through which offers, for every bag size up to n
  const free = new Array<number>(n + 4).fill(0), via = new Array<number>(n + 4).fill(-1);
  for (let i = 1; i < free.length; i++) {
    free[i] = free[i - 1]; via[i] = -1;
    offers.forEach((o, k) => { const size = o.buy + o.free; if (i >= size && free[i - size] + o.free > free[i]) { free[i] = free[i - size] + o.free; via[i] = k; } });
  }
  const used: (typeof offers)[number][] = [];
  for (let i = n; i > 0;) { if (via[i] < 0) { i--; continue; } const o = offers[via[i]]; used.unshift(o); i -= o.buy + o.free; }
  // the cheapest units are the free ones; each offer group takes its share of them, cheapest first
  const cheap = [...units].sort((a, b) => a.price - b.price).slice(0, free[n]);
  const freeByKey: Record<string, number> = {};
  cheap.forEach((u) => { freeByKey[u.key] = (freeByKey[u.key] ?? 0) + 1; });
  let at = 0;
  const groups = used.map((o) => { const saving = cheap.slice(at, at + o.free).reduce((s, u) => s + u.price, 0); at += o.free; return { offer: o, saving }; });
  const subtotal = units.reduce((s, x) => s + x.price, 0);
  const saleSaving = units.reduce((s, x) => s + (x.was && x.was > x.price ? x.was - x.price : 0), 0);
  const offerSaving = cheap.reduce((s, u) => s + u.price, 0);
  let next: Deal["next"] = null;
  if (n) for (let k = 1; k <= 3 && !next; k++) { const more = free[n + k] - free[n]; if (more > 0) next = { add: k, freeMore: more }; }
  return { subtotal, saleSaving, groups, offerSaving, total: subtotal - offerSaving, freeByKey, next };
}

