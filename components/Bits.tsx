import type { CSSProperties } from "react";
import { pic, pigmentOf, type Category, type Product } from "@/lib/catalogue";
import { url } from "@/lib/base";
import { egp, percentOff } from "@/lib/pricing";
import { Price } from "./Price";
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

export function Arrow() {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

/** A piece as it is shown everywhere it can be picked: a framed print. A pigment band names it, its
 *  own photograph sits on a flat block of the same pigment with the Ink keyblock a hair off-register,
 *  and its fit and sizes read under it. Prices are in Egyptian pounds. */
export function PieceCard({ product, category, eager, showCategory = true, footKind = false }: { product: Product; category: Category; eager?: boolean; showCategory?: boolean; footKind?: boolean }) {
  const pigment = pigmentOf(product);
  const first = product.sizes[0], last = product.sizes[product.sizes.length - 1];
  const off = percentOff(product.price, product.was);
  // the link reads once, in order: name, kind, price, fit, sizes (the visible parts would repeat the name)
  const said = `${product.name}, ${category.singular}. ${egp(product.price)}${off ? `, was ${egp(product.was!)}, ${off}% off` : ""}. ${product.fit}. ${category.sizing.label === "Waist" ? "Waist" : "Sizes"} ${first} to ${last}.`;
  return (
    <a className="vk-card" href={url(`/product/${product.slug}/`)} data-pigment={pigment} aria-label={said}>
      <span className="vk-card__band"><span className="vk-card__name">{product.name}</span>{showCategory && <span className="vk-card__cat">{category.name}</span>}</span>
      <span className="vk-card__print" data-shot={product.shot}>
        <span className="vk-card__block" aria-hidden="true" />
        <img src={pic(product, "front")} width={product.front.w} height={product.front.h} alt="" loading={eager ? "eager" : "lazy"} decoding="async" style={product.focus ? { objectPosition: product.focus } : undefined} />
        {off > 0 && <span className="vk-card__sale" aria-hidden="true">−{off}%</span>}
      </span>
      <span className="vk-card__foot">
        <Price price={product.price} was={product.was} stamp={false} />
        <span className="vk-card__fit">{footKind ? category.name : product.fit}</span>
      </span>
    </a>
  );
}
