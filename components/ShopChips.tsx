"use client";
import { useEffect, useRef, useState } from "react";
import { url } from "@/lib/base";

/** The shop's category chips. They jump to a shelf, and the shelf in view shows as the pressed chip, so they read
 *  as "where you are" rather than as filters that do nothing. */
export default function ShopChips({ cats }: { cats: { id: string; name: string; count: number }[] }) {
  const [here, setHere] = useState(cats[0]?.id);
  const bar = useRef<HTMLElement>(null), lock = useRef(0);
  // a tapped chip stays pressed while the page scrolls to it; on a phone the pressed chip scrolls into view in its row
  useEffect(() => { bar.current?.querySelector<HTMLElement>("[aria-current]")?.scrollIntoView({ inline: "nearest", block: "nearest" }); }, [here]);
  // scroll order, not visibility: the pressed chip is the last category whose first card has reached the chip bar
  // (one grid puts several categories in a row, so "most visible" would jump about)
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      if (Date.now() < lock.current) return;
      const line = (document.querySelector(".vk-chips--shelves")?.getBoundingClientRect().bottom ?? 0) + 48;
      // the current row is the lowest row that has reached the line; in it, the first category wins
      let cur = cats[0]?.id, row = -Infinity;
      for (const c of cats) {
        const top = document.getElementById(c.id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > row + 2) { row = top; cur = c.id; }
      }
      setHere(cur);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [cats]);
  return (
    <nav className="vk-chips vk-chips--shelves" aria-label="Categories" ref={bar}>
      {cats.map((c) => (
        <a key={c.id} href={url(`/shop/#${c.id}`)} aria-current={here === c.id ? "location" : undefined} onClick={() => { lock.current = Date.now() + 1200; setHere(c.id); }}>
          {c.name}
        </a>
      ))}
    </nav>
  );
}
