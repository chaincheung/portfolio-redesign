import React, { useEffect, useRef, useState } from "react";

export const PortfolioBestDesign = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <section
      id="best-design"
      className={`mc-best-design ${isVisible ? "visible" : ""}`}
      ref={sectionRef}
    >
      <div className="mc-container">
        <div className="mc-best-design-card">
          <div className="mc-best-design-copy">
            <span className="mc-section-eyebrow">Personal Note</span>
            <h2 className="mc-section-heading">My Best Design.</h2>
            <div className="mc-coral-rule" aria-hidden="true"></div>
          </div>
          <div className="mc-best-design-frame">
            <img
              src="/images/backgrounds/best-design.jpg"
              alt="My Best Design"
              className="mc-best-design-img"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
