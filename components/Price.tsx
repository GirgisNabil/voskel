import { deal, egp, offers, percentOff } from "@/lib/pricing";
import { findProduct, type Product } from "@/lib/catalogue";

/** A price as it is read everywhere: the price now in the street cut; on sale, the old price struck in Stone and a
 *  Mustard "−15%" stamp. Screen readers hear "EGP 850, was EGP 1,000". */
export function Price({ price, was, size = "md", stamp = true }: { price: number; was?: number; size?: "sm" | "md" | "lg"; stamp?: boolean }) {
  const off = percentOff(price, was);
  return (
    <span className={`vk-price vk-price--${size}`}>
      <span className="vk-price__now">{egp(price)}</span>
      {off > 0 && (
        <>
          <s className="vk-price__was"><span className="vk-sr">, was </span>{egp(was!)}</s>
          {stamp && <span className="vk-price__off" aria-hidden="true">−{off}%</span>}
        </>
      )}
    </span>
  );
}

/** The offers as one full-width ticket row in the shop grid: both deals, one worked example in pounds, and the
 *  same explainer as the bar. It never leaves the grid. */
export function OfferTile() {
  const ex = ["loose-jean", "pullover-hoodie", "box-tee"].map((x) => findProduct(x)?.product).filter((p): p is Product => !!p);
  const d = deal(ex.map((p) => ({ key: p.slug, price: p.price })));
  return (
    <button className="vk-offertile" type="button" popoverTarget="vk-offers-sheet">
      <span className="vk-offertile__block" aria-hidden="true" />
      <span className="vk-offertile__face">
        <span className="vk-offertile__deals">
          {offers.map((o) => (
            <span className="vk-offertile__deal" key={o.id}>Buy {o.buy}, get {o.free}&nbsp;free</span>
          ))}
        </span>
        <span className="vk-offertile__how">
          <span className="vk-offertile__rule">Mix anything, sale pieces too; the cheapest go free.</span>
          {ex.length === 3 && <span className="vk-offertile__eg"> {ex.map((p) => p.name).join(" + ")}: <b>{egp(d.total)}</b> <s><span className="vk-sr">instead of </span>{egp(d.subtotal)}</s>.</span>}
          {" "}<span className="vk-golink">How it works</span>
        </span>
      </span>
    </button>
  );
}

/** The offers in one plain line under a price: what they are, not a link away from the piece. */
export function OfferNote() {
  return <p className="vk-offernote">{offers.map((o) => o.name).join(" · ")}. Mix anything; the cheapest go free.</p>;
}
