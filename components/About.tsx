import Image from "next/image";

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-img">
          <Image
            src="/images/about-craftsmanship.jpg"
            alt="Carefully finished natural stone surface"
            fill
            sizes="(max-width: 760px) 100vw, 46vw"
          />
        </div>

        <div className="about-text">
          <span className="eyebrow">A little about us</span>
          <h2 id="about-title">
            Natural stone, chosen for <em>lasting beauty.</em>
          </h2>
          <p>
            CJ Marble brings together marble, granite and finishing materials
            for homes and spaces with a lasting sense of character.
          </p>
          <p>
            From statement slabs to refined tiles, we make it easier to find
            materials that suit your project, your style and the way you live.
          </p>
          <a className="link-arrow" href="#services">
            Explore our materials <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}