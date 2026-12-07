import React, { useState } from "react";

export const AudiyoElijahSpotlight = ({ onZoom }) => {
  return (
    <div className="project-section mc-audiyo-section">
      <div className="section-content">
        <span className="mc-section-eyebrow">
          Primary Persona &amp; Narrative Journey
        </span>
        <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
          Meet Elijah · Campus-to-Feed User Journey
        </h2>
        <p className="mc-suite-lead" style={{ marginBottom: "1.5rem" }}>
          Synthesized user interviews into our primary persona — a 19-year-old
          college student and musician who relies on social channels to cure
          boredom, showcase creativity, and spark live conversations with friends.
        </p>

        <div className="aud-elijah-grid">
          <div className="aud-elijah-card">
            <div className="aud-elijah-img-bar">
              <span>PRIMARY PERSONA · ELIJAH (19 · FAIRFAX, VA)</span>
              {onZoom && (
                <button
                  type="button"
                  className="mc-wf-zoom-btn"
                  onClick={() =>
                    onZoom({
                      src: "/images/projects/audiyo/elijah-persona.png",
                      caption: "Primary Persona — Elijah (Bored Creative)",
                    })
                  }
                >
                  Zoom ⤢
                </button>
              )}
            </div>
            <div
              className="aud-elijah-img-wrap"
              onClick={() =>
                onZoom &&
                onZoom({
                  src: "/images/projects/audiyo/elijah-persona.png",
                  caption: "Primary Persona — Elijah (Bored Creative)",
                })
              }
            >
              <img
                src="/images/projects/audiyo/elijah-persona.png"
                alt="Primary Persona - Elijah"
                loading="lazy"
              />
            </div>
          </div>

          <div className="aud-journey-panel">
            <span className="aud-journey-kicker">SPRING AFTERNOON SCENARIO</span>
            <h3>Elijah&apos;s User Journey</h3>
            <p>
              It&apos;s a sunny spring afternoon and Elijah is sitting on campus
              grounds with friends in a circle while one of them strums a guitar.
              Elijah gets a notification that two people are listening to his
              Audiyo, taps in to see who tuned in, and plays a saved Audiyo for
              the girl he likes — easier to pull up than digging through a list
              of likes.
            </p>
            <p>
              She laughs, the whole circle gets inspired, and Elijah asks his
              friend to play a riff while he records himself singing, snaps a
              quick photo, and posts the finished Audiyo straight to his Home
              feed.
            </p>
            <div className="aud-journey-beats">
              <div>
                <span>01 · Trigger</span>
                <strong>Listener notification sparks re-engagement</strong>
              </div>
              <div>
                <span>02 · Recall</span>
                <strong>Saved Audiyos beat digging through likes</strong>
              </div>
              <div>
                <span>03 · Create</span>
                <strong>Spontaneous live guitar + voice capture</strong>
              </div>
              <div>
                <span>04 · Share</span>
                <strong>Snap cover photo &amp; publish in seconds</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const COMP_ELEMENTS = [
  {
    dimension: "Headline",
    soundbyte: "Play, Create, & Share Short Audio Clips",
    twitter: "In-the-moment updates & real-time stories from every angle",
    instagram: "Capture and Share the World's Moments",
    snapchat: "Ephemeral camera-first messaging & stories",
  },
  {
    dimension: "Core Audience",
    soundbyte: "Younger users · 35% aged 18–29",
    twitter: "Younger users · 35% aged 18–29",
    instagram: "53% of users aged 18–29",
    snapchat: "45% of users aged 18–24",
  },
  {
    dimension: "Core Features",
    soundbyte: "Short audio clips, social share, category explore, contact import",
    twitter: "140-char posts, real-time feed, search, private/public circles",
    instagram: "Photo/video filters, follow graph, public explore, cross-posting",
    snapchat: "10s video notes, voice notes, stickers, Chat 2.0 multi-media",
  },
  {
    dimension: "Landing Screen",
    soundbyte: "Feed of recordings",
    twitter: "Following timeline",
    instagram: "Following photo feed",
    snapchat: "Live camera",
  },
  {
    dimension: "Top / Footer Nav",
    soundbyte: "Home · Explore · Record · Alert · Profile",
    twitter: "Timelines · Notifications · Messages · Profile",
    instagram: "Home · Search · Camera · Likes · Profile",
    snapchat: "Alerts · Capture · Menu",
  },
];

const LAYOUT_MODES = {
  home: {
    label: "01 · Home Feed",
    insight:
      "Soundbyte, Twitter, and Instagram anchor users in a full-width content stream sandwiched between slim top/bottom bars — the mental model we adopted for Audiyo.",
    apps: [
      { name: "Soundbyte", blocks: ["hdr", "main-lg", "main-sm", "ftr"] },
      { name: "Twitter", blocks: ["hdr", "main-md", "main-md", "ftr"] },
      { name: "Instagram", blocks: ["hdr", "main-xl", "ftr"] },
      { name: "Snapchat", blocks: ["hdr", "rows-list"] },
    ],
  },
  create: {
    label: "02 · Create Flow",
    insight:
      "Soundbyte and Snapchat place a bold circular capture button in thumb reach at the bottom center — directly informing our thumb-friendly Record button placement.",
    apps: [
      { name: "Soundbyte", blocks: ["hdr", "spacer", "rec-dot", "ftr"] },
      { name: "Twitter", blocks: ["hdr", "main-lg", "sec-md"] },
      { name: "Instagram", blocks: ["hdr", "main-lg", "sec-md", "ftr"] },
      { name: "Snapchat", blocks: ["cam-dots", "spacer", "rec-dot"] },
    ],
  },
  profile: {
    label: "03 · Profile Screen",
    insight:
      "Top header identity band paired with a scrollable feed or secondary stats grid keeps profile scanning effortless across Soundbyte, Twitter, and Instagram.",
    apps: [
      { name: "Soundbyte", blocks: ["hdr", "main-md", "spacer", "ftr"] },
      { name: "Twitter", blocks: ["hdr", "main-sm", "sec-lg", "ftr"] },
      { name: "Instagram", blocks: ["hdr", "main-sm", "sec-lg", "ftr"] },
      { name: "Snapchat", blocks: ["snap-card"] },
    ],
  },
};

export const AudiyoCompMatrices = ({ onZoom }) => {
  const [layoutTab, setLayoutTab] = useState("home");
  const activeLayout = LAYOUT_MODES[layoutTab];

  return (
    <div className="project-section mc-audiyo-section">
      <div className="section-content">
        <div className="mc-ia-header-row">
          <div>
            <span className="mc-section-eyebrow">
              Competitive Benchmarking · Elements &amp; Layout Architecture
            </span>
            <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
              Element &amp; Layout Analysis
            </h2>
            <p className="mc-suite-lead" style={{ margin: 0 }}>
              Dissected four social models to identify must-have mechanics: a
              familiar Home feed, frictionless friend discovery, thumb-zone
              recording, and effortless Explore playback.
            </p>
          </div>
          {onZoom && (
            <button
              type="button"
              className="mc-vwo-zoom-btn"
              onClick={() =>
                onZoom({
                  src: "/images/projects/audiyo/competitive-layout-analysis.png",
                  caption: "Original Competitive Layout Schematic",
                })
              }
            >
              Inspect Original Schematic ⤢
            </button>
          )}
        </div>

        {/* Crisp Dark Element Comparison Table */}
        <div className="aud-table-wrap">
          <table className="aud-comp-table">
            <thead>
              <tr>
                <th>Dimension</th>
                <th>Soundbyte</th>
                <th>Twitter</th>
                <th>Instagram</th>
                <th>Snapchat</th>
              </tr>
            </thead>
            <tbody>
              {COMP_ELEMENTS.map((row) => (
                <tr key={row.dimension}>
                  <td className="aud-dim-cell">{row.dimension}</td>
                  <td>{row.soundbyte}</td>
                  <td>{row.twitter}</td>
                  <td>{row.instagram}</td>
                  <td>{row.snapchat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Compact 3-Tab Layout Comparison */}
        <div className="aud-layout-block">
          <div className="aud-layout-head">
            <div>
              <h3>Layout Wireframe Comparison</h3>
              <p>{activeLayout.insight}</p>
            </div>
            <div className="mc-rs-flow-tabs" style={{ marginBottom: 0 }}>
              {Object.entries(LAYOUT_MODES).map(([key, mode]) => (
                <button
                  key={key}
                  type="button"
                  className={`mc-rs-flow-tab ${layoutTab === key ? "is-active" : ""}`}
                  onClick={() => setLayoutTab(key)}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="aud-layout-grid">
            {activeLayout.apps.map((app) => (
              <div key={app.name} className="aud-phone-schematic">
                <span className="aud-phone-name">{app.name}</span>
                <div className="aud-phone-frame">
                  {app.blocks.map((blk, idx) => {
                    if (blk === "rows-list") {
                      return (
                        <div key={idx} className="aud-blk-rows">
                          <span />
                          <span />
                          <span />
                          <span />
                          <span />
                        </div>
                      );
                    }
                    if (blk === "rec-dot") {
                      return (
                        <div key={idx} className="aud-blk-rec">
                          <span />
                        </div>
                      );
                    }
                    if (blk === "cam-dots") {
                      return (
                        <div key={idx} className="aud-blk-cam">
                          <i />
                          <i />
                          <i />
                        </div>
                      );
                    }
                    if (blk === "snap-card") {
                      return (
                        <div key={idx} className="aud-blk-snap">
                          <span className="is-main" />
                          <span className="is-sec" />
                        </div>
                      );
                    }
                    return <div key={idx} className={`aud-blk aud-blk-${blk}`} />;
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="aud-layout-legend">
            <span>
              <i className="is-main" /> Main Content
            </span>
            <span>
              <i className="is-sec" /> Secondary Content
            </span>
            <span>
              <i className="is-chrome" /> Header / Footer Nav
            </span>
            <span>
              <i className="is-rec" /> Primary Capture Trigger
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const SURVEY_CARDS = [
  {
    title: "Respondent Age",
    subtitle: "n = 45 · 0 skipped",
    bars: [
      { label: "18–24 (Sweet Spot)", pct: 40, val: "40.0%", color: "#FF4D3D" },
      { label: "35–44", pct: 33.3, val: "33.3%", color: "#818CF8" },
      { label: "25–34", pct: 26.7, val: "26.7%", color: "#2DD4BF" },
      { label: "45+", pct: 0, val: "0%", color: "#64748B" },
    ],
  },
  {
    title: "Social Apps Used",
    subtitle: "Multi-select · n = 45",
    bars: [
      { label: "Instagram", pct: 73, val: "73%", color: "#2DD4BF" },
      { label: "Snapchat", pct: 56, val: "56%", color: "#F59E0B" },
      { label: "Twitter", pct: 40, val: "40%", color: "#60A5FA" },
      { label: "None of the above", pct: 7, val: "7%", color: "#64748B" },
    ],
  },
  {
    title: "Daily Time Spent",
    subtitle: "Typical day · n = 45",
    bars: [
      { label: "30 mins or less", pct: 29, val: "29%", color: "#94A3B8" },
      { label: "30–60 mins", pct: 29, val: "29%", color: "#2DD4BF" },
      { label: "2 hours or more", pct: 20, val: "20%", color: "#FF4D3D" },
      { label: "1–1.5 hours", pct: 18, val: "18%", color: "#F59E0B" },
      { label: "1.5–2 hours", pct: 4, val: "4%", color: "#818CF8" },
    ],
  },
];

const COHORT_ROWS = [
  {
    usage: "≤ 30 min / day",
    cells: [
      { count: 2, note: "Twitter, IG, Snap" },
      { count: 0, note: "—" },
      { count: 3, note: "Instagram" },
    ],
  },
  {
    usage: "30–60 min / day",
    cells: [
      { count: 1, note: "Twitter, IG, Snap" },
      { count: 3, note: "IG, Snap, Twitter" },
      { count: 3, note: "Twitter, IG, Snap" },
    ],
  },
  {
    usage: "60+ min / day",
    cells: [
      { count: 8, note: "33% of pool · Heavy IG & Snap", sweet: true },
      { count: 4, note: "Twitter, IG, Snap" },
      { count: 0, note: "—" },
    ],
  },
];

export const AudiyoUserAcquisition = () => {
  return (
    <div className="project-section mc-audiyo-section">
      <div className="section-content">
        <span className="mc-section-eyebrow">
          Survey &amp; Screener Cohort · Anonymized Results (n = 45)
        </span>
        <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
          User Acquisition &amp; Target Cohort
        </h2>
        <p className="mc-suite-lead" style={{ marginBottom: "1.5rem" }}>
          Recruited 45 respondents via social channels and email to pinpoint
          heavy social usage. The clear sweet spot emerged in the{" "}
          <strong>18–24 age bracket spending 60+ minutes to 2+ hours daily</strong>{" "}
          across Instagram, Snapchat, and Twitter.
        </p>

        <div className="aud-survey-grid">
          {SURVEY_CARDS.map((card) => (
            <article key={card.title} className="aud-survey-card">
              <div className="aud-survey-head">
                <h4>{card.title}</h4>
                <span>{card.subtitle}</span>
              </div>
              <div className="aud-survey-bars">
                {card.bars.map((b) => (
                  <div key={b.label} className="aud-bar-row">
                    <div className="aud-bar-meta">
                      <span>{b.label}</span>
                      <strong>{b.val}</strong>
                    </div>
                    <div className="mc-vwo-track">
                      <div
                        className="mc-vwo-fill"
                        style={{ width: `${Math.max(b.pct, 2)}%`, background: b.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Anonymized Cohort Heatmap (Replaces PII spreadsheet image) */}
        <div className="aud-heatmap-card">
          <div className="aud-heatmap-head">
            <div>
              <span className="mc-section-eyebrow" style={{ marginBottom: "0.2rem" }}>
                Screened Interview Pool · 24 Qualified Participants (Anonymized)
              </span>
              <h4>Age Bracket × Daily Social Usage Heatmap</h4>
            </div>
            <span className="aud-sweet-pill">Target Sweet Spot · 18–24 (60+ min)</span>
          </div>

          <div className="aud-heatmap-grid">
            <div className="aud-hm-corner">Daily Usage</div>
            <div className="aud-hm-colhead is-target">18–24</div>
            <div className="aud-hm-colhead">25–34</div>
            <div className="aud-hm-colhead">35–44</div>

            {COHORT_ROWS.map((row) => (
              <React.Fragment key={row.usage}>
                <div className="aud-hm-rowhead">{row.usage}</div>
                {row.cells.map((cell, idx) => (
                  <div
                    key={idx}
                    className={`aud-hm-cell ${cell.sweet ? "is-sweet" : ""} ${
                      cell.count === 0 ? "is-empty" : ""
                    }`}
                  >
                    <strong>
                      {cell.count > 0 ? `${cell.count} users` : "0"}
                    </strong>
                    <span>{cell.note}</span>
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const QUADRANT_POINTS = [
  { name: "Create Audiyo", x: 92, y: 88, tier: "mvp", anchor: "end" },
  { name: "Comment (Text/Audio)", x: 74, y: 66, tier: "mvp", anchor: "start" },
  { name: "Profile", x: 89, y: 53, tier: "mvp", anchor: "end" },
  { name: "Search", x: 92, y: 45, tier: "mvp", anchor: "end" },
  { name: "Recommendations", x: 82, y: 39, tier: "mvp", anchor: "end" },
  { name: "Share", x: 92, y: 31, tier: "mvp", anchor: "end" },
  { name: "Favorites / Saved", x: 70, y: 58, tier: "need", anchor: "end" },
  { name: "Inbox / DM", x: 52, y: 52, tier: "need", anchor: "end" },
  { name: "CoLab (3-Track)", x: 51, y: 72, tier: "need", anchor: "start" },
  { name: "Friends Listened", x: 48, y: 42, tier: "need", anchor: "end" },
  { name: "Select/Take Photo", x: 42, y: 61, tier: "need", anchor: "end" },
  { name: "Notifications", x: 31, y: 78, tier: "need", anchor: "start" },
  { name: "Sound Filters", x: 37, y: 34, tier: "nice", anchor: "start" },
  { name: "Compilations", x: 51, y: 16, tier: "nice", anchor: "start" },
];

const FEATURE_TIERS = [
  {
    tier: "MVP · Launch Core",
    score: "90–100 pts",
    tone: "mvp",
    items: [
      { name: "Create Audiyo", score: 100 },
      { name: "Profile", score: 100 },
      { name: "Comment (Text or Audio)", score: 100 },
      { name: "Share", score: 100 },
      { name: "Search", score: 90 },
      { name: "Recommendations", score: 90 },
    ],
  },
  {
    tier: "Need-to-Have · Phase 2",
    score: "60–76 pts",
    tone: "need",
    items: [
      { name: "Favorites / Saved Audiyos", score: 76 },
      { name: "CoLab (Mix up to 3 Audiyos)", score: 76 },
      { name: "List of Friends Who Listened", score: 70 },
      { name: "Notifications", score: 60 },
      { name: "Select or Take Photo", score: 60 },
      { name: "Inbox / Direct Message", score: 60 },
    ],
  },
  {
    tier: "Nice-to-Have · Later",
    score: "42–46 pts",
    tone: "nice",
    items: [
      { name: "Sound Filters", score: 46 },
      { name: "Compilations", score: 42 },
    ],
  },
];

export const AudiyoPrioritization = () => {
  return (
    <div className="project-section mc-audiyo-section">
      <div className="section-content">
        <span className="mc-section-eyebrow">
          Product Scope · Value vs. Effort Matrix
        </span>
        <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
          Feature Prioritization Matrix
        </h2>
        <p className="mc-suite-lead" style={{ marginBottom: "1.5rem" }}>
          Scored all 14 candidate features against three business drivers
          (Attract New Users, Retain Existing Users, Lower Support Cost) and
          plotted Value vs. Development Effort to lock in an investor-ready MVP.
        </p>

        <div className="aud-prio-grid">
          {/* Crisp Midnight & Coral 2x2 Quadrant SVG */}
          <div className="aud-quadrant-card">
            <div className="aud-quadrant-head">
              <span>Effort / Cost vs. User Value</span>
              <span className="aud-sweet-tag">Shaded = High-Value / Low-Effort MVP</span>
            </div>
            <svg viewBox="0 0 540 380" className="aud-quad-svg" role="img" aria-label="Feature Prioritization 2x2 Matrix">
              {/* Background */}
              <rect x="46" y="16" width="474" height="316" rx="10" fill="#080C17" stroke="rgba(247,243,232,0.16)" />
              {/* MVP Sweet Spot Quadrant (Bottom-Right) */}
              <rect x="283" y="174" width="237" height="158" fill="rgba(20, 241, 149, 0.08)" />
              {/* Center Axes */}
              <line x1="283" y1="16" x2="283" y2="332" stroke="rgba(247,243,232,0.22)" strokeDasharray="4 4" />
              <line x1="46" y1="174" x2="520" y2="174" stroke="rgba(247,243,232,0.22)" strokeDasharray="4 4" />

              {/* Quadrant Corner Labels */}
              <text x="58" y="34" fill="#9CA6C2" fontSize="10" fontFamily="JetBrains Mono, monospace">HIGH EFFORT · LOW VALUE</text>
              <text x="508" y="34" textAnchor="end" fill="#9CA6C2" fontSize="10" fontFamily="JetBrains Mono, monospace">HIGH EFFORT · HIGH VALUE</text>
              <text x="508" y="322" textAnchor="end" fill="#14F195" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">MVP SWEET SPOT</text>

              {/* Axis Labels */}
              <text x="283" y="362" textAnchor="middle" fill="#F7F3E8" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                VALUE TO USERS →
              </text>
              <text
                x="18"
                y="174"
                textAnchor="middle"
                fill="#F7F3E8"
                fontSize="11"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
                transform="rotate(-90 18 174)"
              >
                EFFORT / COST →
              </text>

              {/* Plotted Features */}
              {QUADRANT_POINTS.map((pt) => {
                const cx = 46 + (pt.x / 100) * 474;
                const cy = 16 + (pt.y / 100) * 316;
                const fill =
                  pt.tier === "mvp"
                    ? "#14F195"
                    : pt.tier === "need"
                    ? "#FF4D3D"
                    : "#F59E0B";
                const alignRight = pt.anchor === "end";
                const tx = alignRight ? cx - 9 : cx + 9;
                return (
                  <g key={pt.name}>
                    <circle cx={cx} cy={cy} r="5" fill={fill} stroke="#080C17" strokeWidth="1.5" />
                    <text
                      x={tx}
                      y={cy + 3.5}
                      textAnchor={alignRight ? "end" : "start"}
                      fill="#F7F3E8"
                      fontSize="10.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {pt.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Scored Tiers */}
          <div className="aud-tiers-col">
            {FEATURE_TIERS.map((group) => (
              <div key={group.tier} className={`aud-tier-box is-${group.tone}`}>
                <div className="aud-tier-head">
                  <h4>{group.tier}</h4>
                  <span>{group.score}</span>
                </div>
                <div className="aud-tier-chips">
                  {group.items.map((item) => (
                    <span key={item.name} className="aud-tier-chip">
                      {item.name} <strong>{item.score}</strong>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const SCREEN_BLUEPRINT = [
  {
    num: "01",
    screen: "Notifications",
    items: ["Real-time listener & activity notifications"],
  },
  {
    num: "02",
    screen: "Listeners",
    items: ["Listener names", "Listen timestamps"],
  },
  {
    num: "03",
    screen: "Profile",
    items: [
      "Picture / Slogan & # Audiyos",
      "Listening / Listeners counts",
      "Format view switcher",
      "Audiyo list (Play, Title, Progress, Stats, Applaud, Comment, Share)",
    ],
  },
  {
    num: "04",
    screen: "Saved / Favorites",
    items: [
      "Artist attribution",
      "Quick Play & progress bar",
      "Stats, Applaud, Comment & Share",
    ],
  },
  {
    num: "05",
    screen: "Create Audiyo",
    items: [
      "Hold-to-record trigger",
      "Cancel recording & progress indicator",
      "Sound filters & accents",
    ],
  },
  {
    num: "06",
    screen: "Select / Take Photo",
    items: ["Flash toggle", "Reverse lens", "Shutter button"],
  },
  {
    num: "07",
    screen: "Photo Review",
    items: ["Confirm (OK)", "Retake cover photo"],
  },
  {
    num: "08",
    screen: "Title / Cover / Share",
    items: [
      "Post to Listeners (Title, Cover, Location, Tag People)",
      "Send CoLab (Title, To, Friend picker)",
      "One-tap Publish / Send",
    ],
  },
];

export const AudiyoScreenArchitecture = () => {
  return (
    <div className="project-section mc-audiyo-section">
      <div className="section-content">
        <span className="mc-section-eyebrow">
          Information Architecture · Core Prototype Screens
        </span>
        <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
          Elijah&apos;s Screen Feature Blueprint
        </h2>
        <p className="mc-suite-lead" style={{ marginBottom: "1.5rem" }}>
          Mapped every required UI element across the 8 screens powering
          Elijah&apos;s end-to-end listen, record, and publish flow before moving
          into iOS wireframes.
        </p>

        <div className="aud-blueprint-grid">
          {SCREEN_BLUEPRINT.map((card) => (
            <article key={card.num} className="aud-bp-card">
              <div className="aud-bp-head">
                <span>{card.num}</span>
                <h4>{card.screen}</h4>
              </div>
              <ul>
                {card.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
