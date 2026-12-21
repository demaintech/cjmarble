# CJ Marble & Granite — Landing Page (Next.js, App Router)

> **We beautify your Home.**

A single-page marketing site for **CJ Marble & Granite**, a Nigerian stone
house dealing in marble slabs, granite, marble tiles, white stones, POP
materials, stamping materials and marble crates.

Logo
The design is an editorial, "quiet luxury" style adapted from a furniture
reference — warm cream background, terracotta accent, charcoal text, Playfair
Display serif headlines paired with Inter body text.

---

## 1. Quick start

```bash
# from inside this folder (cj-marble-granite/)
npm install        # installs next, react, react-dom, typescript, types
npm run dev        # starts the dev server at http://localhost:3000
```

Open <http://localhost:3000> in your browser.

To produce a production build:

```bash
npm run build      # compiles the site into .next/
npm run start      # serves the production build
```

> Requires **Node.js 18.17+** (Next.js 14 requirement).

---

## 2. Project structure

```
cj-marble-granite/
├── app/
│   ├── globals.css        ← all styles (palette, layout, responsive, reduced-motion)
│   ├── layout.tsx         ← root layout: fonts (next/font/google) + SEO metadata
│   └── page.tsx           ← homepage: composes all sections top-to-bottom
├── components/
│   ├── Header.tsx          ← sticky nav + mobile menu (client component)
│   ├── Hero.tsx            ← split hero with image card + vertical edge text
│   ├── Marquee.tsx         ← scrolling material ticker
│   ├── Materials.tsx       ← 7 material categories + bespoke CTA card
│   ├── Showcase.tsx        ← "Selected Works" masonry gallery ← YOUR photos go here
│   ├── Process.tsx         ← 3-step process on dark background
│   ├── About.tsx           ← studio / motto "We beautify your home"
│   ├── Contact.tsx         ← WhatsApp + 2 phone lines + location cards
│   ├── Footer.tsx          ← dark footer with link columns
│   └── FloatingWhatsApp.tsx← fixed bottom-right WhatsApp pill
├── public/
│   └── images/
│       ├── *.jpg / *.webp      ← placeholder stone photos (replace with your own)
│       └── samples/            ← drop YOUR project photos here (see samples/README.txt)
├── package.json
├── tsconfig.json          ← path alias  @/*  -> ./*
├── next.config.mjs
└── README.md              ← you are here
```

---

## 3. Adding your own project photos (the "Selected Works" gallery)

The gallery in `components/Showcase.tsx` is driven by a `WORKS` array at the
top of the file. To use your own photos:

1. Copy your photos into `public/images/samples/`
   (there is a `README.txt` in that folder with the same instructions).
2. Open `components/Showcase.tsx` and edit the `WORKS` array:

   ```ts
   {
     src: "/images/samples/your-photo.jpg",
     alt: "Calacatta marble kitchen island",
     category: "Kitchen · Marble",
     title: "The Island",
     location: "Lekki, Lagos",
     span: "sp-2",          // see the size options below
   },
   ```

3. The `span` controls the tile size on the masonry grid:
   - `sp-wide` — large hero tile (4 cols × 2 rows)
   - `sp-2` — tall tile (2 cols × 2 rows)
   - `sp-3` — wide tile (3 cols × 1 row)
   - `sp-2r` — small tile (2 cols × 1 row)

4. Recommended image specs:
   - Format: `.jpg` or `.webp` (webp is smaller / faster)
   - Size: ~1200×1500 px (portrait) or ~1600×1200 px (landscape)
   - File size: under 400 KB each (use tinypng.com if needed)

The same approach works for the **Materials** cards
(`components/Materials.tsx` → `MATERIALS` array) and the **Hero** image
(`components/Hero.tsx`) — just swap the `src` paths.

---

## 4. Editing business details (WhatsApp / phone numbers)

All contact links are defined as constants at the top of each component that
uses them:

| File | Constant | Current value |
| --- | --- | --- |
| `Header.tsx`, `Hero.tsx`, `Contact.tsx`, `Footer.tsx`, `FloatingWhatsApp.tsx` | `WHATSAPP_URL` | `https://wa.me/2348133164372` |
| `Contact.tsx`, `Footer.tsx` | phone `href` | `tel:+2349053602898`, `tel:+2348145325141` |

To change a number, update the constant in the relevant file. Nigerian
numbers are written in international format for `wa.me` / `tel:` links
(`+234` then the number **without** the leading `0`):

| Local | International (for links) |
| --- | --- |
| 0813 316 4372 (WhatsApp) | `+2348133164372` |
| 0905 360 2898 | `+2349053602898` |
| 0814 532 5141 | `+2348145325141` |

---

## 5. Design tokens (colours & fonts)

Defined as CSS variables at the top of `app/globals.css`:

| Token | Value | Use |
| --- | --- | --- |
| `--cream` | `#F5F1EA` | page background |
| `--cream-deep` | `#E8E2D6` | alternating section background |
| `--card` | `#EFEBE3` | card surfaces |
| `--charcoal` | `#1C1C1A` | text, dark sections, primary buttons |
| `--terracotta` | `#B85C38` | accent (italic words, links, eyebrows) |
| `--body` | `#6B6B66` | secondary text |
| `--whatsapp` | `#25D366` | WhatsApp buttons |
| `--font-serif` | Playfair Display | headlines (loaded in `layout.tsx`) |
| `--font-sans` | Inter | body, nav, buttons |

To re-skin the site, change these variables and the whole site updates.

---

## 6. A note on the preview

A standalone **HTML preview** of this exact design is included alongside this
project at `download/index.html` (one folder up). It uses the same markup,
styles and images, so you can open it directly in a browser to see the design
before running Next.js.

The Next.js version is the production-ready one — it self-hosts the Google
fonts through `next/font`, sets SEO/OpenGraph metadata, and splits the page
into maintainable components.
