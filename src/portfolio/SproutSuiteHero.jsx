import React, { useEffect, useState } from "react";

const STAGES = [
  {
    id: "trenchpulse",
    step: "01",
    verb: "SENSE",
    name: "MansAI",
    color: "#F59E0B",
    caption: "Market activity heats up vs. its 90-day average — green light to trade",
  },
  {
    id: "tgbot",
    step: "02",
    verb: "DETECT",
    name: "TG Alert Bot",
    color: "#52B788",
    caption: "Real-time price alert lands in Telegram and feeds the rest of the suite",
  },
  {
    id: "bottomwatch",
    step: "03",
    verb: "FLOOR",
    name: "Bottom Watch",
    color: "#FF4D3D",
    caption: "Tracks tokens bouncing +24% off a verified price floor after a drop",
  },
  {
    id: "agent",
    step: "04",
    verb: "VALIDATE",
    name: "Trading Agent",
    color: "#818CF8",
    caption: "AI checks 1-minute chart trends and safety rules before approving a trade",
  },
  {
    id: "solbot",
    step: "05",
    verb: "EXECUTE",
    name: "Sol Bot + CC Trade",
    color: "#2DD4BF",
    caption: "Executes zero-fee trades right beside the chart and syncs back to Telegram",
  },
];

const CYCLE_MS = 2800;

export const SproutSuiteHero = ({ compact = false }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STAGES.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const activeStage = STAGES[activeIdx];

  return (
    <div
      className={`ssh-root ${compact ? "ssh-compact" : ""}`}
      data-stage={activeStage.id}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Animated MansAI 5-product trading ecosystem synergy diagram"
    >
      <div className="ssh-bg-glow" aria-hidden="true"></div>
      <div className="ssh-bg-grid" aria-hidden="true"></div>

      <svg
        className="ssh-circuit-svg"
        viewBox="0 0 1200 620"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ssh-chart-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#070B16" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M 0 430 Q 120 405, 220 450 T 430 390 T 620 460 T 830 315 T 1020 265 T 1200 220 L 1200 620 L 0 620 Z"
          fill="url(#ssh-chart-fill)"
        />
        <path
          d="M 0 430 Q 120 405, 220 450 T 430 390 T 620 460 T 830 315 T 1020 265 T 1200 220"
          fill="none"
          stroke="rgba(45, 212, 191, 0.22)"
          strokeWidth="2"
        />

        {/* 1 -> 2 (MansAI -> TG Bot) */}
        <path
          className={`ssh-wire ${activeIdx === 0 || activeIdx === 1 ? "is-lit" : ""}`}
          d="M 355 170 C 480 170, 520 170, 845 170"
          stroke={activeIdx === 0 ? "#F59E0B" : "#52B788"}
        />
        {/* 1 -> 3 (MansAI -> Bottom Watch) */}
        <path
          className={`ssh-wire ${activeIdx === 0 || activeIdx === 2 ? "is-lit" : ""}`}
          d="M 215 245 C 215 320, 215 340, 215 395"
          stroke="#FF4D3D"
        />
        {/* 2 -> 4 (TG Bot -> Trading Agent right edge) */}
        <path
          className={`ssh-wire ${activeIdx === 1 || activeIdx === 3 ? "is-lit" : ""}`}
          d="M 815 225 C 795 250, 795 268, 775 276"
          stroke="#52B788"
        />
        {/* 3 -> 4 (Bottom Watch -> Trading Agent left edge) */}
        <path
          className={`ssh-wire ${activeIdx === 2 || activeIdx === 3 ? "is-lit" : ""}`}
          d="M 385 412 C 402 385, 405 362, 425 352"
          stroke="#FF4D3D"
        />
        {/* 4 -> 5 (Trading Agent right edge -> Sol Trading Bot / CC Trade) */}
        <path
          className={`ssh-wire ${activeIdx === 3 || activeIdx === 4 ? "is-lit" : ""}`}
          d="M 775 352 C 795 362, 798 385, 815 412"
          stroke="#2DD4BF"
        />
        {/* 5 -> 2 (Execution Fill syncs back to Telegram) */}
        <path
          className={`ssh-wire ssh-wire-return ${activeIdx === 4 ? "is-lit" : ""}`}
          d="M 985 390 C 985 330, 985 305, 985 245"
          stroke="#2DD4BF"
        />
      </svg>

      {!compact && (
        <div className="ssh-topbar">
          <div className="ssh-topbar-left">
            <span
              className="ssh-live-dot"
              style={{ background: activeStage.color }}
            ></span>
            <span className="ssh-topbar-label">SPROUT ECOSYSTEM · LIVE LOOP</span>
          </div>
          <div className="ssh-topbar-story" key={activeStage.id}>
            <span
              className="ssh-story-badge"
              style={{
                color: activeStage.color,
                borderColor: `${activeStage.color}55`,
                background: `${activeStage.color}18`,
              }}
            >
              {activeStage.step} · {activeStage.verb}
            </span>
            <span className="ssh-story-text">{activeStage.caption}</span>
          </div>
        </div>
      )}

      <div className="ssh-stage-grid">
        {/* 01 · MANSAI */}
        <button
          type="button"
          className={`ssh-node ssh-node-tp ${activeIdx === 0 ? "is-active" : ""}`}
          onMouseEnter={() => setActiveIdx(0)}
          onClick={() => setActiveIdx(0)}
        >
          <div className="ssh-node-head">
            <span className="ssh-node-step" style={{ color: "#F59E0B" }}>
              01 · SENSE
            </span>
            <span className="ssh-node-pill ssh-pill-amber">⚡ HEATING UP</span>
          </div>
          <div className="ssh-node-title">
            <img className="ssh-node-icon" src="/images/projects/crypto-alert-system/mansai-icon.png" alt="" aria-hidden="true" />
            MansAI
          </div>
          <div className="ssh-tp-body">
            <div className="ssh-tp-num">
              78<span>/100</span>
            </div>
            <div className="ssh-tp-bars">
              <i style={{ height: "35%" }} />
              <i style={{ height: "50%" }} />
              <i style={{ height: "64%" }} />
              <i style={{ height: "82%" }} />
              <i className="is-hot" style={{ height: "100%" }} />
            </div>
          </div>
          <div className="ssh-tp-meter">
            <span className="ssh-tp-needle" />
          </div>
        </button>

        {/* 02 · TG ALERT BOT */}
        <button
          type="button"
          className={`ssh-node ssh-node-tg ${activeIdx === 1 ? "is-active" : ""}`}
          onMouseEnter={() => setActiveIdx(1)}
          onClick={() => setActiveIdx(1)}
        >
          <div className="ssh-node-head">
            <span className="ssh-node-step" style={{ color: "#52B788" }}>
              02 · DETECT
            </span>
            <span className="ssh-node-pill ssh-pill-green">TELEGRAM</span>
          </div>
          <div className="ssh-node-title">TG Alert Bot</div>
          <div className="ssh-tg-alert ssh-tg-authentic">
            <div className="ssh-tg-chain-line">🟣 Solana</div>
            <div className="ssh-tg-line">
              <strong>🟢⬆️ PUMP ALERT · seed: TOLY</strong>
            </div>
            <div className="ssh-tg-meta-lines">
              <span>Value: $65,062 · 5m vol: $4,886</span>
              <span className="ssh-tg-link">Open live chart ↗</span>
            </div>
          </div>
        </button>

        {/* 04 · TRADING AGENT */}
        <button
          type="button"
          className={`ssh-node ssh-node-agent ${activeIdx === 3 ? "is-active" : ""}`}
          onMouseEnter={() => setActiveIdx(3)}
          onClick={() => setActiveIdx(3)}
        >
          <div className="ssh-agent-ring" aria-hidden="true"></div>
          <div className="ssh-node-head">
            <span className="ssh-node-step" style={{ color: "#818CF8" }}>
              04 · VALIDATE
            </span>
            <span className="ssh-node-pill ssh-pill-indigo">AI GUARDRAILS</span>
          </div>
          <div className="ssh-node-title">Trading Agent</div>
          <div className="ssh-agent-checks">
            <span>✓ 1-Min Chart Check</span>
            <span>✓ Funds Locked</span>
            <span>✓ Spread Ownership</span>
            <span>✓ Weekly Review</span>
          </div>
          <div className="ssh-agent-score">
            <span>CONFIDENCE</span>
            <strong>84 / 100</strong>
          </div>
        </button>

        {/* 03 · BOTTOM WATCH */}
        <button
          type="button"
          className={`ssh-node ssh-node-bw ${activeIdx === 2 ? "is-active" : ""}`}
          onMouseEnter={() => setActiveIdx(2)}
          onClick={() => setActiveIdx(2)}
        >
          <div className="ssh-node-head">
            <span className="ssh-node-step" style={{ color: "#FF4D3D" }}>
              03 · FLOOR
            </span>
            <span className="ssh-node-pill ssh-pill-coral">+24% REBOUND</span>
          </div>
          <div className="ssh-node-title">Bottom Watch</div>
          <div className="ssh-bw-bar-wrap">
            <div className="ssh-bw-track">
              <div className="ssh-bw-fill" />
              <div className="ssh-bw-dot" />
            </div>
            <div className="ssh-bw-meta">
              <strong>Floor $119K</strong>
              <span>Vetted · Peak $480K</span>
            </div>
          </div>
        </button>

        {/* 05 · SOL TRADING BOT + CC TRADE */}
        <button
          type="button"
          className={`ssh-node ssh-node-sol ${activeIdx === 4 ? "is-active" : ""}`}
          onMouseEnter={() => setActiveIdx(4)}
          onClick={() => setActiveIdx(4)}
        >
          <div className="ssh-node-head">
            <span className="ssh-node-step" style={{ color: "#2DD4BF" }}>
              05 · EXECUTE
            </span>
            <span className="ssh-node-pill ssh-pill-teal">0% FEE</span>
          </div>
          <div className="ssh-node-title">Sol Bot + CC Trade</div>
          <div className="ssh-sol-of">
            <div className="ssh-sol-of-bar">
              <div className="ssh-sol-of-fill" />
              <span className="ssh-sol-of-mid" />
            </div>
            <div className="ssh-sol-of-meta">
              <span>74% BUY PRESSURE</span>
              <strong>ORDER FILLED ✓</strong>
            </div>
          </div>
        </button>
      </div>

      {!compact && (
        <div className="ssh-footer-bar">
          {STAGES.map((stage, i) => (
            <button
              key={stage.id}
              type="button"
              className={`ssh-stage-pill ${i === activeIdx ? "is-active" : ""}`}
              style={{ "--stage-color": stage.color }}
              onClick={() => setActiveIdx(i)}
            >
              <span className="ssh-stage-pill-num">{stage.step}</span>
              <span>{stage.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
