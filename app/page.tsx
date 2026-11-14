import { lines, listNames, pieceCount, word } from "@/lib/catalogue";
import { Arrow, Bullet, lineVars } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import FittingRoom, { DressCta } from "@/components/dressup/FittingRoom";
import { url } from "@/lib/base";

// The hero's network is drawn from the catalogue: one band per line, fanning out from a
// shared trunk to its station plate. Add a line and the diagram lays itself out again.
function network(n: number) {
  const plateY = (i: number) => (n === 1 ? 60 : 36 + (i * 50) / (n - 1));
  const trunkY = (i: number) => 66 + (i - (n - 1) / 2) * 4.6;
  return lines.map((_, i) => {
    const y0 = trunkY(i) * 9, y1 = plateY(i) * 9;
    return { trunk: trunkY(i), plate: plateY(i), d: `M-20 ${y0} H430 C620 ${y0} 640 ${y1} 830 ${y1} H990` };
  });
}

// The same network for a phone: the trunk runs in above the plates, then each band turns
// down the right edge and hooks into its own plate. Units: x in percent, y in pixels.
const PLATE = 80, GAP = 20;
function fan(n: number) {
  const trunk = 16 * n + 28;
  const height = trunk + n * PLATE + (n - 1) * GAP;
  const bands = lines.map((_, i) => {
    const row = n - 1 - i;
    const ty = 14 + row * 16, x = 95 - row * 4.6, cy = trunk + i * (PLATE + GAP) + PLATE / 2;
    return { ty, d: `M-2 ${ty} H${x - 3} Q${x} ${ty} ${x} ${ty + 10} V${cy - 10} Q${x} ${cy} ${x - 3} ${cy} H${x - 12}` };
  });
  return { trunk, height, bands };
}

export default function Home() {
  const net = network(lines.length);
  const phone = fan(lines.length);
  const names = lines.map((l) => l.name.toLowerCase());
  const closePhoto = lines[0].photos[2] ?? lines[0].photos[0];
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero vk-hero" data-hero aria-labelledby="hero-h">
          <svg className="vk-net" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
            {net.map((p, i) => <path key={lines[i].id} d={p.d} stroke={lines[i].color} />)}
          </svg>
          {net.map((p, i) => <span key={lines[i].id} className="vk-ring" style={{ top: `${p.trunk}%` }} aria-hidden="true" />)}
          <div className="wrap">
            <div className="vk-hero__copy">
              <h1 id="hero-h">
                <span className="vk-hero__name" data-vk-hide>Voskel</span>
                <span className="vk-hero__what" data-hero-fade data-vk-hide>Streetwear {listNames(names)}</span>
              </h1>
              <p className="vk-hero__fact" data-hero-fade data-vk-hide>
                Opening with {pieceCount} pieces on {lines.length} lines. Pick a line and ride it to your size.
              </p>
              <DressCta />
            </div>
          </div>
          <div className="vk-fan" style={{ ["--trunk" as string]: `${phone.trunk}px` }}>
          <svg className="vk-fan__svg" viewBox={`0 0 100 ${phone.height}`} preserveAspectRatio="none" aria-hidden="true">
            {phone.bands.map((b, i) => <path key={lines[i].id} d={b.d} stroke={lines[i].color} />)}
          </svg>
          {phone.bands.map((b, i) => <span key={lines[i].id} className="vk-ring vk-ring--fan" style={{ top: b.ty }} aria-hidden="true" />)}
          <ul className="vk-plates" aria-label="Lines">
            {lines.map((l, i) => (
              <li key={l.id} style={{ ...lineVars(l), ["--top" as string]: `${net[i].plate}%` }}>
                <a className="vk-plate" href={url(`/${l.id}/`)} data-vk-hide>
                  <Bullet line={l} />
                  <span className="vk-plate__name">{l.name}</span>
                  <span className="vk-plate__go"><span className="vk-plate__gotext">Shop {l.name.toLowerCase()}</span> <Arrow /></span>
                </a>
              </li>
            ))}
          </ul>
          </div>
          <FittingRoom />
        </section>

        <section className="section statement" id="about" data-moment="word-highlight" aria-label="About Voskel">
          <div className="wrap">
            <p className="mo-wh__text">
              Voskel opens with {word(lines.length)} lines: {listNames(names)}. Each line runs through a few pieces and each piece is a station. Pick a line, get off at the piece you want and <strong>choose your size</strong>.
            </p>
          </div>
        </section>

        <section className="vk-ride" id="lines" data-ride aria-labelledby="lines-h">
          <div className="vk-ride__inner">
            <div className="wrap vk-ride__head">
              <h2 id="lines-h">The lines running now</h2>
              <p>Every stop is a piece you can open, size and add to your bag. More lines will be added.</p>
              <div className="vk-ride__rail" aria-hidden="true">
                {lines.map((l) => <span key={l.id} className="vk-band" style={lineVars(l)} />)}
                <span className="vk-ride__train" />
              </div>
            </div>
            <div className="vk-ride__viewport">
              <div className="vk-ride__track">
                {lines.map((l) => (
                  <article className="vk-stop" key={l.id} style={lineVars(l)} data-reveal>
                    <div className="vk-stop__head">
                      <Bullet line={l} />
                      <h3>{l.name}</h3>
                    </div>
                    <div className="vk-stop__body" data-reveal-item>
                      <p className="vk-stop__blurb">{l.blurb}</p>
                      <a className="vk-golink" href={url(`/${l.id}/`)}>See the {l.name.toLowerCase()} line <Arrow /></a>
                    </div>
                    <ol className="vk-stations vk-stop__stations" data-reveal-item>
                      {l.products.map((p) => (
                        <li key={p.slug}>
                          <a className="vk-station" href={url(`/product/${p.slug}/`)}>
                            <span className="vk-station__dot" aria-hidden="true" />
                            <span className="vk-station__name">{p.name}</span>
                            <span className="vk-station__fit">{p.fit}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                    {(() => { const ph = l.photos[1] ?? l.photos[0]; return ph ? (
                    <a className="vk-stop__photo" href={url(`/${l.id}/`)} tabIndex={-1} aria-hidden="true" data-reveal-item data-parallax style={{ ["--pos" as string]: ph.pos ?? "50% 50%" }}>
                      <img src={ph.src} alt="" width={ph.w} height={ph.h}
                        loading="lazy" decoding="async" data-source="stand-in" data-subject={ph.subject} />
                    </a>
                    ) : null; })()}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer photo={closePhoto} />
    </>
  );
}
