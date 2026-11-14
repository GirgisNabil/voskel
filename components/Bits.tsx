import type { CSSProperties, ReactNode } from "react";
import type { Line, Photo } from "@/lib/catalogue";

export const lineVars = (line: Pick<Line, "color" | "ink">) =>
  ({ "--line": line.color, "--line-ink": line.ink } as CSSProperties);

export function Bullet({ line }: { line: Line }) {
  return <span className="vk-bullet" style={lineVars(line)} aria-hidden="true">{line.letter}</span>;
}

export function Arrow() {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

export function Pic({ photo, className, eager, sizes }: { photo: Photo; className?: string; eager?: boolean; sizes?: string }) {
  return (
    <figure className={`vk-photo ${className ?? ""}`} style={photo.pos ? ({ "--pos": photo.pos } as CSSProperties) : undefined} data-parallax>
      <img src={photo.src} width={photo.w} height={photo.h} alt={photo.alt} sizes={sizes}
        loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : undefined}
        data-source="stand-in" data-subject={photo.subject} />
    </figure>
  );
}

export function Wrap({ children }: { children: ReactNode }) { return <div className="wrap">{children}</div>; }
