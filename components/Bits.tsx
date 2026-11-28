import type { CSSProperties } from "react";
import { pic, pigmentOf, type Category, type Product } from "@/lib/catalogue";
import { url } from "@/lib/base";
import { logo, type LogoName, type Part } from "@/lib/logo";

// The brand's four colours, as the kit names them. Ink is the warm black of the upright thread.
const INK = "#1B1A18", CLAY = "#C2613C", SAGE = "#6F8A7A", OAT = "#F3EEE4";
const tones: Record<"light" | "dark" | "ink" | "oat", Record<Part, string>> = {
  light: { ink: INK, clay: CLAY, sage: SAGE, word: INK },   // on Oat, white or Sage
  dark: { ink: OAT, clay: CLAY, sage: SAGE, word: OAT },    // on Ink: the ink thread turns oat, or it vanishes
  ink: { ink: INK, clay: INK, sage: INK, word: INK },       // one colour
  oat: { ink: OAT, clay: OAT, sage: OAT, word: OAT },       // one colour, reversed
};

/** The KAFI logo, drawn from the brand kit's own geometry (lib/logo.ts). Never retyped. Each thread is a
 *  group of its own (data-part), so motion can weave it in. Pass `label` only where the logo is the one
 *  name on its own (a link); where words beside it already say KAFI, it is decoration. */
export function Logo({ name, tone = "light", label, className, style }: { name: LogoName; tone?: keyof typeof tones; label?: string; className?: string; style?: CSSProperties }) {
  const art = logo[tone === "dark" || tone === "oat" ? ((`${name}Dark` in logo ? `${name}Dark` : name) as LogoName) : name];
  const colour = tones[tone];
  const parts = (["sage", "clay", "ink", "word"] as Part[]).filter((k) => art.paths.some(([p]) => p === k));
  return (
    <svg className={`vk-logo ${className ?? ""}`} viewBox={art.viewBox} style={style} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      {parts.map((k) => (
        <g key={k} data-part={k} fill={colour[k]}>
          {art.paths.filter(([p]) => p === k).map(([, d], i) => <path key={i} d={d} />)}
        </g>
      ))}
    </svg>
  );
}

/** The page's one ornament, as a woodblock print has its folk motif: the woven K, small, between two
 *  printed rules. Decoration only. */
export function Motif({ className }: { className?: string }) {
  return <span className={`vk-motif ${className ?? ""}`} aria-hidden="true"><Logo name="symbolSmall" /></span>;
}

export function Arrow() {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

/** A piece as it is shown everywhere it can be picked: a framed print. A pigment band names it, its
 *  own photograph sits on a flat block of the same pigment with the Ink keyblock a hair off-register,
 *  and its fit and sizes read under it. Pieces are samples until the range is produced. */
export function PieceCard({ product, category, eager, showCategory = true }: { product: Product; category: Category; eager?: boolean; showCategory?: boolean }) {
  const pigment = pigmentOf(product);
  const first = product.sizes[0], last = product.sizes[product.sizes.length - 1];
  // the link reads once, in order: name, kind, fit, sizes (the visible parts would repeat the name)
  return (
    <a className="vk-card" href={url(`/product/${product.slug}/`)} data-pigment={pigment} aria-label={`${product.name}, ${category.singular}. ${product.fit}. ${category.sizing.label === "Waist" ? "Waist" : "Sizes"} ${first} to ${last}, sample.`}>
      <span className="vk-card__band"><span className="vk-card__name">{product.name}</span>{showCategory && <span className="vk-card__cat">{category.name}</span>}</span>
      <span className="vk-card__print">
        <span className="vk-card__block" aria-hidden="true" />
        <img src={pic(product, "front")} width={product.front.w} height={product.front.h} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
      </span>
      <span className="vk-card__foot">
        <span className="vk-card__fit">{product.fit}</span>
        <span className="vk-card__sizes">{first}–{last} · sample</span>
      </span>
    </a>
  );
}
