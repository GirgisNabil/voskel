import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { BagProvider } from "@/components/Bag";
import Motion from "@/components/Motion";
import Kit from "@/components/Kit";
import { url } from "@/lib/base";

export const metadata: Metadata = {
  title: "Voskel: a clothing brand. Build a look in 3D",
  description: "Voskel is a clothing brand. See the first drop of jeans, hoodies and tees worn together in 3D, change the pieces and buy the look.",
  openGraph: { type: "website", title: "Voskel: a clothing brand", description: "The first drop, worn together in 3D. Change the pieces and buy the look." },
  twitter: { card: "summary_large_image" },
  icons: { icon: url("/favicon.svg") },
  other: { "site-kind": "other", "page-type": "product" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#2f4c94" };

const kitCss = ["system.css", "ui/cards.css", "motion/motion.css", "layout/layout.css", "moments/word-highlight/moment.css", "moments/pinned-chapters/moment.css"];
const prep = `(function(d){var h=d.documentElement;h.classList.add('m-enter');setTimeout(function(){h.classList.add('m-enter-done')},700);h.classList.add('mo-js');setTimeout(function(){h.classList.add('mo-safe')},2500);if(!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('vk-prep');setTimeout(function(){h.classList.remove('vk-prep')},2500)}})(document)`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-type="product" data-radius="sharp" data-buttons="solid" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Archivo:wdth,wght@62..125,400..900&display=swap" rel="stylesheet" />
        {kitCss.map((f) => <link key={f} rel="stylesheet" href={url(`/assets/${f}`)} />)}
        <link rel="stylesheet" href={url("/voskel.css")} />
        <script dangerouslySetInnerHTML={{ __html: prep }} />
      </head>
      <body>
        <BagProvider>
          <Motion>{children}</Motion>
        </BagProvider>
        <Kit />
      </body>
    </html>
  );
}
