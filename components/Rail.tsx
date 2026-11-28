"use client";
import { Children, cloneElement, isValidElement, useLayoutEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import gsap from "gsap";

const PER = 3; // cards on screen at once on a desktop

/** A row of cards. On desktop it shows three at a time inside the page margins, and the printed arrow buttons
 *  slide the row along one card at a time, like a carousel: the next card slides in from the side and pushes the
 *  row over, the first one leaving at the other side. At rest only the three on screen are laid out. On a phone
 *  every card is in one row you swipe. */
export default function Rail({ label, children }: { label: string; children: ReactNode }) {
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<{ className?: string }>[];
  const lastStart = Math.max(0, items.length - PER);
  const [page, setPage] = useState(0); // the index of the first card on screen
  const list = useRef<HTMLUListElement>(null), busy = useRef(false), moved = useRef(false);
  const first = page, last = Math.min(items.length, first + PER);
  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(min-width: 900px)").matches;

  const turn = (d: number) => {
    const next = Math.min(lastStart, Math.max(0, page + d));
    const ul = list.current;
    if (next === page || busy.current || !ul) return;
    if (still()) { setPage(next); return; }
    busy.current = true;
    const lis = [...ul.children] as HTMLElement[];
    const now = lis.filter((li) => !li.classList.contains("is-off"));
    const incoming = [lis[d > 0 ? page + PER : page - 1]];
    // lay the strip out: the cards on screen and the one arriving side by side, each at its resting width
    const w = now[0].getBoundingClientRect().width, gap = parseFloat(getComputedStyle(ul).columnGap) || 0;
    incoming.forEach((li) => li.classList.remove("is-off"));
    gsap.set([...now, ...incoming], { flex: `0 0 ${w}px` });
    const shift = w + gap;
    // forward: the strip starts on the cards on screen and slides one card left; back: it starts one card over and slides right
    gsap.fromTo(ul, { x: d > 0 ? 0 : -shift }, {
      x: d > 0 ? -shift : 0, duration: 0.5, ease: "power3.inOut",
      onComplete: () => { moved.current = true; setPage(next); },
    });
  };

  // the strip has landed: React hides the card that left; put the strip back at rest before this frame paints
  useLayoutEffect(() => {
    if (!moved.current || !list.current) return;
    moved.current = false;
    gsap.set([list.current, ...list.current.children], { clearProps: "transform,flex" });
    busy.current = false;
  }, [page]);

  return (
    <div className="vk-rail">
      <div className="vk-rail__view">
        <ul ref={list} className="vk-cards vk-rail__list" aria-label={label}>
          {items.map((li, i) => cloneElement(li, { className: [li.props.className, i < first || i >= last ? "is-off" : ""].filter(Boolean).join(" ") || undefined }))}
        </ul>
      </div>
      {lastStart > 0 && (
        <div className="vk-rail__step">
          <p aria-live="polite">{first + 1}–{last} of {items.length}</p>
          <button type="button" aria-label="Previous piece" disabled={page === 0} onClick={() => turn(-1)}>
            <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M13 7H2M6.5 2.5 2 7l4.5 4.5" /></svg>
          </button>
          <button type="button" aria-label="Next piece" disabled={page >= lastStart} onClick={() => turn(1)}>
            <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
