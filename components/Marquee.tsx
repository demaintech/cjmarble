const ITEMS = [
  "Marble Slabs",
  "Granite",
  "Marble Tiles",
  "White Stones",
  "POP Materials",
  "Stamping Materials",
  "Marble Crates",
];

export default function Marquee() {
  // Render the list twice so the CSS translateX(-50%) loop is seamless.
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
