"use client";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { lines, type Product } from "@/lib/catalogue";
import { bridge } from "@/lib/bridge";
import { Arrow, Bullet, lineVars } from "@/components/Bits";
import { useBag } from "@/components/Bag";
import type { Stage } from "@/three";
import { url } from "@/lib/base";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, Flip);

const EVENT = "vk:dress";
const pieces = lines.map((l) => ({ line: l, products: l.products.filter((p) => p.model) })).filter((g) => g.products.length);
const thumb = (p: Product) => url(`/pieces/${p.slug}.webp`);
// The look the stage arrives wearing: the first piece of each line, leaving out a top that an outer layer would hide.
const starter = (() => {
  const first = pieces.map((g) => [g.line.id, g.products[0]] as const);
  const outer = first.some(([, p]) => p.model!.kind === "outer");
  return Object.fromEntries(first.filter(([, p]) => !(outer && p.model!.kind === "top")));
})();
const hasWebGL = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } };
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const warm = () => { import("@/three").then((m) => m.preload(Object.values(starter).map((p) => p.slug))).catch(() => {}); };

/** The hero's call to action: a station plate. Only offered when the browser can draw the 3D stage. */
export function DressCta() {
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(pieces.length > 0 && hasWebGL()), []);
  if (!ok) return null;
  return (
    <p className="vk-hero__cta" data-hero-fade data-vk-hide>
      <button className="vk-go" type="button" data-dress-cta onPointerEnter={warm} onFocus={warm} onTouchStart={warm}
        onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: true }))}>
        <span className="vk-go__mark" aria-hidden="true">{lines.map((l) => <span key={l.id} style={lineVars(l)} />)}</span>
        <span className="vk-go__label">Build a look in 3D</span>
        <Arrow />
      </button>
    </p>
  );
}

export default function FittingRoom() {
  const { add, open: openBag } = useBag();
  const room = useRef<HTMLDivElement>(null), stageBox = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), heading = useRef<HTMLHeadingElement>(null);
  const stage = useRef<Stage | null>(null), tl = useRef<gsap.core.Timeline | null>(null), ctx = useRef<gsap.Context | null>(null);
  const want = useRef(false), ready = useRef<Promise<void> | null>(null), isReady = useRef(false), flyDelay = useRef(0);
  const [shown, setShown] = useState(false);
  const [state, setState] = useState<"idle" | "ready" | "failed">("idle");
  const [worn, setWorn] = useState<Record<string, Product>>(starter); // one piece per line
  const [step, setStep] = useState<"dress" | "sizes">("dress");
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [error, setError] = useState(false);
  const uid = useId();
  const wornList = pieces.flatMap((g) => (worn[g.line.id] ? [{ line: g.line, product: worn[g.line.id] }] : []));
  const outer = wornList.find((w) => w.product.model!.kind === "outer"), under = outer && wornList.find((w) => w.product.model!.kind === "top");
  const wornRef = useRef(worn); wornRef.current = worn;

  // ---- the stage: created on first open, told what to wear whenever the look changes ----
  const startStage = useCallback(() => {
    isReady.current = false;
    ready.current = import("@/three").then(async ({ Stage }) => {
      if (!want.current || !canvas.current) return;
      const s = (stage.current = new Stage(canvas.current));
      s.motion = !reduced(); s.autoRotate = s.motion;
      s.onFloor = (f) => stageBox.current?.style.setProperty("--floor", `${(f * 100).toFixed(2)}%`);
      s.resize();
      (window as unknown as { __stage?: Stage }).__stage = s;
      const first = Object.values(wornRef.current).map((p) => ({ slug: p.slug, ...p.model! }));
      s.motion = false; await s.setWorn(first); s.motion = !reduced(); // the first look is revealed by the switch, not dropped in
      isReady.current = true; setState("ready");
    }).catch(() => { isReady.current = true; setState("failed"); });
  }, []);
  useEffect(() => {
    if (state !== "ready") return;
    const delay = flyDelay.current; flyDelay.current = 0;
    stage.current?.setWorn(Object.values(worn).map((p) => ({ slug: p.slug, ...p.model! })), delay).catch(() => setState("failed"));
  }, [worn, state]);

  // ---- the switch: the lines retract, a platform line draws across, the stage arrives on it ----
  const finishClose = useCallback(() => {
    const hero = room.current?.closest("section");
    ctx.current?.revert(); ctx.current = null; tl.current = null;
    stage.current?.dispose(); stage.current = null; ready.current = null;
    setShown(false); setState("idle"); setStep("dress"); setError(false);
    if (hero) { hero.removeAttribute("data-view"); hero.style.height = ""; hero.style.removeProperty("--vk-hero-h"); }
    bridge.lenis?.start();
    requestAnimationFrame(() => ScrollTrigger.refresh());
    document.querySelector<HTMLElement>("[data-dress-cta]")?.focus({ preventScroll: true });
  }, []);
  const finishOpen = useCallback(() => {
    const hero = room.current?.closest("section");
    if (hero) { hero.setAttribute("data-view", "fitting"); hero.style.height = ""; }
    bridge.lenis?.start();
    requestAnimationFrame(() => ScrollTrigger.refresh());
    heading.current?.focus({ preventScroll: true });
  }, []);

  const build = useCallback((hero: HTMLElement) => {
    const el = room.current!;
    ctx.current = gsap.context(() => {
      const q = gsap.utils.selector(hero), f = gsap.utils.selector(el);
      const chars = q(".vk-hero__name .vk-char");
      const title = SplitText.create(heading.current, { type: "words,chars", mask: "words" });
      const train = f(".vk-fit__train")[0];
      const t = (tl.current = gsap.timeline({ paused: true, defaults: { ease: "expo.out" }, onComplete: finishOpen, onReverseComplete: finishClose }));
      (window as unknown as { __switch?: gsap.core.Timeline }).__switch = t;
      // leave: the name drops behind its mask, the copy and plates swap out, the bands run back to the trunk
      t.to(chars.length ? chars : q(".vk-hero__name"), chars.length ? { yPercent: 108, duration: 0.34, ease: "power3.in", stagger: 0.018 } : { autoAlpha: 0, duration: 0.01 }, 0)
        .to(q("[data-hero-fade]"), { autoAlpha: 0, duration: 0.01, stagger: 0.04 }, 0.06)
        .to(q(".vk-plate"), { autoAlpha: 0, duration: 0.01, stagger: { each: 0.05, from: "end" } }, 0.06)
        .to(q(".vk-net path"), { drawSVG: "0%", duration: 0.42, ease: "power3.in", stagger: 0.04 }, 0)
        // the phone's fan is stretched to fit its plates, which DrawSVG cannot measure: it swaps out with them
        .to(q(".vk-fan__svg, .vk-ring--fan"), { autoAlpha: 0, duration: 0.01 }, 0.2)
        .to(q(".vk-ring:not(.vk-ring--fan)"), { autoAlpha: 0, duration: 0.01 }, 0.44)
        // travel: the platform line draws across, under where the outfit will stand
        .from(f(".vk-fit__platform .vk-band"), { scaleX: 0, duration: 0.5, ease: "power3.inOut", stagger: 0.05 }, 0.28)
        .from(f(".vk-fit__end"), { autoAlpha: 0, duration: 0.01 }, 0.82)
        // arrive: the heading rises, the picker swaps in as the line reaches it, the outfit is revealed from the platform up
        .from(title.chars, { yPercent: 108, duration: 0.6, stagger: 0.025 }, 0.5)
        .from(f("[data-fit-in]"), { autoAlpha: 0, duration: 0.01, stagger: 0.05 }, 0.55)
        .call(() => {
          // hold here, with a train running the platform, until the look has loaded
          if (t.reversed() || isReady.current) return;
          t.pause();
          const run = gsap.fromTo(train, { autoAlpha: 1, left: "0%" }, { left: "100%", duration: 1.1, ease: "power1.inOut", repeat: -1, yoyo: true });
          ready.current?.then(() => { run.kill(); gsap.set(train, { autoAlpha: 0 }); if (!t.reversed() && want.current) t.play(); });
        }, undefined, 0.85)
        .fromTo(f(".vk-fit__stage canvas, .vk-fit__status"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, clearProps: "clipPath" }, 0.86)
        .from(f(".vk-fit__turn"), { autoAlpha: 0, duration: 0.01 }, 1.2);
    }, hero);
  }, [finishClose, finishOpen]);

  const toTop = (then: () => void) => {
    if (window.scrollY < 4) return then();
    if (bridge.lenis && !reduced()) bridge.lenis.scrollTo(0, { duration: 0.35, force: true, onComplete: then });
    else { window.scrollTo(0, 0); then(); }
  };

  const openStage = useCallback(() => {
    if (want.current) return;
    want.current = true;
    const hero = room.current?.closest("section");
    if (!hero) return;
    if (tl.current) { tl.current.timeScale(1).play(); return; } // pressed again while it was closing
    toTop(() => {
      if (!want.current) return;
      bridge.intro?.progress(1);
      const h = hero.getBoundingClientRect().height;
      hero.style.setProperty("--vk-hero-h", `${h}px`);
      flushSync(() => setShown(true));
      startStage();
      if (reduced()) {
        hero.setAttribute("data-view", "fitting");
        gsap.fromTo(room.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: "none", clearProps: "all" });
        finishOpen();
        return;
      }
      hero.style.height = `${h}px`;
      hero.setAttribute("data-view", "switching");
      bridge.lenis?.stop();
      build(hero);
      tl.current!.play(0);
    });
  }, [build, finishOpen, startStage]);

  const closeStage = useCallback(() => {
    if (!want.current) return;
    want.current = false;
    const hero = room.current?.closest("section");
    if (!hero || !tl.current) return finishClose();
    toTop(() => {
      if (want.current || !tl.current) return;
      hero.style.height = hero.style.getPropertyValue("--vk-hero-h");
      hero.setAttribute("data-view", "switching");
      bridge.lenis?.stop();
      tl.current.timeScale(1.8).reverse();
    });
  }, [finishClose]);

  useEffect(() => {
    const on = (e: Event) => ((e as CustomEvent).detail ? openStage() : closeStage());
    const key = (e: KeyboardEvent) => { if (e.key === "Escape" && want.current && !document.querySelector("dialog[open]")) closeStage(); };
    window.addEventListener(EVENT, on); window.addEventListener("keydown", key);
    return () => { window.removeEventListener(EVENT, on); window.removeEventListener("keydown", key); };
  }, [openStage, closeStage]);
  useEffect(() => () => { ctx.current?.revert(); stage.current?.dispose(); }, []);

  // ---- picking ----
  /** The tile's photograph travels to the stage and dissolves as the 3D piece lands. */
  const fly = (img: HTMLImageElement | null) => {
    const to = stageBox.current?.getBoundingClientRect();
    if (!img || !to || reduced()) return 0;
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
  const toggle = (lineId: string, p: Product, tile: HTMLElement) => {
    setStep("dress"); setError(false);
    const on = worn[lineId]?.slug === p.slug;
    flyDelay.current = on ? 0 : fly(tile.querySelector("img"));
    setWorn((w) => { const n = { ...w }; if (on) delete n[lineId]; else n[lineId] = p; return n; });
  };
  const buy = () => {
    if (wornList.some(({ product }) => !sizes[product.slug])) { setError(true); return; }
    wornList.forEach(({ product }) => add(product.slug, sizes[product.slug]));
    setStep("dress"); setError(false);
    openBag();
  };
  const count = `${wornList.length} ${wornList.length === 1 ? "piece" : "pieces"}`;
  const describe = wornList.length ? `3D view of ${wornList.map((w) => `the ${w.product.name}`).join(", ")}, worn together` : "Empty stage: no pieces picked yet";

  return (
    <div className="vk-fit" ref={room} hidden={!shown}>
      <div className="wrap vk-fit__grid">
        <div className="vk-fit__intro">
          <h2 ref={heading} tabIndex={-1}>Build a look</h2>
          <p data-fit-in>Tap a piece to put it on or take it off. Drag the look to turn it.</p>
          <button className="vk-golink vk-fit__back" type="button" data-fit-in onClick={closeStage}>
            <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M13 7H2M6.5 2.5 2 7l4.5 4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Back to the lines
          </button>
        </div>

        <div className="vk-fit__stage" ref={stageBox}>
          <div className="vk-fit__platform" aria-hidden="true">
            {lines.map((l) => <span key={l.id} className="vk-band" style={lineVars(l)} />)}
            <span className="vk-fit__end" />
            <span className="vk-fit__train" />
          </div>
          <canvas ref={canvas} role="img" aria-label={describe} />
          {state === "ready" && !wornList.length && <p className="vk-fit__status">Pick a piece to see it here</p>}
          {state === "failed" && <p className="vk-fit__status" role="alert">The 3D view did not load. You can still shop the lines.</p>}
          <div className="vk-fit__turn" data-off={state !== "ready" || !wornList.length ? "" : undefined}>
            <button type="button" aria-label="Turn the look left" onClick={() => stage.current?.turn(-0.7)}><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M13 7H2M6.5 2.5 2 7l4.5 4.5" /></svg></button>
            <button type="button" aria-label="Turn the look right" onClick={() => stage.current?.turn(0.7)}><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" /></svg></button>
          </div>
        </div>

        <div className="vk-fit__rail">
          {step === "dress" ? (
            <div className="vk-fit__cats">
              {pieces.map(({ line, products }) => (
                <section className="vk-cat" key={line.id} style={lineVars(line)} data-fit-in aria-labelledby={`${uid}-${line.id}`}>
                  <h3 id={`${uid}-${line.id}`}><Bullet line={line} /><span>{line.name}</span><span className="vk-cat__n">{products.length} {products.length === 1 ? "piece" : "pieces"}</span></h3>
                  <ul>
                    {products.map((p) => {
                      const on = worn[line.id]?.slug === p.slug;
                      return (
                        <li key={p.slug}>
                          <button className="vk-tile" type="button" aria-pressed={on} aria-label={`${p.name}, ${p.fit}`} onClick={(e) => toggle(line.id, p, e.currentTarget)}>
                            <span className="vk-tile__pic"><img src={thumb(p)} alt="" width={480} height={480} decoding="async" /></span>
                            <span className="vk-tile__name">{p.name}</span>
                            {on && <span className="vk-tile__on"><span className="vk-station__dot" aria-hidden="true" />On</span>}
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
              {wornList.map(({ line, product }) => (
                <fieldset className="vk-sizes" key={product.slug} style={lineVars(line)}>
                  <legend>
                    <span className="vk-thumb"><img src={thumb(product)} alt="" width={480} height={480} /></span>
                    <span><strong>{product.name}</strong><br />{product.fit}</span>
                  </legend>
                  <div className="vk-sizes__row">
                    {product.sizes.map((s) => (
                      <label className="vk-size" key={s}>
                        <input type="radio" name={`${uid}-${product.slug}`} checked={sizes[product.slug] === s} onChange={() => { setSizes((z) => ({ ...z, [product.slug]: s })); setError(false); }} />
                        <span>{s}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
              {error && <p className="vk-sign__error" role="alert">Pick a size for every piece, then add the look to your bag.</p>}
            </div>
          )}

          <div className="vk-fit__buy" data-fit-in>
            {step === "dress" ? (
              <>
                <div className="vk-look">
                  {wornList.length > 0 && <span className="vk-look__thumbs" aria-hidden="true">{wornList.map(({ product }) => <span className="vk-thumb" key={product.slug}><img src={thumb(product)} alt="" width={480} height={480} /></span>)}</span>}
                  <p role="status">
                    {wornList.length ? `Wearing ${count}.` : "Nothing on yet."}
                    {outer && under ? ` The ${under.line.singular} sits under the ${outer.line.singular}.` : ""}
                  </p>
                </div>
                <button className="btn btn--primary" type="button" disabled={!wornList.length} onClick={() => setStep("sizes")}>Buy this look</button>
              </>
            ) : (
              <>
                <button className="btn btn--primary" type="button" onClick={buy}>Add {count} to bag</button>
                <button className="vk-golink" type="button" onClick={() => setStep("dress")}>Change the look</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
