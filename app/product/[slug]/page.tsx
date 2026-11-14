import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findProduct, pic, products } from "@/lib/catalogue";
import { Arrow } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import AddToBag from "@/components/AddToBag";
import ProductView from "@/components/ProductView";
import { url } from "@/lib/base";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const hit = findProduct((await params).slug);
  return hit ? { title: `${hit.product.name} by Voskel: ${hit.product.fit.toLowerCase()}`, description: hit.product.detail } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const hit = findProduct((await params).slug);
  if (!hit) notFound();
  const { category, product } = hit;
  const others = products.filter((p) => p.slug !== product.slug);
  const numeric = /^\d/.test(product.sizes[0]);
  return (
    <div className="vk-ecru vk-page">
      <Nav />
      <main id="top">
        <section className="hero vk-product vk-auto" aria-labelledby="product-h">
          <span className="vk-seam vk-seam--top" data-seam aria-hidden="true" />
          <div className="wrap">
            <div className="vk-product__grid">
              <ProductView product={product} />
              <div className="vk-product__info">
                <h1 id="product-h" data-rise>{product.name}</h1>
                <p className="vk-product__fit" data-load-fade><a className="vk-tag" href={url(`/shop/#${category.id}`)}>{category.name}</a>{product.fit}</p>
                <p className="vk-product__detail" data-load-fade>{product.detail}</p>
                <AddToBag slug={product.slug} name={product.name} sizes={product.sizes} sizeLabel={numeric ? "Waist size" : "Size"} />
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
                    <a className="vk-golink" href={url("/#build")}>Put them on one outfit <Arrow /></a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer shop={false} />
    </div>
  );
}
