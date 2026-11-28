import { categories, featured, findProduct, pic, pigmentOf, products } from "@/lib/catalogue";
import { Arrow, Logo, PieceCard } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import Look from "@/components/dressup/FittingRoom";
import { url } from "@/lib/base";

export default function Home() {
  const lead = findProduct(featured.slug)!;
  const others = products.filter((p) => p.slug !== featured.slug).slice(0, 2);
  const all = categories.flatMap((c) => c.products.map((p) => ({ c, p })));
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
                <p className="vk-hero__lead">KAFI makes casual clothes and streetwear. These are our first {products.length} sample pieces, and new ones drop as we make them.</p>
                <div className="vk-hero__actions">
                  <a className="btn btn--primary" href={url("/shop/")}>Shop all pieces</a>
                  <a className="btn btn--secondary" href={url("/#new")}>See what&rsquo;s new</a>
                </div>
              </div>
              <a className="vk-print" href={url(`/product/${featured.slug}/`)} data-print aria-label={`${featured.name}, ${featured.fit}`}>
                <span className="vk-print__sun" data-layer aria-hidden="true" />
                <span className="vk-print__arch" data-layer aria-hidden="true" />
                <span className="vk-print__key" data-layer aria-hidden="true" />
                <img className="vk-print__piece" data-layer src={pic(featured, "front")} width={featured.front.w} height={featured.front.h} alt="" fetchPriority="high" />
                <span className="vk-seal" data-layer><b>{lead.category.singular}</b>sample<br />{featured.sizes[0]}–{featured.sizes[featured.sizes.length - 1]}</span>
              </a>
              <ul className="vk-hero__side" aria-label="More pieces">
                {others.map((p, i) => {
                  const hit = findProduct(p.slug)!;
                  return (
                    <li key={p.slug}>
                      <a className="vk-mini" href={url(`/product/${p.slug}/`)} data-pigment={pigmentOf(i + 1)}>
                        <span className="vk-mini__pic"><span className="vk-mini__block" aria-hidden="true" /><img src={pic(p, "front")} alt="" width={p.front.w} height={p.front.h} /></span>
                        <span><span className="vk-mini__name">{p.name}</span><span className="vk-mini__fit">{hit.category.name} · sample</span></span>
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a className="vk-mini vk-mini--soon" href={url("/#about")}>
                    <span className="vk-mini__pic"><Logo name="symbol" tone="dark" /></span>
                    <span><span className="vk-mini__name">More soon</span><span className="vk-mini__fit">New pieces as we make them</span></span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section vk-new" id="new" aria-labelledby="new-h">
          <div className="wrap">
            <div className="vk-head">
              <h2 id="new-h">New in the shop</h2>
              <a className="vk-golink" href={url("/shop/")}>Shop all <Arrow /></a>
            </div>
            <ul className="vk-cards fill">
              {all.map(({ c, p }, i) => <li key={p.slug}><PieceCard product={p} category={c} index={i} /></li>)}
            </ul>
          </div>
        </section>

        <section className="section vk-try" aria-labelledby="try-h">
          <Look>
            <h2 id="try-h" className="vk-try__title" data-try-title>Try pieces on together</h2>
          </Look>
        </section>

        <section className="section statement" id="about" data-moment="word-highlight" aria-label="About KAFI">
          <div className="wrap vk-about">
            <p className="mo-wh__text">
              KAFI is casual and streetwear for every day. We start with a few pieces and add more as we make them, so <strong>each drop is a new print</strong> of the same idea: clothes you notice, made to be worn.
            </p>
            <div className="vk-rack" aria-hidden="true">
              {all.filter(({ p }) => p.close.view !== "front").slice(0, 2).map(({ p }, i) => (
                <span className="vk-rack__print" key={p.slug} data-pigment={pigmentOf(i + 1)}><span className="vk-rack__block" /><img src={pic(p, "back")} alt="" width={p.back.w} height={p.back.h} loading="lazy" decoding="async" /></span>
              ))}
              <span className="vk-rack__print vk-rack__print--soon"><Logo name="symbol" tone="dark" /><b>More soon</b></span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
