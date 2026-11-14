import { categories, range } from "@/lib/catalogue";
import { BagButton } from "./Bag";
import { url } from "@/lib/base";

const links = [
  { href: "/shop/", label: "Shop", id: "shop" },
  { href: "/#build", label: "Build a look", id: "build" },
  { href: "/#about", label: "About", id: "about" },
];

export function Nav({ current }: { current?: string }) {
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href={url("/")}>Voskel</a>
        <nav className="nav__links" aria-label="Main">
          {links.map((l) => (
            <div className="nav__item" key={l.id}>
              <a className="nav__link" href={url(l.href)} aria-current={current === l.id ? "page" : undefined} data-build-link={l.id === "build" ? "" : undefined}>{l.label}</a>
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

export function Footer({ shop = true }: { shop?: boolean }) {
  return (
    <footer className="footer closing vk-close" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="vk-close__call">
          <h2 id="close-h">{shop ? "Shop the first drop" : "Wear the drop together"}</h2>
          <div className="vk-close__side">
            <p>{shop ? `The first drop is ${range}. More pieces are on the way.` : "Put the pieces on one outfit, turn it round and buy it as a look."}</p>
            <a className={`btn ${shop ? "btn--secondary" : "btn--primary"}`} href={url(shop ? "/shop/" : "/#build")}>{shop ? "Shop the drop" : "Build a look"}</a>
          </div>
        </div>
        <div className="vk-close__foot">
          <nav className="vk-close__links" aria-label="Footer">
            <ul>
              <li><a href={url("/shop/")}>Shop all</a></li>
              {categories.map((c) => <li key={c.id}><a href={url(`/shop/#${c.id}`)}>{c.name}</a></li>)}
              <li><a href={url("/#build")}>Build a look</a></li>
              <li><a href={url("/#about")}>About Voskel</a></li>
            </ul>
          </nav>
          <p className="vk-close__legal">&copy; 2026 Voskel, a clothing brand. Prices and checkout open at launch.</p>
        </div>
      </div>
    </footer>
  );
}
