import React, { useRef, useState } from "react";

export const ELIJAH_STEPS = [
  { image: "/images/projects/audiyo/flow1.png", description: "Elijah taps on the Audiyo! listener notification." },
  { image: "/images/projects/audiyo/flow2.png", description: "After seeing who's listening to his Audiyos, he jumps to his profile." },
  { image: "/images/projects/audiyo/flow3.png", description: "After checking his updated followers, he opens his saved Audiyos." },
  { image: "/images/projects/audiyo/flow4.png", description: "He taps play on his top saved Audiyo! to share with his friend." },
  { image: "/images/projects/audiyo/flow5.png", description: "His group of friends listen in and feel inspired to record their own." },
  { image: "/images/projects/audiyo/flow6.png", description: "He asks his friend with the guitar to play and presses Record." },
  { image: "/images/projects/audiyo/flow7.png", description: "Elijah taps Done as soon as the live take wraps up." },
  { image: "/images/projects/audiyo/flow8.png", description: "He taps to add a visual cover photo for the track." },
  { image: "/images/projects/audiyo/flow9.png", description: "He chooses to snap a fresh photo right on campus." },
  { image: "/images/projects/audiyo/flow10.png", description: "The camera interface opens immediately in-app." },
  { image: "/images/projects/audiyo/flow11.png", description: "He crops the cover photo cleanly to fit the waveform frame." },
  { image: "/images/projects/audiyo/flow12.png", description: "He gives the new Audiyo! a quick title." },
  { image: "/images/projects/audiyo/flow13.png", description: "After tapping Done, the new Audiyo! appears live on his Home feed." },
];

export const AudiyoElijahStoryboard = ({ onZoom }) => {
  const trackRef = useRef(null);

  const slideBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".aud-story-card");
    const step = card ? (card.getBoundingClientRect().width + 16) * 2 : 520;
    if (dir > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (dir < 0 && el.scrollLeft <= 10) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      return;
    }
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="project-section mc-audiyo-section">
      <div className="section-content">
        <div className="mc-ia-header-row">
          <div>
            <span className="mc-section-eyebrow">
              13-Step Screen Storyboard · Swipe or Click to Zoom
            </span>
            <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
              Elijah&apos;s User Flow
            </h2>
            <p className="mc-suite-lead" style={{ margin: 0 }}>
              Follow Elijah screen-by-screen from tapping a listener notification
              to recording a spontaneous campus track and publishing it to his
              Home feed.
            </p>
          </div>
          <div className="mc-slider-arrows">
            <button
              type="button"
              className="mc-slider-arrow"
              onClick={() => slideBy(-1)}
              aria-label="Previous storyboard steps"
            >
              ←
            </button>
            <button
              type="button"
              className="mc-slider-arrow"
              onClick={() => slideBy(1)}
              aria-label="Next storyboard steps"
            >
              →
            </button>
          </div>
        </div>

        <div className="aud-story-track" ref={trackRef}>
          {ELIJAH_STEPS.map((step, idx) => (
            <article key={idx} className="aud-story-card">
              <div className="aud-story-head">
                <span>STEP {String(idx + 1).padStart(2, "0")} / 13</span>
                {onZoom && (
                  <button
                    type="button"
                    className="aud-mini-zoom"
                    onClick={() =>
                      onZoom({
                        src: step.image,
                        caption: `Elijah's Flow · Step ${idx + 1} — ${step.description}`,
                      })
                    }
                    aria-label={`Zoom step ${idx + 1}`}
                  >
                    ⤢
                  </button>
                )}
              </div>
              <div
                className="aud-story-img-wrap"
                onClick={() =>
                  onZoom &&
                  onZoom({
                    src: step.image,
                    caption: `Elijah's Flow · Step ${idx + 1} — ${step.description}`,
                  })
                }
              >
                <img src={step.image} alt={`Step ${idx + 1}`} loading="lazy" />
              </div>
              <p className="aud-story-desc">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

const WIREFRAME_TABS = [
  {
    id: "activity",
    tabLabel: "01 · Activity",
    title: "Activity Screen",
    subtitle: "Refining iconography, navigation clarity, and brand palette based on live user testing.",
    iterations: [
      {
        stage: "V1 · Early Concept",
        image: "/images/projects/audiyo/activity1.png",
        points: [
          "Placed Favorites in an easily accessible top spot (initial stakeholder experiment used a flame icon).",
          "Adopted Instagram's familiar feed rhythm while testing icon-only sub-navigation.",
        ],
      },
      {
        stage: "V2 · Usability Feedback",
        image: "/images/projects/audiyo/activity2.png",
        points: [
          "Swapped the flame for a recognizable Favorites icon after users couldn't identify it.",
          "Replaced ambiguous icons with clear labels; tested a bright green & brown palette for contrast.",
        ],
      },
      {
        stage: "Final · Shipped Prototype",
        image: "/images/projects/audiyo/activity3.png",
        points: [
          "Moved to a signature purple-to-blue gradient bar after testers rejected the bright green header.",
          "Kept green as a subtle accent, enlarged the central Create trigger, and integrated the Audiyo mark.",
        ],
      },
    ],
  },
  {
    id: "profile",
    tabLabel: "02 · Profile",
    title: "Profile Screen",
    subtitle: "Balancing landscape waveforms, CoLab discovery, and scannable listening stats.",
    iterations: [
      {
        stage: "V1 · Waveform Framing",
        image: "/images/projects/audiyo/profile1.png",
        points: [
          "Chose a landscape media ratio to give horizontal audio waveforms breathing room left-to-right.",
        ],
      },
      {
        stage: "V2 · CoLab & Density",
        image: "/images/projects/audiyo/profile2.png",
        points: [
          "Moved CoLab directly into Profile since CoLab invites arrive via the user's Inbox.",
          "Simplified stat icons and removed double dividers between Audiyos to surface more tracks.",
        ],
      },
      {
        stage: "Final · Personal Touch",
        image: "/images/projects/audiyo/profile3.png",
        points: [
          "Renamed the tab to 'Me' for a warmer, more personal voice.",
          "Refined the CoLab icon and surfaced an inline Inbox notification indicator.",
        ],
      },
    ],
  },
  {
    id: "favorites",
    tabLabel: "03 · Favorites",
    title: "Favorites Screen",
    subtitle: "Instant playback for saved clips without digging through generic like lists.",
    iterations: [
      {
        stage: "V1 · Header Access",
        image: "/images/projects/audiyo/favorites1.png",
        points: [
          "Interviewees wanted fast access to saved clips, so Favorites was anchored in the top-right header.",
        ],
      },
      {
        stage: "V2 · Quick Follow",
        image: "/images/projects/audiyo/favorites2.png",
        points: [
          "Added one-tap 'Listen / Follow' controls directly on saved creator rows per stakeholder feedback.",
        ],
      },
      {
        stage: "Final · Visual Contrast",
        image: "/images/projects/audiyo/favorites3.png",
        points: [
          "Dialed secondary stats into muted gray so track titles and play triggers stay effortless to scan.",
        ],
      },
    ],
  },
  {
    id: "record",
    tabLabel: "04 · Record",
    title: "Record Audiyo Screen",
    subtitle: "Evolving from multi-tap transport buttons to intuitive press-and-hold segment recording.",
    iterations: [
      {
        stage: "V1 · Tap-to-Toggle",
        image: "/images/projects/audiyo/record1.png",
        points: [
          "Started with a Record → Stop → Play morphing button plus device audio import.",
          "Stakeholder requested multi-segment recording, making repeated tap-toggling clunky.",
        ],
      },
      {
        stage: "V2 · Hold-to-Record",
        image: "/images/projects/audiyo/record2.png",
        points: [
          "User testing confirmed people expect hold-to-record for multi-segment capture: press to record, release to pause, press again to append.",
        ],
      },
      {
        stage: "Final · Guided First-Time UX",
        image: "/images/projects/audiyo/record3.png",
        points: [
          "Layered lightweight, dismissible onboarding hints to teach hold-to-record without cluttering the canvas.",
        ],
      },
    ],
  },
  {
    id: "podcast",
    tabLabel: "05 · Podcasts",
    title: "Add Podcast Downloads",
    subtitle: "Expanding Audiyo beyond personal voice notes into shareable podcast highlights.",
    iterations: [
      {
        stage: "V1 · Import Entry",
        image: "/images/projects/audiyo/podcast1.png",
        points: [
          "Introduced podcast clip selection directly inside the creation workflow so users could remix familiar voices.",
        ],
      },
      {
        stage: "Final · Shareable Clips",
        image: "/images/projects/audiyo/podcast2.png",
        points: [
          "Midway through the sprint, testers enthusiastically validated sharing influential podcast snippets — expanding Audiyo's everyday content loop.",
        ],
      },
    ],
  },
  {
    id: "created",
    tabLabel: "06 · Created",
    title: "Audiyo Created Screen",
    subtitle: "Giving recorded audio a living, organic visual identity after capture.",
    iterations: [
      {
        stage: "V1 · Vibrant Wave",
        image: "/images/projects/audiyo/created1.png",
        points: [
          "Explored bold, colorful waveforms paired with immediate Re-record and Sound Filter controls.",
        ],
      },
      {
        stage: "V2 · Organic Motion & Circles",
        image: "/images/projects/audiyo/created2.png",
        points: [
          "Shifted to a looser, organic waveform that feels alive during playback.",
          "Moved actions into circular icon controls to echo the central Record trigger.",
        ],
      },
      {
        stage: "Final · Foreground Focus",
        image: "/images/projects/audiyo/created3.png",
        points: [
          "Dialed back the cover photo backdrop so the live waveform and primary actions stay unmistakably legible.",
        ],
      },
    ],
  },
  {
    id: "sharing",
    tabLabel: "07 · Sharing Flow",
    title: "Sharing Flow · Before vs. After",
    subtitle: "Replacing multi-screen category pickers with single-screen hashtags and a post-publish share overlay.",
    type: "sharing",
    initialFlow: [
      "/images/projects/audiyo/sharing-initial1.png",
      "/images/projects/audiyo/sharing-initial2.png",
      "/images/projects/audiyo/sharing-initial3.png",
      "/images/projects/audiyo/sharing-initial4.png",
    ],
    initialDescription:
      "The initial flow forced users into pre-selected categories and pushed Tag People and Add Location onto separate screens before bouncing back to Share To.",
    finalFlow: [
      "/images/projects/audiyo/sharing-final1.png",
      "/images/projects/audiyo/sharing-final2.png",
      "/images/projects/audiyo/sharing-final3.png",
      "/images/projects/audiyo/sharing-final4.png",
    ],
    finalDescription:
      "Testers preferred flexible hashtags over rigid channels. The redesigned flow lets users tag people, add location, and post on one screen — triggering external social sharing as a clean overlay afterward.",
  },
];

export const AudiyoWireframeShowcase = ({ onZoom }) => {
  const [activeId, setActiveId] = useState(WIREFRAME_TABS[0].id);
  const current =
    WIREFRAME_TABS.find((t) => t.id === activeId) || WIREFRAME_TABS[0];

  return (
    <div className="project-section mc-audiyo-section">
      <div className="section-content">
        <span className="mc-section-eyebrow">
          iOS Prototype Evolution · 7 Key Screens (Click Any Screen to Zoom)
        </span>
        <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
          Wireframes &amp; Design Iterations
        </h2>
        <p className="mc-suite-lead" style={{ marginBottom: "1.4rem" }}>
          Step through how usability testing shaped every core iOS screen — from
          icon clarity and hold-to-record ergonomics to streamlined single-screen
          sharing.
        </p>

        <div className="mc-rs-flow-tabs" role="tablist" aria-label="Audiyo wireframe screens">
          {WIREFRAME_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={tab.id === current.id}
              className={`mc-rs-flow-tab ${tab.id === current.id ? "is-active" : ""}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.tabLabel}
            </button>
          ))}
        </div>

        <div className="aud-wf-stage">
          <div className="aud-wf-stage-head">
            <h3>{current.title}</h3>
            <p>{current.subtitle}</p>
          </div>

          {current.type === "sharing" ? (
            <div className="aud-sharing-compare">
              <div className="aud-sharing-block">
                <div className="aud-sharing-label">BEFORE · INITIAL MULTI-SCREEN FLOW</div>
                <p>{current.initialDescription}</p>
                <div className="aud-sharing-strip">
                  {current.initialFlow.map((src, i) => (
                    <div
                      key={i}
                      className="aud-wf-phone-wrap"
                      onClick={() =>
                        onZoom &&
                        onZoom({ src, caption: `Sharing Flow (Initial) · Screen ${i + 1}` })
                      }
                    >
                      <img src={src} alt={`Initial sharing screen ${i + 1}`} loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="aud-sharing-block is-final">
                <div className="aud-sharing-label is-coral">
                  AFTER · STREAMLINED SINGLE-SCREEN + OVERLAY
                </div>
                <p>{current.finalDescription}</p>
                <div className="aud-sharing-strip">
                  {current.finalFlow.map((src, i) => (
                    <div
                      key={i}
                      className="aud-wf-phone-wrap"
                      onClick={() =>
                        onZoom &&
                        onZoom({ src, caption: `Sharing Flow (Final) · Screen ${i + 1}` })
                      }
                    >
                      <img src={src} alt={`Final sharing screen ${i + 1}`} loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div
              className={`aud-wf-iter-grid ${
                current.iterations.length === 2 ? "is-two-col" : ""
              }`}
            >
              {current.iterations.map((iter, idx) => (
                <article key={idx} className="aud-wf-iter-card">
                  <div className="aud-wf-iter-head">
                    <span
                      className={`aud-wf-stage-pill ${
                        idx === current.iterations.length - 1 ? "is-final" : ""
                      }`}
                    >
                      {iter.stage}
                    </span>
                    {onZoom && (
                      <button
                        type="button"
                        className="aud-mini-zoom"
                        onClick={() =>
                          onZoom({
                            src: iter.image,
                            caption: `${current.title} — ${iter.stage}`,
                          })
                        }
                        aria-label={`Zoom ${current.title} ${iter.stage}`}
                      >
                        ⤢
                      </button>
                    )}
                  </div>
                  <div
                    className="aud-wf-phone-wrap"
                    onClick={() =>
                      onZoom &&
                      onZoom({
                        src: iter.image,
                        caption: `${current.title} — ${iter.stage}`,
                      })
                    }
                  >
                    <img
                      src={iter.image}
                      alt={`${current.title} ${iter.stage}`}
                      loading="lazy"
                    />
                  </div>
                  <ul className="aud-wf-points">
                    {iter.points.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
