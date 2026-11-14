import type { Metadata } from "next";
import credits from "@/public/assets/img/credits.json";
import { lines } from "@/lib/catalogue";
import { Footer, Nav } from "@/components/Chrome";

export const metadata: Metadata = { title: "Voskel photo credits", description: "Photographers, licences and sources of the photographs on the Voskel site." };
type Credit = { id: string; by: string; licence: string; licenceUrl: string; page: string; source: string };

export default function Credits() {
  const used = lines.flatMap((l) => l.photos);
  const rows = used.map((p) => ({ photo: p, credit: (credits.photos as Credit[]).find((c) => p.src.includes(c.id)) })).filter((r) => r.credit);
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero vk-linehero" aria-labelledby="credits-h">
          <div className="wrap">
            <h1 id="credits-h" style={{ fontSize: "clamp(40px, 6vw, 88px)", marginTop: 40 }}>Photo credits</h1>
            <p className="vk-linehero__lead">The photographs on this site are licensed stand-ins from Wikimedia Commons, some cropped. Voskel&rsquo;s own photographs will replace them.</p>
            <ul className="vk-stations" style={{ marginTop: 40, maxWidth: 880 }}>
              {rows.map(({ photo, credit }) => (
                <li key={photo.src}>
                  <div className="vk-station" style={{ flexWrap: "wrap" }}>
                    <span className="vk-station__name" style={{ fontSize: 18 }}>{photo.alt}</span>
                    <span style={{ marginLeft: "auto", fontSize: 16 }}>
                      {credit!.by}, <a className="link" href={credit!.licenceUrl}>{credit!.licence}</a>, <a className="link" href={credit!.page}>source page</a>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
