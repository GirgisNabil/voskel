import type { Metadata } from "next";
import { categories, products } from "@/lib/catalogue";
import { PieceCard } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import { url } from "@/lib/base";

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
            <div className="vk-pagehead">
              <h1 id="shop-h" data-rise>Shop all</h1>
              <p data-load-fade>Casual and streetwear from KAFI: {products.length} sample {products.length === 1 ? "piece" : "pieces"}, each in its full size run.</p>
              <nav className="vk-chips" aria-label="Categories" data-load-fade>
                {shown.map((c) => <a key={c.id} href={url(`/shop/#${c.id}`)}>{c.name}</a>)}
              </nav>
            </div>
            {shown.map((c) => (
              <section className="vk-shelf" key={c.id} id={c.id} aria-labelledby={`${c.id}-h`}>
                <h2 id={`${c.id}-h`}>{c.name} <span>{c.products.length}</span></h2>
                <ul className="vk-cards">
                  {c.products.map((p) => { const k = n++; return <li key={p.slug}><PieceCard product={p} category={c} eager={k < 4} /></li>; })}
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
