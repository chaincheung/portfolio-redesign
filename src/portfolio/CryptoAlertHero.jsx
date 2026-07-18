import React, { useEffect, useMemo, useState } from "react";

/**
 * Base unique-token alerts. Cycled to fill the frame so the chart
 * is fully covered by the time the cascade finishes.
 */
const UNIQUE_ALERTS = [
  { token: "Sagawa", src: "/images/projects/crypto-alert-system/sagawa-dump.png" },
  { token: "SOLdiers", src: "/images/projects/crypto-alert-system/soldiers-seed.png" },
  { token: "TOLY", src: "/images/projects/crypto-alert-system/toly-seed.png" },
  { token: "Robinhood", src: "/images/projects/crypto-alert-system/discovery-autoadd.png" },
  { token: "BARRON", src: "/images/projects/crypto-alert-system/dump-barron.png" },
  { token: "TJR", src: "/images/projects/crypto-alert-system/tjr-stale-seed.png" },
  { token: "world", src: "/images/projects/crypto-alert-system/migration-world.png" },
  { token: "RIF", src: "/images/projects/crypto-alert-system/migration-rif.png" },
  { token: "BULLCOIN", src: "/images/projects/crypto-alert-system/migration-bullcoin.png" },
  { token: "meowcoin", src: "/images/projects/crypto-alert-system/seed-meowcoin.png" },
  { token: "BLUXEL", src: "/images/projects/crypto-alert-system/seed-bluxel.png" },
  { token: "POINTLESS", src: "/images/projects/crypto-alert-system/migration-pointless.png" },
  { token: "AMUNPHANTOM", src: "/images/projects/crypto-alert-system/migration-amunphantom.png" },
];

/** Dense full-bleed anchors — 5×4 so overlaps hide the chart. */
const POPUPS = [
  { x: 0, y: 0 },
  { x: 22, y: -2 },
  { x: 44, y: 1 },
  { x: 66, y: -1 },
  { x: 84, y: 2 },
  { x: -2, y: 18 },
  { x: 18, y: 16 },
  { x: 40, y: 20 },
  { x: 62, y: 17 },
  { x: 82, y: 21 },
  { x: 2, y: 36 },
  { x: 24, y: 34 },
  { x: 46, y: 38 },
  { x: 68, y: 35 },
  { x: 86, y: 39 },
  { x: -1, y: 54 },
  { x: 20, y: 52 },
  { x: 42, y: 56 },
  { x: 64, y: 53 },
  { x: 83, y: 57 },
];

const FILL_COUNT = POPUPS.length;

function shuffle(list) {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function buildDeck() {
  const deck = [];
  let i = 0;
  while (deck.length < FILL_COUNT) {
    const base = UNIQUE_ALERTS[i % UNIQUE_ALERTS.length];
    deck.push({
      ...base,
      id: `${base.token}-${deck.length}`,
    });
    i += 1;
  }
  return deck;
}

/**
 * Animated project hero (option 1): chart plane + alert cards that fill the frame.
 */
export const CryptoAlertHero = () => {
  const [ready, setReady] = useState(false);

  const cards = useMemo(() => {
    const alerts = shuffle(buildDeck());
    // Keep slot positions dense — only shuffle which card lands where.
    const slots = [...POPUPS];
    const delays = shuffle(
      alerts.map((_, i) => 0.05 + i * 0.09 + rand(-0.04, 0.06)),
    );

    return alerts.map((alert, index) => {
      const slot = slots[index];
      return {
        ...alert,
        x: slot.x + rand(-2, 2),
        y: slot.y + rand(-2, 2),
        d: Math.max(0.04, delays[index]),
        dur: rand(0.38, 0.62),
        fromX: rand(-20, 20),
        fromY: rand(10, 30),
        scale: rand(0.78, 0.92),
        z: index + 1,
      };
    });
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setReady(true);
      return undefined;
    }

    const id = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div
      className={`crypto-alert-hero ${ready ? "is-ready is-popping" : ""}`}
      role="img"
      aria-label="Animated cascade of Telegram crypto alerts filling the frame over a trading chart"
    >
      <div className="crypto-alert-hero-atmosphere" aria-hidden="true" />
      <div className="crypto-alert-hero-grid" aria-hidden="true" />

      <div className="crypto-alert-hero-chart">
        <img
          src="/images/projects/crypto-alert-system/soldiers-chart.png"
          alt=""
          draggable={false}
        />
        <div className="crypto-alert-hero-chart-fade" />
      </div>

      <div className="crypto-alert-hero-stage" aria-hidden="true">
        {cards.map((card) => (
          <figure
            key={card.id}
            className="crypto-alert-hero-card"
            style={{
              "--cah-x": `${card.x}%`,
              "--cah-y": `${card.y}%`,
              "--cah-z": card.z,
              "--cah-d": `${card.d}s`,
              "--cah-dur": `${card.dur}s`,
              "--cah-from-x": `${card.fromX}px`,
              "--cah-from-y": `${card.fromY}px`,
              "--cah-scale": card.scale,
            }}
          >
            <img
              src={card.src}
              alt=""
              draggable={false}
              loading={card.z <= 6 ? "eager" : "lazy"}
            />
          </figure>
        ))}
      </div>
    </div>
  );
};
