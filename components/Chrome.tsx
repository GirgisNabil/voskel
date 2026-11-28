import { categories } from "@/lib/catalogue";
import { BagButton } from "./Bag";
import { url } from "@/lib/base";
import { Logo } from "./Bits";
import { offers } from "@/lib/pricing";
import OfferSheet from "./OfferSheet";

const links = [
  { href: "/shop/", label: "Shop all", id: "shop" },
  { href: "/#new", label: "New in", id: "new" },
  { href: "/#build", label: "Build a look", id: "build" },
  { href: "/#about", label: "About", id: "about" },
];

export function Nav({ current }: { current?: string }) {
  return (
    <header className="nav vk-nav">
      {/* the offers run through the whole shop as one printed strip; it opens how they work, it never leaves the page */}
      <div className="wrap vk-bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <button className="vk-bar__btn" type="button" popoverTarget="vk-offers-sheet">
          <span className="vk-bar__deal">{offers.map((o) => o.name).join(" · ")}<span className="vk-bar__mix"> · Mix anything</span></span>
          <span className="vk-bar__how">How it works</span>
        </button>
      </div>
      <OfferSheet />
      <div className="wrap nav__bar">
        <a className="nav__logo" href={url("/")}><Logo name="horizontal" label="KAFI, home" /></a>
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <div className="nav__item" key={l.id}>
              <a className="nav__link" href={url(l.href)} aria-current={current === l.id ? "page" : undefined}>{l.label}</a>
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

export function Footer() {
  return (
    <footer className="footer closing vk-close" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="vk-close__call">
          <h2 id="close-h">New pieces drop as we make them.</h2>
          <div className="vk-close__act">
            <p>KAFI is casual and streetwear. Pick a piece and your size, or build a whole look and take it all.</p>
            <a className="btn btn--primary" href={url("/shop/")}>Shop all pieces</a>
          </div>
        </div>
        <div className="vk-close__foot">
          <a className="vk-close__logo" href={url("/")}><Logo name="stacked" tone="dark" label="KAFI, home" /></a>
          <nav className="vk-close__links" aria-label="Footer">
            <ul>
              <li><a href={url("/shop/")}>Shop all</a></li>
              {categories.map((c) => <li key={c.id}><a href={url(`/shop/#${c.id}`)}>{c.name}</a></li>)}
              <li><a href={url("/#build")}>Build a look</a></li>
              <li><a href={url("/#about")}>About KAFI</a></li>
            </ul>
          </nav>
          <p className="vk-close__legal">&copy; 2026 KAFI, a casual and streetwear brand. Priced in Egyptian pounds; ordering opens at launch.</p>
        </div>
      </div>
    </footer>
  );
}
