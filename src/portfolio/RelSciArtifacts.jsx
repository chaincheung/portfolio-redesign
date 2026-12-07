import React, { useState } from "react";
import { SproutUserFlowMap } from "./SproutUserFlowMap.jsx";

const SITEMAP_PILLARS = [
  {
    id: "discover",
    num: "01",
    title: "Discover",
    accent: "#2DD4BF",
    subtitle: "Organic entry, search & intelligence feeds",
    groups: [
      {
        title: "News & Alerts Value Prop Page",
        children: [
          {
            title: "News Home",
            children: [
              { title: "Create News Feed" },
              { title: "RS News & Topics", stacked: true },
            ],
          },
        ],
      },
      {
        title: "People and Orgs Value Prop Page",
        children: [
          {
            title: "Search",
            children: [
              {
                title: "Profiles",
                stacked: true,
                children: [
                  { title: "Tell us who you are" },
                  { title: "Relationship Visualizer" },
                ],
              },
              { title: "Organizations", stacked: true },
            ],
          },
        ],
      },
      {
        title: "RelSci Industry Reports",
        children: [{ title: "Segment Reports" }],
      },
    ],
  },
  {
    id: "pro",
    num: "02",
    title: "RelSci Pro",
    accent: "#FF4D3D",
    subtitle: "Product education, plans & trial conversion",
    groups: [
      { title: "Features" },
      { title: "Tour" },
      {
        title: "Resources",
        children: [
          { title: "Webinars" },
          { title: "White Papers" },
          { title: "Blog" },
        ],
      },
      {
        title: "Plans & Pricing Guide",
        children: [
          { title: "Management Consulting" },
          { title: "Non-Profit" },
        ],
      },
      { title: "Visit Corporate Site", external: true },
    ],
  },
  {
    id: "about",
    num: "03",
    title: "About RelSci",
    accent: "#818CF8",
    subtitle: "Brand trust, data pedigree & company story",
    groups: [
      { title: "What is RelSci?" },
      { title: "Founder's Story" },
      { title: "Relationship Capital" },
      { title: "Showcase" },
      { title: "Data Sources" },
      { title: "Blog" },
    ],
  },
];

const SitemapNode = ({ node, depth = 0 }) => {
  return (
    <div className={`mc-ia-node-wrap depth-${depth}`}>
      <div
        className={`mc-ia-node ${node.stacked ? "is-stacked" : ""} ${
          node.external ? "is-external" : ""
        }`}
      >
        <span className="mc-ia-node-title">{node.title}</span>
        {node.stacked && <span className="mc-ia-stack-tag">Collection</span>}
        {node.external && <span className="mc-ia-ext-tag">↗</span>}
      </div>
      {node.children && node.children.length > 0 && (
        <div className="mc-ia-children">
          {node.children.map((child, idx) => (
            <SitemapNode key={`${child.title}-${idx}`} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const RelSciSitemap = ({ onZoom }) => {
  const [activePillar, setActivePillar] = useState("all");

  return (
    <div className="project-section mc-ia-section">
      <div className="section-content">
        <div className="mc-ia-header-row">
          <div>
            <span className="mc-section-eyebrow">
              Information Architecture · Card Sort (12 Internal Subjects)
            </span>
            <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
              Sitemap
            </h2>
            <p className="mc-suite-lead" style={{ margin: 0 }}>
              Reorganized relationshipscience.com around three clear pillars —{" "}
              <strong>Discover</strong>, <strong>RelSci Pro</strong>, and{" "}
              <strong>About RelSci</strong> — anchored to a single Landing Page
              hub with lightweight account &amp; onboarding rails.
            </p>
          </div>
          {onZoom && (
            <button
              type="button"
              className="mc-vwo-zoom-btn"
              onClick={() =>
                onZoom({
                  src: "/images/projects/relationshipscience/sitemap.png",
                  caption: "Original RelationshipScience Sitemap Diagram",
                })
              }
            >
              Inspect Original Sitemap ⤢
            </button>
          )}
        </div>

        <div className="mc-ia-filter-row" role="tablist" aria-label="Highlight sitemap pillar">
          {[
            { id: "all", label: "All Pillars" },
            { id: "discover", label: "01 · Discover" },
            { id: "pro", label: "02 · RelSci Pro" },
            { id: "about", label: "03 · About RelSci" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activePillar === tab.id}
              className={`mc-ia-filter-pill ${activePillar === tab.id ? "is-active" : ""}`}
              onClick={() => setActivePillar(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mc-ia-canvas">
          {/* Top Utility & Root Hub Spine */}
          <div className="mc-ia-top-spine">
            <div className="mc-ia-util-node">Settings</div>
            <div className="mc-ia-vline" aria-hidden="true" />
            <div className="mc-ia-util-node">Log In / Account</div>
            <div className="mc-ia-vline" aria-hidden="true" />
            <div className="mc-ia-root-row">
              <div className="mc-ia-root-spacer" aria-hidden="true" />
              <div className="mc-ia-root-node">
                <span className="mc-ia-root-tag">ROOT HUB</span>
                <strong>Landing Page</strong>
              </div>
              <div className="mc-ia-side-branch">
                <span className="mc-ia-hline" aria-hidden="true" />
                <div className="mc-ia-side-node">
                  <span>Onboarding</span>
                  <strong>Tell us who you are</strong>
                </div>
              </div>
            </div>
            <div className="mc-ia-trunk-stem" aria-hidden="true" />
          </div>

          {/* Horizontal Connector Rail into 3 Pillars */}
          <div className="mc-ia-trunk-bar" aria-hidden="true" />

          {/* 3 Primary Navigation Pillars */}
          <div className="mc-ia-pillars-grid">
            {SITEMAP_PILLARS.map((pillar) => {
              const isDimmed = activePillar !== "all" && activePillar !== pillar.id;
              return (
                <div
                  key={pillar.id}
                  className={`mc-ia-pillar ${isDimmed ? "is-dimmed" : ""}`}
                  style={{ "--pillar-accent": pillar.accent }}
                >
                  <div className="mc-ia-pillar-drop" aria-hidden="true" />
                  <div className="mc-ia-pillar-head">
                    <div className="mc-ia-pillar-kicker">
                      <span className="mc-ia-pillar-num">{pillar.num}</span>
                      <span className="mc-ia-pillar-dot" />
                    </div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.subtitle}</p>
                  </div>
                  <div className="mc-ia-pillar-tree">
                    {pillar.groups.map((group, idx) => (
                      <SitemapNode key={`${group.title}-${idx}`} node={group} depth={0} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mc-ia-legend">
            <span>
              <i className="mc-ia-leg-dot is-root" /> Root Hub
            </span>
            <span>
              <i className="mc-ia-leg-dot is-pillar" /> Primary Pillar
            </span>
            <span>
              <i className="mc-ia-leg-dot is-stack" /> Stacked Multi-Page Collection
            </span>
            <span>
              <i className="mc-ia-leg-dot is-page" /> Standard Page / Sub-Page
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const CONVERSION_FLOWS = [
  {
    id: "visualizer",
    tabLabel: "01 · Relationship Visualizer",
    name: "Path 01 · Relationship Visualizer Upsell Loop",
    persona: "Organic Profile Visitor · Desktop Discovery",
    goal: "Show live visual connections between two entities, then convert curiosity via an inline hover upsell or product tour.",
    takeaway:
      "Hovering any connection line surfaces partial details paired with dual conversion exits — immediate Free Trial or educational walkthrough.",
    nodes: [
      { id: "v1", type: "screen", label: "Landing → Search" },
      { id: "v2", type: "screen", label: "RS Profile Page" },
      { id: "v3", type: "action", label: "Clicks Relationship Visualizer" },
      { id: "v4", type: "screen", label: "Visualizer Page" },
      { id: "v5", type: "action", label: "Hovers link (Hover Upsell)" },
    ],
    branchFrom: "v5",
    branches: [
      [
        { id: "v6", type: "action", label: "Clicks Start My Free Trial" },
        { id: "v7", type: "screen", label: "Free Trial Signup" },
      ],
      [
        { id: "v8", type: "action", label: "Clicks Learn More" },
        { id: "v9", type: "screen", label: "What is RelSci? → Features" },
        { id: "v10", type: "screen", label: "Start My Free Trial" },
      ],
    ],
  },
  {
    id: "news-gate",
    tabLabel: "02 · News Entry & Sign-Up",
    name: "Path 02 · News Discovery & Sign-Up Gate",
    persona: "News & Intelligence Reader",
    goal: "Route visitors from either Recent News Feed or Profile News modules through a lightweight Sign-Up gate into full articles.",
    takeaway:
      "Both homepage news explorers and profile readers converge on one consistent Sign-Up prompt before entering the metered article experience.",
    nodes: [
      { id: "n1", type: "screen", label: "Landing / RS Profile" },
      { id: "n2", type: "action", label: "Explores News or clicks See More" },
      { id: "n3", type: "screen", label: "Sign Up Prompt" },
      { id: "n4", type: "action", label: "Clicks Sign Up" },
      { id: "n5", type: "screen", label: "RS News Article 1" },
    ],
    branchFrom: "n5",
    branches: [
      [
        { id: "n6", type: "action", label: "Scrolls & clicks See More News" },
        { id: "n7", type: "screen", label: "RS Profile News Feed" },
      ],
      [
        { id: "n8", type: "action", label: "Clicks Mentioned Entities" },
        { id: "n9", type: "screen", label: "Connect to People & Orgs" },
      ],
    ],
  },
  {
    id: "pro-upsell",
    tabLabel: "03 · Entities & Pro Upsell",
    name: "Path 03 · Mentioned Entities & Pro Upsell Funnel",
    persona: "High-Intent Deal & Research Lead",
    goal: "Turn curiosity about mentioned executives and unlimited news coverage into structured Pro product education and trial starts.",
    takeaway:
      "Both the Mentioned Entities bridge and the 'Unlimited articles' upsell guide prospects through What is RelSci? → Features → Start My Free Trial.",
    nodes: [
      { id: "p1", type: "screen", label: "RS News Article" },
      { id: "p2", type: "action", label: "Explores Profile News Feed" },
      { id: "p3", type: "screen", label: "RS Profile News Feed" },
    ],
    branchFrom: "p3",
    branches: [
      [
        { id: "p4", type: "action", label: "Clicks 'See how to connect'" },
        { id: "p5", type: "screen", label: "What is RelSci? → Features" },
        { id: "p6", type: "screen", label: "Start My Free Trial" },
      ],
      [
        { id: "p7", type: "screen", label: "RelSci Pro Upsell" },
        { id: "p8", type: "action", label: "Clicks Learn How → Features" },
        { id: "p9", type: "screen", label: "Start My Free Trial" },
      ],
    ],
  },
  {
    id: "paywall",
    tabLabel: "04 · Metered News Paywall",
    name: "Path 04 · Metered Article Paywall (Articles 1 → 4)",
    persona: "Repeat News Subscriber",
    goal: "Reward follow behavior while progressively introducing soft and hard slide-down trial banners without breaking reading flow.",
    takeaway:
      "Article 2 introduces a dismissible soft banner ('over 8 million decision makers'); by Article 4, the metered limit banner ('4 articles left') drives Free Trial conversion.",
    nodes: [
      { id: "m1", type: "screen", label: "RS Profile News Feed" },
      { id: "m2", type: "action", label: "Clicks Follow (Subscribed toast)" },
      { id: "m3", type: "screen", label: "RS News Article 2" },
      { id: "m4", type: "action", label: "Back to News → Unread Article" },
      { id: "m5", type: "screen", label: "Soft Slide-Down (8M Profiles)" },
    ],
    branchFrom: "m5",
    branches: [
      [
        { id: "m6", type: "action", label: "Clicks Free Trial CTA" },
        { id: "m7", type: "screen", label: "Start My Free Trial" },
      ],
      [
        { id: "m8", type: "action", label: "Clicks Close → Articles 3 & 4" },
        { id: "m9", type: "screen", label: "Metered Banner (4 Left)" },
        { id: "m10", type: "action", label: "Clicks Start My Free Trial" },
      ],
    ],
  },
];

export const RelSciConversionFlow = ({ onZoom }) => {
  const [activeId, setActiveId] = useState(CONVERSION_FLOWS[0].id);
  const current =
    CONVERSION_FLOWS.find((f) => f.id === activeId) || CONVERSION_FLOWS[0];

  return (
    <div className="project-section mc-rs-flow-section">
      <div className="section-content">
        <div className="mc-ia-header-row">
          <div>
            <span className="mc-section-eyebrow">
              Conversion Architecture · End-to-End Freemium Funnel
            </span>
            <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
              Full Product User Flow
            </h2>
            <p className="mc-suite-lead" style={{ margin: 0 }}>
              Deconstructed the end-to-end RelationshipScience conversion
              flowchart into four scannable journeys — from Relationship
              Visualizer hover upsells to the 4-article metered news paywall.
            </p>
          </div>
          {onZoom && (
            <button
              type="button"
              className="mc-vwo-zoom-btn"
              onClick={() =>
                onZoom({
                  src: "/images/projects/relationshipscience/user-flow.png",
                  caption: "Original RelationshipScience Full Flowchart",
                })
              }
            >
              Inspect Original Flowchart ⤢
            </button>
          )}
        </div>

        <div className="mc-rs-flow-tabs" role="tablist" aria-label="User flow paths">
          {CONVERSION_FLOWS.map((flow) => (
            <button
              key={flow.id}
              type="button"
              role="tab"
              aria-selected={flow.id === current.id}
              className={`mc-rs-flow-tab ${flow.id === current.id ? "is-active" : ""}`}
              onClick={() => setActiveId(flow.id)}
            >
              {flow.tabLabel}
            </button>
          ))}
        </div>

        <div className="mc-flow-card mc-rs-flow-card">
          <div className="mc-flow-card-head">
            <div>
              <span className="mc-flow-persona">{current.persona}</span>
              <h3 className="mc-flow-title">{current.name}</h3>
            </div>
            <div className="mc-flow-legend">
              <span className="mc-legend-item">
                <i className="mc-legend-screen" /> Screen / Prompt
              </span>
              <span className="mc-legend-item">
                <i className="mc-legend-action" /> User Action
              </span>
            </div>
          </div>
          <p className="mc-flow-goal">{current.goal}</p>

          <SproutUserFlowMap flow={current} mapId={`relsci-full-${current.id}`} />

          <div className="mc-rs-flow-foot">
            <div className="mc-rs-flow-takeaway">
              <span className="mc-rs-flow-takeaway-label">UX TAKEAWAY</span>
              <p>{current.takeaway}</p>
            </div>
            <div className="mc-rs-flow-ctas" aria-label="Primary conversion CTAs from flow">
              <span className="mc-rs-cta-secondary">Learn More About RelSci Pro</span>
              <span className="mc-rs-cta-primary">Start My Free Trial</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const VWO_TESTS = [
  {
    num: "01",
    title: "Removing Upsell Message & Centering CTA Button",
    winner: "V1 Winner · 100% Certainty",
    winnerTone: "win",
    summary:
      "Stripping noisy upsell copy and centering the primary button drove a clear +30.5% relative lift in conversion across 5,350 visitors.",
    bars: [
      { label: "Control", rate: "10.98%", pct: 76, detail: "297 / 2,709 visitors", color: "#F59E0B" },
      { label: "V1 · Clean Centered CTA", rate: "14.33%", pct: 100, detail: "378 / 2,641 visitors", color: "#14F195" },
    ],
    image: "/images/projects/relationshipscience/sharp/ab-test-1.png",
  },
  {
    num: "02",
    title: "CTA Button Color Exploration",
    winner: "Control Held · 71% Certainty",
    winnerTone: "neutral",
    summary:
      "Tested aggressive orange and all-red CTA palettes across 27,731 visitors; the established brand control outperformed both color swaps.",
    bars: [
      { label: "Control (Brand)", rate: "0.15%", pct: 100, detail: "13 / 9,270 visitors", color: "#14F195" },
      { label: "V1 · High-Contrast Orange", rate: "0.09%", pct: 60, detail: "8 / 9,312 visitors", color: "#60A5FA" },
      { label: "V2 · All Red", rate: "0.11%", pct: 73, detail: "9 / 9,149 visitors", color: "#F472B6" },
    ],
    image: "/images/projects/relationshipscience/sharp/ab-test-2.png",
  },
  {
    num: "03",
    title: "Background Exploration & Key Features White Box",
    winner: "V1 Smart Decision · 92% Certainty",
    winnerTone: "win",
    summary:
      "Framing core features inside a high-contrast white card improved Pro Sign Up conversion by +17.8% across 50,694 visitors with 0.00% potential loss.",
    bars: [
      { label: "Control", rate: "0.45%", pct: 85, detail: "113 / 25,530 visitors", color: "#F59E0B" },
      { label: "V1 · Key Features White Box", rate: "0.53%", pct: 100, detail: "133 / 25,164 visitors", color: "#14F195" },
    ],
    image: "/images/projects/relationshipscience/sharp/ab-test-3.png",
  },
];

export const RelSciAbTesting = ({ onZoom }) => {
  return (
    <div className="project-section mc-vwo-section">
      <div className="section-content">
        <span className="mc-section-eyebrow">Experimentation · VWO Live Results</span>
        <h2 className="section-title">A/B Testing with VWO</h2>
        <p className="mc-suite-lead" style={{ marginBottom: "1.75rem" }}>
          Validated design changes against real production traffic — testing CTA
          focus, brand color consistency, and feature-card contrast across over
          83,000 total visitors.
        </p>

        <div className="mc-vwo-grid">
          {VWO_TESTS.map((test) => (
            <article key={test.num} className="mc-vwo-card">
              <div className="mc-vwo-card-head">
                <span className="mc-vwo-num">TEST {test.num}</span>
                <span
                  className={`mc-vwo-badge ${
                    test.winnerTone === "win" ? "is-win" : "is-neutral"
                  }`}
                >
                  {test.winner}
                </span>
              </div>
              <h3 className="mc-vwo-title">{test.title}</h3>
              <p className="mc-vwo-summary">{test.summary}</p>

              <div className="mc-vwo-bars">
                {test.bars.map((bar) => (
                  <div key={bar.label} className="mc-vwo-bar-row">
                    <div className="mc-vwo-bar-meta">
                      <span>{bar.label}</span>
                      <strong>{bar.rate}</strong>
                    </div>
                    <div className="mc-vwo-track">
                      <div
                        className="mc-vwo-fill"
                        style={{ width: `${bar.pct}%`, background: bar.color }}
                      />
                    </div>
                    <div className="mc-vwo-sub">{bar.detail}</div>
                  </div>
                ))}
              </div>

              {onZoom && (
                <button
                  type="button"
                  className="mc-vwo-zoom-btn"
                  onClick={() =>
                    onZoom({ src: test.image, caption: `VWO Report — ${test.title}` })
                  }
                >
                  Inspect Original VWO Report ⤢
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export const RadarPrintFlow = ({ onZoom }) => {
  const phaseOne = {
    name: "Phase 01 · Select Custom Dates & Generate Report",
    nodes: [
      { id: "rp1", type: "screen", label: "Dashboard" },
      { id: "rp2", type: "action", label: "Clicks Month → Generate Report" },
      { id: "rp3", type: "action", label: "Clicks circle for whole week" },
      { id: "rp4", type: "screen", label: "May 14–18 Selected" },
      { id: "rp5", type: "action", label: "Deselects May 18 → Picks May 21" },
      { id: "rp6", type: "action", label: "Clicks Generate Briefing Report" },
    ],
  };

  const phaseTwo = {
    name: "Phase 02 · Open Notification & Print PDF",
    nodes: [
      { id: "rp7", type: "action", label: "Clicks Notifications" },
      { id: "rp8", type: "screen", label: "User Account / Reports Tab" },
      { id: "rp9", type: "action", label: "Clicks View Report" },
      { id: "rp10", type: "screen", label: "Report PDF" },
      { id: "rp11", type: "action", label: "Clicks Print" },
    ],
  };

  return (
    <div className="project-section mc-rs-flow-section">
      <div className="section-content">
        <div className="mc-ia-header-row">
          <div>
            <span className="mc-section-eyebrow">
              Briefing Export Architecture · Custom Date Selection to Print
            </span>
            <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
              User Flow — Print Report
            </h2>
            <p className="mc-suite-lead" style={{ margin: 0 }}>
              End-to-end flow for selecting custom briefing dates (including
              whole-week toggles and single-day overrides), queuing a briefing
              report, and printing the formatted PDF from Notifications.
            </p>
          </div>
          {onZoom && (
            <button
              type="button"
              className="mc-vwo-zoom-btn"
              onClick={() =>
                onZoom({
                  src: "/images/projects/relsci-radar/radar-user-flow.png",
                  caption: "Original RelSci Radar — Print Report User Flow",
                })
              }
            >
              Inspect Original Flowchart ⤢
            </button>
          )}
        </div>

        <div className="user-flows-list">
          <div className="mc-flow-card">
            <div className="mc-flow-card-head">
              <div>
                <span className="mc-flow-persona">Step 01 · Date Range &amp; Generation</span>
                <h3 className="mc-flow-title">{phaseOne.name}</h3>
              </div>
              <div className="mc-flow-legend">
                <span className="mc-legend-item">
                  <i className="mc-legend-screen" /> Screen / State
                </span>
                <span className="mc-legend-item">
                  <i className="mc-legend-action" /> User Action
                </span>
              </div>
            </div>
            <SproutUserFlowMap flow={phaseOne} mapId="radar-print-phase1" />
          </div>

          <div className="mc-flow-card">
            <div className="mc-flow-card-head">
              <div>
                <span className="mc-flow-persona">Step 02 · Async Retrieval &amp; Export</span>
                <h3 className="mc-flow-title">{phaseTwo.name}</h3>
              </div>
            </div>
            <SproutUserFlowMap flow={phaseTwo} mapId="radar-print-phase2" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const RelSciStyleGuide = () => {
  const brandSwatches = [
    { hex: "#FFB900", name: "Primary Gold" },
    { hex: "#0052AE", name: "RelSci Blue" },
    { hex: "#FF0000", name: "Error Red" },
  ];
  const neutralSwatches = [
    { hex: "#000000", name: "Black" },
    { hex: "#3C3C3C", name: "Charcoal" },
    { hex: "#CDCDCD", name: "Border Gray" },
    { hex: "#EEEEEE", name: "Surface Gray" },
  ];

  return (
    <div className="project-section mc-rs-sg-section">
      <div className="section-content">
        <span className="mc-section-eyebrow">Design System · Crisp Vector Specimen</span>
        <h2 className="section-title">UI Style Guide</h2>
        <p className="mc-suite-lead" style={{ marginBottom: "1.75rem" }}>
          Established a unified typography scale, color hierarchy, button system,
          and form-state specification across relationshipscience.com.
        </p>

        <div className="mc-rs-sg-board">
          {/* Column 1: Typeface & Paragraph */}
          <div className="mc-rs-sg-col">
            <div className="mc-rs-sg-block">
              <div className="mc-rs-sg-heading">01. TYPEFACE</div>
              <div className="mc-rs-sg-sublabel">Open Sans</div>
              <div className="mc-rs-sg-weights">
                <div>
                  <span style={{ fontWeight: 400 }}>Aa</span>
                  <small>Regular</small>
                </div>
                <div>
                  <span style={{ fontWeight: 600 }}>Aa</span>
                  <small>SemiBold</small>
                </div>
                <div>
                  <span style={{ fontWeight: 700 }}>Aa</span>
                  <small>Bold</small>
                </div>
              </div>
              <div className="mc-rs-sg-scale">
                <div style={{ fontSize: "1.75rem", fontWeight: 400 }}>
                  H1 — Open Sans Regular (32px)
                </div>
                <div style={{ fontSize: "1.3rem", fontWeight: 400 }}>
                  H2 — Open Sans Regular (24px)
                </div>
                <div style={{ fontSize: "0.95rem", fontWeight: 400 }}>
                  H3 — Open Sans Regular (16px)
                </div>
              </div>
            </div>

            <div className="mc-rs-sg-block">
              <div className="mc-rs-sg-heading">02. PARAGRAPH</div>
              <div className="mc-rs-sg-para-title">Verified Relationship Intelligence</div>
              <span className="mc-rs-sg-spec-chip">30px spacing</span>
              <p className="mc-rs-sg-para">
                Access verified information on over 10 million decision makers to
                understand who knows who, how they connect, and how to turn warm
                relationships into opportunities.{" "}
                <span className="mc-rs-sg-link">Learn More</span>
              </p>
            </div>
          </div>

          {/* Column 2: Color Palette & Buttons */}
          <div className="mc-rs-sg-col">
            <div className="mc-rs-sg-block">
              <div className="mc-rs-sg-heading">03. COLOR PALETTE</div>
              <div className="mc-rs-sg-swatch-row">
                {brandSwatches.map((s) => (
                  <div key={s.hex} className="mc-rs-sg-swatch">
                    <span
                      className="mc-rs-sg-dot"
                      style={{ background: s.hex }}
                    />
                    <strong>{s.hex}</strong>
                    <small>{s.name}</small>
                  </div>
                ))}
              </div>
              <div className="mc-rs-sg-swatch-row">
                {neutralSwatches.map((s) => (
                  <div key={s.hex} className="mc-rs-sg-swatch">
                    <span
                      className="mc-rs-sg-dot"
                      style={{
                        background: s.hex,
                        border: s.hex === "#EEEEEE" ? "1px solid #D4D4D8" : "none",
                      }}
                    />
                    <strong>{s.hex}</strong>
                    <small>{s.name}</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="mc-rs-sg-block">
              <div className="mc-rs-sg-heading">04. BUTTONS</div>
              <div className="mc-rs-sg-buttons">
                <div className="mc-rs-sg-btn-wrap">
                  <span className="mc-rs-sg-btn mc-rs-sg-btn-normal">Normal</span>
                  <span className="mc-rs-sg-spec-chip">280px × 60px</span>
                </div>
                <div className="mc-rs-sg-btn-wrap">
                  <span className="mc-rs-sg-btn mc-rs-sg-btn-hover">Hover</span>
                  <span className="mc-rs-sg-spec-chip">#E5A600</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Forms */}
          <div className="mc-rs-sg-col">
            <div className="mc-rs-sg-block">
              <div className="mc-rs-sg-heading">05. FORMS</div>
              <div className="mc-rs-sg-forms">
                <div className="mc-rs-sg-input">Empty Textfield</div>
                <div className="mc-rs-sg-input is-filled">Fill in Text</div>
                <div className="mc-rs-sg-input is-error">Error State</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
