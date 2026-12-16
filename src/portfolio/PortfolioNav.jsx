import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { PORTFOLIO_PROJECTS } from "./projectsData";

export const PortfolioNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const jcLogo = "/images/scraped/jc-logo-coral.png";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);

      if (currentScrollY < 10) {
        setNavVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setNavVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setNavVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      <nav
        className={`portfolio-nav mc-nav ${scrolled ? "scrolled" : ""} ${
          !navVisible && !menuOpen ? "nav-hidden" : ""
        }`}
      >
        <div className="nav-container mc-nav-container">
          <Link
            to="/"
            className="nav-logo mc-nav-brand"
            onClick={() => {
              window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            }}
          >
            <img src={jcLogo} alt="John Cheung" className="nav-logo-img" />
            <span className="mc-nav-wordmark">
              <span className="mc-nav-name">John Cheung</span>
              <span className="mc-nav-role">UX/UI Design Strategist</span>
            </span>
          </Link>
        </div>
      </nav>

      {/* Single fixed morphing ☰ ↔ ✕ toggle sitting cleanly above both navbar & drawer */}
      <button
        type="button"
        className={`mc-morph-toggle ${menuOpen ? "open" : ""} ${
          !navVisible && !menuOpen ? "is-hidden" : ""
        }`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <span className="mc-morph-bar mc-morph-bar-1"></span>
        <span className="mc-morph-bar mc-morph-bar-2"></span>
        <span className="mc-morph-bar mc-morph-bar-3"></span>
      </button>

      <div
        className={`nav-menu-overlay mc-menu-overlay ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
      >
        <nav
          className={`nav-menu mc-drawer ${menuOpen ? "open" : ""}`}
          onClick={(e) => e.stopPropagation()}
          aria-label="Site navigation"
        >
          <div className="nav-menu-logo mc-drawer-header">
            <img src={jcLogo} alt="John Cheung" className="nav-menu-logo-img" />
          </div>
          <div className="nav-menu-content">
            <div className="nav-menu-section">
              <div className="nav-menu-section-title">Menu</div>
              <Link
                to="/"
                className="nav-menu-link"
                onClick={() => {
                  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                  setMenuOpen(false);
                }}
              >
                Home
              </Link>
              <a
                href="/John_Cheung_Resume.pdf?v=20261216"
                className="nav-menu-link"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                View Resume
              </a>
              <a
                href="mailto:john.cheung75@gmail.com"
                className="nav-menu-link"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setMenuOpen(false);
                  window.location.href = "mailto:john.cheung75@gmail.com";
                }}
              >
                Contact Me
              </a>
            </div>
            <div className="nav-menu-section">
              <div className="nav-menu-section-title">Work</div>
              {PORTFOLIO_PROJECTS.map((project) => (
                <Link
                  key={project.link}
                  to={project.link}
                  className="nav-menu-link mc-drawer-work-link"
                  onClick={() => {
                    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                    setMenuOpen(false);
                  }}
                >
                  <span className="mc-drawer-num">{project.num}</span>
                  <span>{project.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};
