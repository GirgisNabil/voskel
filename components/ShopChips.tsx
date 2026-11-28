"use client";
import { useEffect, useState } from "react";
import { url } from "@/lib/base";

/** The shop's category chips. They jump to a shelf, and the shelf in view shows as the pressed chip, so they read
 *  as "where you are" rather than as filters that do nothing. */
export default function ShopChips({ cats }: { cats: { id: string; name: string; count: number }[] }) {
  const [here, setHere] = useState(cats[0]?.id);
  useEffect(() => {
    const shelves = cats.map((c) => document.getElementById(c.id)).filter((e): e is HTMLElement => !!e);
    const seen = new Map<string, number>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      const best = [...seen].sort((a, b) => b[1] - a[1])[0];
      if (best && best[1] > 0) setHere(best[0]);
    }, { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.01, 0.25, 0.5, 1] });
    shelves.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [cats]);
  return (
    <nav className="vk-chips vk-chips--shelves" aria-label="Categories">
      {cats.map((c) => (
        <a key={c.id} href={url(`/shop/#${c.id}`)} aria-current={here === c.id ? "location" : undefined} onClick={() => setHere(c.id)}>
          {c.name}
        </a>
      ))}
    </nav>
  );
}
