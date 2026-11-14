import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findProduct, lines } from "@/lib/catalogue";
import { Arrow, Bullet, lineVars } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import AddToBag from "@/components/AddToBag";
import { url } from "@/lib/base";

export const dynamicParams = false;
export const generateStaticParams = () => lines.flatMap((l) => l.products.map((p) => ({ slug: p.slug })));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const hit = findProduct((await params).slug);
  return hit ? { title: `${hit.product.name} by Voskel: ${hit.product.fit.toLowerCase()}`, description: `${hit.product.detail} Sizes ${hit.product.sizes[0]} to ${hit.product.sizes.at(-1)}.` } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const hit = findProduct((await params).slug);
  if (!hit) notFound();
  const { line, product, index } = hit;
  const next = line.products[(index + 1) % line.products.length];
  const others = lines.filter((l) => l.id !== line.id);
  const numeric = /^\d/.test(product.sizes[0]);
  return (
    <>
      <Nav current={line.id} />
      <main id="top">
        <section className="hero vk-linehero vk-sign" style={lineVars(line)} aria-labelledby="product-h">
          <span className="vk-band vk-linehero__band" data-band-in aria-hidden="true" />
          <div className="wrap">
            <div className="vk-sign__grid">
              <div>
                <h1 id="product-h" data-rise>{product.name}</h1>
                <p className="vk-sign__fit" data-load-fade>{product.fit}</p>
                <p className="vk-sign__detail" data-load-fade>{product.detail}</p>
                <nav className="vk-strip" aria-label={`${line.name} line`}>
                  <a className="vk-strip__line" href={url(`/${line.id}/`)}><Bullet line={line} /><span>{line.name} line</span></a>
                  <ol>
                    {line.products.map((p, i) => (
                      <li key={p.slug}>
                        <a href={url(`/product/${p.slug}/`)} aria-current={i === index ? "page" : undefined}><span className="vk-strip__dot" aria-hidden="true" /><span>{p.name}</span></a>
                      </li>
                    ))}
                  </ol>
                </nav>
                <AddToBag slug={product.slug} name={product.name} sizes={product.sizes} sizeLabel={numeric ? "Waist size" : "Size"} />
                {line.products.length > 1 && (
                  <p className="vk-sign__next">
                    <span>Next stop on this line</span>
                    <a className="vk-golink" href={url(`/product/${next.slug}/`)}>{next.name} <Arrow /></a>
                  </p>
                )}
              </div>
              <div className="vk-signpanel" aria-hidden="true"><span className="vk-bullet">{line.letter}</span><span className="vk-signpanel__n">{index + 1}</span></div>
            </div>
            {others.length > 0 && (
              <nav className="vk-change" aria-labelledby="change-h">
                <h2 id="change-h">Change here for</h2>
                {others.map((l) => <a key={l.id} href={url(`/${l.id}/`)}><Bullet line={l} /><span>{l.name}</span></a>)}
              </nav>
            )}
          </div>
        </section>
      </main>
      <Footer current={line.id} />
    </>
  );
}
