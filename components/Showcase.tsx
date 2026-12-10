type Work = {
  src: string;
  alt: string;
  category: string;
  title: string;
  location: string;
};

/**
 * Selected works / showcase gallery.
 *
 * To add your OWN project photos:
 *   1. Drop the image into  public/images/samples/   (see that folder's README.txt)
 *   2. Add a new entry below, e.g.
 *        {
 *          src: "/images/samples/your-photo.jpg",
 *          alt: "Calacatta marble kitchen island",
 *          category: "Kitchen · Marble",
 *          title: "The Island",
 *          location: "Lekki, Lagos",
 *        }
 */
const WORKS: Work[] = [
  {
    src: "/images/showcase-foyer.jpg",
    alt: "Marble mansion foyer with a grand staircase",
    category: "Foyer · Marble",
    title: "The Grand Entrance",
    location: "Lekki Phase 1, Lagos",
  },
  {
    src: "/images/showcase-staircase.jpg",
    alt: "Marble floating staircase",
    category: "Staircase",
    title: "Floating Marble Treads",
    location: "Maitama, Abuja",
  },
  {
    src: "/images/showcase-entryway.jpg",
    alt: "Travertine tiled entryway",
    category: "Flooring · Tile",
    title: "Travertine Entryway",
    location: "Banana Island, Lagos",
  },
  {
    src: "/images/showcase-kitchen.jpg",
    alt: "Granite kitchen countertop",
    category: "Kitchen · Granite",
    title: "Dark Granite Island",
    location: "GRA, Port Harcourt",
  },
  {
    src: "/images/showcase-bathroom.jpg",
    alt: "Marble bathroom with double vanity",
    category: "Bath · Marble",
    title: "Double Vanity Suite",
    location: "Asokoro, Abuja",
  },
  {
    src: "/images/showcase-facade.jpeg",
    alt: "White stone building facade",
    category: "Facade · Cladding",
    title: "Stone-Clad Facade",
    location: "Ikoyi, Lagos",
  },
];

export default function Showcase() {
  return (
    <section className="showcase" id="works">
      <div className="container">
        <div className="sec-head">
          <div>
            <span className="eyebrow">Selected works</span>
            <h2>
              Rooms we have <em>beautified.</em>
            </h2>
          </div>
          <p className="side">
            A small selection of recent installs. Send us your floor plan and
            we will share a tailored look-book for your space.
          </p>
        </div>

        <div className="show-grid">
          {WORKS.map((w, i) => (
            <div className="show-card" key={w.title}>
              <div className="img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.src} alt={w.alt} />
                <span className="idx" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="cap">
                <div className="meta">
                  <div className="cat">{w.category}</div>
                  <div className="ti">{w.title}</div>
                  <div className="loc">{w.location}</div>
                </div>
                <span className="ah" aria-hidden="true">↗</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
