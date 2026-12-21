const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our work", href: "#projects" },
  { label: "Why choose us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <a className="foot-wordmark" href="#top" aria-label="CJ Marble, back to top">
          CJ Marble <em>for</em> <span className="amp">living.</span>
        </a>

        <div className="foot-top">
          <div className="foot-brand">
            <a className="logo" href="#top" aria-label="CJ Marble home">
              <span className="logo-badge" aria-hidden="true">CJ</span>
              <span className="logo-text">
                <span className="t1">CJ Marble</span>
                <span className="t2">Stone &amp; Surfaces</span>
              </span>
            </a>
            <p className="foot-tag">Natural stone. Considered details. Lasting character.</p>
          </div>

          <nav className="foot-col" aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>
              {footerLinks.map((link) => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="foot-col">
            <h2>Get in touch</h2>
            <ul>
              <li><a href="#contact">Showroom address</a></li>
              <li><a href="#contact">WhatsApp</a></li>
              <li><a href="#contact">Call CJ Marble</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <p className="copy">© {new Date().getFullYear()} CJ Marble. All rights reserved.</p>
          <a className="footer-top-link" href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}