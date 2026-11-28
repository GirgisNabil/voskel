"use client";
import { useEffect, useRef } from "react";
import { findProduct, type Product } from "@/lib/catalogue";
import { deal, egp, offers } from "@/lib/pricing";
import { url } from "@/lib/base";

// the worked example: three real pieces, worked out by the same maths as the bag
const example = ["loose-jean", "pullover-hoodie", "box-tee"].map((s) => findProduct(s)?.product).filter((p): p is Product => !!p);

/** How the offers work, opened from the bar at the top of every page and the offer tile in the shop: the two deals,
 *  one worked example in pounds, and a way on to the shop. Focus moves into it when it opens. */
export default function OfferSheet() {
  const sheet = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sheet.current;
    const on = (e: Event) => { if ((e as Event & { newState?: string }).newState === "open") el?.querySelector<HTMLElement>("h2")?.focus(); };
    el?.addEventListener("toggle", on);
    return () => el?.removeEventListener("toggle", on);
  }, []);
  const d = deal(example.map((p) => ({ key: p.slug, price: p.price })));
  return (
    <div className="vk-sheet" id="vk-offers-sheet" popover="auto" role="dialog" aria-labelledby="vk-sheet-h" ref={sheet}>
      <h2 id="vk-sheet-h" tabIndex={-1}>How the offers work</h2>
      <ul>
        <li><b>{offers[0].name}.</b> Any three pieces: the cheapest is free.</li>
        <li><b>{offers[1].name}.</b> Any five pieces: the two cheapest are free.</li>
        <li><b>Mix anything, sale pieces too.</b> Your bag works it out and stamps the free pieces.</li>
      </ul>
      {example.length === 3 && (
        <p className="vk-sheet__eg">
          {example.map((p) => p.name).join(" + ")}: pay <b>{egp(d.total)}</b> <s><span className="vk-sr">instead of </span>{egp(d.subtotal)}</s>
        </p>
      )}
      <div className="vk-sheet__actions">
        <a className="btn btn--primary" href={url("/shop/")}>Shop all pieces</a>
        <button className="vk-golink" type="button" popoverTarget="vk-offers-sheet" popoverTargetAction="hide">Close</button>
      </div>
    </div>
  );
}
