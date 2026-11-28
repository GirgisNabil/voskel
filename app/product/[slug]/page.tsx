import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findProduct, wearWith, pic, pigmentOf, products } from "@/lib/catalogue";
import { Arrow } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import AddToBag from "@/components/AddToBag";
import ProductView from "@/components/ProductView";
import { url } from "@/lib/base";
import { OfferNote, Price } from "@/components/Price";
import { percentOff } from "@/lib/pricing";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const hit = findProduct((await params).slug);
  return hit ? { title: `${hit.product.name} by KAFI: ${hit.product.fit.toLowerCase()}`, description: hit.product.detail } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const hit = findProduct((await params).slug);
  if (!hit) notFound();
  const { category, product } = hit;
  // wear it with: complements first (bottoms for a top, tops for a bottom), one per category, four at most
  const others = wearWith([category], 4);
  return (
    <div className="vk-page">
      <Nav />
      <main id="top">
        <section className="hero vk-product vk-auto" aria-labelledby="product-h">
          <div className="wrap">
            <div className="vk-product__grid">
              <div className="vk-product__print" data-pigment={pigmentOf(product)}><ProductView product={product} /><span className="vk-seal"><b data-long={category.singular.length > 7 ? "" : undefined}>{category.singular}</b>{product.was ? `${percentOff(product.price, product.was)}% off` : "Drop 01"}<br />{product.sizes[0]}–{product.sizes[product.sizes.length - 1]}</span></div>
              <div className="vk-product__info">
                <p className="vk-product__crumb"><a href={url(`/shop/#${category.id}`)}>{category.name}</a> · Drop 01</p>
                <h1 id="product-h" data-rise>{product.name}</h1>
                <p className="vk-product__price" data-load-fade><Price price={product.price} was={product.was} size="lg" /></p>
                <OfferNote />
                <p className="vk-product__fit" data-load-fade>{product.fit}</p>
                <p className="vk-product__detail" data-load-fade>{product.detail}</p>
                <AddToBag slug={product.slug} name={product.name} price={product.price} sizes={product.sizes} sizeLabel={category.sizing.label} sizeNote={category.sizing.note} />
                {others.length > 0 && (
                  <div className="vk-with">
                    <h2>Wear it with</h2>
                    <ul>
                      {others.map((p) => (
                        <li key={p.slug}>
                          <a href={url(`/product/${p.slug}/`)}>
                            <span className="vk-thumb"><img src={pic(p, "thumb")} alt="" width={480} height={480} loading="lazy" /></span>
                            <span>{p.name}<br /><Price price={p.price} was={p.was} size="sm" stamp={false} /></span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    {product.model && <a className="vk-golink" href={url(`/?with=${product.slug}#build`)}>Build a look with the {product.name} <Arrow /></a>}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
