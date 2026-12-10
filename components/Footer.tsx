const WHATSAPP_URL = "https://wa.me/2348133164372";

const FOOTER_COLS = [
  {
    title: "Materials",
    links: [
      { label: "Marble Slabs", href: "#materials" },
      { label: "Granite", href: "#materials" },
      { label: "Marble Tiles", href: "#materials" },
      { label: "White Stones", href: "#materials" },
      { label: "POP Materials", href: "#materials" },
      { label: "Stamping & Crates", href: "#materials" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Selected Works", href: "#works" },
      { label: "How we work", href: "#process" },
      { label: "Our story", href: "#about" },
      { label: "Get in touch", href: "#contact" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "WhatsApp · 0813 316 4372", href: WHATSAPP_URL, external: true },
      { label: "0905 360 2898", href: "tel:+2349053602898" },
      { label: "0814 532 5141", href: "tel:+2348145325141" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        {/* Oversized brand wordmark */}
        <div className="foot-wordmark">
          CJ Marble <span className="amp">&amp;</span> <em>Granite</em>
        </div>

        <div className="foot-top">
          {/* Brand column */}
          <div className="foot-brand">
            <a href="#top" className="logo" aria-label="CJ Marble & Granite — home">
              <span className="logo-badge" aria-hidden="true">CJ</span>
              <span className="logo-text">
                <span className="t1">CJ Marble &amp; Granite</span>
                <span className="t2">Stone · Slabs · Installation</span>
              </span>
            </a>
            <p className="foot-tag">
              We beautify your home — one carefully cut slab at a time.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <div className="foot-col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="foot-bottom">
          <div className="copy">
            © {new Date().getFullYear()} CJ Marble &amp; Granite. All rights
            reserved.
          </div>
          <div className="social">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" />
              </svg>
            </a>
            <a href="tel:+2349053602898" aria-label="Call us">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
