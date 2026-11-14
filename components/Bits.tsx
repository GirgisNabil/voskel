import { pic, type Category, type Product } from "@/lib/catalogue";
import { url } from "@/lib/base";

export function Arrow() {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

/** A piece as it is shown everywhere it can be picked: its own photograph large, front turning to back
 *  under the pointer, its name and fit sewn under it. */
export function PieceCard({ product, category, eager, flip = true }: { product: Product; category: Category; eager?: boolean; flip?: boolean }) {
  return (
    <a className="vk-card" href={url(`/product/${product.slug}/`)} data-flip={flip ? "" : undefined}>
      <span className="vk-card__pic">
        <span className="vk-tag">{category.name}</span>
        <img className="vk-card__front" src={pic(product, "front")} width={product.front.w} height={product.front.h}
          alt={`${product.name}, front`} loading={eager ? "eager" : "lazy"} decoding="async" />
        {flip && <img className="vk-card__back" src={pic(product, "back")} width={product.back.w} height={product.back.h} alt="" loading="lazy" decoding="async" />}
      </span>
      <span className="vk-card__text">
        <span className="vk-card__name">{product.name}</span>
        <span className="vk-card__fit">{product.fit}</span>
      </span>
    </a>
  );
}
