import React, { useEffect, useRef } from "react";
import { clamp, ease, mix, runScroll } from "./scrollKit";
import "./radarStory.css";

/* The old Radar screen holds still while a light moves over the seven research findings (the red numbers are
   part of the original image), then an edge sweeps across and uncovers the redesign. */

// Where each finding is, in pixels of a 1418-wide old screen: left, top, right, bottom.
const OLD = { w: 1418, h: 1800 };
const STOPS = [
  {
    label: "The old screen",
    title: "What was getting in the way?",
    text: "User research on Radar's calendar turned up seven problems.",
  },
  {
    at: [44, 90, 800, 190],
    title: "Tabs stacked on tabs.",
    text: "Putting one group of tabs on top of another is bad practice, and it clutters the screen.",
  },
  {
    at: [1162, 114, 1416, 238],
    title: "A number nobody needed.",
    text: "Interviews showed the relationship count isn't that important, especially when it rarely changes.",
  },
  {
    at: [1134, 240, 1416, 1216],
    title: "Tools that took over.",
    text: "The tools bar was too heavy and too high in contrast, and it took space from the calendar.",
  },
  {
    at: [832, 210, 1096, 274],
    title: "A button that didn't look like one.",
    text: "The main action needed to feel like something you can press.",
  },
  {
    at: [68, 208, 306, 274],
    title: "A title that said nothing new.",
    text: "“My Agenda” was redundant. The month and year should come first.",
  },
  {
    at: [940, 284, 1096, 354],
    title: "An extra click every time.",
    text: "The view was hidden in a dropdown, with only two choices inside: week and month.",
  },
  {
    at: [392, 1188, 1098, 1554],
    title: "Too small to read comfortably.",
    text: "Users 45 and older needed bigger elements with more breathing space.",
  },
  {
    label: "The redesign",
    title: "Same month, easier to use.",
  },
];
const LAST = STOPS.length - 1;

// What changed, numbered like the findings. x and y are the pin on the new screen, in % of its width.
const FIXES = [
  { text: "One row of tabs", x: 64, y: 9.2 },
  { text: "Relationship count removed" },
  { text: "Tools in a slim side rail", x: 94.6, y: 15.4 },
  { text: "The report has a real button", x: 73, y: 13.2 },
  { text: "The month leads the page", x: 21.6, y: 14.9 },
  { text: "Week and month in one click", x: 61.4, y: 13.7 },
  { text: "Bigger text, more space", x: 46.4, y: 30 },
];

const STEP = 0.8;
const HOLD = 0.22;

export const RadarStory = () => {
  const track = useRef(null);
  const stage = useRef(null);
  const frame = useRef(null);
  const before = useRef(null);
  const after = useRef(null);
  const light = useRef(null);
  const edge = useRef(null);
  const pins = useRef(null);
  const copies = useRef([]);
  const ticks = useRef([]);

  useEffect(() => {
    // The view at one stop: how big the screen is drawn, how far it is moved, and what is lit.
    const view = (n, fw, fh, phone) => {
      const at = STOPS[n].at;
      const zoom = phone && at ? Math.min(2.2, (0.94 * fw) / (((at[2] - at[0]) / OLD.w) * fw)) : 1;
      const k = (fw / OLD.w) * zoom;
      if (!at) return { zoom, x: 0, y: 0, box: [-20, -20, fw + 20, fh + 20], dim: 0 };
      const [l, t, r, b] = at.map((v) => v * k);
      const x = clamp(fw / 2 - (l + r) / 2, fw - OLD.w * k, 0);
      // stay put unless the finding is out of view; one taller than the frame is shown from its top
      const stay = !phone && t < fh * 0.6;
      const middle = b - t > fh - 32 ? 16 - t : fh / 2 - (t + b) / 2;
      const y = stay ? 0 : clamp(middle, Math.min(0, fh - OLD.h * k), 0);
      return { zoom, x, y, box: [l + x, t + y, r + x, Math.min(b + y, fh - 10)], dim: 1 };
    };

    const paint = (d, W, H) => {
      const i = Math.min(Math.floor(d), LAST - 1);
      const raw = clamp((d - i - HOLD) / (1 - 2 * HOLD));
      const last = i === LAST - 1;
      const p = ease(last ? clamp(raw / 0.4) : raw); // the last step first shows the whole old screen again
      const sweep = last ? ease(clamp((raw - 0.4) / 0.6)) : 0;
      const fw = frame.current.clientWidth;
      const fh = frame.current.clientHeight;
      const phone = W < 900 || W < H * 1.05;
      const a = view(i, fw, fh, phone);
      const b = view(i + 1, fw, fh, phone);

      before.current.style.transform = `translate(${mix(a.x, b.x, p)}px, ${mix(a.y, b.y, p)}px) scale(${mix(a.zoom, b.zoom, p)})`;
      const box = a.box.map((v, n) => mix(v, b.box[n], p));
      const el = light.current.style;
      el.transform = `translate(${box[0]}px, ${box[1]}px)`;
      el.width = `${box[2] - box[0]}px`;
      el.height = `${box[3] - box[1]}px`;
      el.opacity = mix(a.dim, b.dim, p);

      after.current.style.visibility = sweep > 0 ? "visible" : "hidden";
      after.current.style.clipPath = sweep < 1 ? `inset(0 ${(1 - sweep) * 100}% 0 0)` : "none";
      edge.current.style.opacity = sweep > 0 && sweep < 1 ? 1 : 0;
      edge.current.style.transform = `translateX(${sweep * fw}px)`;
      pins.current.style.opacity = clamp((sweep - 0.9) * 10);

      const t = i + (last ? clamp((raw - 0.3) / 0.6) : raw);
      copies.current.forEach((c, n) => {
        const o = clamp((0.5 - Math.abs(t - n)) * 4);
        c.style.opacity = o;
        c.style.visibility = o > 0.01 ? "visible" : "hidden";
      });
      ticks.current.forEach((c, n) => c.classList.toggle("is-on", n <= Math.round(d)));
    };
    return runScroll({ track: track.current, stage: stage.current, step: STEP, stops: LAST, paint }).stop;
  }, []);

  return (
    <section
      className="rs-track"
      ref={track}
      style={{ "--rs-screens": LAST * STEP + 1.5 }}
      aria-label="Seven research findings and the redesign"
    >
      <div className="rs-stage" ref={stage}>
        <div className="rs-copy">
          {STOPS.map((s, n) => (
            <article key={s.title} ref={(el) => (copies.current[n] = el)}>
              <p className="rs-label">{s.label || `Finding ${n} of 7`}</p>
              <h2>{s.title}</h2>
              {s.text ? (
                <p className="rs-text">{s.text}</p>
              ) : (
                <ol className="rs-fixes">
                  {FIXES.map((f) => (
                    <li key={f.text}>{f.text}</li>
                  ))}
                </ol>
              )}
            </article>
          ))}
        </div>

        <div className="rs-frame" ref={frame}>
          <img
            ref={before}
            src="/images/journey/radar-old.webp"
            alt="The old Radar calendar screen with seven numbered problems"
            decoding="async"
          />
          <div className="rs-light" ref={light} aria-hidden="true"></div>
          <div className="rs-after" ref={after}>
            <img
              src="/images/journey/radar-new.webp"
              alt="The redesigned Radar calendar screen"
              decoding="async"
            />
            <div className="rs-pins" ref={pins} aria-hidden="true">
              {FIXES.map((f, n) =>
                f.x ? (
                  <i key={f.text} style={{ left: `${f.x}%`, top: `${f.y}cqw` }}>
                    {n + 1}
                  </i>
                ) : null
              )}
            </div>
          </div>
          <div className="rs-edge" ref={edge} aria-hidden="true"></div>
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
