import { useEffect, useState } from "react";

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = (t) => t * t * (3 - 2 * t);

export const useReducedMotion = () => {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(q.matches);
    q.addEventListener("change", onChange);
    return () => q.removeEventListener("change", onChange);
  }, []);
  return reduced;
};

/* Runs paint(d, W, H) with d = how many stops have been scrolled, smoothed, only when something changed. */
export const runScroll = ({ track, stage, step, stops, paint }) => {
  let raf = 0;
  let last = 0;
  let d = null;
  let painted = "";
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const target = clamp(-track.getBoundingClientRect().top / (H * step), 0, stops);
    d = d === null ? target : mix(target, d, Math.exp(-dt * 9));
    if (Math.abs(target - d) < 0.0005) d = target;
    const key = `${d.toFixed(4)} ${W} ${H}`;
    if (key === painted) return;
    painted = key;
    paint(d, W, H);
  };
  raf = requestAnimationFrame(frame);
  return {
    stop: () => cancelAnimationFrame(raf),
    repaint: () => (painted = ""),
  };
};
