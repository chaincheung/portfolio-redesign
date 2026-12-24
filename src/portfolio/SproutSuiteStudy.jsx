import React, { useState } from "react";
import { SproutUserFlowMap } from "./SproutUserFlowMap.jsx";

const SUITE_PERSONAS = [
  {
    num: "01",
    name: "Alex — Power Trader",
    role: "High-Frequency Operator",
    accent: "#FF4D3D",
    summary:
      "Tracks dozens of fast-moving tokens across multiple networks, customizes alert rules, and audits every missed signal using charts and logs. Values speed, transparency, and settings that never silently change.",
    pain:
      "Supposedly filtered junk still triggering alerts, missed early breakouts, 1% platform trading fees, and balances that lag after a trade.",
    surfaces: "TG Alert Bot · MansAI · Bottom Watch · CC Trade",
  },
  {
    num: "02",
    name: "Sam — Active Trader",
    role: "Momentum & Reversal Trader",
    accent: "#2DD4BF",
    summary:
      "Wants timely, trustworthy alerts and fast execution without managing complex servers. Understands price charts and risk, and expects every alert to link straight to a chart with clear next steps.",
    pain:
      "Confusing sequences of rise/drop/rebound alerts, forcing trades during slow market hours, and unclear performance stats.",
    surfaces: "TG Alert Bot · MansAI · Sol Trading Bot",
  },
  {
    num: "03",
    name: "Jordan — Newer Trader",
    role: "Safety-First Participant",
    accent: "#F59E0B",
    summary:
      "Wants fewer technical decisions, clear market context, and safe defaults. More likely to misread risk indicators as guarantees and lose confidence if automation behaves unpredictably.",
    pain:
      "Overwhelming numeric settings, scam tokens slipping into feeds, buying too early during a crash, and wondering whether silence means no activity or a broken app.",
    surfaces: "MansAI · Guardrailed Trading Agent",
  },
];

const SUITE_USER_FLOWS = [
  {
    name: "Catch a newly launched opportunity",
    persona: "Phase 1 · Sam — Active Trader",
    goal: "Spot a promising newly listed token in Telegram without watching launch feeds all day.",
    nodes: [
      { id: "c1", type: "screen", label: "Telegram chat" },
      { id: "c2", type: "action", label: "Searches newly listed tokens" },
      { id: "c3", type: "action", label: "Opens most recent listing" },
      { id: "c4", type: "screen", label: "Alert card" },
      { id: "c5", type: "action", label: "Taps live chart link" },
      { id: "c6", type: "screen", label: "Live price chart" },
    ],
    branchFrom: "c6",
    branches: [
      [
        { id: "c7", type: "action", label: "Removes from Watchlist" },
        { id: "c8", type: "screen", label: "Watchlist updated" },
      ],
      [
        { id: "c9", type: "action", label: "Taps Buy" },
        { id: "c10", type: "screen", label: "Position tracked" },
      ],
    ],
  },
  {
    name: "Act on a sudden price move",
    persona: "Phase 1 · Sam — Active Trader",
    goal: "Respond to a sharp rally, drop, or rebound while the timing is still actionable.",
    nodes: [
      { id: "a1", type: "screen", label: "Telegram chat" },
      { id: "a2", type: "action", label: "Receives Rally, Drop, or Bounce" },
      { id: "a3", type: "screen", label: "Price-stage alert card" },
      { id: "a4", type: "action", label: "Reads what happened & why" },
      { id: "a5", type: "action", label: "Opens live chart" },
      { id: "a6", type: "screen", label: "Chart view" },
    ],
    branchFrom: "a6",
    branches: [
      [
        { id: "a7", type: "action", label: "Taps Buy or Sell" },
        { id: "a8", type: "screen", label: "Position updated" },
      ],
      [
        { id: "a11", type: "action", label: "Dismisses alert" },
        { id: "a12", type: "screen", label: "Back to chat" },
      ],
    ],
  },
  {
    name: "Catch up after stepping away",
    persona: "Phase 1–2 · Alex — Power Trader",
    goal: "Review missed alerts and recent accuracy quickly before deciding whether to trade.",
    nodes: [{ id: "r1", type: "screen", label: "Telegram chat" }],
    branchFrom: "r1",
    branches: [
      [
        { id: "r2", type: "action", label: "Runs Catchup summary" },
        { id: "r3", type: "screen", label: "Session summary report" },
        { id: "r4", type: "action", label: "Opens top performer" },
        { id: "r5", type: "screen", label: "Live price chart" },
        { id: "r6", type: "action", label: "Places buy order" },
      ],
      [
        { id: "r7", type: "action", label: "Runs Win Rate check" },
        { id: "r8", type: "screen", label: "Alert accuracy report" },
        { id: "r9", type: "action", label: "Opens top performer" },
        { id: "r10", type: "screen", label: "Live price chart" },
        { id: "r11", type: "action", label: "Places buy order" },
      ],
    ],
  },
  {
    name: "Full-suite loop: check market energy → spot a rebound → trade beside the chart",
    persona: "Phase 3–5 · Alex & Sam (Connected Suite)",
    goal: "Confirm the market is active in MansAI, spot a vetted rebound in Bottom Watch, and execute zero-fee via CC Trade without switching tabs.",
    nodes: [
      { id: "s1", type: "screen", label: "MansAI Radar" },
      { id: "s2", type: "action", label: "Checks 90-day market activity" },
      { id: "s3", type: "screen", label: "Bottom Watch" },
      { id: "s4", type: "action", label: "Spots token rebounding off floor" },
      { id: "s5", type: "screen", label: "Chart + CC Trade Panel" },
    ],
    branchFrom: "s5",
    branches: [
      [
        { id: "s6", type: "action", label: "Checks live buy pressure & buys" },
        { id: "s7", type: "screen", label: "Filled + synced to Telegram" },
      ],
      [
        { id: "s8", type: "action", label: "Sets +20% rebound alert" },
        { id: "s9", type: "screen", label: "Desktop alert when triggered" },
      ],
    ],
  },
];

const SUITE_PRODUCTS = [
  {
    id: "tg-bot",
    num: "01",
    name: "TG Alert Bot",
    shortName: "TG Bot",
    layer: "DETECT · REAL-TIME ALERTS",
    surfaces: "Telegram · 4 Networks (Solana, Base, BSC, Robinhood)",
    accent: "#52B788",
    tagline:
      "Real-time market alerts inside Telegram — turning chaotic token launches into clear, scannable cards.",
    problem:
      "Crypto tokens can surge and collapse in minutes across multiple networks. Traders either miss key moments when they step away from charts, or burn out inside noisy chat alerts that lack context and clear next actions.",
    decisions: [
      {
        title: "Plain chart-stage language",
        detail:
          "Replaced technical jargon with intuitive price stages (New Listing → Rally → Drop → Bounce → Recovery) and displayed total market value (market cap) consistently on every card.",
      },
      {
        title: "Predictable mobile card layout",
        detail:
          "Locked every alert into one scannable reading order inside Telegram: what happened → why it triggered → current market value & activity → network label → one-tap chart and trade actions.",
      },
      {
        title: "Task-based settings & strict rules",
        detail:
          "Grouped dozens of scattered slash commands into clear settings categories and enforced a 'no silent overrides' rule after an automatic threshold change eroded trader trust.",
      },
      {
        title: "Honest review reports",
        detail:
          "Built separate Catchup, Win Rate (+15m and +1h follow-ups), Accuracy, and Simulated Profit/Loss reports so exciting alerts are never confused with guaranteed profits.",
      },
    ],
    handoff:
      "Feeds a live stream of structured market events directly into Trading Agent and Bottom Watch.",
  },
  {
    id: "trading-agent",
    num: "02",
    name: "Trading Agent (Work in Progress)",
    shortName: "Trading Agent",
    layer: "VALIDATE · AI GUARDRAILS (WIP)",
    surfaces: "Autonomous AI Loop · Live Web Dashboard · Telegram Reviews",
    accent: "#7B8CFF",
    tagline:
      "Explainable AI trading powered by live 1-minute chart checks, strict safety rules, and weekly self-reviews.",
    problem:
      "Unchecked AI trading is risky in volatile markets: models often chase sudden price spikes, miss scam warning signs, and hide why they bought — making mistakes hard to diagnose or trust.",
    decisions: [
      {
        title: "Chart sanity checks before AI decisions",
        detail:
          "Built a dedicated 1-minute chart analyzer that automatically blocks buying into vertical price spikes, free-falling crashes, and slow bleed-outs before the AI can open a trade.",
      },
      {
        title: "Hard-coded safety guardrails",
        detail:
          "Surrounded AI trade proposals with transparent risk rules: verified locked trading pools, ownership concentration limits (top 10 holders ≤35%), creator-sell checks, automatic profit targets (+100% / +300%), and confirmed stop-losses.",
      },
      {
        title: "Live paper-trading dashboard",
        detail:
          "Designed a real-time web board showing open simulated positions, active safety rules, queued candidates, and total profit/loss so operators can supervise the AI effortlessly.",
      },
      {
        title: "Weekly AI self-reviews",
        detail:
          "Every week the agent reviews its own closed trades and writes plain-English post-mortems, turning real mistakes into sharper safety rules for the next cycle.",
      },
    ],
    handoff:
      "Stress-tests alert quality with simulated money and turns proven rules into better human trading workflows.",
  },
  {
    id: "sol-trade-bot",
    num: "03",
    name: "Sol Trading Bot + CC Trade",
    shortName: "Sol Trading Bot",
    layer: "EXECUTE · ZERO-FEE TRADING",
    surfaces: "Telegram Bot · Floating Chrome Chart Panel (7 Chart Sites)",
    accent: "#2DD4BF",
    tagline:
      "Zero-fee trading across Telegram and a floating browser panel — while private keys stay safely on your computer.",
    problem:
      "Popular Telegram trading bots charge roughly 1% on every buy and sell while forcing traders to constantly copy-paste token addresses back and forth between price charts and chat apps.",
    decisions: [
      {
        title: "Floating trade panel right on the chart",
        detail:
          "Created CC Trade, a floating Chrome extension that appears on 7 major chart sites and automatically detects whichever token you're viewing — letting you trade directly beside the live candles.",
      },
      {
        title: "Live 1-second buy/sell pressure bar",
        detail:
          "Placed a real-time green-vs-red buying pressure bar directly above the quick-buy buttons so traders can feel momentum shifting without checking another tab.",
      },
      {
        title: "Everyday order shorthand & safety cues",
        detail:
          "Let traders set automatic profit targets and safety stops in plain shorthand (like '2x' or '-30%'), clearly separated practice mode from pulsing red LIVE mode, and kept wallet keys strictly local on the user's Mac.",
      },
      {
        title: "Synced mobile & desktop records",
        detail:
          "Every trade placed in the browser panel instantly posts a confirmation in Telegram, automatically retries dropped transactions, and generates shareable profit/loss recap cards.",
      },
    ],
    handoff:
      "Turns insights from TG Bot, MansAI, and Bottom Watch into fast, zero-platform-fee trades.",
  },
  {
    id: "trench-pulse",
    num: "04",
    name: "MansAI",
    shortName: "MansAI",
    icon: "/images/projects/crypto-alert-system/mansai-icon.png",
    layer: "SENSE · MARKET ACTIVITY",
    surfaces: "Installable iPhone Web App · Native macOS Desktop App",
    accent: "#F59E0B",
    tagline:
      "A real-time market thermometer that tells you if traders are actually active before you risk a dollar.",
    problem:
      "Traders lose the most money trying to force trades when the market is quiet. Checking overall trading volume across four blockchain networks takes too many browser tabs and lacks historical context.",
    decisions: [
      {
        title: "90-day historical baseline meter",
        detail:
          "Translated raw streaming volume into a 0–100 Pulse Score and four clear states (Quiet · Normal · Picking Up · Ripping) anchored to a 90-day Low / Mid / High gauge.",
      },
      {
        title: "Compact side-window layout & sticky gauge",
        detail:
          "Compressed headers and timeframe buttons to fit narrow side-docked desktop windows and iPhones, pinning a mini 90-day meter to the top bar as you scroll through active tokens.",
      },
      {
        title: "Dollar-weighted momentum & one-tap links",
        detail:
          "Added dollar-weighted buy/sell bars with a bright white 50% midpoint under each top mover, plus bold market value text, token age tags, direct chart links, and one-tap address copy.",
      },
      {
        title: "Automatic noise filtering + desktop alerts",
        detail:
          "Filtered out stablecoins, major blue-chip assets, fake bot volume, and concentrated scam pools — delivered as both an iPhone home-screen app and a floating macOS app with gentle non-intrusive notifications.",
      },
    ],
    handoff:
      "Gives the whole suite a quick 'go / wait' read on overall market health before looking at individual tokens.",
  },
  {
    id: "bottom-watch",
    num: "05",
    name: "Bottom Watch",
    shortName: "Bottom Watch",
    layer: "HUNT · REBOUND RADAR",
    surfaces: "Live Web Radar · Native macOS Desktop App",
    accent: "#FF4D3D",
    tagline:
      "A vetted rebound radar created directly to solve Phase 1's missed-bounce problem.",
    problem:
      "Early research showed traders struggled to spot genuine recoveries after a sharp price drop — either missing the turn completely or getting trapped in scam tokens that collapse and never bounce back.",
    decisions: [
      {
        title: "Built-in quality filters",
        detail:
          "Combined recent price-drop alerts with live trending feeds, automatically hiding weak or suspicious tokens using minimum market-activity thresholds ($150K+ peak value, proven launch volume, and distributed ownership).",
      },
      {
        title: "Accurate post-peak floor tracking",
        detail:
          "Fixed floor calculations to measure the true lowest price strictly after a token's peak — ignoring launch-minute price spikes that previously made small dips look like giant rebounds.",
      },
      {
        title: "Visual peak-to-floor progress bar",
        detail:
          "Summarized each token's drop and recovery on a single horizontal range bar with bold white floor values, available pool liquidity, and quick sort/filter controls.",
      },
      {
        title: "Custom rebound alerts & desktop banners",
        detail:
          "Let traders arm custom alerts (e.g., notify me when a vetted token rises +15% or +25% off its floor) with a saved alert history, clear offline notices, and clickable macOS banner notifications.",
      },
    ],
    handoff:
      "Surfaces confirmed rebounds ready for fast entry through Sol Trading Bot and CC Trade.",
  },
];

const TRENCHPULSE_ITERATIONS = [
  {
    step: "01",
    phase: "Baseline Context",
    title: "From Raw Volume Numbers to a 90-Day Historical Gauge",
    change:
      "Started as a simple Solana volume counter ('SolPulse'); quickly redesigned the hero around a 90-day Low / Mid / High gauge with a clear multiplier (e.g., 0.67× normal).",
    rationale:
      "A raw figure like '$9.4M traded in 5 minutes' means nothing without context. Comparing live activity against the past 90 days lets anyone tell whether the market is dead or heating up in under one second.",
  },
  {
    step: "02",
    phase: "Multi-Network Expansion",
    title: "Expanded to 4 Networks with Live Status Dots in the Tabs",
    change:
      "Rebranded as a multi-chain radar (now MansAI) and added tabs for Solana, BSC, Base, and Robinhood Chain — putting a live red/amber/green activity dot directly inside each tab.",
    rationale:
      "Trading attention constantly rotates between networks when one slows down. Embedding live status dots in the top tabs lets traders spot where momentum is moving without clicking through four empty screens.",
  },
  {
    step: "03",
    phase: "Compact Layout",
    title: "Trimmed Vertical Chrome + Added a Sticky Mini Gauge",
    change:
      "Removed a redundant summary tile so the buy/sell bar spanned full width, slimmed the timeframe selector, tightened the hero card, prioritized Movers in the bottom nav, and pinned a mini 90-day gauge to the header on scroll.",
    rationale:
      "Traders usually dock MansAI in a narrow side window beside their main chart or check it on an iPhone. Compressing the header brought the Top 10 active tokens into immediate view while keeping market health pinned as you scroll.",
  },
  {
    step: "04",
    phase: "Faster Scanning",
    title: "Bold Market Value, Token Age Tags & One-Tap Chart Links",
    change:
      "Replaced technical exchange labels with simple token age pills (7m, 1h, 43m), styled market value in bold white, and placed a direct chart link plus one-tap address copy button on every row.",
    rationale:
      "During a fast move, knowing a token is 8 minutes old and worth $31K matters much more than which exchange hosts it. Putting chart and copy actions inline saved two extra clicks per token.",
  },
  {
    step: "05",
    phase: "Honest Momentum",
    title: "Dollar-Weighted Buy/Sell Bars + Clear 50% Midpoint Line",
    change:
      "Added an inline green/red buy-vs-sell bar beneath each Top 10 mover, made the 50% divider a crisp solid white line, and switched the calculation from trade count to actual dollar volume.",
    rationale:
      "Automated bots can fake 80% green buy counts using hundreds of $1 micro-trades while large holders quietly sell. Weighting bars by real dollars with a bright 50% centerline makes true buying strength obvious at a glance.",
  },
  {
    step: "06",
    phase: "Cleaner Feeds",
    title: "Automatically Filtering Out Blue Chips, Fake Volume & Scams",
    change:
      "Filtered out stablecoins, major legacy assets, tokenized stocks, suspicious wallet clusters, overly concentrated ownership (≥50% in top 10 wallets), and repeat scam factories — removing cluttered warning badges once automated filtering proved reliable.",
    rationale:
      "A discovery radar loses credibility the instant a stablecoin or fake-volume scam takes the #1 spot. Filtering junk quietly upstream keeps the interface calm instead of covering bad rows in warning labels.",
  },
  {
    step: "07",
    phase: "Calibration & Desktop App",
    title: "Preventing False Blocks on Real Breakouts + Native macOS App",
    change:
      "Tuned scam filters so legitimate fast-moving launches stopped getting accidentally hidden, added minimum activity floors, aligned rankings with live market ground truth, and shipped a floating macOS app with gentle corner notifications.",
    rationale:
      "Over-filtering hurts trust just as much as under-filtering: missing a genuine breakout makes a trader stop using the tool. Balancing strict scam protection with zero missed winners — plus non-intrusive desktop alerts — made it dependable all day.",
  },
];

const BOTTOM_WATCH_ITERATIONS = [
  {
    step: "01",
    phase: "Solving a Phase-1 Gap",
    title: "Dedicated Rebound Radar Built Read-Only on Bot Logs",
    change:
      "Built a standalone view that combines recent price-drop alerts with live trending tokens — showing each token's peak value, lowest point after the drop, and current price in one calm list without altering the alert bot.",
    rationale:
      "Phase-1 user feedback showed traders missing recoveries between a sharp drop and a full rally. Giving rebounds their own dedicated screen kept slow floor formations from getting buried under chat messages.",
  },
  {
    step: "02",
    phase: "Accurate Floor Math",
    title: "Measuring True Post-Peak Lows (Ignoring Launch Spikes)",
    change:
      "Rebuilt floor tracking using live price candles so launch-minute prices before a token's peak are ignored, and added smart lookback logic when a token hits a new high after a smaller dip.",
    rationale:
      "Counting a token's opening launch price as its 'floor' made slight pullbacks look like +400% rebounds. Accurate post-peak floor math restored honest risk-to-reward judgment.",
  },
  {
    step: "03",
    phase: "Quality Gates & Trust",
    title: "Vetting Rules + Showing Exactly How Many Junk Tokens Were Hidden",
    change:
      "Added quality minimums ($150K+ peak market value, proven launch activity, and <50% top-10 ownership) and displayed the exact filter tally right in the header ('37 shown · 93 hidden').",
    rationale:
      "Low-effort scams routinely drop 99% and never recover; listing them encourages costly early buys. Showing the exact filter rules and how many low-quality tokens were filtered out makes the curation transparent rather than a black box.",
  },
  {
    step: "04",
    phase: "2-Second Scannability",
    title: "Bold White Floor Values, Liquidity Line & Visual Range Bar",
    change:
      "Upgraded the 'Low' value from faint small text to bold white, added available pool liquidity right under market value and 5-minute volume, expanded age filters to a full month, and highlighted live position with a glowing dot on a Low-to-High range bar.",
    rationale:
      "Rebound traders check two facts first: where the price floor is and whether there is enough liquidity to buy and sell safely. Making the floor bold white and plotting recovery visually cut scanning time to under two seconds per token.",
  },
  {
    step: "05",
    phase: "Hands-Off Discipline",
    title: "Custom Rebound Alerts, Saved History, Offline Notice & macOS App",
    change:
      "Added selectable rebound triggers (+10% to +100% above the floor) with green active highlights, a collapsible Stored Alerts history drawer, a clear offline banner when the host Mac sleeps, secure remote sharing, and a native macOS floating app.",
    rationale:
      "Staring at a falling chart tempts traders into buying too early. Arming a +15% or +25% confirmation alert — backed by a saved history and clickable desktop toasts — replaces anxious screen-watching with disciplined patience.",
  },
];

const SUITE_PRINCIPLES = [
  {
    num: "01",
    title: "Put every job on its best surface",
    body: "Instead of forcing every task into one crowded web app, each workflow lives where it feels most natural: Telegram for quick mobile alerts, a floating browser panel beside live charts, an iPhone app for market checks, and native macOS windows for ambient monitoring.",
  },
  {
    num: "02",
    title: "Speed and data freshness are UX",
    body: "A missed alert, delayed price quote, or silent connection drop looks identical to 'nothing happening.' Live timestamps, streaming updates, automatic retries, and clear offline banners are treated as core interface design.",
  },
  {
    num: "03",
    title: "Safety rails make speed trustworthy",
    body: "Whether delegating to an AI agent or clicking one-tap buy buttons, visible guardrails (chart sanity checks, scam filters, clear practice vs. pulsing LIVE modes, local-only keys) prevent speed from turning into expensive mistakes.",
  },
  {
    num: "04",
    title: "One consistent language across all 5 apps",
    body: "Market value units, price stages (New Listing, Rally, Drop, Bounce), semantic green/red indicators, and one-tap chart links behave identically from Telegram alerts to Bottom Watch and CC Trade.",
  },
  {
    num: "05",
    title: "Scannable on top, auditable underneath",
    body: "Top layers answer the 2-second question (Market Pulse gauge, Peak-to-Floor bar, Buy Pressure bar); deeper layers open full logs, safety checks, accuracy scores, and weekly AI reviews.",
  },
  {
    num: "06",
    title: "Real user pain sparked each new product",
    body: "Every app in the suite grew out of observed Phase-1 friction: 1% bot fees led to Sol Trading Bot, slow-market losses led to MansAI, and missed post-drop recoveries led to Bottom Watch.",
  },
];

export const ProductMockup = ({ id }) => {
  if (id === "trench-pulse") {
    return (
      <div className="mc-real-shot-frame mc-real-shot-compact">
        <div className="mc-real-shot-bar">
          <img className="mc-real-shot-icon" src="/images/projects/crypto-alert-system/mansai-icon.png" alt="" aria-hidden="true" />
          <span>Live Capture · MansAI Mobile / macOS</span>
          <span className="mc-mock-pill mc-pill-amber">SHIPPED UI</span>
        </div>
        <div className="mc-real-shot-scroll">
          <img
            src="/images/projects/crypto-alert-system/mansai-home.png"
            alt="MansAI live multi-network volume radar showing 90-day activity gauge and top active tokens"
            className="mc-real-shot-img"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  if (id === "bottom-watch") {
    return (
      <div className="mc-real-shot-frame mc-real-shot-compact">
        <div className="mc-real-shot-bar">
          <span className="mc-mock-dot" style={{ background: "#FF4D3D" }}></span>
          <span>Live Capture · Bottom Watch Radar</span>
          <span className="mc-mock-pill mc-pill-coral">SHIPPED UI</span>
        </div>
        <div className="mc-real-shot-scroll">
          <img
            src="/images/projects/crypto-alert-system/bottom-watch-live.png"
            alt="Bottom Watch live rebound radar labelled Solana only, showing peak-to-floor progress bars, a Filters button with active filter pills, liquidity, and an armed bounce alert"
            className="mc-real-shot-img"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  if (id === "tg-bot") {
    return (
      <div className="mc-real-shot-frame">
        <div className="mc-real-shot-bar">
          <span className="mc-mock-dot" style={{ background: "#52B788" }}></span>
          <span>Live Capture · MansAI Telegram Alert Card</span>
          <span className="mc-mock-pill mc-pill-green">SHIPPED UI</span>
        </div>
        <div className="mc-tg-real-wrap">
          <img
            src="/images/projects/crypto-alert-system/toly-seed.png"
            alt="Real MansAI Telegram Pump Alert card showing network name, starting and current market value, 5-minute trading volume, and chart link"
            className="mc-real-shot-img"
            loading="lazy"
          />
        </div>
        <div className="mc-tg-real-foot">
          <div className="mc-lifecycle-strip">
            <span>New Listing</span>
            <span>→</span>
            <span className="is-hl">Rally</span>
            <span>→</span>
            <span>Drop</span>
            <span>→</span>
            <span>Bounce</span>
            <span>→</span>
            <span>Recovery</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "trading-agent") {
    return (
      <div className="mc-suite-mock mc-mock-agent">
        <div className="mc-mock-topbar">
          <span className="mc-mock-dot" style={{ background: "#7B8CFF" }}></span>
          <span>AI Trade Decision Pipeline</span>
          <span className="mc-mock-pill mc-pill-indigo">SIMULATED · LIVE</span>
        </div>
        <div className="mc-agent-pipeline">
          <div className="mc-agent-step">
            <span className="mc-agent-step-k">01 · SIGNAL</span>
            <strong>Bounce Alert</strong>
            <small>From TG Bot</small>
          </div>
          <div className="mc-agent-arrow">→</div>
          <div className="mc-agent-step">
            <span className="mc-agent-step-k">02 · CHART CHECK</span>
            <strong>1-Min Trend Gate</strong>
            <small>Blocks hype spikes</small>
          </div>
          <div className="mc-agent-arrow">→</div>
          <div className="mc-agent-step is-accent">
            <span className="mc-agent-step-k">03 · GUARDRAILS</span>
            <strong>Risk Passed</strong>
            <small>Locked pool · Fair ownership</small>
          </div>
        </div>
        <div className="mc-agent-rules">
          <span>Target 1: +100% (Sell 50%)</span>
          <span>Target 2: +300% (Sell 30%)</span>
          <span>Safety Stop: -40%</span>
          <span>Weekly AI Review</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mc-suite-mock mc-mock-cctrade">
      <div className="mc-cc-head">
        <div className="mc-cc-brand">
          <strong>CC</strong> <span>Trade</span>
          <em className="mc-cc-live-badge">● LIVE</em>
        </div>
        <span className="mc-cc-fee">0% PLATFORM FEE</span>
      </div>
      <div className="mc-cc-orderflow">
        <div className="mc-cc-of-head">
          <span>LIVE BUY VS. SELL PRESSURE</span>
          <span className="mc-cc-of-pct">68% BUYS · 142 / 67 TRADES</span>
        </div>
        <div className="mc-cc-of-bar">
          <div className="mc-cc-of-fill" style={{ width: "68%" }}></div>
          <div className="mc-cc-of-mid"></div>
        </div>
      </div>
      <div className="mc-cc-grid">
        <span className="mc-cc-buy">0.25 SOL</span>
        <span className="mc-cc-buy">0.5 SOL</span>
        <span className="mc-cc-buy">1.0 SOL</span>
        <span className="mc-cc-sell">SELL 50%</span>
      </div>
      <div className="mc-cc-foot">
        <span>Auto Target: 2x · Safety Stop: -30%</span>
        <span>Keys Stay on Your Mac</span>
      </div>
    </div>
  );
};

export const SproutSuiteStudy = ({ phase1Evidence = null }) => {
  const [activeId, setActiveId] = useState(SUITE_PRODUCTS[0].id);
  const [activeIterApp, setActiveIterApp] = useState("trenchpulse");

  const activeProduct =
    SUITE_PRODUCTS.find((p) => p.id === activeId) || SUITE_PRODUCTS[0];

  const activeIterations =
    activeIterApp === "trenchpulse"
      ? TRENCHPULSE_ITERATIONS
      : BOTTOM_WATCH_ITERATIONS;

  return (
    <div className="mc-suite-study">
      {/* 1. Chronological Evolution Map (Build Order: Phase 1 → Phase 5) */}
      <section className="mc-suite-block">
        <div className="mc-suite-header">
          <span className="mc-section-eyebrow">
            Build Chronology · From Single Bot to 5-Product Suite
          </span>
          <h2 className="mc-suite-heading">
            How MansAI Evolved: Alerts → AI Agent → Execution → Live Radars
          </h2>
          <p className="mc-suite-lead">
            MansAI didn&apos;t start as five apps. It began with one Telegram
            alert bot, and each real trading bottleneck uncovered in production
            sparked the next product — culminating in a closed-loop ecosystem
            sharing one live signal stream and design language.
          </p>
        </div>

        <div className="mc-eco-flow">
          {[
            {
              stage: "PHASE 01 · DETECT",
              question: "Started with real-time chat alerts",
              products: [{ id: "tg-bot", label: "TG Alert Bot", sub: "4-Network Chat Alerts" }],
            },
            {
              stage: "PHASE 02 · VALIDATE",
              question: "Added AI checks & safety guardrails",
              products: [{ id: "trading-agent", label: "Trading Agent", sub: "AI Checks + Paper Reviews" }],
            },
            {
              stage: "PHASE 03 · EXECUTE",
              question: "Removed 1% fees & tab switching",
              products: [{ id: "sol-trade-bot", label: "Sol Trading Bot", sub: "Telegram + CC Trade Panel" }],
            },
            {
              stage: "PHASE 04–05 · RADARS",
              question: "Solved dead-market & rebound blind spots",
              products: [
                { id: "trench-pulse", label: "MansAI", sub: "90-Day Market Activity" },
                { id: "bottom-watch", label: "Bottom Watch", sub: "Vetted Rebound Radar" },
              ],
            },
          ].map((col) => (
            <div key={col.stage} className="mc-eco-col">
              <div className="mc-eco-stage">{col.stage}</div>
              <div className="mc-eco-q">{col.question}</div>
              <div className="mc-eco-nodes">
                {col.products.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    className={`mc-eco-node ${activeId === prod.id ? "is-active" : ""}`}
                    onClick={() => {
                      setActiveId(prod.id);
                      const el = document.getElementById("sprout-suite-explorer");
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
                    }}
                  >
                    <strong>{prod.label}</strong>
                    <span>{prod.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Who We Designed For — Research & Personas */}
      <section className="mc-suite-block">
        <div className="mc-suite-header">
          <span className="mc-section-eyebrow">
            Users &amp; Research · Grounded in Live Sessions
          </span>
          <h2 className="mc-suite-heading">Who We Designed For</h2>
          <p className="mc-suite-lead">
            Shaped by 4 trader discovery interviews, 12 product-design sessions,
            real incident screenshots, accuracy snapshots, and continuous daily
            use. These three behavioral user types guided every design tradeoff
            across the five products.
          </p>
        </div>

        <div className="mc-personas-grid">
          {SUITE_PERSONAS.map((persona) => (
            <article key={persona.num} className="mc-persona-card">
              <div className="mc-persona-head">
                <span
                  className="mc-persona-num"
                  style={{ color: persona.accent }}
                >
                  {persona.num}
                </span>
                <span className="mc-persona-role">{persona.role}</span>
              </div>
              <h3 className="mc-persona-name">{persona.name}</h3>
              <p className="mc-persona-summary">{persona.summary}</p>
              <div className="mc-persona-pain">
                <span className="mc-persona-pain-label">Core Pain</span>
                <p>{persona.pain}</p>
              </div>
              <div className="mc-persona-surfaces">{persona.surfaces}</div>
            </article>
          ))}
        </div>

        <p className="mc-persona-footnote">
          <strong>Research note:</strong> These personas are practical behavioral
          segments drawn from 4 discovery interviews, live trading sessions, and
          product logs — used to guide design priorities rather than representing
          a large-scale demographic survey.
        </p>
      </section>

      {/* 3. Core User Flows */}
      <section className="mc-suite-block">
        <div className="mc-suite-header">
          <span className="mc-section-eyebrow">
            Interaction Architecture · Screen / Action Flows
          </span>
          <h2 className="mc-suite-heading">Core User Flows</h2>
          <p className="mc-suite-lead">
            Mapped in screen / action notation — Midnight cards represent app
            screens or states, and coral-pinned pills represent trader decisions
            across Telegram, MansAI, Bottom Watch, and CC Trade.
          </p>
        </div>

        <div className="user-flows-legend" aria-hidden="true">
          <span className="user-flows-legend-item user-flows-legend-screen">
            Screen / state
          </span>
          <span className="user-flows-legend-item user-flows-legend-action">
            User action
          </span>
        </div>

        <div className="user-flows-list">
          {SUITE_USER_FLOWS.map((flow, flowIdx) => (
            <article key={flow.name} className="user-flow-block mc-flow-card">
              <header className="user-flow-header">
                <span className="user-flow-index" aria-hidden="true">
                  {String(flowIdx + 1).padStart(2, "0")}
                </span>
                <div className="user-flow-heading">
                  <h3 className="user-flow-name">{flow.name}</h3>
                  {flow.persona && (
                    <p className="user-flow-persona">{flow.persona}</p>
                  )}
                  {flow.goal && <p className="user-flow-goal">{flow.goal}</p>}
                </div>
              </header>
              <SproutUserFlowMap flow={flow} mapId={`suite-flow-${flowIdx}`} />
            </article>
          ))}
        </div>
      </section>

      {/* 4. Phase 1 Foundational Research & Evidence (Chronological Starting Point) */}
      {phase1Evidence && (
        <section className="mc-suite-block">
          <div className="mc-phase1-divider">
            <span className="mc-section-eyebrow">Phase 01 · Where MansAI Began</span>
            <h3>
              TG Alert Bot Research, Real Incidents &amp; Telegram Design Rules
            </h3>
            <p>
              Everything in the suite grew out of this first product — trader
              interviews, live incident fixes, chat-card hierarchy rules, and
              honest win-rate reporting that revealed exactly what needed to be
              built next.
            </p>
          </div>
          {phase1Evidence}
        </section>
      )}

      {/* 5. Interactive 5-Product UX Explorer (Chronological Phases 01 → 05) */}
      <section id="sprout-suite-explorer" className="mc-suite-block">
        <div className="mc-suite-header">
          <span className="mc-section-eyebrow">
            Phases 01 → 05 · Chronological Product Breakdown
          </span>
          <h2 className="mc-suite-heading">Inside All Five Products</h2>
        </div>

        <div className="mc-suite-tabs" role="tablist" aria-label="MansAI product suite">
          {SUITE_PRODUCTS.map((prod) => {
            const isAct = prod.id === activeId;
            return (
              <button
                key={prod.id}
                type="button"
                role="tab"
                aria-selected={isAct}
                className={`mc-suite-tab ${isAct ? "is-active" : ""}`}
                onClick={() => setActiveId(prod.id)}
              >
                <span className="mc-suite-tab-num">{prod.num}</span>
                <span className="mc-suite-tab-name">
                  {prod.icon && <img className="mc-suite-tab-icon" src={prod.icon} alt="" aria-hidden="true" />}
                  {prod.shortName}
                </span>
              </button>
            );
          })}
        </div>

        <div key={activeProduct.id} className="mc-suite-panel">
          <div className="mc-suite-panel-top">
            <div className="mc-suite-panel-copy">
              <div className="mc-suite-meta-line">
                <span style={{ color: activeProduct.accent }}>
                  {activeProduct.num} · {activeProduct.layer}
                </span>
                <span className="mc-suite-surfaces">{activeProduct.surfaces}</span>
              </div>
              <h3 className="mc-suite-product-title">{activeProduct.name}</h3>
              <p className="mc-suite-product-tagline">{activeProduct.tagline}</p>

              <div className="mc-suite-problem-box">
                <span className="mc-suite-box-label">User Problem</span>
                <p>{activeProduct.problem}</p>
              </div>
            </div>

            <div className="mc-suite-panel-visual">
              <ProductMockup id={activeProduct.id} />
              <div className="mc-suite-handoff">
                <span className="mc-suite-handoff-label">Suite Connection</span>
                <span>{activeProduct.handoff}</span>
              </div>
            </div>
          </div>

          <div className="mc-suite-decisions-grid">
            {activeProduct.decisions.map((d, idx) => (
              <div key={idx} className="mc-suite-decision-card">
                <span className="mc-suite-decision-idx">0{idx + 1}</span>
                <h4>{d.title}</h4>
                <p>{d.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Live Product Gallery: Phases 4 & 5 in Production */}
      <section className="mc-suite-block">
        <div className="mc-suite-header">
          <span className="mc-section-eyebrow">
            Phases 04 &amp; 05 · Shipped Live Interfaces
          </span>
          <h2 className="mc-suite-heading">
            MansAI &amp; Bottom Watch in Production
          </h2>
          <p className="mc-suite-lead">
            Both tools run live as lightweight mobile web apps and native macOS
            desktop apps — shaped specifically for narrow side-docked windows
            beside price charts and quick one-handed phone checks.
          </p>
        </div>

        <div className="mc-gallery-grid">
          <figure className="mc-gallery-card">
            <div className="mc-gallery-img-wrap">
              <img
                src="/images/projects/crypto-alert-system/mansai-home.png"
                alt="MansAI Home view showing 4 network tabs, 90-day volume gauge, and top active tokens"
                className="mc-gallery-img"
                loading="lazy"
              />
            </div>
            <figcaption className="mc-gallery-caption">
              <span className="mc-gallery-tag">MANSAI · PULSE HOME</span>
              <p>
                Four network tabs with live activity dots, a 90-day Low / Mid /
                High market gauge, and the most active organic tokens right
                above the fold.
              </p>
            </figcaption>
          </figure>

          <figure className="mc-gallery-card">
            <div className="mc-gallery-img-wrap">
              <img
                src="/images/projects/crypto-alert-system/mansai-movers.png"
                alt="MansAI scrolled view showing the pinned mini 90-day gauge above top movers with dollar-weighted buy/sell bars"
                className="mc-gallery-img"
                loading="lazy"
              />
            </div>
            <figcaption className="mc-gallery-caption">
              <span className="mc-gallery-tag">MANSAI · STICKY GAUGE + MOMENTUM</span>
              <p>
                Scrolling collapses the hero into a pinned 90-day gauge above
                dollar-weighted buy/sell pressure bars and one-tap chart and
                copy actions.
              </p>
            </figcaption>
          </figure>

          <figure className="mc-gallery-card">
            <div className="mc-gallery-img-wrap">
              <img
                src="/images/projects/crypto-alert-system/mansai-settings.png"
                alt="MansAI Settings sheet: choose which chains to show, Pulse list size (top 10, 15 or 20), and bounce, dip and base-breakout alert levels, with a note that runner alerts run on the server"
                className="mc-gallery-img"
                loading="lazy"
              />
            </div>
            <figcaption className="mc-gallery-caption">
              <span className="mc-gallery-tag">MANSAI · SETTINGS</span>
              <p>
                One gear opens every preference: which chains get a tab, how
                many movers Pulse shows, and alert levels as single-tap pills.
                Runner alerts (2x / 3x / 5x / 10x off the bottom) run on the
                server, so they fire even with the app closed.
              </p>
            </figcaption>
          </figure>

          <figure className="mc-gallery-card">
            <div className="mc-gallery-img-wrap">
              <img
                src="/images/projects/crypto-alert-system/mansai-settings-status.png"
                alt="MansAI Settings, lower half: notification switches for runner alerts, late bounces and the chime, and a live data-status panel for GMGN trending, Jupiter live prices, data sources and the server"
                className="mc-gallery-img"
                loading="lazy"
              />
            </div>
            <figcaption className="mc-gallery-caption">
              <span className="mc-gallery-tag">MANSAI · NOTIFICATIONS + DATA STATUS</span>
              <p>
                Per-device notification switches keep noisy alerts in the log
                instead of the lock screen, and a live status panel shows at a
                glance whether any market-data feed is stale or paused.
              </p>
            </figcaption>
          </figure>

          <figure className="mc-gallery-card">
            <div className="mc-gallery-img-wrap">
              <img
                src="/images/projects/crypto-alert-system/bottom-watch-filters.png"
                alt="Bottom Watch on a narrow window with the Filters popup open: tap chips for liquidity, peak value, token age, and bounce, dip and base-breakout alerts, above removable filter pills"
                className="mc-gallery-img"
                loading="lazy"
              />
            </div>
            <figcaption className="mc-gallery-caption">
              <span className="mc-gallery-tag">BOTTOM WATCH · FILTERS POPUP</span>
              <p>
                On narrow side-docked windows, five dropdowns collapse into one
                Filters button. Active settings stay visible as removable pills,
                and every option is a single tap — alerts grouped last.
              </p>
            </figcaption>
          </figure>

          <figure className="mc-gallery-card mc-gallery-card-wide">
            <div className="mc-gallery-img-wrap mc-gallery-img-wrap-wide">
              <img
                src="/images/projects/crypto-alert-system/bottom-watch-live.png"
                alt="Bottom Watch live rebound radar labelled Solana only, with a sort menu, a Filters button and removable filter pills, an armed bounce alert, and peak-to-floor progress bars"
                className="mc-gallery-img"
                loading="lazy"
              />
            </div>
            <figcaption className="mc-gallery-caption">
              <span className="mc-gallery-tag">BOTTOM WATCH · REBOUND RADAR</span>
              <p>
                Quality-filtered list of tokens recovering from major drops —
                hidden scam count, bold white floor values, pool liquidity,
                visual recovery bars, and an armed bounce alert that fires the
                moment a token climbs 15% off its floor.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 6. Design Iterations & Rationale: MansAI + Bottom Watch */}
      <section className="mc-suite-block">
        <div className="mc-iter-header-row">
          <div className="mc-suite-header">
            <span className="mc-section-eyebrow">
              Iterative Craft · Decisions &amp; Rationale
            </span>
            <h2 className="mc-suite-heading">
              How MansAI &amp; Bottom Watch Evolved
            </h2>
            <p className="mc-suite-lead">
              Every visual and filtering iteration came directly from real
              trading friction — documented here with what changed and why each
              design decision mattered.
            </p>
          </div>

          <div
            className="mc-iter-switcher"
            role="tablist"
            aria-label="Choose product iteration log"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeIterApp === "trenchpulse"}
              className={`mc-iter-switch-btn ${
                activeIterApp === "trenchpulse" ? "is-active" : ""
              }`}
              onClick={() => setActiveIterApp("trenchpulse")}
            >
              MansAI · 7 Iterations
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeIterApp === "bottomwatch"}
              className={`mc-iter-switch-btn ${
                activeIterApp === "bottomwatch" ? "is-active" : ""
              }`}
              onClick={() => setActiveIterApp("bottomwatch")}
            >
              Bottom Watch · 5 Iterations
            </button>
          </div>
        </div>

        <div key={activeIterApp} className="mc-iter-timeline">
          {activeIterations.map((item) => (
            <article key={item.step} className="mc-iter-card">
              <div className="mc-iter-card-head">
                <span className="mc-iter-num">ITR {item.step}</span>
                <span className="mc-iter-phase">{item.phase}</span>
              </div>
              <h3 className="mc-iter-title">{item.title}</h3>
              <div className="mc-iter-body-grid">
                <div className="mc-iter-col">
                  <span className="mc-iter-col-label">What Changed</span>
                  <p>{item.change}</p>
                </div>
                <div className="mc-iter-col mc-iter-col-rationale">
                  <span className="mc-iter-col-label mc-label-coral">
                    UX Rationale
                  </span>
                  <p>{item.rationale}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Cross-Suite UX Principles (Closing Synthesis) */}
      <section className="mc-suite-block">
        <div className="mc-suite-header">
          <span className="mc-section-eyebrow">Closing Synthesis · Design System &amp; Strategy</span>
          <h2 className="mc-suite-heading">
            Six UX Principles Unifying the Suite
          </h2>
        </div>

        <div className="mc-principles-grid">
          {SUITE_PRINCIPLES.map((item) => (
            <div key={item.num} className="mc-principle-card">
              <span className="mc-principle-num">{item.num}</span>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Honest Conclusion & Trading Agent WIP Status */}
      <section className="mc-suite-block mc-wip-conclusion">
        <div className="mc-wip-head">
          <div>
            <span className="mc-section-eyebrow">
              Conclusion · Honest Outcomes &amp; Active Work
            </span>
            <h2 className="mc-suite-heading" style={{ marginBottom: "0.45rem" }}>
              Where MansAI Stands Today — &amp; Why Trading Agent Is Still a Work in Progress
            </h2>
          </div>
          <span className="mc-wip-badge">TRADING AGENT · PAPER MODE (WIP)</span>
        </div>

        <p className="mc-suite-lead" style={{ marginBottom: "1.5rem" }}>
          Four of the five tools — <strong>TG Alert Bot</strong>,{" "}
          <strong>Sol Trading Bot + CC Trade</strong>,{" "}
          <strong>MansAI</strong>, and <strong>Bottom Watch</strong> — are
          used daily for live market research and zero-fee manual trading.{" "}
          <strong>Trading Agent</strong>, however, remains strictly in simulated
          (&ldquo;paper&rdquo;) mode because autonomous performance is still
          underperforming.
        </p>

        <div className="mc-wip-summary-box">
          <span className="mc-wip-box-kicker">HOW IT&apos;S UNDERPERFORMING</span>
          <p>
            Even with strict safety filters and chart sanity checks, automated
            entries still lose more trades than they win — frequently hitting
            stop-losses (around &minus;40%) or timing out on slow price fades,
            leaving net simulated returns negative. Only a small share of
            automated entries break out into strong winners, and the highest-value
            exits still happen when a human steps in manually rather than relying
            on automated exit rules.
          </p>
        </div>

        <div className="mc-wip-reasons-grid">
          <article className="mc-wip-reason-card">
            <span className="mc-wip-reason-num">01 · SPEED VS. SAFETY</span>
            <h4>Waiting for data misses the move; buying early walks into traps</h4>
            <p>
              Brand-new tokens swing violently in their first 1–3 minutes.
              Waiting for full holder and safety checks often means buying late
              after the surge; buying immediately at launch exposes the agent to
              coordinated insider sell-offs before warning signs even appear.
            </p>
          </article>

          <article className="mc-wip-reason-card">
            <span className="mc-wip-reason-num">02 · ADVERSARIAL NOISE</span>
            <h4>Gamed launches &amp; thin liquidity distort automated signals</h4>
            <p>
              Early crypto markets are full of coordinated launch wallets and
              thin trading pools that can drain in seconds. Two charts that pass
              the exact same numeric filters can produce completely opposite
              outcomes moments later.
            </p>
          </article>

          <article className="mc-wip-reason-card">
            <span className="mc-wip-reason-num">03 · RIGID EXITS</span>
            <h4>Fixed stop-losses lack human judgment under volatility</h4>
            <p>
              Hard-coded stop-losses and time limits frequently sell right at a
              temporary dip or hold too long into a slow bleed — whereas human
              traders read live buy/sell pressure shifts and exit dynamically.
            </p>
          </article>

          <article className="mc-wip-reason-card">
            <span className="mc-wip-reason-num">04 · MARKET REGIME BLINDNESS</span>
            <h4>Trading during slow hours steadily erodes results</h4>
            <p>
              Taking every qualifying alert during quiet, low-volume sessions
              creates consistent drag. Diagnosing this exact gap is what led
              directly to building <strong>MansAI</strong> (market activity
              thermometer) and <strong>Bottom Watch</strong> (vetted rebounds
              instead of blind launch chasing).
            </p>
          </article>
        </div>

        <div className="mc-wip-next-bar">
          <strong>What&apos;s next:</strong> Wiring MansAI&apos;s 90-day
          activity score as a master pause switch during dead markets, feeding
          Bottom Watch&apos;s post-peak floor signals into the agent, and keeping
          real capital off-limits until paper results prove consistent across full
          market cycles.
        </div>
      </section>
    </div>
  );
};
