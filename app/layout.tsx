import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

/* ------------------------------------------------------------------
   Fonts — loaded through next/font so they are self-hosted, fast,
   and registered for every weight/style the design uses.
   The CSS variables --font-serif / --font-sans are consumed in
   globals.css.
     --font-serif  ->  Cormorant Garamond  (display serif)
     --font-sans   ->  Manrope             (geometric humanist sans)
------------------------------------------------------------------- */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "CJ Marble & Granite — We beautify your Home",
  description:
    "CJ Marble & Granite supplies and installs premium marble slabs, granite, marble tiles, white stones, POP materials, stamping materials and marble crates across Nigeria. We beautify your home.",
  keywords: [
    "marble",
    "granite",
    "marble slabs",
    "marble tiles",
    "white stones",
    "POP materials",
    "stamping materials",
    "marble crates",
    "Nigeria",
    "Lagos",
    "Abuja",
    "CJ Marble & Granite",
  ],
  authors: [{ name: "CJ Marble & Granite" }],
  openGraph: {
    title: "CJ Marble & Granite — We beautify your Home",
    description:
      "Premium marble, granite, tiles, white stones, POP & stamping materials. Sourced, cut and installed across Nigeria.",
    type: "website",
    locale: "en_NG",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1F2A",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}