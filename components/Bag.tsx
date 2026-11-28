"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { findProduct, pic, wearWith } from "@/lib/catalogue";
import { url } from "@/lib/base";
import { deal, egp } from "@/lib/pricing";
import { Price } from "./Price";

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
    let stored: Item[] = [];
    try { const old = localStorage.getItem(OLD_KEY); if (old && !localStorage.getItem(KEY)) localStorage.setItem(KEY, old); localStorage.removeItem(OLD_KEY); const raw = localStorage.getItem(KEY); if (raw) stored = JSON.parse(raw).filter((i: Item) => findProduct(i.slug)); } catch {}
    // a shared bag link (?bag=slug:size:qty,...): its pieces join this bag and are saved at once (so a second run of
    // this effect reads them back), then the link is tidied away
    const shared = new URLSearchParams(location.search).get("bag");
    if (shared) {
      const got = shared.split(",").map((t) => { const [slug, size, qty] = t.split(":"); return { slug, size, qty: Math.max(1, Math.min(9, Number(qty) || 1)) }; })
        .filter((i) => { const p = findProduct(i.slug)?.product; return p && p.sizes.includes(i.size); });
      for (const g of got) { const j = stored.findIndex((x) => x.slug === g.slug && x.size === g.size); if (j < 0) stored.push(g); else stored[j] = { ...stored[j], qty: Math.max(stored[j].qty, g.qty) }; }
      try { localStorage.setItem(KEY, JSON.stringify(stored)); } catch {}
      const u = new URL(location.href); u.searchParams.delete("bag"); history.replaceState(null, "", u);
      if (got.length) setTimeout(() => dialog.current?.showModal(), 400);
    }
    setItems(stored);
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
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const u = new URL(url("/"), location.origin);
    u.searchParams.set("bag", items.map((i) => `${i.slug}:${i.size}:${i.qty}`).join(","));
    try { await navigator.clipboard.writeText(u.href); setCopied(true); setTimeout(() => setCopied(false), 4000); } catch { window.prompt("Copy this link to get your bag back:", u.href); }
  };
  const count = items.reduce((n, i) => n + i.qty, 0);
  // the bag's sums: every unit at today's price, grouped into the offers that take off the most
  const sums = deal(items.flatMap((i) => { const p = findProduct(i.slug)?.product; return p ? Array.from({ length: i.qty }, () => ({ key: `${i.slug}-${i.size}`, price: p.price, was: p.was })) : []; }));
  // one square per piece for the deal row: dearest first; the cheapest ones (as many as the deal frees) stamped free
  const slots = (() => {
    const left = { ...sums.freeByKey };
    const us = items.flatMap((i) => { const p = findProduct(i.slug)?.product; return p ? Array.from({ length: i.qty }, () => ({ key: `${i.slug}-${i.size}`, product: p, free: false })) : []; })
      .sort((a, b) => b.product.price - a.product.price);
    for (let i = us.length - 1; i >= 0; i--) if (left[us[i].key] > 0) { us[i].free = true; left[us[i].key]--; }
    return us;
  })();
  // one piece from each category the bag doesn't hold yet, so a range of any size gives three to try
  const suggest = wearWith(items.flatMap((i) => { const c = findProduct(i.slug)?.category; return c ? [c] : []; }), 3);
  const gone = removed && findProduct(removed.item.slug)?.product;
  const rows = items.map((item, i) => {
    const hit = findProduct(item.slug)!;
    return (
      <li className="vk-bag__item" key={`${item.slug}-${item.size}`} data-line={`${item.slug}-${item.size}`}>
        <span className="vk-thumb"><img src={pic(hit.product, "thumb")} alt="" width={480} height={480} /></span>
        <div>
          <p className="vk-bag__name"><a href={url(`/product/${item.slug}/`)}>{hit.product.name}</a></p>
          <p className="vk-bag__meta">Size {item.size}</p>
          {(() => {
            const freeN = sums.freeByKey[`${item.slug}-${item.size}`] ?? 0, allFree = freeN >= item.qty;
            return (
              <p className="vk-bag__meta" data-free={allFree ? "" : undefined}>
                {allFree ? <s><Price price={hit.product.price} size="sm" stamp={false} /></s> : <Price price={hit.product.price} was={hit.product.was} size="sm" stamp={false} />}
                {freeN > 0 && <span className="vk-bag__free">{item.qty > 1 ? `${freeN} free` : "Free"}</span>}
              </p>
            );
          })()}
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
                    <li key={p.slug}><a href={url(`/product/${p.slug}/`)}><span className="vk-thumb"><img src={pic(p, "thumb")} alt="" width={480} height={480} loading="lazy" /></span><span>{p.name}<br /><Price price={p.price} was={p.was} size="sm" stamp={false} /></span></a></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {items.length > 0 && (
            <div className="vk-bag__foot">
              {/* the deal at a glance: the bag's pieces dearest first, the free ones stamped, and empty slots for what the next free piece needs */}
              <div className="vk-bag__deal">
                <ol className="vk-bag__slots" aria-hidden="true">
                  {slots.slice(0, 8).map((u, i) => (
                    <li key={i} data-free={u.free ? "" : undefined}><img src={pic(u.product, "thumb")} alt="" width={480} height={480} />{u.free && <span>Free</span>}</li>
                  ))}
                  {slots.length > 8 && <li className="vk-bag__more-n">+{slots.length - 8}</li>}
                  {Array.from({ length: sums.next?.add ?? 0 }, (_, i) => <li key={`e${i}`} className="vk-bag__slot-empty">+</li>)}
                </ol>
                <p className="vk-bag__nudge">
                  {sums.next
                    ? <>Add {sums.next.add} more {sums.next.add === 1 ? "piece" : "pieces"} and {sums.next.freeMore === 1 ? "one more goes" : `${sums.next.freeMore} more go`} free. </>
                    : null}
                  {sums.offerSaving > 0 && !sums.next ? <>{sums.groups.map((g) => g.offer.name).join(" + ")}: the cheapest go free. </> : null}
                  <a className="vk-golink" href={url("/shop/")}>Keep looking</a>
                </p>
              </div>
              <dl className="vk-bag__sum">
                <div><dt>{count} {count === 1 ? "piece" : "pieces"}</dt><dd>{egp(sums.subtotal + sums.saleSaving)}</dd></div>
                {sums.saleSaving > 0 && <div className="vk-bag__offer"><dt>Sale</dt><dd>−{egp(sums.saleSaving)}</dd></div>}
                {sums.groups.map((g, i) => <div key={i} className="vk-bag__offer"><dt>{g.offer.name}</dt><dd>−{egp(g.saving)}</dd></div>)}
                <div className="vk-bag__total"><dt>Total</dt><dd>{sums.saleSaving + sums.offerSaving > 0 && <s><span className="vk-sr">instead of </span>{egp(sums.subtotal + sums.saleSaving)}</s>}{egp(sums.total)}</dd></div>
              </dl>
              {/* no checkout yet: one honest line, not a dead button */}
              {sums.saleSaving + sums.offerSaving > 0 && <p className="vk-bag__saved">You save {egp(sums.saleSaving + sums.offerSaving)}</p>}
              {/* no checkout yet: the bag ends on something to do, not a dead line */}
              <div className="vk-bag__end">
                <button className="btn btn--secondary" type="button" onClick={share}>{copied ? "Link copied" : "Copy my bag link"}</button>
                <p className="vk-bag__note" role="status">{copied ? "Open it on any phone to get this bag back." : "Ordering opens at launch; nothing is charged yet."}</p>
              </div>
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
