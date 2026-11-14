import type Lenis from "lenis";

// What the look builder needs from the page's motion layer (components/Motion.tsx): the smooth-scroll
// instance, to hold the page still during the hero switch, and the hero's entrance, to finish it first.
export const bridge: { lenis: Lenis | null; intro: gsap.core.Timeline | null } = { lenis: null, intro: null };
