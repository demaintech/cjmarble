import Image from "next/image";

const projects = [
  {
    title: "A sculpted marble staircase",
    category: "Staircase",
    image: "/images/showcase-staircase.jpg",
    alt: "Marble staircase with a refined stone finish",
  },
  {
    title: "A kitchen made for gathering",
    category: "Kitchen",
    image: "/images/showcase-kitchen.jpg",
    alt: "Kitchen finished with natural stone surfaces",
  },
  {
    title: "A calm, considered bathroom",
    category: "Bathroom",
    image: "/images/showcase-bathroom.jpg",
    alt: "Bathroom with natural stone detailing",
  },
  {
    title: "A welcoming stone entryway",
    category: "Interior",
    image: "/images/showcase-entryway.jpg",
    alt: "Entryway featuring natural stone",
  },
];

export default function Work() {
  return (
    <section className="work" id="projects" aria-labelledby="work-title">
      <div className="container">
        <div className="sec-head">
          <div>
            <span className="eyebrow">Material inspiration</span>
            <h2 id="work-title">
              Natural stone in <em>beautiful spaces.</em>
            </h2>
          </div>
          <p className="side">
            Explore ideas for bringing marble and stone into the spaces you use
            every day.
          </p>
        </div>

        <div className="show-grid">
          {projects.map((project, index) => (
            <article className="show-card" key={project.image}>
              <div className="img">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 720px) 100vw, 50vw"
                />
                <span className="idx" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="cap">
                <div className="meta">
                  <span className="cat">{project.category}</span>
                  <h3 className="ti">{project.title}</h3>
                </div>
                <span className="ah" aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}