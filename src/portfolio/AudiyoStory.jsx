import React, { useEffect, useRef } from "react";
import { ELIJAH_STEPS } from "./AudiyoShowcase.jsx";
import { clamp, ease, mix, runScroll } from "./scrollKit";
import "./audiyoStory.css";

/* One phone stays put. At each step Elijah's tap ripples and the next screen opens out from his finger.
   The sound wave behind the phone is flat until something is playing or being recorded. */

// Where Elijah taps on each screen to reach the next one, as a share of the picture's width and height.
const TAPS = [
  [0.815, 0.399],
  [0.866, 0.941],
  [0.871, 0.094],
  [0.148, 0.227],
  [0.49, 0.941],
  [0.495, 0.802],
  [0.718, 0.946],
  [0.233, 0.272],
  [0.499, 0.74],
  [0.491, 0.845],
  [0.714, 0.96],
  [0.838, 0.092],
];

const CHAPTERS = [
  { from: 0, title: "Someone is listening." },
  { from: 2, title: "One saved sound gets the group going." },
  { from: 5, title: "So they record their own." },
  { from: 7, title: "A quick photo, a quick title." },
  { from: 12, title: "And it's live." },
];
const LOUD = [0, 0, 0, 0, 0.7, 0.25, 1, 0, 0, 0, 0, 0, 0.35]; // how loud each screen is

const LAST = ELIJAH_STEPS.length - 1;
const STEP = 0.55;
const HOLD = 0.2;
const WAVES = [
  { color: "#e5484d", size: 1, rate: 1, shift: 0 },
  { color: "#35c5c9", size: 0.8, rate: 1.25, shift: 1.9 },
  { color: "#b98cff", size: 0.55, rate: 0.8, shift: 3.7 },
];

export const AudiyoStory = () => {
  const track = useRef(null);
  const stage = useRef(null);
  const phone = useRef(null);
  const ring = useRef(null);
  const screens = useRef([]);
  const titles = useRef([]);
  const lines = useRef([]);
  const ticks = useRef([]);
  const waves = useRef([]);

  useEffect(() => {
    const paint = (d, W, H) => {
      const i = Math.min(Math.floor(d), LAST - 1);
      const raw = clamp((d - i - HOLD) / (1 - 2 * HOLD));
      const tap = clamp(raw / 0.4);
      const open = ease(clamp((raw - 0.25) / 0.75));
      const w = phone.current.clientWidth;
      const h = phone.current.clientHeight;
      const x = TAPS[i][0] * w;
      const y = TAPS[i][1] * h;

      const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
      screens.current.forEach((el, n) => {
        const next = n === i + 1;
        el.style.visibility = (n === i && open < 1) || (next && open > 0) ? "visible" : "hidden";
        el.style.zIndex = next ? 2 : 1;
        el.style.clipPath = next && open < 1 ? `circle(${open * reach}px at ${x}px ${y}px)` : "none";
      });
      // the tap's ring grows into the edge of the opening screen
      const r = Math.max(8 + tap * w * 0.07, open * reach);
      ring.current.setAttribute("cx", x);
      ring.current.setAttribute("cy", y);
      ring.current.setAttribute("r", r);
      ring.current.style.opacity = raw > 0 ? clamp((1 - open) * 1.6) : 0;

      const t = i + raw;
      const chapter = (v) => CHAPTERS.reduce((c, ch, n) => (v >= ch.from ? n : c), 0);
      titles.current.forEach((el, n) => {
        const start = CHAPTERS[n].from;
        const end = CHAPTERS[n + 1] ? CHAPTERS[n + 1].from : Infinity;
        const o = Math.min(n === 0 ? 1 : clamp((t - start + 0.45) * 4), clamp((end - 0.55 - t) * 4));
        el.style.opacity = o;
        el.style.visibility = o > 0.01 ? "visible" : "hidden";
      });
      lines.current.forEach((el, n) => {
        const o = clamp((0.5 - Math.abs(t - n)) * 4);
        el.style.opacity = o;
        el.style.visibility = o > 0.01 ? "visible" : "hidden";
      });
      const now = Math.round(d);
      ticks.current.forEach((el, n) => {
        el.classList.toggle("is-on", n <= now);
        el.classList.toggle("is-far", chapter(n) !== chapter(now));
      });

      // The wave moves with your scrolling and swells around the phone.
      const box = phone.current;
      const at = box.getBoundingClientRect();
      const from = stage.current.getBoundingClientRect();
      const cx = at.left - from.left + w / 2;
      const cy = at.top - from.top + h / 2;
      const loud = mix(LOUD[i], LOUD[i + 1], open);
      const spread = Math.max(w * 0.95, W * 0.17);
      waves.current.forEach((el, n) => {
        const v = WAVES[n];
        let path = "";
        for (let px = 0; px <= W; px += 10) {
          const near = Math.exp(-(((px - cx) / spread) ** 2));
          const s = Math.sin(px * 0.021 * v.rate + d * 5 + v.shift) * Math.sin(px * 0.0083 + v.shift - d * 2.2);
          path += `${px ? "L" : "M"}${px} ${(cy + s * near * loud * v.size * H * 0.3).toFixed(1)}`;
        }
        el.setAttribute("d", path);
      });
    };
    return runScroll({ track: track.current, stage: stage.current, step: STEP, stops: LAST, paint }).stop;
  }, []);

  return (
    <section
      className="as-track"
      ref={track}
      style={{ "--as-screens": LAST * STEP + 1.4 }}
      aria-label="Elijah's user flow in 13 screens"
    >
      <div className="as-stage" ref={stage}>
        <svg className="as-waves" aria-hidden="true">
          {WAVES.map((v, n) => (
            <path key={v.color} stroke={v.color} ref={(el) => (waves.current[n] = el)} />
          ))}
        </svg>

        <div className="as-copy">
          <div className="as-stack is-titles">
            {CHAPTERS.map((c, n) => (
              <h2 key={c.title} ref={(el) => (titles.current[n] = el)}>
                {c.title}
              </h2>
            ))}
          </div>
          <div className="as-stack">
            {ELIJAH_STEPS.map((s, n) => (
              <p key={s.image} className="as-line" ref={(el) => (lines.current[n] = el)}>
                {s.description}
              </p>
            ))}
          </div>
          <div className="as-ticks" aria-hidden="true">
            {ELIJAH_STEPS.map((s, n) => (
              <i key={s.image} ref={(el) => (ticks.current[n] = el)}></i>
            ))}
          </div>
          <p className="as-label">Elijah&apos;s user flow, 13 screens</p>
        </div>

        <div className="as-phone" ref={phone}>
          {ELIJAH_STEPS.map((s, n) => (
            <img
              key={s.image}
              src={s.image}
              alt={`Audiyo screen ${n + 1} of ${LAST + 1}`}
              decoding="async"
              ref={(el) => (screens.current[n] = el)}
            />
          ))}
          <svg className="as-ring" aria-hidden="true">
            <circle ref={ring} />
          </svg>
        </div>
      </div>
    </section>
  );
};
