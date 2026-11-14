import type { Metadata } from "next";
import { categories, products, range } from "@/lib/catalogue";
import { PieceCard } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "Shop Voskel: the first drop",
  description: `Every piece in Voskel's first drop: ${range}. Pick a piece, pick your size, add it to your bag.`,
};

// A small range is one wall of pieces; once it outgrows that, each category gets its own shelf.
const SHELVES_FROM = 6;

export default function Shop() {
  let seen = 0;
  return (
    <div className="vk-ecru vk-page">
      <Nav current="shop" />
      <main id="top">
        <section className="hero vk-shop vk-auto" aria-labelledby="shop-h">
          <span className="vk-seam vk-seam--top" data-seam aria-hidden="true" />
          <div className="wrap">
            <div className="vk-head vk-head--page">
              <h1 id="shop-h" data-rise>Shop</h1>
              <p data-load-fade>The first drop: {range}. More pieces are on the way.</p>
            </div>
            {products.length <= SHELVES_FROM ? (
              <ul className="vk-cards">
                {categories.flatMap((c) => c.products.map((p, i) => <li key={p.slug} id={i === 0 ? c.id : undefined}><PieceCard product={p} category={c} eager={seen++ < 3} /></li>))}
              </ul>
            ) : categories.filter((c) => c.products.length).map((c) => (
              <section className="vk-shelf" id={c.id} key={c.id} aria-labelledby={`${c.id}-h`}>
                <h2 id={`${c.id}-h`}>{c.name}</h2>
                <ul className="vk-cards">
                  {c.products.map((p) => <li key={p.slug}><PieceCard product={p} category={c} eager={seen++ < 3} /></li>)}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer shop={false} />
    </div>
  );
}
