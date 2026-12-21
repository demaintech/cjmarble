import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-text">
          <span className="eyebrow">Marble &amp; natural stone</span>
          <h1 id="hero-title">
            Spaces shaped by <em>natural beauty.</em>
          </h1>
          <p className="lead">
            Premium marble, granite and stone surfaces, carefully selected
            for homes and commercial spaces.
          </p>
          <div className="hero-cta">
            <a className="btn" href="#services">
              View materials
              <span className="arr" aria-hidden="true">→</span>
            </a>
            <a className="ghost" href="#contact">
              Request a quote
            </a>  
          </div>
        </div>

        <div className="hero-image">
          <Image
            src="/images/hero-marble-bathroom.webp"
            alt="Bright bathroom finished with marble surfaces"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 48vw"
          />
        </div>
      </div>
    </section>
  );
}