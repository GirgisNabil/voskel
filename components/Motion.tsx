"use client";
import type { ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { bridge } from "@/lib/bridge";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// One clock for the whole site: Lenis drives the scroll off the GSAP ticker, ScrollTrigger
// reads it, and every animation below lives in one matchMedia so reduced-motion visitors
// get the static page and native scrolling.
export default function Motion({ children }: { children: ReactNode }) {
  useGSAP(() => {
    const html = document.documentElement;
    const mm = gsap.matchMedia();
    const q = gsap.utils.selector(document.body);

    mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 900px)", fine: "(hover: hover) and (pointer: fine)" }, (ctx) => {
      const { motion } = ctx.conditions as { motion: boolean };
      if (!motion) { html.classList.remove("vk-prep"); return; }

      // --- Lenis, synced to the GSAP ticker and ScrollTrigger ---
      const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 0.95, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      bridge.lenis = lenis;
      gsap.ticker.lagSmoothing(0);
      const onBag = (e: Event) => ((e as CustomEvent).detail ? lenis.stop() : lenis.start());
      window.addEventListener("vk:bag", onBag);

      gsap.defaults({ ease: "expo.out", duration: 0.8 });

      // --- home hero: the print is pulled one block at a time. The sun, then the Clay arch, then the Ink
      //     keyblock dropping into register (it lands a little off and settles), then the piece, then the seal ---
      const hero = q("[data-hero]")[0];
      const print = hero?.querySelector("[data-print]");
      if (print) {
        const L = (sel: string) => print.querySelector(sel);
        bridge.intro = gsap.timeline({ delay: 0.15, defaults: { ease: "power3.out" } })
          // explicit from→to, each handing the element back to its CSS when done (a bare .from() re-reads a
          // half-run state when the effect runs twice, and the print was left hanging off its arch)
          .fromTo(L(".vk-print__sun"), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, clearProps: "transform,opacity,visibility" }, 0)
          .fromTo(L(".vk-print__arch"), { autoAlpha: 0, x: -18, y: 10 }, { autoAlpha: 1, x: 0, y: 0, duration: 0.7, clearProps: "transform,opacity,visibility" }, 0.15)
          .fromTo(L(".vk-print__key"), { autoAlpha: 0, x: 21, y: -19 }, { autoAlpha: 1, x: 7, y: -7, duration: 0.6, ease: "back.out(1.4)", clearProps: "transform,opacity,visibility" }, 0.45)
          .fromTo(L(".vk-print__piece"), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8, clearProps: "transform,opacity,visibility" }, 0.55)
          .fromTo(L(".vk-seal"), { autoAlpha: 0, scale: 1.35, rotate: -24 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.45, ease: "power4.out", clearProps: "transform,opacity,visibility" }, 1.05)
          .fromTo(hero!.querySelectorAll(".vk-hero__side li"), { autoAlpha: 0, x: 16 }, { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.09, clearProps: "transform,opacity,visibility" }, 0.8);
      }

      // --- inner pages: the title rises and the pictures open ---
      q("[data-rise]").forEach((el) => {
        const split = SplitText.create(el, { type: "words,chars", mask: "words" });
        gsap.from(split.chars, { yPercent: 108, duration: 0.9, stagger: 0.03, delay: 0.1 });
      });
      q("[data-load-fade]").forEach((el, i) => gsap.from(el, { autoAlpha: 0, y: 12, duration: 0.6, delay: 0.35 + i * 0.1 }));
      const opening = q(".vk-shop .vk-card__print, .vk-view__frame");
      if (opening.length) gsap.from(opening, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.9, stagger: 0.08, delay: 0.2, clearProps: "clipPath" });
      html.classList.remove("vk-prep");

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);

      return () => {
        window.removeEventListener("vk:bag", onBag);
        window.removeEventListener("load", refresh);
        gsap.ticker.remove(tick);
        lenis.destroy();
        bridge.lenis = null; bridge.intro = null;
              };
    });
  });

  return <>{children}</>;
}
