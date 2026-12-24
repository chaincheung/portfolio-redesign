import React, { useEffect, useRef, useState } from "react";
import { clamp } from "./scrollKit";

// Each chapter starts at the heading that begins with `at`.
const CHAPTERS = [
  { name: "Overview", at: "How MansAI Evolved" },
  { name: "Who it's for", at: "Who We Designed For" },
  { name: "User flows", at: "Core User Flows" },
  { name: "What users told us", at: "User Feedback That" },
  { name: "Designing the alerts", at: "Designing Inside Telegram" },
  { name: "Testing it honestly", at: "Review Surfaces" },
  { name: "The five products", at: "Inside All Five" },
  { name: "Where it stands", at: "Where MansAI Stands" },
];

export const ChapterMarker = () => {
  const root = useRef(null);
  const bar = useRef(null);
  const [now, setNow] = useState(-1);
  const [open, setOpen] = useState(false);

  const findHeads = () => {
    const all = [...document.querySelectorAll(".project-detail h2")];
    return CHAPTERS.map((c) => all.find((h) => h.textContent.trim().startsWith(c.at)));
  };

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const heads = findHeads();
      const line = window.innerHeight * 0.45;
      let here = -1;
      heads.forEach((h, n) => {
        if (h && h.getBoundingClientRect().top < line) here = n;
      });
      setNow(here);
      if (here < 0) setOpen(false);
      const first = heads[0];
      if (first) {
        const start = first.getBoundingClientRect().top + window.scrollY - line;
        const end = document.documentElement.scrollHeight - window.innerHeight;
        bar.current.style.transform = `scaleX(${clamp((window.scrollY - start) / (end - start))})`;
      }
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => !root.current.contains(e.target) && setOpen(false);
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  const goTo = (n) => {
    const h = findHeads()[n];
    if (h) window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - 110, behavior: "instant" });
    setOpen(false);
  };

  return (
    <nav ref={root} className={`cm ${now < 0 ? "is-hidden" : ""}`} aria-label="Chapters">
      {open && (
        <ol>
          {CHAPTERS.map((c, n) => (
            <li key={c.name} className={n === now ? "is-here" : ""}>
              <button type="button" onClick={() => goTo(n)}>
                <span>{n + 1}</span>
                {c.name}
              </button>
            </li>
          ))}
        </ol>
      )}
      <button type="button" className="cm-now" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{Math.max(now, 0) + 1} of {CHAPTERS.length}</span>
        {CHAPTERS[Math.max(now, 0)].name}
        <b aria-hidden="true">{open ? "×" : "☰"}</b>
      </button>
      <i className="cm-bar" ref={bar}></i>
    </nav>
  );
};
