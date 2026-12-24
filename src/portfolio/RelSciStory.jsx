import React, { useEffect, useRef } from "react";
import { clamp, ease, mix, runScroll } from "./scrollKit";
import "./radarStory.css";
import "./relsciStory.css";

/* The old homepage gives way to the wireframe, then you scroll down the page and each part turns from
   wireframe into the finished design where it stands. Shares its layout with the Radar story (rs- classes). */

const ART = "/images/journey/";
const PAGE = { w: 1340, h: 3799 }; // the finished homepage, without its footer

// Wireframe pieces, laid over the part of the finished page they became: top and bottom in page pixels.
// `at` is the stop where the piece turns into the design.
const SKETCH = [
  { src: "rs-wf-top.webp", top: 0, bottom: 996, at: 2 },
  { src: "rs-wf-search.webp", top: 996, bottom: 1553, at: 3 },
  { src: "rs-wf-news.webp", top: 1553, bottom: 2203, at: 4 },
  { src: "rs-wf-reports.webp", top: 2203, bottom: 2870, at: 5 },
];

const STOPS = [
  {
    label: "The old homepage",
    title: "What does this company do?",
    text: "The page barely said. Four notes from the site audit:",
    notes: [
      "Italic menu text is hard to read",
      "The large, clear title works",
      "Everything sits too close together",
      "Too many text sizes compete",
    ],
  },
  {
    label: "The wireframe",
    title: "Start with the explanation.",
    text: "The new plan opens with what RelSci is, then gives each product a section of its own.",
  },
  {
    label: "The design",
    title: "Clear from the first screen.",
    text: "A short description, two buttons, and the press names people already trust.",
  },
  {
    label: "Search",
    title: "Show the connections.",
    text: "Search moved above the news section, next to a picture of the idea: people linked to people.",
    look: 1275,
  },
  {
    label: "News & Alerts",
    title: "Give every product a reason.",
    text: "Each one says what it does for you, in a sentence or two.",
    look: 1878,
  },
  {
    label: "Reports",
    title: "Always a next step.",
    text: "The same yellow button ends every section and leads people toward the products.",
    look: 2537,
  },
  {
    label: "On a phone",
    title: "Same page, smaller screen.",
    text: "The sections keep their order, and the text and buttons stay big enough to read and tap.",
    look: 2537,
  },
];
const LAST = STOPS.length - 1;
const STEP = 0.9;
const HOLD = 0.2;

export const RelSciStory = () => {
  const track = useRef(null);
  const stage = useRef(null);
  const frame = useRef(null);
  const page = useRef(null);
  const old = useRef(null);
  const end = useRef(null);
  const sketch = useRef([]);
  const copies = useRef([]);
  const ticks = useRef([]);

  useEffect(() => {
    const show = (el, o) => {
      el.style.opacity = o;
      el.style.visibility = o > 0.005 ? "visible" : "hidden";
    };
    const paint = (d) => {
      const i = Math.min(Math.floor(d), LAST - 1);
      const raw = clamp((d - i - HOLD) / (1 - 2 * HOLD));
      const fh = frame.current.clientHeight;
      const k = frame.current.clientWidth / PAGE.w;
      const lookAt = (n) => (STOPS[n].look ? clamp(fh / 2 - STOPS[n].look * k, fh - PAGE.h * k, 0) : 0);
      const scrolls = lookAt(i) !== lookAt(i + 1);

      // first the page scrolls to the next part, then that part turns into the design
      const move = ease(clamp(raw / 0.55));
      const turn = ease(scrolls ? clamp((raw - 0.5) / 0.5) : raw);
      page.current.style.transform = `translateY(${mix(lookAt(i), lookAt(i + 1), move)}px)`;
      sketch.current.forEach((el, n) => {
        const { at } = SKETCH[n];
        show(el, i + 1 < at ? 1 : i + 1 === at ? 1 - turn : 0);
      });
      show(old.current, i === 0 ? 1 - turn : 0);
      show(end.current, i === LAST - 1 ? turn : 0);

      copies.current.forEach((c, n) => show(c, clamp((0.5 - Math.abs(i + raw - n)) * 4)));
      ticks.current.forEach((c, n) => c.classList.toggle("is-on", n <= Math.round(d)));
    };
    return runScroll({ track: track.current, stage: stage.current, step: STEP, stops: LAST, paint }).stop;
  }, []);

  return (
    <section
      className="rs-track rl-track"
      ref={track}
      style={{ "--rs-screens": LAST * STEP + 1.5 }}
      aria-label="The homepage, from the old site to the wireframe to the finished design"
    >
      <div className="rs-stage" ref={stage}>
        <div className="rs-copy">
          {STOPS.map((s, n) => (
            <article key={s.title} ref={(el) => (copies.current[n] = el)}>
              <p className="rs-label">{s.label}</p>
              <h2>{s.title}</h2>
              <p className="rs-text">{s.text}</p>
              {s.notes && (
                <ol className="rs-fixes">
                  {s.notes.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ol>
              )}
            </article>
          ))}
        </div>

        <div className="rs-frame" ref={frame}>
          <div className="rl-page" ref={page}>
            <img src={`${ART}rs-new.webp`} alt="The finished RelationshipScience homepage" decoding="async" />
            {SKETCH.map((s, n) => (
              <div
                key={s.src}
                className="rl-sketch"
                ref={(el) => (sketch.current[n] = el)}
                style={{ top: `${(s.top / PAGE.h) * 100}%`, height: `${((s.bottom - s.top) / PAGE.h) * 100}%` }}
              >
                <img src={`${ART}${s.src}`} alt="" decoding="async" />
              </div>
            ))}
          </div>
          <div className="rl-old" ref={old}>
            <img src={`${ART}rs-old.webp`} alt="The old homepage with four numbered audit notes" decoding="async" />
          </div>
          <div className="rl-end" ref={end}>
            <img src={`${ART}rs-new.webp`} alt="" decoding="async" />
            <img className="rl-phone" src={`${ART}rs-mobile.webp`} alt="The homepage on a phone" decoding="async" />
          </div>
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
