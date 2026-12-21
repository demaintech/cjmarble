const reasons = [
  {
    number: "01",
    title: "A considered selection",
    description:
      "Explore marble, granite and finishing materials in one convenient range.",
  },
  {
    number: "02",
    title: "Character in every surface",
    description:
      "Natural patterns and textures bring a distinctive feel to every space.",
  },
  {
    number: "03",
    title: "Options for your project",
    description:
      "From statement slabs to refined tiles, find materials suited to your plans.",
  },
  {
    number: "04",
    title: "A timeless finish",
    description:
      "Choose stone for its enduring appeal and the way it elevates everyday living.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-us" id="why-us" aria-labelledby="why-us-title">
      <div className="container">
        <div className="why-us-head">
          <span className="eyebrow">The CJ Marble difference</span>
          <h2 id="why-us-title">
            The right details make <em>a lasting impression.</em>
          </h2>
        </div>

        <div className="reason-grid">
          {reasons.map((reason) => (
            <article className="reason" key={reason.number}>
              <span className="reason-number">{reason.number}</span>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}