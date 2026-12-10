const STATS = [
  { n: "7", l: "Stone families" },
  { n: "500+", l: "Homes beautified" },
  { n: "3", l: "Cities served" },
  { n: "24h", l: "Quote turnaround" },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        {/* ---- Left: copy column ---- */}
        <div className="hero-text">
          <span className="eyebrow on-dark">Stone for Nigerian homes</span>

          <h1>
            Stone, <em>timelessly</em>
            <br />
            cut for your home.
          </h1>

          <p className="lead">
            From veined marble slabs to polished granite, hand-laid tiles and
            stamped finishes — CJ Marble &amp; Granite sources, cuts and
            installs the materials that turn ordinary rooms into rooms you want
            to linger in.
          </p>

          <div className="hero-cta">
            <a href="#works" className="btn">
              Explore the collection <span className="arr">→</span>
            </a>
            <a href="#contact" className="ghost">
              Or talk to us <span className="arr">↗</span>
            </a>
          </div>
        </div>

        {/* ---- Right: image card with floating chip ---- */}
        <div className="hero-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-marble-bathroom.webp"
            alt="Calacatta marble bathroom feature wall, installed by CJ Marble & Granite"
          />
          <div className="tag">
            <span className="gold-dot" aria-hidden="true" />
            Featured Material
          </div>
          <div className="chip">
            <div className="bar" aria-hidden="true" />
            <div>
              <div className="ck-label">Calacatta Gold Marble</div>
              <div className="ck-title">Book-matched slabs</div>
              <div className="ck-sub">Cut &amp; fitted in Lagos</div>
            </div>
          </div>
        </div>
      </div>

      {/* ---- Stat strip ---- */}
      <div className="container">
        <div className="hero-strip">
          {STATS.map((s) => (
            <div className="hero-stat" key={s.l}>
              <div className="n">{s.n}</div>
              <div className="l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
