import React, { useEffect, useRef } from "react";
import { clamp, ease, mix, runScroll } from "./scrollKit";
import "./radarStory.css";
import "./aigStory.css";

/* Paying a bill, start to finish: each tap opens the next screen from the button that was pressed, and long
   screens scroll. Shares its layout with the Radar story (rs- classes). */

// Heights and positions are in screen widths, so 0.48 is 48% of the screen's width from its top.
// aig-review.webp shows the checking account (field taken from the autopay design) where the original has a Mastercard.
const SCREENS = [
  { src: "aig-dashboard.webp", h: 2612 / 2880, alt: "The payments dashboard" },
  { src: "aig-method.webp", h: 2210 / 2880, alt: "Choosing a payment method" },
  { src: "aig-bank.webp", h: 4794 / 2880, alt: "Adding a checking account" },
  { src: "aig-review.webp", h: 2592 / 2880, alt: "Reviewing the payment" },
];

// look: the height to centre on. focus: the middle of what a phone shows, across. tap: what is pressed to go on.
const STOPS = [
  {
    screen: 0,
    look: 0,
    focus: 0.645,
    tap: [0.451, 0.48],
    label: "The dashboard",
    title: "What's due comes first.",
    text: "The bill, the amount and one green button, with the payment history right below.",
  },
  {
    screen: 1,
    look: 0,
    tap: [0.5, 0.528],
    label: "Payment method",
    title: "One less click.",
    text: "Checking and savings are separate choices, so nobody has to pick “bank account” first.",
  },
  {
    screen: 2,
    look: 1.1,
    label: "Bank details",
    title: "Help where you need it.",
    text: "The check shows where to find each number. The bank's logo appears by itself, and check marks confirm the entry.",
  },
  {
    screen: 2,
    look: 1.6,
    tap: [0.5, 1.512],
    label: "Saving the account",
    title: "Set it up once.",
    text: "Two checkboxes keep the account and make it the default for next time.",
  },
  {
    screen: 3,
    look: 0.455,
    label: "Review and pay",
    title: "One last look, then pay.",
    text: "The amount is green, the color of money. The method and date can still be changed right here.",
  },
];
const LAST = STOPS.length - 1;
const STEP = 0.9;
const HOLD = 0.2;

export const AigStory = () => {
  const track = useRef(null);
  const stage = useRef(null);
  const frame = useRef(null);
  const ring = useRef(null);
  const screens = useRef([]);
  const copies = useRef([]);
  const ticks = useRef([]);

  useEffect(() => {
    const paint = (d, W, H) => {
      const i = Math.min(Math.floor(d), LAST - 1);
      const raw = clamp((d - i - HOLD) / (1 - 2 * HOLD));
      const fw = frame.current.clientWidth;
      const fh = frame.current.clientHeight;
      const w = fw * (W < 900 || W < H * 1.05 ? 1.6 : 1); // how wide the screen is drawn
      const a = STOPS[i];
      const b = STOPS[i + 1];
      const left = (s) => clamp(fw / 2 - (s.focus || 0.5) * w, fw - w, 0);
      const top = (s, look) => clamp(fh / 2 - look * w, Math.min(0, fh - SCREENS[s.screen].h * w), 0);
      const place = (n, x, y) => (screens.current[n].firstChild.style.transform = `translate(${x}px, ${y}px)`);

      const tapped = a.screen !== b.screen;
      // a tap opens the next screen; if the part to show is further down, it scrolls there once open
      const open = tapped ? ease(clamp((raw - 0.15) / (b.look ? 0.4 : 0.85))) : 0;
      const move = ease(tapped ? clamp((raw - 0.5) / 0.5) : raw);
      place(a.screen, left(a), tapped ? top(a, a.look) : mix(top(a, a.look), top(b, b.look), move));
      if (tapped) place(b.screen, left(b), mix(0, top(b, b.look), move));

      const x = tapped ? left(a) + a.tap[0] * w : 0;
      const y = tapped ? top(a, a.look) + a.tap[1] * w : 0;
      const reach = Math.hypot(Math.max(x, fw - x), Math.max(y, fh - y));
      screens.current.forEach((el, n) => {
        const next = tapped && n === b.screen;
        el.style.visibility = (n === a.screen && open < 1) || (next && open > 0) ? "visible" : "hidden";
        el.style.zIndex = next ? 2 : 1;
        el.style.clipPath = next && open < 1 ? `circle(${open * reach}px at ${x}px ${y}px)` : "none";
      });
      ring.current.setAttribute("cx", x);
      ring.current.setAttribute("cy", y);
      ring.current.setAttribute("r", Math.max(12 + clamp(raw / 0.3) * 34, open * reach));
      ring.current.style.opacity = tapped && raw > 0 ? clamp((1 - open) * 1.6) : 0;

      copies.current.forEach((c, n) => {
        const o = clamp((0.5 - Math.abs(i + raw - n)) * 4);
        c.style.opacity = o;
        c.style.visibility = o > 0.01 ? "visible" : "hidden";
      });
      ticks.current.forEach((c, n) => c.classList.toggle("is-on", n <= Math.round(d)));
    };
    return runScroll({ track: track.current, stage: stage.current, step: STEP, stops: LAST, paint }).stop;
  }, []);

  return (
    <section
      className="rs-track ps-track"
      ref={track}
      style={{ "--rs-screens": LAST * STEP + 1.5 }}
      aria-label="Paying a bill, from the dashboard to the final review"
    >
      <div className="rs-stage" ref={stage}>
        <div className="rs-copy">
          {STOPS.map((s, n) => (
            <article key={s.title} ref={(el) => (copies.current[n] = el)}>
              <p className="rs-label">{s.label}</p>
              <h2>{s.title}</h2>
              <p className="rs-text">{s.text}</p>
            </article>
          ))}
        </div>

        <div className="rs-frame" ref={frame}>
          {SCREENS.map((s, n) => (
            <div key={s.src} className="ps-screen" ref={(el) => (screens.current[n] = el)}>
              <img src={`/images/journey/${s.src}`} alt={s.alt} decoding="async" />
            </div>
          ))}
          <svg className="ps-ring" aria-hidden="true">
            <circle ref={ring} />
          </svg>
        </div>

        <div className="rs-ticks" aria-hidden="true">
          {STOPS.map((s, n) => (
            <i key={s.title} ref={(el) => (ticks.current[n] = el)}></i>
          ))}
        </div>
      </div>
    </section>
  );
};
