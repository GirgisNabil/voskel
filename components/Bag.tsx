"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { categories, findProduct, pic } from "@/lib/catalogue";
import { url } from "@/lib/base";

type Item = { slug: string; size: string; qty: number };
type BagApi = { items: Item[]; count: number; add: (slug: string, size: string) => void; setQty: (i: number, qty: number) => void; open: () => void };
const Ctx = createContext<BagApi | null>(null);
export const useBag = () => { const c = useContext(Ctx); if (!c) throw new Error("BagProvider missing"); return c; };
const KEY = "kafi-bag-v1", OLD_KEY = "voskel-bag-v1"; // the shop was called Voskel before KAFI: an old bag is carried over once

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try { const old = localStorage.getItem(OLD_KEY); if (old && !localStorage.getItem(KEY)) localStorage.setItem(KEY, old); localStorage.removeItem(OLD_KEY); const raw = localStorage.getItem(KEY); if (raw) setItems(JSON.parse(raw).filter((i: Item) => findProduct(i.slug))); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} }, [items, ready]);

  const add = useCallback((slug: string, size: string) => setItems((xs) => {
    const i = xs.findIndex((x) => x.slug === slug && x.size === size);
    return i < 0 ? [...xs, { slug, size, qty: 1 }] : xs.map((x, j) => (j === i ? { ...x, qty: x.qty + 1 } : x));
  }), []);
  const setQty = useCallback((i: number, qty: number) => setItems((xs) => qty < 1 ? xs.filter((_, j) => j !== i) : xs.map((x, j) => (j === i ? { ...x, qty } : x))), []);
  // a line taken out with the minus button can be put back, in its place, until the bag closes or changes again
  const [removed, setRemoved] = useState<{ item: Item; at: number } | null>(null);
  const undoBtn = useRef<HTMLButtonElement>(null), refocus = useRef<string | null>(null);
  const undo = () => { if (!removed) return; const { item, at } = removed; refocus.current = `${item.slug}-${item.size}`; setItems((xs) => [...xs.slice(0, at), item, ...xs.slice(at)]); setRemoved(null); };
  // focus never drops to the page inside the open drawer: to "Put it back" after a removal, back to the line after an undo
  useEffect(() => { if (removed) undoBtn.current?.focus(); }, [removed]);
  useEffect(() => {
    if (!refocus.current) return;
    dialog.current?.querySelector<HTMLButtonElement>(`[data-line="${refocus.current}"] .vk-qty button`)?.focus();
    refocus.current = null;
  }, [items]);
  const open = useCallback(() => { dialog.current?.showModal(); window.dispatchEvent(new CustomEvent("vk:bag", { detail: true })); }, []);
  const close = () => dialog.current?.close();
  const count = items.reduce((n, i) => n + i.qty, 0);
  // one piece from each category the bag doesn't hold yet, so a range of any size gives three to try
  const suggest = categories.filter((c) => !items.some((i) => findProduct(i.slug)?.category.id === c.id)).map((c) => c.products[0]).filter(Boolean).slice(0, 3);
  const gone = removed && findProduct(removed.item.slug)?.product;
  const rows = items.map((item, i) => {
    const hit = findProduct(item.slug)!;
    return (
      <li className="vk-bag__item" key={`${item.slug}-${item.size}`} data-line={`${item.slug}-${item.size}`}>
        <span className="vk-thumb"><img src={pic(hit.product, "thumb")} alt="" width={480} height={480} /></span>
        <div>
          <p className="vk-bag__name"><a href={url(`/product/${item.slug}/`)}>{hit.product.name}</a></p>
          <p className="vk-bag__meta">Size {item.size}</p>
        </div>
        <div className="vk-qty">
          <button type="button" onClick={() => { setRemoved(item.qty === 1 ? { item, at: i } : null); setQty(i, item.qty - 1); }} aria-label={item.qty === 1 ? `Remove ${hit.product.name}, size ${item.size}` : `One fewer ${hit.product.name}, size ${item.size}`}><svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2 7h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button>
          <output aria-label="Quantity">{item.qty}</output>
          <button type="button" onClick={() => { setRemoved(null); setQty(i, item.qty + 1); }} aria-label={`One more ${hit.product.name}, size ${item.size}`}><svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2 7h10M7 2v10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button>
        </div>
      </li>
    );
  });
  // the line taken out leaves its offer to put it back in its own place in the list
  if (gone) rows.splice(Math.min(removed!.at, rows.length), 0, (
    <li className="vk-bag__gone" key="gone">
      <span>Took out the {gone.name}, size {removed!.item.size}.</span>
      <button ref={undoBtn} className="vk-golink" type="button" onClick={undo}>Put it back</button>
    </li>
  ));
  const api = useMemo(() => ({ items, count, add, setQty, open }), [items, count, add, setQty, open]);

  return (
    <Ctx.Provider value={api}>
      {children}
      <dialog ref={dialog} className="vk-bag" aria-labelledby="bag-h" data-lenis-prevent
        onClose={() => { setRemoved(null); window.dispatchEvent(new CustomEvent("vk:bag", { detail: false })); }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div className="vk-bag__inner">
          <div className="vk-bag__head">
            <h2 id="bag-h">Your bag</h2>
            <button className="vk-bag__close" type="button" onClick={close} aria-label="Close bag">
              <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3 3 15" strokeLinecap="round" /></svg>
            </button>
          </div>
          <div className="vk-bag__body">
            {(items.length > 0 || gone) && (
              <ul className="vk-bag__list">
                {rows}
              </ul>
            )}
            {items.length === 0 && (
              <div className="vk-bag__empty">
                <p>Nothing in the bag yet.</p>
                <ul>
                  <li><a className="vk-golink" href={url("/shop/")}>Shop the first drop</a></li>
                  <li><a className="vk-golink" href={url("/#build")}>Build a look</a></li>
                </ul>
              </div>
            )}
            {items.length > 0 && suggest.length > 0 && (
              <div className="vk-bag__more">
                <h3>Wear it with</h3>
                <ul>
                  {suggest.map((p) => (
                    <li key={p.slug}><a href={url(`/product/${p.slug}/`)}><span className="vk-thumb"><img src={pic(p, "thumb")} alt="" width={480} height={480} loading="lazy" /></span><span>{p.name}</span></a></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {items.length > 0 && (
            <div className="vk-bag__foot">
              {/* no checkout yet: the bag ends on a printed note, not a dead button */}
              <div className="vk-bag__stamp">
                <p className="vk-bag__stamp-h">Your bag waits here for launch.</p>
                <p>Prices and checkout are not set yet. What you pick stays saved in this browser.</p>
              </div>
              <a className="vk-golink" href={url("/shop/")}>Keep looking</a>
            </div>
          )}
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
