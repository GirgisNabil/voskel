import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, findProduct, pic, pigmentOf, products } from "@/lib/catalogue";
import { Arrow } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import AddToBag from "@/components/AddToBag";
import ProductView from "@/components/ProductView";
import { url } from "@/lib/base";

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
  // wear it with: two pieces from each other category, so a range of any size still gives a short list
  const others = categories.filter((c) => c.id !== category.id).flatMap((c) => c.products.slice(0, 2));
  return (
    <div className="vk-page">
      <Nav />
      <main id="top">
        <section className="hero vk-product vk-auto" aria-labelledby="product-h">
          <div className="wrap">
            <div className="vk-product__grid">
              <div className="vk-product__print" data-pigment={pigmentOf(product)}><ProductView product={product} /><span className="vk-seal"><b>{category.singular}</b>sample<br />{product.sizes[0]}–{product.sizes[product.sizes.length - 1]}</span></div>
              <div className="vk-product__info">
                <p className="vk-product__crumb"><a href={url(`/shop/#${category.id}`)}>{category.name}</a> · sample piece</p>
                <h1 id="product-h" data-rise>{product.name}</h1>
                <p className="vk-product__fit" data-load-fade>{product.fit}</p>
                <p className="vk-product__detail" data-load-fade>{product.detail}</p>
                <AddToBag slug={product.slug} name={product.name} sizes={product.sizes} sizeLabel={category.sizing.label} sizeNote={category.sizing.note} />
                {others.length > 0 && (
                  <div className="vk-with">
                    <h2>Wear it with</h2>
                    <ul>
                      {others.map((p) => (
                        <li key={p.slug}>
                          <a href={url(`/product/${p.slug}/`)}>
                            <span className="vk-thumb"><img src={pic(p, "thumb")} alt="" width={480} height={480} loading="lazy" /></span>
                            <span>{p.name}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    <a className="vk-golink" href={url(`/?with=${product.slug}#build`)}>Build a look with the {product.name} <Arrow /></a>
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
