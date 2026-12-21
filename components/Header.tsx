"use client";

import { useState } from "react";

const navItems = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="tb-left">
            <span className="dot" aria-hidden="true" />
            <span>Premium marble, granite & stone surfaces</span>
          </div>
          <div className="tb-right">
            <a href="tel:+2348000000000" aria-label="Call CJ Marble">
              <span className="tb-hide">Call:</span> 09053602898
            </a>
            {/* <a href="mailto:hello@cjmarble.com" className="tb-hide">
              hello@cjmarble.com
            </a> */}
          </div>
        </div>
      </div>

      <header className="site-header">
        <nav className="container nav" aria-label="Main navigation">
          <a className="logo" href="#top" aria-label="CJ Marble home">
            <span className="logo-badge" aria-hidden="true">CJ</span>
            <span className="logo-text">
              <span className="t1">CJ Marble</span>
              {/* <span className="t2">Stone & Surfaces</span> */}
            </span>
          </a>

          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </div>

          <div className="nav-cta">
            <a className="btn btn-outline" href="#contact">
              Get a quote
              <span className="arr" aria-hidden="true">→</span>
            </a>
            <button
              className="mobile-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
            </button>
          </div>
        </nav>

        <div
          id="mobile-navigation"
          className={`mobile-menu${menuOpen ? " open" : ""}`}
          aria-hidden={!menuOpen}
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
          ))}
          <a href="#contact" onClick={closeMenu}>Get a Quote</a>
        </div>
      </header>
    </>
  );
}
