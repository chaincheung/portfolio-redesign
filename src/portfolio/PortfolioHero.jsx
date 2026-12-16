import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { SproutSuiteHero } from "./SproutSuiteHero.jsx";
import { PORTFOLIO_PROJECTS } from "./projectsData";

const SLIDE_INTERVAL_MS = 6000;

export const PortfolioHero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const goToSlide = useCallback((nextIdx) => {
    setActiveIndex(
      (nextIdx + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length
    );
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % PORTFOLIO_PROJECTS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length
    );
  }, []);

  // Gentle auto-advance that pauses on hover/focus
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  // Keyboard navigation when focused or browsing top of page
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (window.scrollY > window.innerHeight * 0.8) return;
      if (
        document.activeElement &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
      ) {
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        prevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const activeProject = PORTFOLIO_PROJECTS[activeIndex];

  return (
    <section
      id="hero"
      className="mc-hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mc-hero-glow" aria-hidden="true"></div>

      <div className={`mc-hero-inner ${isVisible ? "visible" : ""}`}>
        {/* Top Strategist Positioning Header */}
        <header className="mc-hero-intro">
          <div className="mc-hero-intro-copy">
            <p className="mc-hero-eyebrow">
              <span className="mc-coral-dot" aria-hidden="true"></span>
              Hello, I&apos;m a UX/UI Design Strategist.
            </p>
            <h1 className="mc-hero-statement">
              I create meaningful digital experiences that align user needs with
              business goals.
            </h1>
          </div>
          <div className="mc-hero-actions">
            <a
              href="/John_Cheung_Resume.pdf?v=20261216"
              className="mc-btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume ↗
            </a>
          </div>
        </header>

        {/* Main Monumental Type Index + Floating Spotlight Card */}
        <div className="mc-monumental-grid">
          <div
            className="mc-index-list"
            role="tablist"
            aria-label="Featured UX case studies"
          >
            <div className="mc-index-label">
              <span>Selected Case Studies</span>
              <span className="mc-index-hint">Hover or use arrows to browse</span>
            </div>

            {PORTFOLIO_PROJECTS.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={project.slug}
                  className={`mc-index-row ${isActive ? "is-active" : ""}`}
                  onMouseEnter={() => goToSlide(index)}
                  onFocus={() => goToSlide(index)}
                >
                  <Link
                    to={project.link}
                    className="mc-index-link"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                    }}
                  >
                    <span className="mc-index-num">{project.num}</span>
                    <span className="mc-index-title">{project.title}</span>
                    <span className="mc-index-cta" aria-hidden="true">
                      VIEW →
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Tilted Floating Preview Card */}
          <div className="mc-spotlight-col">
            <div
              key={activeProject.slug}
              className="mc-spotlight-card"
              aria-live="polite"
            >
              <div className="mc-spotlight-meta">
                <span className="mc-spotlight-tag">
                  {activeProject.num} · {activeProject.tag}
                </span>
                <span className="mc-spotlight-category">
                  {activeProject.category}
                </span>
              </div>

              <Link
                to={activeProject.link}
                className="mc-spotlight-media-link"
                onClick={() => {
                  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                }}
              >
                {activeProject.animatedPreview ? (
                  <div
                    className="mc-spotlight-media mc-spotlight-sprout"
                    aria-label={activeProject.title}
                  >
                    <SproutSuiteHero compact />
                  </div>
                ) : (
                  <div className="mc-spotlight-media">
                    <img
                      src={activeProject.image}
                      alt={activeProject.title}
                      className="mc-spotlight-img"
                    />
                  </div>
                )}
              </Link>

              <div className="mc-spotlight-footer">
                <p className="mc-spotlight-subtitle">
                  {activeProject.subtitle}
                </p>
                <div className="mc-spotlight-bottom-row">
                  <Link
                    to={activeProject.link}
                    className="mc-spotlight-btn"
                    onClick={() => {
                      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                    }}
                  >
                    Explore {activeProject.title} →
                  </Link>
                  <span className="mc-spotlight-counter">
                    {activeProject.num} / 0{PORTFOLIO_PROJECTS.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Slider Controls & Progress */}
        <div className="mc-hero-footer">
          <div className="mc-slider-dots" aria-label="Slide selector">
            {PORTFOLIO_PROJECTS.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                className={`mc-slider-pill ${
                  index === activeIndex ? "is-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Show ${project.title}`}
              />
            ))}
          </div>

          <div className="mc-slider-arrows">
            <button
              type="button"
              className="mc-arrow-btn"
              onClick={prevSlide}
              aria-label="Previous project"
            >
              ← PREV
            </button>
            <span className="mc-arrow-divider" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              className="mc-arrow-btn"
              onClick={nextSlide}
              aria-label="Next project"
            >
              NEXT →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
