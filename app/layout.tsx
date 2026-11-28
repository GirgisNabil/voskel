import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { BagProvider } from "@/components/Bag";
import Motion from "@/components/Motion";
import Kit from "@/components/Kit";
import { url } from "@/lib/base";

export const metadata: Metadata = {
  metadataBase: new URL("https://girgisnabil.github.io"),
  title: "KAFI: casual and streetwear clothing",
  description: "KAFI makes casual and streetwear. Shop Drop 01 in Egyptian pounds: knits, raglan tees, sweats and tracksuits. Buy 2, get 1 free.",
  applicationName: "KAFI",
  openGraph: { type: "website", siteName: "KAFI", title: "KAFI: casual and streetwear", description: "Casual streetwear, made to be noticed. Drop 01 from KAFI.",
    images: [{ url: url("/share.jpg"), width: 1200, height: 630, alt: "The KAFI logo beside a cream hoodie worn over dark wide-leg jeans" }] },
  twitter: { card: "summary_large_image", images: [url("/share.jpg")] },
  icons: {
    icon: [{ url: url("/favicon.ico"), sizes: "48x48" }, { url: url("/favicon.svg"), type: "image/svg+xml" }],
    apple: url("/apple-touch-icon.png"),
  },
  manifest: url("/site.webmanifest"),
  other: { "site-kind": "other", "page-type": "product" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#F3EEE4" };

const kitCss = ["system.css", "ui/cards.css", "motion/motion.css", "layout/layout.css", "moments/word-highlight/moment.css", "moments/pinned-chapters/moment.css"];
const prep = `(function(d){var h=d.documentElement;h.classList.add('m-enter');setTimeout(function(){h.classList.add('m-enter-done')},700);h.classList.add('mo-js');setTimeout(function(){h.classList.add('mo-safe')},2500)})(document)`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-type="product" data-radius="soft" data-buttons="solid" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=Young+Serif&family=Work+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
        {kitCss.map((f) => <link key={f} rel="stylesheet" href={url(`/assets/${f}`)} />)}
        <link rel="stylesheet" href={url("/kafi.css")} />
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
