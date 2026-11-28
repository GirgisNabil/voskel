import type { Metadata } from "next";
import { categories, products } from "@/lib/catalogue";
import { PieceCard } from "@/components/Bits";
import ShopChips from "@/components/ShopChips";
import { OfferTile } from "@/components/Price";
import { Footer, Nav } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "Shop KAFI: casual and streetwear",
  description: "Every KAFI piece in Drop 01, priced in Egyptian pounds. Buy 2, get 1 free; buy 3, get 2 free.",
};

export default function Shop() {
  const shown = categories.filter((c) => c.products.length);
  return (
    <div className="vk-page">
      <Nav current="shop" />
      <main id="top">
        <section className="hero vk-shop vk-auto" aria-labelledby="shop-h">
          <div className="wrap">
            {/* a compact head: the name and the count on one line, so the clothes start in the first screen */}
            <div className="vk-pagehead">
              <h1 id="shop-h" data-rise>Shop all</h1>
              <p data-load-fade>Drop 01: {products.length} pieces of casual and streetwear. Mix any of them: buy 2, get 1 free; buy 3, get 2 free.</p>
            </div>
            <ShopChips cats={shown.map((c) => ({ id: c.id, name: c.name, count: c.products.length }))} />
            {/* one grid for the whole range; each category's first card carries its anchor; the offers run as one full-width ticket after the first row */}
            <ul className="vk-cards vk-shop__grid">
              {shown.flatMap((c) => c.products.map((p, i) => ({ c, p, first: i === 0 }))).flatMap(({ c, p, first }, k) => {
                const card = <li key={p.slug} id={first ? c.id : undefined}><PieceCard product={p} category={c} eager={k < 4} showCategory={false} footKind /></li>;
                return k === 4 ? [<li key="offer-tile" className="vk-offertile-li"><OfferTile /></li>, card] : [card];
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
