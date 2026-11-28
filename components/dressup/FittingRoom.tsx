"use client";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { dressable as categories, findProduct, listNames, pic, type Dressable as Product } from "@/lib/catalogue";
import { bridge } from "@/lib/bridge";
import { useBag } from "@/components/Bag";
import type { Stage } from "@/three";
import { url } from "@/lib/base";
import { deal, egp } from "@/lib/pricing";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

// The look the builder opens wearing: the first piece of each category, leaving out a top that an outer layer would hide.
const starter = (() => {
  const first = categories.filter((c) => c.products.length).map((c) => [c.id, c.products[0]] as const);
  const outer = first.some(([, p]) => p.model.kind === "outer");
  return Object.fromEntries(first.filter(([, p]) => !(outer && p.model.kind === "top")));
})();
const hasWebGL = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } };
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sameLook = (w: Record<string, Product>) => Object.keys(w).length === Object.keys(starter).length && Object.entries(starter).every(([k, p]) => w[k]?.slug === p.slug);

/** The "Build a look" section, lower on the home page (never the hero). The outfit stands on a
 *  Sage arch: a still of it first, the live 3D look over it once the section nears the screen. "Build a
 *  look" keeps the outfit where it is and swaps the section's words and actions for the picker and buy block. */
const CLIP = "inset(-20% -5% 0% -5%)"; // the section title rises from, and drops behind, its own baseline

export default function Look({ children }: { children?: ReactNode }) {
  const { add, open: openBag, items } = useBag();
  const root = useRef<HTMLDivElement>(null), stageBox = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), heading = useRef<HTMLHeadingElement>(null);
  const stage = useRef<Stage | null>(null), want = useRef(false), busy = useRef(false), openRef = useRef(false), flyDelay = useRef(0);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"loading" | "ready" | "flat">("loading");
  const [worn, setWorn] = useState<Record<string, Product>>(starter); // one piece per category
  const [step, setStep] = useState<"dress" | "sizes">("dress");
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [error, setError] = useState(false);
  const uid = useId();
  const wornList = categories.flatMap((c) => (worn[c.id] ? [{ category: c, product: worn[c.id] }] : []));
  const outer = wornList.find((w) => w.product.model.kind === "outer"), under = outer && wornList.find((w) => w.product.model.kind === "top");
  const shownList = wornList.filter((w) => w !== under);
  const wornRef = useRef(worn); wornRef.current = worn;

  // ---- the stage: started once the page is idle, told what to wear whenever the look changes ----
  useEffect(() => {
    if (!hasWebGL()) { setState("flat"); return; }
    let dead = false, failed = false;
    const start = () => import("@/three").then(async ({ Stage }) => {
      if (dead || !canvas.current) return;
      const s = (stage.current = new Stage(canvas.current, { shadow: 0.42, onError: () => { failed = true; if (!dead) setState("flat"); } }));
      s.motion = false; s.autoRotate = !reduced();
      (window as unknown as { __stage?: Stage }).__stage = s;
      await s.setWorn(Object.values(wornRef.current).map((p) => ({ slug: p.slug, ...p.model })));
      if (dead || failed) return;
      s.motion = !reduced(); setState("ready");
    }).catch((e) => { console.error("KAFI 3D look did not start:", e); if (!dead) setState("flat"); });
    // the 3D is a feature further down the page: it loads only when its section comes near the screen
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: "600px 0px" });
    if (stageBox.current) io.observe(stageBox.current);
    return () => { dead = true; io.disconnect(); stage.current?.dispose(); stage.current = null; };
  }, []);
  useEffect(() => {
    if (state !== "ready") return;
    const delay = flyDelay.current; flyDelay.current = 0;
    stage.current?.setWorn(Object.values(worn).map((p) => ({ slug: p.slug, ...p.model })), delay).catch(() => setState("flat"));
  }, [worn, state]);

  // ---- the switch: the hero's parts leave, the outfit stays, the builder's parts arrive round it ----
  const run = useCallback(() => {
    const hero = root.current?.closest("section"), el = root.current;
    if (!hero || !el) return;
    if (openRef.current === want.current) { busy.current = false; bridge.lenis?.start(); requestAnimationFrame(() => ScrollTrigger.refresh()); return; }
    busy.current = true;
    const to = want.current, still = reduced();
    const word = hero.querySelector<HTMLElement>("[data-try-title]");
    const name = hero.querySelectorAll("[data-try-title]");
    const swap = () => {
      flushSync(() => { setOpen(to); if (!to) { setStep("dress"); setError(false); } });
      openRef.current = to;
      if (to) hero.setAttribute("data-view", "fitting"); else hero.removeAttribute("data-view");
      stage.current?.resize();
      const done = () => { (to ? heading.current : hero.querySelector<HTMLElement>("[data-dress-cta]"))?.focus({ preventScroll: true }); run(); };
      if (still) { gsap.set(name, { clearProps: "all" }); gsap.set(word, { autoAlpha: to ? 0 : 1 }); return done(); }
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: done });
      if (to) {
        const title = SplitText.create(heading.current, { type: "words,chars", mask: "words" });
        tl.from(title.chars, { yPercent: 108, duration: 0.6, stagger: 0.022 }, 0)
          .from(el.querySelectorAll("[data-fit-in]"), { autoAlpha: 0, y: 18, duration: 0.55, stagger: 0.05, clearProps: "all" }, 0.06)
          .call(() => title.revert());
      } else {
        tl.set(word, { autoAlpha: 1, clipPath: CLIP }, 0)
          .to(name, { yPercent: 0, duration: 0.8, stagger: 0.035 }, 0)
          .set(word, { clearProps: "clipPath" })
          .from(el.querySelectorAll("[data-hero-part]"), { autoAlpha: 0, y: 14, duration: 0.5, stagger: 0.07, clearProps: "all" }, 0.12);
      }
    };
    if (still) return swap();
    const out = gsap.timeline({ onComplete: swap });
    if (to) out.set(word, { clipPath: CLIP }, 0).to(name, { yPercent: 108, duration: 0.3, ease: "power3.in", stagger: 0.014 }, 0).set(word, { autoAlpha: 0 }).to(el.querySelectorAll("[data-hero-part]"), { autoAlpha: 0, y: 10, duration: 0.2, ease: "power2.in" }, 0);
    else out.to(el.querySelectorAll("[data-fit-in], .vk-fit__intro h2"), { autoAlpha: 0, duration: 0.16, ease: "none" }, 0);
  }, []);
  const go = useCallback((to: boolean) => {
    want.current = to;
    if (busy.current) return;
    // the builder lives in its own section: bring that section's top under the nav, then open
    const sec = root.current?.closest("section");
    const navH = document.querySelector<HTMLElement>(".nav")?.offsetHeight ?? 0;
    const top = sec ? Math.max(0, sec.getBoundingClientRect().top + window.scrollY - navH) : 0;
    const begin = () => { bridge.lenis?.stop(); run(); };
    if (Math.abs(window.scrollY - top) < 4) return begin();
    if (bridge.lenis && !reduced()) bridge.lenis.scrollTo(top, { duration: 0.5, force: true, onComplete: begin });
    else { window.scrollTo(0, top); begin(); }
  }, [run]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape" && want.current && !document.querySelector("dialog[open]")) go(false); };
    const click = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href$="#build"]');
      if (!a || new URL(a.href).pathname !== location.pathname) return;
      e.preventDefault(); e.stopPropagation(); go(true);
    };
    window.addEventListener("keydown", key); document.addEventListener("click", click, true);
    // arriving from a product page ("/?with=<slug>#build"): the look starts wearing that piece, shown, not hidden under a layer
    const found = findProduct(new URLSearchParams(location.search).get("with") ?? "");
    const hit = found?.product.model ? { category: categories.find((c) => c.id === found.category.id)!, product: found.product as Product } : null;
    if (hit) setWorn((w) => {
      const n = { ...w, [hit.category.id]: hit.product };
      if (hit.product.model.kind === "top") for (const [k, p] of Object.entries(n)) if (p.model.kind === "outer") delete n[k];
      return n;
    });
    if (location.hash === "#build") go(true);
    return () => { window.removeEventListener("keydown", key); document.removeEventListener("click", click, true); };
  }, [go]);

  // ---- picking ----
  /** The tile's photograph travels to the outfit and dissolves as the 3D piece lands. */
  const fly = (img: HTMLImageElement | null) => {
    const to = stageBox.current?.getBoundingClientRect();
    if (!img || !to || reduced() || state !== "ready") return 0;
    const from = img.getBoundingClientRect(), ghost = img.cloneNode() as HTMLImageElement, size = Math.min(to.height, to.width) * 0.5;
    ghost.className = "vk-ghost"; ghost.alt = "";
    ghost.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`;
    document.body.appendChild(ghost);
    const before = Flip.getState(ghost);
    ghost.style.cssText = `left:${to.left + to.width / 2 - size / 2}px;top:${to.top + to.height / 2 - size / 2}px;width:${size}px;height:${size}px`;
    Flip.from(before, { duration: 0.38, ease: "power3.inOut", onComplete: () => ghost.remove() });
    gsap.to(ghost, { opacity: 0, duration: 0.14, delay: 0.24, ease: "none" });
    return 0.2;
  };
  const toggle = (id: string, p: Product, tile: HTMLElement) => {
    setStep("dress"); setError(false);
    const on = worn[id]?.slug === p.slug;
    flyDelay.current = on ? 0 : fly(tile.querySelector("img"));
    setWorn((w) => { const n = { ...w }; if (on) delete n[id]; else n[id] = p; return n; });
  };
  const buy = () => {
    if (wornList.some(({ product }) => !sizes[product.slug])) { setError(true); return; }
    wornList.forEach(({ product }) => add(product.slug, sizes[product.slug]));
    setStep("dress"); setError(false);
    openBag();
  };
  const count = `${wornList.length} ${wornList.length === 1 ? "piece" : "pieces"}`;
  // the look's price with the offers applied: three pieces on is a Buy 2, get 1 free
  const look = deal(wornList.map(({ product }) => ({ key: product.slug, price: product.price, was: product.was })));
  // the piece that would complete a Buy 2, get 1: the first of a category the look doesn't wear yet
  const missingPiece = categories.find((c) => !worn[c.id])?.products[0];
  const missing = wornList.filter(({ product }) => !sizes[product.slug]).map(({ product }) => `the ${product.name}`);
  const describe = wornList.length ? `${wornList.map((w) => `The ${w.product.name}`).join(" and ").replace(/ and The /g, " and the ")}, worn together` : "No pieces picked yet";
  const poster = state === "loading" || (state === "flat" && sameLook(worn));

  return (
    <div className="wrap" id="build">
    <div className="vk-look" ref={root}>
      {children}
      <div className="vk-look__stage" ref={stageBox} data-state={state}>
        {poster && <img className="vk-look__poster" src={url("/pieces/look.webp")} alt={state === "flat" ? describe : ""} width={960} height={1200} loading="lazy" decoding="async" />}
        {state === "flat" && !poster && (
          <div className="vk-look__flat" role="img" aria-label={describe}>
            {shownList.map(({ product }) => <img key={product.slug} data-kind={product.model.kind} src={pic(product, "front")} alt="" width={product.front.w} height={product.front.h} />)}
          </div>
        )}
        <canvas ref={canvas} role="img" aria-label={describe} hidden={state === "flat"} />
        {state !== "loading" && !wornList.length && <p className="vk-look__status">Pick a piece to see it here</p>}
        {open && (
          <div className="vk-look__turn" data-fit-in data-off={state !== "ready" || !wornList.length ? "" : undefined}>
            <button type="button" aria-label="Turn the outfit left" onClick={() => stage.current?.turn(-0.7)}><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M13 7H2M6.5 2.5 2 7l4.5 4.5" /></svg></button>
            <button type="button" aria-label="Turn the outfit right" onClick={() => stage.current?.turn(0.7)}><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" /></svg></button>
          </div>
        )}
      </div>

      {!open ? (
        <>
          <div key="note" className="vk-try__note" data-hero-part>
            <p>Put the pieces on one outfit in 3D, turn it round, and add the whole look to your bag. Built from photographs of our own pieces.</p>
          </div>
          <div key="actions" className="vk-try__actions" data-hero-part>
            <button className="btn btn--primary" type="button" data-dress-cta onClick={() => go(true)}>Start a look</button>
          </div>
        </>
      ) : (
        <>
          <div key="intro" className="vk-fit__intro">
            <h2 ref={heading} tabIndex={-1}>Build a look</h2>
            <p data-fit-in>{step === "dress" ? "Tap a piece to put it on or take it off. Drag the outfit to turn it." : "Pick a size for each piece, then add the whole look to your bag."}</p>
            <button className="vk-golink vk-fit__back" type="button" data-fit-in onClick={() => go(false)}>
              <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M13 7H2M6.5 2.5 2 7l4.5 4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Close the builder
            </button>
          </div>

          <div key="rail" className="vk-fit__rail">
            {step === "dress" ? (
              <div className="vk-fit__cats">
                {categories.filter((c) => c.products.length).map((c) => (
                  <section className="vk-cat" key={c.id} data-fit-in aria-labelledby={`${uid}-${c.id}`}>
                    <h3 id={`${uid}-${c.id}`}>{c.name}</h3>
                    <ul>
                      {c.products.map((p) => {
                        const on = worn[c.id]?.slug === p.slug;
                        return (
                          <li key={p.slug}>
                            <button className="vk-tile" type="button" aria-pressed={on} aria-label={`${p.name}, ${p.fit}`} onClick={(e) => toggle(c.id, p, e.currentTarget)}>
                              <span className="vk-tile__pic"><img src={pic(p, "thumb")} alt="" width={480} height={480} decoding="async" /></span>
                              <span className="vk-tile__name">{p.name}</span>
                              <span className="vk-tile__price">{egp(p.price)}</span>
                              {on && <span className="vk-tile__on">{under?.product.slug === p.slug ? "Under" : "On"}</span>}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            ) : (
              <div className="vk-fit__sizes">
                <h3>Pick your sizes</h3>
                {wornList.map(({ category, product }) => {
                  const miss = error && !sizes[product.slug], note = `${uid}-${product.slug}-note`;
                  return (
                  <fieldset className="vk-sizes" key={product.slug} data-missing={miss ? "" : undefined} aria-describedby={note} aria-invalid={miss || undefined}>
                    <legend>
                      <span className="vk-thumb"><img src={pic(product, "thumb")} alt="" width={480} height={480} /></span>
                      <span><strong>{product.name}</strong><br />{category.sizing.label} · {product.fit}</span>
                    </legend>
                    <div className="vk-sizes__row" style={{ ["--n" as string]: product.sizes.length }}>
                      {product.sizes.map((s) => (
                        <label className="vk-size" key={s}>
                          <input type="radio" name={`${uid}-${product.slug}`} checked={sizes[product.slug] === s} onChange={() => setSizes((z) => ({ ...z, [product.slug]: s }))} />
                          <span>{s}</span>
                        </label>
                      ))}
                    </div>
                    <p className="vk-sizes__note" id={note}>{category.sizing.note}</p>
                  </fieldset>
                  );
                })}
              </div>
            )}

            <div className="vk-fit__buy" data-fit-in>
              {step === "dress" ? (
                <>
                  <div className="vk-fit__sum">
                    {wornList.length > 0 && <span className="vk-fit__thumbs" aria-hidden="true">{wornList.map(({ product }) => <span className="vk-thumb" key={product.slug}><img src={pic(product, "thumb")} alt="" width={480} height={480} /></span>)}</span>}
                    <p role="status">
                      {wornList.length ? <>Wearing {count}: {egp(look.total)}{look.offerSaving > 0 && <> <s><span className="vk-sr">instead of </span>{egp(look.subtotal)}</s></>}.</> : "Nothing on yet."}
                      {outer && under ? ` The ${under.category.singular} sits under the ${outer.category.singular}.` : ""}
                      {look.offerSaving > 0 && <span className="vk-fit__deal"> {look.groups[0].offer.name}: you save {egp(look.offerSaving)}.</span>}
                      {wornList.length > 0 && look.next?.add === 1 && missingPiece && <span className="vk-fit__deal"> Add the {missingPiece.name} and the cheapest piece is free.</span>}
                    </p>
                  </div>
                  <button className="btn btn--primary" type="button" disabled={!wornList.length} onClick={() => {
                    // sizes already picked for these pieces (in the bag) are filled in
                    setSizes((z) => { const n = { ...z }; for (const { product } of wornList) if (!n[product.slug]) { const hit = items.find((i) => i.slug === product.slug); if (hit) n[product.slug] = hit.size; } return n; });
                    setStep("sizes");
                  }}>Pick sizes</button>
                </>
              ) : (
                <>
                  <p className="vk-fit__total">{count}: <b>{egp(look.total)}</b>{look.offerSaving > 0 && <> <s><span className="vk-sr">instead of </span>{egp(look.subtotal)}</s> with {look.groups.map((g) => g.offer.name.toLowerCase()).join(" and ")}</>}</p>
                  {error && missing.length > 0 && <p className="vk-error" role="alert">Pick a size for {listNames(missing)}.</p>}
                  <button className="btn btn--primary" type="button" onClick={buy}>Add {count} to bag</button>
                  <button className="vk-golink" type="button" onClick={() => setStep("dress")}>Change the look</button>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
    </div>
  );
}
