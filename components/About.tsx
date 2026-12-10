const STATS = [
  { n: "7", l: "Stone families" },
  { n: "500+", l: "Homes beautified" },
  { n: "3", l: "Cities served" },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <div className="about-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about-craftsmanship.jpg"
            alt="Stone carver hand-finishing a marble edge in the CJ Marble & Granite workshop"
          />
        </div>

        <div className="about-text">
          <span className="eyebrow">Our studio</span>
          <h2>
            We beautify
            <br />
            your <em>home.</em>
          </h2>

          <p>
            CJ Marble &amp; Granite is a Nigerian, family-run stone house. We
            work the way stone should be worked — slowly, by hand, with
            respect for the vein. Every slab is inspected before it leaves the
            yard; every joint is checked before we leave your home.
          </p>

          <p>
            We supply homeowners, builders, interior designers and developers
            across Lagos, Abuja and Port Harcourt — and we ship crates and
            slabs to trade buyers nationwide. No project is too small for a
            careful fit, and no slab leaves us unless we would put it in our
            own home.
          </p>

          <div className="about-stats">
            {STATS.map((s) => (
              <div className="about-stat" key={s.l}>
                <div className="n">{s.n}</div>
                <div className="l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
