"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { findProduct, lines } from "@/lib/catalogue";
import { lineVars } from "./Bits";
import { url } from "@/lib/base";

type Item = { slug: string; size: string; qty: number };
type BagApi = { items: Item[]; count: number; add: (slug: string, size: string) => void; setQty: (i: number, qty: number) => void; open: () => void };
const Ctx = createContext<BagApi | null>(null);
export const useBag = () => { const c = useContext(Ctx); if (!c) throw new Error("BagProvider missing"); return c; };
const KEY = "voskel-bag-v1";

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setItems(JSON.parse(raw).filter((i: Item) => findProduct(i.slug))); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} }, [items, ready]);

  const add = useCallback((slug: string, size: string) => setItems((xs) => {
    const i = xs.findIndex((x) => x.slug === slug && x.size === size);
    return i < 0 ? [...xs, { slug, size, qty: 1 }] : xs.map((x, j) => (j === i ? { ...x, qty: x.qty + 1 } : x));
  }), []);
  const setQty = useCallback((i: number, qty: number) => setItems((xs) => qty < 1 ? xs.filter((_, j) => j !== i) : xs.map((x, j) => (j === i ? { ...x, qty } : x))), []);
  const open = useCallback(() => { dialog.current?.showModal(); window.dispatchEvent(new CustomEvent("vk:bag", { detail: true })); }, []);
  const close = () => dialog.current?.close();
  const count = items.reduce((n, i) => n + i.qty, 0);
  const api = useMemo(() => ({ items, count, add, setQty, open }), [items, count, add, setQty, open]);

  return (
    <Ctx.Provider value={api}>
      {children}
      <dialog ref={dialog} className="vk-bag" aria-labelledby="bag-h" data-lenis-prevent
        onClose={() => window.dispatchEvent(new CustomEvent("vk:bag", { detail: false }))}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div className="vk-bag__inner">
          <div className="vk-bag__head">
            <h2 id="bag-h">Your bag</h2>
            <button className="vk-bag__close" type="button" onClick={close} aria-label="Close bag">
              <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3 3 15" strokeLinecap="round" /></svg>
            </button>
          </div>
          {items.length === 0 ? (
            <div className="vk-bag__empty">
              <p>Nothing in the bag yet. Pick a line to start.</p>
              <ul>
                {lines.map((l) => (
                  <li key={l.id}><a className="vk-golink" style={lineVars(l)} href={url(`/${l.id}/`)}>Shop {l.name.toLowerCase()}</a></li>
                ))}
              </ul>
            </div>
          ) : (
            <ul className="vk-bag__list">
              {items.map((item, i) => {
                const hit = findProduct(item.slug)!;
                return (
                  <li className="vk-bag__item" key={`${item.slug}-${item.size}`}>
                    <span className="vk-bullet" style={lineVars(hit.line)} aria-hidden="true">{hit.line.letter}</span>
                    <div>
                      <p className="vk-bag__name"><a href={url(`/product/${item.slug}/`)}>{hit.product.name}</a></p>
                      <p className="vk-bag__meta">Size {item.size}</p>
                    </div>
                    <div className="vk-qty">
                      <button type="button" onClick={() => setQty(i, item.qty - 1)} aria-label={item.qty === 1 ? `Remove ${hit.product.name}, size ${item.size}` : `One fewer ${hit.product.name}, size ${item.size}`}><svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2 7h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button>
                      <output aria-label="Quantity">{item.qty}</output>
                      <button type="button" onClick={() => setQty(i, item.qty + 1)} aria-label={`One more ${hit.product.name}, size ${item.size}`}><svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2 7h10M7 2v10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="vk-bag__foot">
            <p>Checkout is not connected yet, and prices are not set. Your bag is saved in this browser.</p>
            <button className="btn btn--primary" type="button" disabled>Checkout opens at launch</button>
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}

export function BagButton() {
  const { count, open } = useBag();
  return (
    <button className="btn btn--secondary" type="button" onClick={open} data-bag-target aria-haspopup="dialog">
      Bag <span className="vk-bagcount" aria-hidden="true">({count})</span>
      <span className="vk-sr">, {count} {count === 1 ? "item" : "items"}</span>
    </button>
  );
}
