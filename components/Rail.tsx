"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** A row of cards that runs past the screen's edge: drag, swipe or scroll it sideways, or step it one card at a
 *  time with the two printed arrow buttons. The buttons go quiet at either end. */
export default function Rail({ label, children }: { label: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const read = () => setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
    read();
    el.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => { el.removeEventListener("scroll", read); window.removeEventListener("resize", read); };
  }, []);
  const step = (dir: number) => {
    const el = list.current, card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 24), behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div className="vk-rail">
      <ul ref={list} className="vk-cards vk-rail__list" aria-label={label}>{children}</ul>
      <div className="vk-rail__step">
        <button type="button" aria-label="Earlier pieces" disabled={edge.start} onClick={() => step(-1)}>
          <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M13 7H2M6.5 2.5 2 7l4.5 4.5" /></svg>
        </button>
        <button type="button" aria-label="More pieces" disabled={edge.end} onClick={() => step(1)}>
          <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" /></svg>
        </button>
      </div>
    </div>
  );
}
