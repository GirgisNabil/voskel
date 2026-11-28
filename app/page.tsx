import { categories, featured, findProduct, newIn, pic, pigmentOf, products } from "@/lib/catalogue";
import { Arrow, Logo, PieceCard } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import Look from "@/components/dressup/FittingRoom";
import Rail from "@/components/Rail";
import { url } from "@/lib/base";
import { egp, percentOff } from "@/lib/pricing";
import { Price } from "@/components/Price";

export default function Home() {
  const lead = findProduct(featured.slug)!;
  // beside the featured piece: the other sale pieces, so the first screen carries the sale; New in shows the rest
  const others = newIn.map((h) => h.product).filter((p) => p.slug !== featured.slug && p.was).slice(0, 2);
  // New in: the new samples, in the catalogue's chosen order
  const newest = newIn.filter(({ product }) => product.slug !== featured.slug && !others.includes(product)).map(({ category: c, product: p }) => ({ c, p }));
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
                <p className="vk-hero__lead">KAFI makes casual clothes and streetwear. Drop 01 is {products.length} pieces, from chunky knits and raglan tees to wide-leg sweats and zip tracksuits.</p>
                <div className="vk-hero__actions">
                  <a className="btn btn--primary" href={url("/shop/")}>Shop all pieces</a>
                  <a className="btn btn--secondary" href={url("/#build")}>Build a look</a>
                </div>
              </div>
              <a className="vk-print" href={url(`/product/${featured.slug}/`)} data-pigment={pigmentOf(featured)} data-shot={featured.shot} data-print aria-label={`${featured.name}, ${featured.fit}`}>
                <span className="vk-print__sun" data-layer aria-hidden="true" />
                <span className="vk-print__arch" data-layer aria-hidden="true" />
                <span className="vk-print__key" data-layer aria-hidden="true" />
                <img className="vk-print__piece" data-layer src={pic(featured, "front")} width={featured.front.w} height={featured.front.h} alt="" fetchPriority="high" style={featured.focus ? { objectPosition: featured.focus } : undefined} />
                {featured.was && <span className="vk-print__sale" data-layer aria-hidden="true">−{percentOff(featured.price, featured.was)}%</span>}
                <span className="vk-seal" data-layer><b>{lead.category.singular}</b>{egp(featured.price)}{featured.was && <s><span className="vk-sr">, was </span>{egp(featured.was)}</s>}</span>
              </a>
              <ul className="vk-hero__side" aria-label="More pieces">
                {others.map((p) => {
                  const hit = findProduct(p.slug)!;
                  return (
                    <li key={p.slug}>
                      <a className="vk-mini" href={url(`/product/${p.slug}/`)} data-pigment={pigmentOf(p)}>
                        <span className="vk-mini__pic" data-shot={p.shot}><span className="vk-mini__block" aria-hidden="true" /><img src={pic(p, "front")} alt="" width={p.front.w} height={p.front.h} style={p.focus ? { objectPosition: p.focus } : undefined} /></span>
                        <span><span className="vk-mini__name">{p.name}</span><span className="vk-mini__fit">{hit.category.name}</span><Price price={p.price} was={p.was} size="sm" stamp={false} /></span>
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
            <a className="vk-golink vk-about__go" href={url("/shop/")}>See all {products.length} pieces in Drop 01 <Arrow /></a>
            {/* the brand's own print: the woven K cut as a keyblock, on its arch, under a Mustard sun, stamped */}
            <div className="vk-mark" aria-hidden="true">
              <span className="vk-mark__sun" />
              <span className="vk-mark__arch"><Logo name="symbol" tone="dark" /></span>
              <span className="vk-mark__key" />
              <span className="vk-seal vk-mark__seal"><b>Drop 01</b>{products.length} pieces</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
