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

      // --- home hero: the kit's entrance raises the name; here the seam is sewn round the screen, and the
      //     name is split into letters so the look builder can drop them behind the outfit ---
      const hero = q("[data-hero]")[0];
      if (hero) {
        SplitText.create(hero.querySelector(".vk-hero__name"), { type: "chars", charsClass: "vk-char" });
        bridge.intro = gsap.timeline().fromTo(hero, { "--seam": 0 }, { "--seam": 1, duration: 1.2, ease: "power3.inOut" }, 0);
      }

      // --- inner pages: the title rises, the seam is sewn across, the pictures open ---
      q("[data-rise]").forEach((el) => {
        const split = SplitText.create(el, { type: "words,chars", mask: "words" });
        gsap.from(split.chars, { yPercent: 108, duration: 0.9, stagger: 0.03, delay: 0.1 });
      });
      q("[data-seam]").forEach((el) => gsap.from(el, { clipPath: "inset(0% 100% 0% 0%)", duration: 1.2, ease: "power3.inOut" }));
      q("[data-load-fade]").forEach((el, i) => gsap.from(el, { autoAlpha: 0, y: 12, duration: 0.6, delay: 0.35 + i * 0.1 }));
      const opening = q(".vk-shop .vk-card__pic, .vk-view__frame");
      if (opening.length) gsap.from(opening, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.9, stagger: 0.08, delay: 0.2, clearProps: "clipPath" });
      html.classList.remove("vk-prep");

      // --- one thread is sewn down the page edge as it is read ---
      const main = q("main")[0];
      if (main) gsap.fromTo(main, { "--sewn": 0 }, { "--sewn": 1, ease: "none", scrollTrigger: { trigger: main, start: "top top", end: "bottom bottom", scrub: 0.6 } });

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
