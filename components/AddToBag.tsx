"use client";
import { useId, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useBag } from "./Bag";
import { deal, egp } from "@/lib/pricing";
import { findProduct } from "@/lib/catalogue";

gsap.registerPlugin(Flip);

export default function AddToBag({ slug, name, price, sizes, sizeLabel, sizeNote }: { slug: string; name: string; price: number; sizes: string[]; sizeLabel: string; sizeNote: string }) {
  const { add, open, items } = useBag();
  // after adding: how close the bag now is to its next free piece
  const bag = deal(items.flatMap((i) => { const p = findProduct(i.slug)?.product; return p ? Array.from({ length: i.qty }, () => ({ key: `${i.slug}-${i.size}`, price: p.price })) : []; }));
  const nudge = bag.next ? ` Add ${bag.next.add} more ${bag.next.add === 1 ? "piece" : "pieces"} and ${bag.next.freeMore === 1 ? "one goes" : `${bag.next.freeMore} go`} free.` : "";
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const group = useId();

  function fly() {
    const from = btn.current?.getBoundingClientRect();
    const to = document.querySelector<HTMLElement>("[data-bag-target]")?.getBoundingClientRect();
    if (!from || !to || !to.width || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dot = document.createElement("span");
    dot.className = "vk-fly";
    dot.style.cssText = `left:${from.left + from.width / 2 - 14}px;top:${from.top + from.height / 2 - 14}px`;
    document.body.appendChild(dot);
    const state = Flip.getState(dot);
    dot.style.cssText = `left:${to.left + to.width / 2 - 14}px;top:${to.top + to.height / 2 - 14}px`;
    Flip.from(state, { duration: 0.7, ease: "power3.inOut", onComplete: () => dot.remove() });
  }

  function submit() {
    if (!size) { setError(true); document.getElementById(`${group}-0`)?.focus(); return; }
    add(slug, size);
    setAdded(size);
    fly();
  }

  return (
    <div className="vk-addto">
      <fieldset className="vk-sizes" aria-describedby={error ? `${group}-err ${group}-fit` : `${group}-fit`}>
        <legend>{sizeLabel}</legend>
        <div className="vk-sizes__row" style={{ ["--n" as string]: sizes.length }}>
          {sizes.map((s, i) => (
            <label className="vk-size" key={s}>
              <input id={`${group}-${i}`} type="radio" name={group} value={s} checked={size === s}
                onChange={() => { setSize(s); setError(false); setAdded(null); }} />
              <span>{s}</span>
            </label>
          ))}
        </div>
        <p className="vk-sizes__note" id={`${group}-fit`}>{sizeNote}</p>
      </fieldset>
      {error && <p className="vk-error" id={`${group}-err`} role="alert">Pick a size first, then add it to the bag.</p>}
      <div className="vk-add">
        <button ref={btn} className="btn btn--primary" type="button" onClick={submit}>Add to bag · {egp(price)}</button>
        {added && <button className="btn btn--secondary" type="button" onClick={open}>See your bag</button>}
      </div>
      <p className="vk-note" role="status" data-added={added ? "" : undefined}>{added ? `${name}, size ${added}, is in your bag.${bag.offerSaving > 0 && !bag.next ? " Your bag's offer is on: the cheapest go free." : nudge}` : "Prices in Egyptian pounds. Ordering opens at launch; nothing is charged yet."}</p>
    </div>
  );
}
