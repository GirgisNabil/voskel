"use client";
import { useEffect, useRef, useState } from "react";
import { pic, type Product } from "@/lib/catalogue";
import type { Stage } from "@/three";

type View = "front" | "back" | "turn";
const hasWebGL = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } };

/** A product's pictures: its front and back photographs, and the same piece as a model the visitor can turn. */
export default function ProductView({ product }: { product: Product }) {
  const [view, setView] = useState<View>("front");
  const [gl, setGl] = useState(false);
  const [failed, setFailed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null), stage = useRef<Stage | null>(null);
  useEffect(() => setGl(hasWebGL()), []);
  useEffect(() => {
    if (view !== "turn" || stage.current || !canvas.current) return;
    let dead = false;
    import("@/three").then(async ({ Stage }) => {
      if (dead || !canvas.current) return;
      const s = (stage.current = new Stage(canvas.current, { shadow: 0.2 }));
      if (!product.model) return;
      const piece = { slug: product.slug, ...product.model };
      s.motion = false; s.autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      s.solo(piece); await s.setWorn([piece]);
    }).catch(() => { if (!dead) { setFailed(true); setView("front"); } });
    return () => { dead = true; };
  }, [view, product]);
  useEffect(() => () => { stage.current?.dispose(); stage.current = null; }, []);

  // the views this piece has: its front, a back photograph if there is one, and the 3D model if it has one
  const tabs: { id: View; label: string }[] = [{ id: "front", label: "Front" }, ...(product.back ? [{ id: "back" as View, label: "Back" }] : []), ...(product.model && gl && !failed ? [{ id: "turn" as View, label: "Turn it" }] : [])];
  return (
    <div className="vk-view">
      <div className="vk-view__frame" data-view={view} data-shot={product.shot}>
        <img className="vk-view__img" data-on={view === "front" ? "" : undefined} src={pic(product, "front")} width={product.front.w} height={product.front.h} alt={`${product.name}, seen from the front`} fetchPriority="high" style={product.focus ? { objectPosition: product.focus } : undefined} />
        {product.back && <img className="vk-view__img" data-on={view === "back" ? "" : undefined} src={pic(product, "back")} width={product.back.w} height={product.back.h} alt={product.close?.alt ?? `${product.name}, seen from the back`} loading="lazy" />}
        <canvas ref={canvas} hidden={view !== "turn"} role="img" aria-label={`${product.name} as a 3D model. Drag to turn it.`} />
      </div>
      {tabs.length > 1 && (
        <div className="vk-view__tabs" role="group" aria-label="Views">
          {tabs.map((t) => (
            <button key={t.id} type="button" aria-pressed={view === t.id} onClick={() => setView(t.id)}>
              {t.id !== "turn" ? <img src={pic(product, t.id as "front" | "back")} alt="" width={64} height={64} />
                : <span className="vk-view__spin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9" /><path d="M20 3.5v4.6h-4.6" /></svg></span>}
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
