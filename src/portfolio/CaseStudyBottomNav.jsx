import React, { useRef, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { PORTFOLIO_PROJECTS } from "./projectsData.js";
import { SproutSuiteHero } from "./SproutSuiteHero.jsx";

export const CaseStudyBottomNav = ({ currentSlug }) => {
  const navigate = useNavigate();
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const curIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === currentSlug);
  const orderedOthers =
    curIdx >= 0
      ? [
          ...PORTFOLIO_PROJECTS.slice(curIdx + 1),
          ...PORTFOLIO_PROJECTS.slice(0, curIdx),
        ]
      : PORTFOLIO_PROJECTS;

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    el.scrollTo({ left: 0, behavior: "instant" });
    syncScrollState();
    el.addEventListener("scroll", syncScrollState, { passive: true });
    window.addEventListener("resize", syncScrollState);
    return () => {
      el.removeEventListener("scroll", syncScrollState);
      window.removeEventListener("resize", syncScrollState);
    };
  }, [currentSlug, syncScrollState]);

  const slideBy = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".mc-slider-card");
    const step = card ? card.getBoundingClientRect().width + 20 : 360;
    if (direction > 0 && !canNext) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (direction < 0 && !canPrev) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      return;
    }
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const handleOpenProject = (link) => {
    navigate(link);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <section className="mc-bottom-nav-wrap" aria-label="More case studies">
      <div className="mc-bottom-nav-head">
        <div>
          <span className="mc-section-eyebrow">Continue Exploring</span>
          <h3 className="mc-bottom-nav-title">More Case Studies</h3>
        </div>
        <div className="mc-bottom-nav-controls">
          <div className="mc-slider-arrows">
            <button
              type="button"
              className={`mc-slider-arrow ${!canPrev ? "is-edge" : ""}`}
              onClick={() => slideBy(-1)}
              aria-label="Previous case studies"
            >
              ←
            </button>
            <button
              type="button"
              className={`mc-slider-arrow ${!canNext ? "is-edge" : ""}`}
              onClick={() => slideBy(1)}
              aria-label="Next case studies"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div className="mc-slider-track" ref={trackRef}>
        {orderedOthers.map((proj, idx) => (
          <div
            key={proj.slug}
            role="button"
            tabIndex={0}
            className={`mc-slider-card ${idx === 0 ? "is-up-next" : ""}`}
            onClick={() => handleOpenProject(proj.link)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleOpenProject(proj.link);
              }
            }}
          >
            <div
              className={`mc-slider-thumb ${
                proj.animatedPreview ? "is-sprout-live" : ""
              }`}
            >
              {proj.animatedPreview ? (
                <div className="mc-slider-sprout-wrap" aria-hidden="true">
                  <SproutSuiteHero compact />
                </div>
              ) : (
                <img
                  src={proj.heroPreview || proj.image}
                  alt={proj.title}
                  loading="lazy"
                />
              )}
              <span className="mc-slider-badge">
                {idx === 0 ? `UP NEXT · ${proj.num}` : `${proj.num} · ${proj.category}`}
              </span>
            </div>
            <div className="mc-slider-body">
              <h4 className="mc-slider-card-title">{proj.title}</h4>
              <p className="mc-slider-card-sub">{proj.subtitle}</p>
              <span className="mc-slider-card-cta">Explore Case Study →</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mc-bottom-nav-foot">
        <button
          type="button"
          className="mc-bottom-all-work"
          onClick={() => {
            navigate("/");
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
          }}
        >
          ← Back to All Work
        </button>
        <button
          type="button"
          className="mc-bottom-top-link"
          onClick={handleBackToTop}
        >
          Back to Top ↑
        </button>
      </div>
    </section>
  );
};
