import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PORTFOLIO_PROJECTS } from "./projectsData";
import { PortfolioHero } from "./PortfolioHero";
import { SproutSuiteHero } from "./SproutSuiteHero.jsx";
import { clamp, ease, mix, runScroll, useReducedMotion } from "./scrollKit";
import "./scrollJourney.css";

/* Scrolling flies into the screen of one project and out into the next.
   Stop 0 is the intro, stops 1–6 are the projects.
   Every zoom is painted on one screen-sized canvas. Zooming the pictures as page elements made the browser
   hold them 8x enlarged in graphics memory, run out, and drop blocks of the picture. */

// Where the device's screen sits in each picture (0–1), so the next project opens from there.
// pan: which side to keep when a tall window crops the picture (0 left, 1 right; the middle if not set).
// right: the device is on the left, so the caption goes on the right (wide windows only).
const SCENES = {
  "crypto-alert-system": { live: true, src: "/images/journey/mansai-still.webp" },
  // ^ the animated five-product diagram; the still (2400x1240, clear background) stands in while flying through it.
  //   Retake the still if SproutSuiteHero changes.
  "yellowheart-app": { src: "/images/journey/yellowheart.webp", w: 1500, h: 800, x: 0.505, y: 0.47 },
  "relationshipscience-com": { src: "/images/journey/relsci.webp", w: 1500, h: 800, x: 0.39, y: 0.45 },
  "relsci-radar": { src: "/images/journey/radar.webp", w: 1500, h: 800, x: 0.6, y: 0.36 },
  audiyo: { src: "/images/journey/audiyo.webp", w: 1500, h: 750, x: 0.325, y: 0.445, pan: 0.275, right: true },
  "aig-digital-payment": { src: "/images/journey/aig.webp", w: 1500, h: 800, x: 0.44, y: 0.42 },
};

const STOPS = PORTFOLIO_PROJECTS.length;
const STEP = 1.1; // screens of scrolling from one stop to the next
const HOLD = 0.16; // share of each step, at both ends, where the picture rests so you can read
const END_HOLD = 0.45; // screens the last project stays before the page moves on
const PORTAL = 0.12; // how small the next project starts, inside the current screen

// The live diagram is laid out at a fixed size, then placed: centred while it sits in the intro's window (p = 0),
// up and to the right once it fills the screen (p = 1), so the caption has room.
const ART = { w: 1200, h: 620 };
// Which part of the diagram to look at: the middle card, or on phones the MansAI card (it is too wide to show whole).
const artFocus = (W, H) => (W > H * 1.05 ? { x: 0.5, y: 0.5 } : { x: 0.178, y: 0.33 });
const placeArt = (p, W, H) => {
  const wide = W > H * 1.05;
  const s0 = wide ? Math.min(W / ART.w, H / ART.h) * 0.98 : (W * 0.92) / 410; // phones: one card fills the width
  const s1 = wide ? Math.min((W * 0.62) / ART.w, (H * 0.74) / ART.h) : (W * 0.92) / 410;
  const s = mix(s0, s1, p);
  const c = artFocus(W, H);
  const gut = Math.min(72, Math.max(20, W * 0.04));
  return {
    s,
    x: mix(W / 2 - ART.w * s0 * c.x, wide ? W - gut - ART.w * s1 : W / 2 - ART.w * s1 * c.x, p),
    y: mix(H / 2 - ART.h * s0 * c.y, wide ? H * 0.06 : H * 0.3 - ART.h * s1 * c.y, p),
  };
};

// Position of a point of a picture on the stage when it is shown with object-fit: cover.
const onStage = (scene, W, H) => {
  if (scene.live) {
    const a = placeArt(1, W, H);
    const c = artFocus(W, H);
    return { x: a.x + a.s * ART.w * c.x, y: a.y + a.s * ART.h * c.y };
  }
  const s = Math.max(W / scene.w, H / scene.h);
  return {
    x: (W - scene.w * s) * (scene.pan ?? 0.5) + scene.x * scene.w * s,
    y: (H - scene.h * s) * 0.5 + scene.y * scene.h * s,
  };
};

const DEEP = "#070B16"; // --mc-bg-deep

const fade = (ctx, x0, y0, x1, y1, stops) => {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([at, alpha]) => g.addColorStop(at, `rgba(7, 11, 22, ${alpha})`));
  return g;
};

// One project filling the screen (0,0 to W,H). The scrim darkens it so the caption can be read.
const drawScene = (ctx, n, pic, W, H, scrim) => {
  const scene = SCENES[PORTFOLIO_PROJECTS[n].slug];
  const wide = W > H * 1.05;
  ctx.fillStyle = DEEP;
  ctx.fillRect(0, 0, W, H);
  if (pic && scene.live) {
    const a = placeArt(1, W, H);
    ctx.drawImage(pic, a.x, a.y, ART.w * a.s, ART.h * a.s);
  } else if (pic) {
    const s = Math.max(W / scene.w, H / scene.h);
    ctx.drawImage(pic, (W - scene.w * s) * (scene.pan ?? 0.5), (H - scene.h * s) / 2, scene.w * s, scene.h * s);
  }
  if (scrim <= 0) return;
  const alpha = ctx.globalAlpha;
  ctx.globalAlpha = alpha * scrim;
  if (scene.live) {
    ctx.fillStyle = fade(ctx, 0, H, 0, 0, wide ? [[0.04, 0.9], [0.34, 0]] : [[0.38, 1], [0.56, 0]]);
    ctx.fillRect(0, 0, W, H);
  } else {
    const right = wide && scene.right;
    ctx.fillStyle = fade(ctx, right ? W : 0, 0, right ? 0 : W, 0, [[0, 0.82], [0.62, 0]]);
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = fade(ctx, 0, H, 0, 0, [[0.06, 0.96], [0.34, 0.8], [0.72, 0]]);
    ctx.fillRect(0, 0, W, H);
  }
  ctx.globalAlpha = alpha;
};

export const ScrollJourney = () => {
  // People who turned motion off get today's homepage hero.
  return useReducedMotion() ? <PortfolioHero /> : <Journey />;
};

const Journey = () => {
  const track = useRef(null);
  const stage = useRef(null);
  const intro = useRef(null);
  const scene = useRef(null);
  const canvas = useRef(null);
  const brush = useRef(null);
  const pics = useRef([]);
  const art = useRef(null);
  const captions = useRef([]);
  const fills = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let shown = -1;
    let gone = false;
    brush.current = canvas.current.getContext("2d", { alpha: false });
    const paint = (d, W, H) => {
      const i = Math.min(Math.floor(d), STOPS - 1);
      const p = ease(clamp((d - i - HOLD) / (1 - 2 * HOLD)));

      // The window the next project opens from: on the intro a visible card, later the device's own screen.
      const wide = W > H * 1.05;
      const from = i === 0 ? { x: W * (wide ? 0.73 : 0.5), y: H * (wide ? 0.44 : 0.73) } : onStage(SCENES[PORTFOLIO_PROJECTS[i - 1].slug], W, H);
      const small = i === 0 ? (wide ? 0.4 : 0.36) : PORTAL;
      const zoom = Math.pow(1 / small, p); // steady speed of flight
      const at = { x: mix(from.x, W / 2, p), y: mix(from.y, H / 2, p) };

      const flyPast = (el) => {
        el.style.transformOrigin = `${from.x}px ${from.y}px`;
        el.style.transform = `translate3d(${at.x - from.x}px, ${at.y - from.y}px, 0) scale(${zoom})`;
      };
      intro.current.style.visibility = i === 0 && p * 2.2 < 1 ? "visible" : "hidden";
      if (i === 0) {
        flyPast(intro.current);
        intro.current.style.opacity = clamp(1 - p * 2.2);
      }

      const a = placeArt(i === 0 ? p : 1, W, H);
      art.current.classList.toggle("is-still", (p > 0 && p < 1) || i > 1);
      art.current.style.transform = `translate(${a.x}px, ${a.y}px) scale(${a.s})`;

      // The live diagram is on the page from the intro until you start flying through it, never above full size.
      const live = i === 0 || (i === 1 && p === 0) || (i === 1 && !pics.current[0]);
      const box = scene.current;
      box.style.visibility = live ? "visible" : "hidden";
      if (i === 0) {
        const s = small * zoom;
        box.style.transform = `translate(${at.x - W / 2}px, ${at.y - H / 2}px) scale(${s})`;
        box.style.borderRadius = `${((1 - p) * 26) / s}px`;
        box.style.setProperty("--scrim", clamp((p - 0.7) / 0.3).toFixed(3));
      } else {
        box.style.transform = "none";
        box.style.borderRadius = "0px";
        box.style.setProperty("--scrim", 1);
      }

      canvas.current.style.visibility = live ? "hidden" : "visible";
      if (!live) {
        const ctx = brush.current;
        const k = Math.min(window.devicePixelRatio || 1, 2, 2560 / W); // the pictures are 1500 wide; more adds nothing
        const cw = Math.round(W * k);
        const ch = Math.round(H * k);
        if (canvas.current.width !== cw || canvas.current.height !== ch) {
          canvas.current.width = cw;
          canvas.current.height = ch;
        }
        ctx.setTransform(k, 0, 0, k, 0, 0);
        ctx.fillStyle = DEEP;
        ctx.fillRect(0, 0, W, H);
        if (p < 1) {
          ctx.save();
          ctx.translate(at.x, at.y);
          ctx.scale(zoom, zoom);
          ctx.translate(-from.x, -from.y);
          drawScene(ctx, i - 1, pics.current[i - 1], W, H, clamp(1 - p * 2.5));
          ctx.restore();
          ctx.fillStyle = `rgba(7, 11, 22, ${p * 0.75})`;
          ctx.fillRect(0, 0, W, H);
        }
        if (p > 0) {
          const s = small * zoom;
          ctx.save();
          ctx.globalAlpha = clamp(p * 9);
          ctx.translate(at.x, at.y);
          ctx.scale(s, s);
          ctx.translate(-W / 2, -H / 2);
          ctx.beginPath();
          ctx.roundRect(0, 0, W, H, ((1 - p) * 26) / s);
          if (p < 1) {
            ctx.shadowColor = "rgba(3, 6, 16, 0.6)";
            ctx.shadowBlur = 90 * s * k;
            ctx.shadowOffsetY = 40 * s * k;
            ctx.fillStyle = DEEP;
            ctx.fill();
            ctx.shadowColor = "transparent";
          }
          ctx.clip();
          drawScene(ctx, i, pics.current[i], W, H, clamp((p - 0.7) / 0.3));
          ctx.restore();
        }
      }

      captions.current.forEach((el, n) => {
        const away = Math.abs(d - (n + 1));
        const o = clamp((0.34 - away) * 6);
        el.style.opacity = o.toFixed(3);
        el.style.visibility = o > 0.01 ? "visible" : "hidden";
        el.style.transform = `translate3d(0, ${((n + 1 - d) * 60).toFixed(1)}px, 0)`;
      });
      fills.current.forEach((el, n) => {
        el.style.transform = `scaleX(${clamp(d - n).toFixed(3)})`;
      });

      const nearest = Math.round(d);
      if (nearest !== shown) {
        shown = nearest;
        setActive(nearest);
      }
    };
    const run = runScroll({ track: track.current, stage: stage.current, step: STEP, stops: STOPS, paint });
    // Decoded once and kept, so a picture never has to load in the middle of a flight.
    PORTFOLIO_PROJECTS.forEach(async (project, n) => {
      const img = new Image();
      img.src = SCENES[project.slug].src;
      try {
        await img.decode();
        const pic = await createImageBitmap(img);
        if (gone) return pic.close();
        pics.current[n] = pic;
        run.repaint();
      } catch {
        // a missing picture leaves a dark scene with its caption
      }
    });
    return () => {
      gone = true;
      run.stop();
      pics.current.forEach((pic) => pic.close());
      pics.current = [];
    };
  }, []);

  const goTo = (stop) => {
    const y = track.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: y + stop * STEP * stage.current.clientHeight, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="sj-track"
      ref={track}
      style={{ "--sj-screens": STOPS * STEP + END_HOLD + 1 }}
    >
      <div className="sj-stage" ref={stage}>
        <div className="sj-intro" ref={intro}>
          <div className="sj-intro-glow" aria-hidden="true"></div>
          <div className="sj-intro-copy">
            <p className="mc-hero-eyebrow">
              <span className="mc-coral-dot" aria-hidden="true"></span>
              Hello, I&apos;m a UX/UI Design Strategist.
            </p>
            <h1>
              I create meaningful digital experiences that align user needs with
              business goals.
            </h1>
            <div className="sj-intro-actions">
              <button type="button" className="mc-btn-primary" onClick={() => goTo(1)}>
                See the work ↓
              </button>
              <a
                href="/John_Cheung_Resume.pdf?v=20261216"
                className="mc-btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Resume ↗
              </a>
            </div>
          </div>
        </div>

        <canvas className="sj-canvas" ref={canvas} aria-hidden="true"></canvas>

        <div className="sj-scene" ref={scene} aria-hidden="true">
          <div className="sj-art" ref={art} inert="">
            <SproutSuiteHero />
          </div>
        </div>

        {PORTFOLIO_PROJECTS.map((project, n) => (
          <article
            key={project.slug}
            className={`sj-caption ${SCENES[project.slug].right ? "is-right" : ""}`}
            ref={(el) => (captions.current[n] = el)}
          >
            <p className="sj-caption-meta">{project.tag}</p>
            <h2>{project.title}</h2>
            <p className="sj-caption-sub">{project.subtitle}</p>
            <Link to={project.link} className="mc-btn-primary">
              View case study →
            </Link>
          </article>
        ))}

        <nav className="sj-menu" aria-label="Case studies">
          {PORTFOLIO_PROJECTS.map((project, n) => (
            <button
              key={project.slug}
              type="button"
              className={active === n + 1 ? "is-active" : ""}
              aria-current={active === n + 1 ? "true" : undefined}
              onClick={() => goTo(n + 1)}
            >
              <span className="sj-menu-line" aria-hidden="true">
                <i ref={(el) => (fills.current[n] = el)}></i>
              </span>
              <span className="sj-menu-name">{project.title}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
};
