import React, { useEffect, useRef } from "react";
import { ProductMockup } from "./SproutSuiteStudy.jsx";
import { clamp, ease, mix, runScroll, useReducedMotion } from "./scrollKit";
import "./scrollJourney.css";
import "./mansaiStory.css";

/* One real coin (SOLdiers) told by the bot's own alerts, then the products its lessons led to.
   Every dollar figure comes from the alert cards shown beside it. */
const SHOTS = "/images/projects/crypto-alert-system/";
const STOPS = [
  {
    mc: 28735,
    label: "Launch",
    title: "A coin called SOLdiers goes live.",
    text: "The Telegram bot spots it, posts one card with the facts that matter, and adds it to the watchlist.",
    shot: "iso-soldiers.png",
    alt: "Telegram card: SOLdiers migrated at a $28,735 market cap",
  },
  {
    mc: 702118,
    label: "Rally · 2:00 AM",
    title: "It climbs while everyone sleeps.",
    text: "Same card layout, same reading order. You know what happened and why it fired in two seconds.",
    shot: "soldiers-seed.png",
    alt: "Telegram pump alert: SOLdiers at a $702,118 market cap",
  },
  {
    mc: 941264,
    label: "Drop · 4:20 PM",
    title: "It hits $1.97M, then loses half.",
    text: "The drop alert fired. But in between, the price had rebounded, and the bot never said a word.",
    shot: "soldiers-dump.png",
    alt: "Telegram dump alert: SOLdiers down 52.2% from a $1,968,243 high to $941,264",
  },
  {
    name: "Bottom Watch",
    label: "What the miss taught us",
    title: "So rebounds got their own screen.",
    text: "Bottom Watch tracks how far each coin fell, where it stopped, and when it starts to turn.",
    shot: "bottom-watch-live.png",
    alt: "Bottom Watch listing coins by how far they fell from their high",
  },
  {
    name: "MansAI",
    label: "Then a bigger question",
    title: "Is it worth trading at all right now?",
    text: "Slow markets cost traders the most. One gauge compares this moment with the last 90 days.",
    shot: "mansai-home.png",
    alt: "MansAI home screen with a quiet-market volume gauge",
  },
  {
    name: "CC Trade",
    label: "And then the trade itself",
    title: "Act on it without leaving the chart.",
    text: "A floating panel that knows which coin you're looking at, with no platform fee.",
    mock: "cc-trade",
  },
];

const STEP = 1;
const LAST = STOPS.length - 1;
const HOLD = 0.2;
const PEAK = 1968243;

// Chart points, placed by market cap on a log scale. The line between alerts is simplified.
const y = (mc) => 330 - (Math.log(mc / 28735) / Math.log(PEAK / 28735)) * 270;
const PTS = [
  { x: 40, y: y(28735), text: "$28.7K" },
  { x: 420, y: y(702118), text: "$702K" },
  { x: 700, y: y(PEAK), text: "$1.97M" },
  { x: 880, y: y(941264), text: "$941K" },
];
const SEGMENTS = PTS.slice(1).map((b, i) => {
  const a = PTS[i];
  const m = (a.x + b.x) / 2;
  return `M${a.x} ${a.y} C${m} ${a.y} ${m} ${b.y} ${b.x} ${b.y}`;
});
const money = (v) => `$${Math.round(v).toLocaleString("en-US")}`;
const logMix = (a, b, t) => Math.exp(mix(Math.log(a), Math.log(b), t));

const Visual = ({ stop }) =>
  stop.mock ? (
    <ProductMockup id={stop.mock} />
  ) : (
    <img src={SHOTS + stop.shot} alt={stop.alt} decoding="async" />
  );

export const MansaiStory = () => {
  if (!useReducedMotion()) return <Story />;
  return (
    <section className="ms-static" aria-label="How one coin shaped MansAI">
      {STOPS.map((s) => (
        <article key={s.title}>
          <div>
            <p className="ms-label">{s.label}</p>
            <p className="ms-big">{s.name || money(s.mc)}</p>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </div>
          <Visual stop={s} />
        </article>
      ))}
    </section>
  );
};

const Story = () => {
  const track = useRef(null);
  const stage = useRef(null);
  const counter = useRef(null);
  const chart = useRef(null);
  const dot = useRef(null);
  const copies = useRef([]);
  const cards = useRef([]);
  const lines = useRef([]);
  const marks = useRef([]);
  const ticks = useRef([]);

  useEffect(() => {
    const paint = (d) => {
      const i = Math.min(Math.floor(d), LAST);
      const t = i + ease(clamp((d - i - HOLD) / (1 - 2 * HOLD))); // rests at each stop

      // The third alert comes after the peak, so that step climbs first and then falls.
      const leg = [clamp(t), clamp((t - 1) / 0.55), clamp((t - 1.55) / 0.45)];
      lines.current.forEach((el, n) => (el.style.strokeDashoffset = 1 - leg[n]));
      const seg = leg[2] > 0 ? 2 : leg[1] > 0 ? 1 : 0;
      const at = lines.current[seg].getPointAtLength(lines.current[seg].getTotalLength() * leg[seg]);
      dot.current.setAttribute("cx", at.x);
      dot.current.setAttribute("cy", at.y);
      marks.current.forEach((el, n) => (el.style.opacity = n === 0 ? 1 : clamp((leg[n - 1] - 0.85) / 0.15)));
      const caps = [28735, 702118, PEAK, 941264];
      counter.current.textContent = money(logMix(caps[seg], caps[seg + 1], leg[seg]));

      const past = clamp((t - 2.15) / 0.5); // the coin's story ends, the products take over
      counter.current.style.opacity = 1 - past;
      chart.current.style.opacity = mix(1, 0.14, past);

      copies.current.forEach((el, n) => {
        const o = clamp((0.42 - Math.abs(t - n)) * 5);
        el.style.opacity = o;
        el.style.visibility = o > 0.01 ? "visible" : "hidden";
      });
      cards.current.forEach((el, n) => {
        // Each image stays in its place: the last one fades out, then the next fades in, settling forward slightly.
        const k = n - t; // 1 = next, 0 = here, -1 = gone
        const o = k > 0 ? clamp((0.58 - k) / 0.5) : clamp(1 + k / 0.5);
        el.style.opacity = o;
        el.style.visibility = o > 0.01 ? "visible" : "hidden";
        el.style.transform = k > 0 ? `scale(${mix(0.96, 1, o)})` : "none";
      });
      ticks.current.forEach((el, n) => el.classList.toggle("is-on", n <= Math.round(d)));
    };
    return runScroll({ track: track.current, stage: stage.current, step: STEP, stops: LAST, paint }).stop;
  }, []);

  return (
    <section
      className="ms-track"
      ref={track}
      style={{ "--sj-screens": LAST * STEP + 1.35 }}
      aria-label="How one coin shaped MansAI"
    >
      <div className="ms-stage" ref={stage}>
        <div className="ms-chart" ref={chart} aria-hidden="true">
          <svg viewBox="0 0 960 380">
            <line x1="0" x2="960" y1="352" y2="352" className="ms-base" />
            {SEGMENTS.map((path, n) => (
              <path
                key={path}
                d={path}
                pathLength="1"
                className={n === 2 ? "is-down" : ""}
                ref={(el) => (lines.current[n] = el)}
              />
            ))}
            {PTS.map((p, n) => (
              <g key={p.text} ref={(el) => (marks.current[n] = el)}>
                <circle cx={p.x} cy={p.y} r="5" />
                <text x={p.x} y={p.y - 18} textAnchor={n === 0 ? "start" : "middle"}>
                  {p.text}
                </text>
              </g>
            ))}
            <circle ref={dot} r="10" className="ms-dot" />
          </svg>
          <p>Real alert prices. The line between them is simplified.</p>
        </div>

        <div className="ms-copy">
          <p className="ms-big ms-counter" ref={counter} aria-hidden="true">$28,735</p>
          {STOPS.map((s, n) => (
            <article key={s.title} ref={(el) => (copies.current[n] = el)}>
              <p className="ms-label">{s.label}</p>
              <p className={`ms-big ${s.name ? "" : "is-spacer"}`}>{s.name || money(s.mc)}</p>
              <h2>{s.title}</h2>
              <p className="ms-text">{s.text}</p>
            </article>
          ))}
        </div>

        <div className="ms-cards">
          {STOPS.map((s, n) => (
            <div key={s.title} className="ms-card" ref={(el) => (cards.current[n] = el)}>
              <Visual stop={s} />
            </div>
          ))}
        </div>

        <div className="ms-ticks" aria-hidden="true">
          {STOPS.map((s, n) => (
            <i key={s.title} ref={(el) => (ticks.current[n] = el)}></i>
          ))}
        </div>
      </div>
    </section>
  );
};
