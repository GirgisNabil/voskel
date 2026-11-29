"use client";
import { useEffect, useState } from "react";
import type { Category, Product } from "@/lib/catalogue";
import { PrintCard } from "./Bits";
import { OfferTile } from "./Price";

type Item = { product: Product; category: Category };

/** The drop as one printed poster wall: every piece as its own arch, name and price under it, nothing else.
 *  The chips filter the wall in place. With `big`, that piece is printed double size while the wall shows everything;
 *  the offers sit in it once, as one tile. */
export default function DropWall({ items, cats, big, offerAt = 5, offerWide }: { items: Item[]; cats: { id: string; name: string }[]; big?: string; offerAt?: number; offerWide?: boolean }) {
  const [only, setOnly] = useState<string | null>(null);
  // a category link (/shop/#knitwear) opens the wall already filtered
  useEffect(() => {
    const pick = () => { const id = location.hash.slice(1); if (cats.some((c) => c.id === id)) setOnly(id); };
    pick(); window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [cats]);
  const shown = only ? items.filter((i) => i.category.id === only) : items;
  const cells = shown.map(({ product, category }, k) => (
    <li key={product.slug} data-big={!only && product.slug === big ? "" : undefined}>
      <PrintCard product={product} category={category} big={!only && product.slug === big} eager={k < 4} />
    </li>
  ));
  if (!only && cells.length > offerAt) cells.splice(offerAt, 0, <li key="offer" className="vk-wall__offer" data-wide={offerWide ? "" : undefined}><OfferTile /></li>);
  return (
    <div className="vk-wall">
      <div className="vk-wall__chips" role="group" aria-label="Show">
        <button type="button" aria-pressed={!only} onClick={() => setOnly(null)}>All</button>
        {cats.map((c) => <button key={c.id} type="button" aria-pressed={only === c.id} onClick={() => setOnly(c.id)}>{c.name}</button>)}
      </div>
      <ul className="vk-wall__grid" aria-live="polite">{cells}</ul>
    </div>
  );
}
