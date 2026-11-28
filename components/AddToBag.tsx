"use client";
import { useId, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useBag } from "./Bag";

gsap.registerPlugin(Flip);

export default function AddToBag({ slug, name, sizes, sizeLabel, sizeNote }: { slug: string; name: string; sizes: string[]; sizeLabel: string; sizeNote: string }) {
  const { add, open } = useBag();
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
        <button ref={btn} className="btn btn--primary" type="button" onClick={submit}>Add to bag</button>
        {added && <button className="btn btn--secondary" type="button" onClick={open}>See your bag</button>}
      </div>
      <p className="vk-note" role="status">{added ? `${name}, size ${added}, is in your bag.` : "Prices are set at launch. Nothing is charged yet."}</p>
    </div>
  );
}
