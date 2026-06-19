"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [mobileOpen]);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "navbar-scrolled" : "navbar-transparent"}`}>
        <div className="container">
          <div className="navbar-inner">
            <a href="#home" className="logo">
              <img src="/live_logo.webp" alt="Divinity Science Logo" />
              <span>Divinity Science</span>
            </a>

            {/* Desktop + Mobile Nav Links */}
            <div className={`nav-links ${mobileOpen ? "nav-links-open" : ""}`}>
              <a href="#home" className="nav-link" onClick={handleNavClick}>Home</a>
              <a href="#science" className="nav-link" onClick={handleNavClick}>Science</a>
              <a href="#dimensions" className="nav-link" onClick={handleNavClick}>8 Dimensions</a>
              <a href="#companion" className="nav-link" onClick={handleNavClick}>Companion</a>
              <a href="#careers" className="nav-link" onClick={handleNavClick}>Careers</a>
              <a href="#science" className="btn btn-primary" style={{ padding: "8px 18px", fontSize: "0.75rem", borderRadius: "99px" }} onClick={handleNavClick}>
                Request Access
              </a>
            </div>

            {/* Hamburger Button (mobile only) */}
            <button
              className={`nav-hamburger ${mobileOpen ? "nav-hamburger-open" : ""}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              <span className="nav-hamburger-line"></span>
              <span className="nav-hamburger-line"></span>
              <span className="nav-hamburger-line"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay backdrop */}
      <div
        className={`mobile-overlay ${mobileOpen ? "mobile-overlay-open" : ""}`}
        onClick={() => setMobileOpen(false)}
      />
    </>
  );
}
