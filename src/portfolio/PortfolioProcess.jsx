import React, { useRef, useState } from "react";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Understanding Business Goals",
    description:
      "Identifying business goals and usability goals allows the development of the UX vision and strategy.",
    icon: "/images/scraped/process-target.png",
  },
  {
    number: "02",
    title: "User Research & Personas",
    description:
      "Understanding who you're designing for, motivations, and objectives.",
    icon: "/images/scraped/process-user-icon.png",
  },
  {
    number: "03",
    title: "Prototyping in Sketch, Figma & InVision",
    description:
      "I test animations, interactions or complex user flows using low or high fidelity wireframes in Sketch, Figma or Invision.",
    icon: "/images/scraped/process-prototype.png",
  },
  {
    number: "04",
    title: "Usability Optimization & Testing",
    description:
      "Moderated user testing is crucial in validation of interactions and screen flows.",
    icon: "/images/scraped/process-usability.png",
  },
  {
    number: "05",
    title: "UX / UI Design",
    description:
      "As a UX / UI designer, I align the needs of your users with the strategic goals of your company.",
    icon: "/images/scraped/process-ux-ui.png",
  },
];

export const PortfolioProcess = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndY = useRef(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % PROCESS_STEPS.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length
    );
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchEndX.current = 0;
    touchEndY.current = 0;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;

    const distanceX = touchStartX.current - touchEndX.current;
    const distanceY = touchStartY.current - touchEndY.current;

    if (Math.abs(distanceX) > 50 && Math.abs(distanceX) > Math.abs(distanceY)) {
      if (distanceX > 0) nextSlide();
      else prevSlide();
    }

    touchStartX.current = 0;
    touchEndX.current = 0;
    touchStartY.current = 0;
    touchEndY.current = 0;
  };

  const activeStep = PROCESS_STEPS[currentSlide];

  return (
    <section id="process" className="mc-process">
      <div className="mc-container">
        <div className="mc-section-header-row">
          <div>
            <span className="mc-section-eyebrow">Methodology · 01 — 05</span>
            <h2 className="mc-section-heading">My Process</h2>
          </div>
          <div className="mc-process-nav-arrows">
            <button
              type="button"
              className="mc-circle-arrow"
              onClick={prevSlide}
              aria-label="Previous process step"
            >
              ←
            </button>
            <button
              type="button"
              className="mc-circle-arrow"
              onClick={nextSlide}
              aria-label="Next process step"
            >
              →
            </button>
          </div>
        </div>

        {/* 5-Step Scannable Rail */}
        <div
          className="mc-process-rail"
          role="tablist"
          aria-label="Design process steps"
        >
          {PROCESS_STEPS.map((step, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`mc-process-tab ${isActive ? "is-active" : ""}`}
                onClick={() => setCurrentSlide(index)}
              >
                <span className="mc-process-tab-num">{step.number}</span>
                <span className="mc-process-tab-title">{step.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Card */}
        <div
          className="mc-process-spotlight"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div key={activeStep.number} className="mc-process-spotlight-inner">
            <div className="mc-process-icon-box">
              <img
                src={activeStep.icon}
                alt={activeStep.title}
                className="mc-process-icon"
              />
            </div>
            <div className="mc-process-spotlight-copy">
              <span className="mc-process-step-badge">
                Step {activeStep.number} of 0{PROCESS_STEPS.length}
              </span>
              <h3 className="mc-process-spotlight-title">{activeStep.title}</h3>
              <p className="mc-process-spotlight-desc">
                {activeStep.description}
              </p>
            </div>
          </div>

          <div className="mc-process-dots">
            {PROCESS_STEPS.map((step, index) => (
              <button
                key={step.number}
                type="button"
                className={`mc-slider-pill ${
                  index === currentSlide ? "is-active" : ""
                }`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
