import Image from "next/image";

const services = [
  {
    title: "POP Materials",
    image: "/images/mat-pop-materials.jpg",
    description: "Materials for clean, carefully finished interior details.",
  },
  {
    title: "Marble Crates",
    image: "/images/mat-marble-crates.jpg",
    description: "Marble selections supplied in crates for your project.",
  },
  {
    title: "Marble Slabs",
    image: "/images/mat-marble-slabs.jpg",
    description: "Distinctive natural stone slabs for a range of spaces.",
  },
  {
    title: "Granite",
    image: "/images/mat-granite.jpg",
    description: "A durable natural stone option with its own unique pattern.",
  },
  {
    title: "Stamping Materials",
    image: "/images/mat-stamping.jpg",
    description: "Materials for adding texture and character to surfaces.",
  },
  {
    title: "Marble Tiles",
    image: "/images/mat-marble-tiles.jpg",
    description: "Marble tile options for considered floors and walls.",
  },
  {
    title: "White Stones",
    image: "/images/mat-white-stones.jpg",
    description: "Light-toned stone selections for a bright, refined finish.",
  },
];

export default function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services-head">
          <div>
            <span className="eyebrow">What we offer</span>
            <h2 id="services-title">
              Stone and materials for <em>every detail.</em>
            </h2>
          </div>
          <p>
            Explore our range of natural stone and finishing materials, selected
            to bring texture and character to your space.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-item" key={service.title}>
              <div className="service-image">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <span className="service-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}