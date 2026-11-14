"use client";
import { useEffect } from "react";
import { url } from "@/lib/base";

// The design-taste kit's own scripts (nav sheet, hover layer, the dealt moment).
// Loaded after hydration so they never touch the DOM before React owns it.
const scripts = [url("/assets/system.js"), url("/assets/motion/motion.js")];
export default function Kit() {
  useEffect(() => {
    for (const src of scripts) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module"; s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
