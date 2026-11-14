import { categories, pic, range } from "@/lib/catalogue";
import { PieceCard } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import Look from "@/components/dressup/FittingRoom";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero vk-hero" data-hero data-enter="" aria-labelledby="hero-h">
          <Look>
            <h1 id="hero-h" data-enter-whole=""><span className="vk-hero__name" aria-hidden="true">Vos<span className="vk-hero__gap" />kel</span><span className="vk-sr">Voskel, a clothing brand</span></h1>
          </Look>
        </section>

        <section className="section vk-drop vk-ecru" id="drop" style={{ ["--h" as string]: 1 }} aria-labelledby="drop-h">
          <div className="wrap">
            <h2 id="drop-h">The first drop</h2>
            <p className="vk-drop__lead">Voskel opens with {range}. Each piece can be worn on the outfit above.</p>
            <ul className="vk-cards fill">
              {categories.flatMap((c) => c.products.map((p) => <li key={p.slug}><PieceCard product={p} category={c} flip={false} /></li>))}
            </ul>
          </div>
        </section>

        <section className="section vk-chapters" id="pieces" style={{ ["--h" as string]: 2, ["--hm" as string]: 2 }} data-moment="pinned-chapters" aria-labelledby="pieces-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="pieces-h">{range[0].toUpperCase() + range.slice(1)}, piece by piece</h2>
              <ol className="mo-pc__steps">
                {categories.flatMap((c) => c.products.map((p) => ({ c, p }))).slice(0, 4).map(({ c, p }) => (
                  <li className="mo-pc__step" key={p.slug}>
                    <h3>{c.name}: {p.close.title}</h3>
                    <p>{p.close.text}</p>
                    <figure className="mo-pc__visual"><img src={pic(p, "back")} alt={p.close.alt} width={p.back.w} height={p.back.h} loading="lazy" decoding="async" /></figure>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mo-pc__visuals frame" />
          </div>
        </section>

        <section className="section statement vk-ecru" id="about" style={{ ["--h" as string]: 1 }} data-moment="word-highlight" aria-label="About Voskel">
          <div className="wrap">
            <p className="mo-wh__text">
              Voskel is a clothing brand. The first drop is {range}, cut roomy and made to be worn together. More pieces are on the way, and each one will join the outfit you can <strong>build and buy as a look</strong>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
