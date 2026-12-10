const WHATSAPP_URL = "https://wa.me/2348133164372";

type Material = {
  num: string;
  src: string;
  alt: string;
  title: string;
  blurb: string;
  feature?: boolean;
};

const MATERIALS: Material[] = [
  {
    num: "01",
    src: "/images/mat-marble-slabs.jpg",
    alt: "White marble slab with gold veining",
    title: "Marble Slabs",
    blurb:
      "Book-matched and vein-cut slabs for counters, walls and statement islands.",
    feature: true,
  },
  {
    num: "02",
    src: "/images/mat-granite.jpg",
    alt: "Polished granite slab close-up texture",
    title: "Granite",
    blurb: "Dense, heat-proof granite for kitchen tops, outdoor cladding and stair treads.",
  },
  {
    num: "03",
    src: "/images/mat-marble-tiles.jpg",
    alt: "Polished marble floor tiles",
    title: "Marble Tiles",
    blurb: "Precision-cut floor and wall tiles in matte, honed and high-gloss finishes.",
  },
  {
    num: "04",
    src: "/images/mat-white-stones.jpg",
    alt: "Bright white marble stone surface",
    title: "White Stones",
    blurb: "Carrara-style white stone for vanities, showers and bright minimalist interiors.",
  },
  {
    num: "05",
    src: "/images/mat-pop-materials.jpg",
    alt: "POP ceiling and wall plaster material",
    title: "POP Materials",
    blurb: "Plaster-of-Paris ceiling roses, cornices and bulkheads for refined detailing.",
  },
  {
    num: "06",
    src: "/images/mat-stamping.jpg",
    alt: "Stamped concrete pattern finish",
    title: "Stamping Materials",
    blurb: "Stamped and patterned concrete for driveways, patios and compound floors.",
  },
  {
    num: "07",
    src: "/images/mat-marble-crates.jpg",
    alt: "Stacked marble slabs in a yard",
    title: "Marble Crates",
    blurb: "Quarried blocks and crated slabs sold by weight or dimension for trade buyers.",
  },
];

export default function Materials() {
  return (
    <section className="materials" id="materials">
      <div className="container">
        <div className="sec-head">
          <div>
            <span className="eyebrow">Our materials</span>
            <h2>
              Seven families of stone,
              <br />
              one <em>trusted</em> source.
            </h2>
          </div>
          <p className="side">
            Every slab, crate and tile is hand-selected for colour, vein and
            integrity — then stored dry until your project is ready.
          </p>
        </div>

        <div className="mat-grid">
          {MATERIALS.map((m) => (
            <article
              className={`mat-card${m.feature ? " feature" : ""}`}
              key={m.num}
            >
              <div className="img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.src} alt={m.alt} />
              </div>
              <div className="scrim" aria-hidden="true" />
              <span className="num" aria-hidden="true">
                {m.num}
              </span>
              <div className="body">
                <h3>{m.title}</h3>
                <p>{m.blurb}</p>
                <span className="more">
                  View {m.title.toLowerCase()} →
                </span>
              </div>
            </article>
          ))}

          {/* Bespoke CTA tile to complete the 3×3 bento */}
          <article className="mat-card cta">
            <div className="cta-inner">
              <div className="glyph" aria-hidden="true">
                ✦
              </div>
              <div>
                <h3>Can&apos;t find a finish?</h3>
                <p>
                  We source bespoke stone on order. Tell us the colour, vein
                  and quantity you need.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow on-dark"
                >
                  Request a quote <span className="arr">↗</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
