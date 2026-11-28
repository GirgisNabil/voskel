import type { Metadata } from "next";
import { categories, products } from "@/lib/catalogue";
import { PieceCard } from "@/components/Bits";
import ShopChips from "@/components/ShopChips";
import { Footer, Nav } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "Shop KAFI: casual and streetwear",
  description: "Every KAFI piece so far: casual and streetwear, shown as samples. Pick a piece, pick your size, add it to your bag.",
};

export default function Shop() {
  const shown = categories.filter((c) => c.products.length);
  let n = 0;
  return (
    <div className="vk-page">
      <Nav current="shop" />
      <main id="top">
        <section className="hero vk-shop vk-auto" aria-labelledby="shop-h">
          <div className="wrap">
            {/* a compact head: the name and the count on one line, so the clothes start in the first screen */}
            <div className="vk-pagehead">
              <h1 id="shop-h" data-rise>Shop all</h1>
              <p data-load-fade>Casual and streetwear from KAFI: {products.length} sample {products.length === 1 ? "piece" : "pieces"}, each in its full size run.</p>
            </div>
            <ShopChips cats={shown.map((c) => ({ id: c.id, name: c.name, count: c.products.length }))} />
            {shown.map((c) => (
              <section className="vk-shelf" key={c.id} id={c.id} aria-labelledby={`${c.id}-h`}>
                <h2 id={`${c.id}-h`}>{c.name}</h2>
                <ul className="vk-cards">
                  {c.products.map((p) => { const k = n++; return <li key={p.slug}><PieceCard product={p} category={c} eager={k < 4} showCategory={false} /></li>; })}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
