import type { Metadata } from "next";
import { categories, products } from "@/lib/catalogue";
import DropWall from "@/components/DropWall";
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
            <div className="vk-drop__head">
              <h1 id="shop-h" data-rise>Shop all</h1>
              <p data-load-fade>{products.length} pieces · Drop 01</p>
            </div>
            <DropWall items={shown.flatMap((c) => c.products.map((p) => ({ product: p, category: c })))} cats={shown.map((c) => ({ id: c.id, name: c.name }))} offerAt={4} offerWide />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
