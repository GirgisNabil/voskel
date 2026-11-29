import { categories, featured, findProduct, newIn, products } from "@/lib/catalogue";
import { Footer, Nav } from "@/components/Chrome";
import DropWall from "@/components/DropWall";
import Look from "@/components/dressup/FittingRoom";
import { url } from "@/lib/base";

export default function Home() {
  // the wall: the new samples first (the featured one printed double size), then the pieces from before them
  const order = [...newIn.map((h) => h.product.slug), ...products.map((p) => p.slug)].filter((s, i, all) => all.indexOf(s) === i);
  const items = order.flatMap((s) => { const hit = findProduct(s); return hit ? [hit] : []; });
  const cats = categories.filter((c) => c.products.length).map((c) => ({ id: c.id, name: c.name }));
  return (
    <>
      <Nav />
      <main id="top">
        {/* the home page is the drop: every piece on one printed wall, the words cut to a title */}
        <section className="vk-drop" id="drop" data-hero aria-labelledby="drop-h">
          <div className="wrap">
            <div className="hero-text vk-drop__head">
              <h1 id="drop-h">Drop 01 <span>casual streetwear · {products.length} pieces</span></h1>
              <a className="btn btn--primary" href={url("/#build")}>Build a look</a>
            </div>
            <DropWall items={items} cats={cats} big={featured.slug} />
          </div>
        </section>

        <section className="section vk-try" aria-labelledby="try-h">
          <Look>
            <h2 id="try-h" className="vk-try__title" data-try-title>Build a look</h2>
          </Look>
        </section>
      </main>
      <Footer />
    </>
  );
}
