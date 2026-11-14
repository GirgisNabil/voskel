import { lines } from "@/lib/catalogue";
import { BagButton } from "./Bag";
import { Arrow, Bullet, lineVars } from "./Bits";
import { url } from "@/lib/base";

export function Nav({ current }: { current?: string }) {
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href={url("/")}>Voskel</a>
        <nav className="nav__links" aria-label="Lines">
          {lines.map((l) => (
            <div className="nav__item" key={l.id}>
              <a className="nav__link" href={url(`/${l.id}/`)} aria-current={current === l.id ? "page" : undefined}>
                <Bullet line={l} />{l.name}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions"><BagButton /></div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}

export function Footer({ photo, current }: { photo?: { src: string; alt: string; subject: string }; current?: string }) {
  const first = lines.find((l) => l.id !== current) ?? lines[0];
  return (
    <footer className={`footer closing ${photo ? "" : "vk-short"}`} id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className={`closing__cta ${photo ? "close--photo" : "close--type"}`}>
          <div className="section-head--split">
            <div>
              <h2 id="close-h">{current ? "Change to" : "Start on"} the {first.name.toLowerCase()} line</h2>
              <p className="t-lead">{first.blurb}</p>
            </div>
            <a className="btn btn--primary" href={url(`/${first.id}/`)}>Shop {first.name.toLowerCase()}<span className="vk-sr"> line</span></a>
          </div>
          {photo && (
            <div className="close__media">
              <img src={photo.src} alt={photo.alt} loading="lazy" data-source="stand-in" data-subject={photo.subject} />
            </div>
          )}
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <a className="nav__logo" href={url("/")}>Voskel</a>
              <p className="footer__lede">Streetwear, one line at a time.</p>
            </div>
            <div className="span-3 footer__col">
              <h3>Lines</h3>
              <ul>{lines.map((l) => <li key={l.id}><a href={url(`/${l.id}/`)}><span className="vk-bullet" style={lineVars(l)} aria-hidden="true">{l.letter}</span>{l.name}</a></li>)}</ul>
            </div>
            <div className="span-3 footer__col">
              <h3>Shop</h3>
              <ul>
                <li><a href={url("/#lines")}>All lines</a></li>
                <li><a href={url("/credits/")}>Photo credits</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Voskel</span>
            <a className="credits" href={url("/credits/")}>Photographs via Wikimedia Commons</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
export { Arrow };
