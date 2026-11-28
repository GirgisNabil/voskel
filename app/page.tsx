import { categories, featured, findProduct, pic, pigmentOf, products } from "@/lib/catalogue";
import { Arrow, Logo, PieceCard } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import Look from "@/components/dressup/FittingRoom";
import Rail from "@/components/Rail";
import { url } from "@/lib/base";

export default function Home() {
  const lead = findProduct(featured.slug)!;
  // beside the featured piece: the first piece of each other category
  const others = categories.filter((c) => c.id !== lead.category.id).map((c) => c.products[0]).filter(Boolean).slice(0, 2);
  // New in: the newest pieces, one category after another so the row mixes jeans, hoodies and tees
  const queues = categories.map((c) => [...c.products].reverse().map((p) => ({ c, p })));
  const newest = Array.from({ length: Math.max(...queues.map((q) => q.length)) }, (_, i) => queues.flatMap((q) => (q[i] ? [q[i]] : []))).flat().slice(0, 9);
  return (
    <>
      <Nav />
      <main id="top">
        {/* the hero: one piece printed large, the next ones beside it as smaller prints */}
        <section className="hero vk-hero" data-hero data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text vk-hero__grid">
              <div className="vk-hero__words">
                <h1 id="hero-h">Casual streetwear, made to be noticed.</h1>
                <p className="vk-hero__lead">KAFI makes casual clothes and streetwear. Start with the first {products.length} sample pieces, each cut loose and printed bold.</p>
                <div className="vk-hero__actions">
                  <a className="btn btn--primary" href={url("/shop/")}>Shop all pieces</a>
                  <a className="btn btn--secondary" href={url("/#build")}>Build a look</a>
                </div>
              </div>
              <a className="vk-print" href={url(`/product/${featured.slug}/`)} data-pigment={pigmentOf(featured)} data-print aria-label={`${featured.name}, ${featured.fit}`}>
                <span className="vk-print__sun" data-layer aria-hidden="true" />
                <span className="vk-print__arch" data-layer aria-hidden="true" />
                <span className="vk-print__key" data-layer aria-hidden="true" />
                <img className="vk-print__piece" data-layer src={pic(featured, "front")} width={featured.front.w} height={featured.front.h} alt="" fetchPriority="high" />
                <span className="vk-seal" data-layer><b>{lead.category.singular}</b>sample<br />{featured.sizes[0]}–{featured.sizes[featured.sizes.length - 1]}</span>
              </a>
              <ul className="vk-hero__side" aria-label="More pieces">
                {others.map((p) => {
                  const hit = findProduct(p.slug)!;
                  return (
                    <li key={p.slug}>
                      <a className="vk-mini" href={url(`/product/${p.slug}/`)} data-pigment={pigmentOf(p)}>
                        <span className="vk-mini__pic"><span className="vk-mini__block" aria-hidden="true" /><img src={pic(p, "front")} alt="" width={p.front.w} height={p.front.h} /></span>
                        <span><span className="vk-mini__name">{p.name}</span><span className="vk-mini__fit">{hit.category.name} · sample</span></span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        <section className="section vk-new" id="new" aria-labelledby="new-h">
          <div className="wrap">
            <div className="vk-head">
              <h2 id="new-h">New in the shop</h2>
              <a className="vk-golink" href={url("/shop/")}>Shop all {products.length} <Arrow /></a>
            </div>
            <Rail label="New pieces">
              {newest.map(({ c, p }) => <li key={p.slug}><PieceCard product={p} category={c} /></li>)}
            </Rail>
          </div>
        </section>

        <section className="section vk-try" aria-labelledby="try-h">
          <Look>
            <h2 id="try-h" className="vk-try__title" data-try-title>Build a look</h2>
          </Look>
        </section>

        <section className="section statement" id="about" data-moment="word-highlight" data-moment-opts='{"from":1,"to":0.8}' aria-label="About KAFI">
          <div className="wrap vk-about">
            <p className="mo-wh__text">
              KAFI is casual and streetwear for every day, cut loose and roomy, with prints you can spot across the street. <strong>Each drop is a new print</strong> of the same idea: clothes you notice, made to be worn.
            </p>
            {/* the brand's own print: the woven K cut as a keyblock, on its arch, under a Mustard sun, stamped */}
            <div className="vk-mark" aria-hidden="true">
              <span className="vk-mark__sun" />
              <span className="vk-mark__arch"><Logo name="symbol" tone="dark" /></span>
              <span className="vk-mark__key" />
              <span className="vk-seal vk-mark__seal"><b>Drop 01</b>samples</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
