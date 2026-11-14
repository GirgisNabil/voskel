import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findLine, lines, word } from "@/lib/catalogue";
import { Arrow, Bullet, Pic, lineVars } from "@/components/Bits";
import { Footer, Nav } from "@/components/Chrome";
import { url } from "@/lib/base";

export const dynamicParams = false;
export const generateStaticParams = () => lines.map((l) => ({ line: l.id }));
export async function generateMetadata({ params }: { params: Promise<{ line: string }> }): Promise<Metadata> {
  const line = findLine((await params).line);
  return line ? { title: `Voskel ${line.name.toLowerCase()}: ${line.products.map((p) => p.name).join(", ")}`, description: `The Voskel ${line.name.toLowerCase()} line. ${line.blurb}` } : {};
}

export default async function LinePage({ params }: { params: Promise<{ line: string }> }) {
  const line = findLine((await params).line);
  if (!line) notFound();
  const others = lines.filter((l) => l.id !== line.id);
  const [lead, ...rest] = line.photos;
  return (
    <>
      <Nav current={line.id} />
      <main id="top">
        <section className="hero vk-linehero" style={lineVars(line)} aria-labelledby="line-h">
          <span className="vk-band vk-linehero__band" data-band-in aria-hidden="true" />
          <div className="wrap">
            <div className="vk-linehero__head">
              <Bullet line={line} />
              <h1 id="line-h" data-rise>{line.name}</h1>
            </div>
            <p className="vk-linehero__lead" data-load-fade>{line.blurb} {word(line.products.length)[0].toUpperCase() + word(line.products.length).slice(1)} {line.products.length === 1 ? "stop" : "stops"} on this line.</p>
            <div className="vk-linehero__grid">
              <div>
              <ol className="vk-board" data-board>
                <li className="vk-thread" aria-hidden="true" role="presentation" />
                {line.products.map((p, i) => (
                  <li key={p.slug} data-stop>
                    <a className="vk-plate" href={url(`/product/${p.slug}/`)}>
                      <span className="vk-plate__num" aria-hidden="true" />
                      <span>
                        <span className="vk-plate__name">{p.name}</span>
                        <span className="vk-plate__sub">{p.fit}</span>
                      </span>
                      <span className="vk-plate__go"><span className="vk-sr">Open stop {i + 1}</span><Arrow /></span>
                    </a>
                  </li>
                ))}
              </ol>
            {others.length > 0 && (
              <nav className="vk-change" aria-labelledby="change-h">
                <h2 id="change-h">Change here for</h2>
                {others.map((l) => (
                  <a key={l.id} href={url(`/${l.id}/`)}><Bullet line={l} /><span>{l.name}</span></a>
                ))}
              </nav>
            )}
              </div>
              {lead && <div className="vk-photos">
                {rest.length === 0
                  ? <Pic photo={lead} className="vk-photo--only" eager sizes="(min-width: 900px) 46vw, 100vw" />
                  : <>
                      <Pic photo={lead} className="vk-photo--lead" eager sizes="(min-width: 900px) 46vw, 100vw" />
                      {rest.slice(0, 2).map((p) => <Pic key={p.src} photo={p} className="vk-photo--tall" sizes="(min-width: 900px) 23vw, 50vw" />)}
                    </>}
              </div>}
            </div>
          </div>
        </section>
      </main>
      <Footer current={line.id} />
    </>
  );
}
