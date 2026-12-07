import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CryptoAlertHero } from "./CryptoAlertHero.jsx";
import { PORTFOLIO_PROJECTS } from "./projectsData";

export const PortfolioExperiences = () => {
  const [visibleCards, setVisibleCards] = useState([0, 1]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index, 10);
            setVisibleCards((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.08 }
    );

    const items = sectionRef.current?.querySelectorAll(".mc-exp-card");
    items?.forEach((item) => observer.observe(item));

    return () => {
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <section id="experiences" className="mc-experiences" ref={sectionRef}>
      <div className="mc-container">
        <div className="mc-section-header-row">
          <div>
            <span className="mc-section-eyebrow">
              Selected Work · 01 — 0{PORTFOLIO_PROJECTS.length}
            </span>
            <h2 className="mc-section-heading">My Experiences</h2>
          </div>
          <p className="mc-section-meta-note">
            6 product &amp; UX case studies
          </p>
        </div>

        <div className="mc-exp-grid">
          {PORTFOLIO_PROJECTS.map((experience, index) => (
            <article
              key={experience.slug}
              className={`mc-exp-card ${
                visibleCards.includes(index) ? "visible" : ""
              }`}
              data-index={index}
            >
              <Link
                to={experience.link}
                className="mc-exp-media-link"
                onClick={() => {
                  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                }}
              >
                {experience.animatedPreview ? (
                  <div
                    className="experience-sprout-preview mc-exp-sprout"
                    aria-hidden="true"
                  >
                    {visibleCards.includes(index) && <CryptoAlertHero />}
                  </div>
                ) : (
                  <div className="mc-exp-img-wrap">
                    <img
                      src={experience.image}
                      alt={experience.title}
                      className="mc-exp-img"
                      loading="lazy"
                    />
                  </div>
                )}
              </Link>

              <div className="mc-exp-body">
                <div className="mc-exp-top-meta">
                  <span className="mc-exp-num">
                    {experience.num} · {experience.tag}
                  </span>
                  <span className="mc-exp-category">{experience.category}</span>
                </div>

                <Link
                  to={experience.link}
                  className="mc-exp-title"
                  onClick={() => {
                    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                  }}
                >
                  {experience.title}
                </Link>

                <p className="mc-exp-subtitle">{experience.subtitle}</p>

                <Link
                  to={experience.link}
                  className="mc-exp-read-more"
                  onClick={() => {
                    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                  }}
                >
                  Read Case Study <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
