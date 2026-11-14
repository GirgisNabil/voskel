"use client";
import type { ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { bridge } from "@/lib/bridge";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin);

// One clock for the whole site: Lenis drives the scroll off the GSAP ticker, ScrollTrigger
// reads it, and every animation below lives in one matchMedia so reduced-motion visitors
// get the static page and native scrolling.
export default function Motion({ children }: { children: ReactNode }) {
  useGSAP(() => {
    const html = document.documentElement;
    const mm = gsap.matchMedia();
    const q = gsap.utils.selector(document.body);

    mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 900px)", fine: "(hover: hover) and (pointer: fine)" }, (ctx) => {
      const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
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

      // --- hero: the bands draw in, the name rises, the plates arrive as each band lands ---
      const hero = q("[data-hero]")[0];
      if (hero) {
        const split = SplitText.create(hero.querySelector(".vk-hero__name"), { type: "words,chars", charsClass: "vk-char" });
        const tl = (bridge.intro = gsap.timeline());
        tl.from(hero.querySelectorAll(".vk-net path"), { drawSVG: "0%", duration: 1.25, ease: "power3.inOut", stagger: 0.12 }, 0)
          .from(split.chars, { yPercent: 108, duration: 0.95, stagger: 0.045 }, 0.05)
          .from(hero.querySelectorAll(".vk-ring:not(.vk-ring--fan)"), { autoAlpha: 0, duration: 0.01, stagger: 0.12 }, 0.4)
          .from(hero.querySelectorAll("[data-hero-fade]"), { autoAlpha: 0, duration: 0.01, stagger: 0.14 }, 0.55)
          .from(hero.querySelectorAll(".vk-fan__svg path"), { drawSVG: "0%", duration: 1.1, ease: "power3.inOut", stagger: { each: 0.12, from: "end" } }, 0.3)
          .from(hero.querySelectorAll(".vk-ring--fan"), { autoAlpha: 0, duration: 0.01, stagger: 0.1 }, 0.5)
          .from(hero.querySelectorAll(".vk-plate"), { autoAlpha: 0, duration: 0.01, stagger: 0.14 }, 1.0);
      }

      // --- inner pages: the title rises, the band runs across ---
      q("[data-rise]").forEach((el) => {
        const split = SplitText.create(el, { type: "words,chars", mask: "words" });
        gsap.from(split.chars, { yPercent: 108, duration: 0.9, stagger: 0.03, delay: 0.1 });
      });
      q("[data-band-in]").forEach((el) => gsap.from(el, { scaleX: 0, duration: 1.1, ease: "power3.inOut" }));
      q("[data-load-fade]").forEach((el, i) => gsap.from(el, { autoAlpha: 0, duration: 0.01, delay: 0.5 + i * 0.14 }));
      html.classList.remove("vk-prep");

      // --- scroll: states swap in at once, in reading order; the line itself is what draws ---
      q("[data-reveal]").forEach((group) => {
        const items = group.querySelectorAll("[data-reveal-item]");
        gsap.from(items.length ? items : group, {
          autoAlpha: 0, duration: 0.01, stagger: 0.09,
          scrollTrigger: { trigger: group, start: "top 80%", once: true },
        });
      });
      q("[data-board]").forEach((board) => {
        const thread = board.querySelector(".vk-thread");
        const tl = gsap.timeline({ delay: 0.5 });
        if (thread) tl.from(thread, { scaleY: 0, duration: 1, ease: "power3.inOut" }, 0);
        tl.from(board.querySelectorAll("[data-stop]"), { autoAlpha: 0, duration: 0.01, stagger: 0.22 }, 0.15);
      });

      // --- photographs drift slower than the page inside their frames ---
      q("[data-parallax] img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -4 }, {
          yPercent: 4, ease: "none",
          scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });

      // --- the ride: on a desktop the line panels travel sideways while the page is held ---
      const ride = q("[data-ride]")[0];
      if (ride && desktop) {
        html.classList.add("vk-ride-on");
        const inner = ride.querySelector<HTMLElement>(".vk-ride__inner")!;
        const track = ride.querySelector<HTMLElement>(".vk-ride__track")!;
        const train = ride.querySelector<HTMLElement>(".vk-ride__train");
        const travel = () => track.scrollWidth - window.innerWidth;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: inner, start: "top top", end: () => `+=${travel()}`, pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true },
        });
        tl.to(track, { x: () => -travel() }, 0);
        if (train) tl.fromTo(train, { left: "0%" }, { left: "100%" }, 0);
      } else if (ride) {
        gsap.from(ride.querySelectorAll(".vk-ride__rail .vk-band"), {
          scaleX: 0, duration: 1.1, ease: "power3.inOut", stagger: 0.1,
          scrollTrigger: { trigger: ride, start: "top 80%", once: true },
        });
      }

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);

      return () => {
        window.removeEventListener("vk:bag", onBag);
        window.removeEventListener("load", refresh);
        gsap.ticker.remove(tick);
        lenis.destroy();
        bridge.lenis = null; bridge.intro = null;
        html.classList.remove("vk-ride-on");
      };
    });
  });

  return <>{children}</>;
}
