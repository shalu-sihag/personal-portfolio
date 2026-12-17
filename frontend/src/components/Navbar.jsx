import { useState } from "react";
import { Menu, X } from "lucide-react";

import "./Navbar.css";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">

        {/* Logo */}

        <a href="#home" className="navbar-brand">
          <span className="brand-name">Shalu</span>
          <span className="brand-dot">.</span>
          <span className="brand-surname">Sihag</span>
        </a>

        {/* Desktop Navigation */}

        <nav className="desktop-nav">
          {navItems.map((item) => (
            <a
              href={item.href}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}

        <a
          href="#contact"
          className="navbar-cta"
        >
          Let's talk
          <span>↗</span>
        </a>

        {/* Mobile menu */}

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile navigation */}

      {menuOpen && (
        <nav className="mobile-nav">
          {navItems.map((item) => (
            <a
              href={item.href}
              key={item.label}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
