import React from "react";

const CENTER = {
  token: "world",
  src: "/images/projects/crypto-alert-system/migration-world.png",
};

const ORBIT = [
  { token: "febu", src: "/images/projects/crypto-alert-system/iso-febu.png", slot: "tl" },
  { token: "ansem", src: "/images/projects/crypto-alert-system/iso-ansem.png", slot: "tr" },
  { token: "soldiers", src: "/images/projects/crypto-alert-system/migration-soldiers.png", slot: "mr" },
  { token: "pump", src: "/images/projects/crypto-alert-system/iso-world-pump.png", slot: "bl" },
  { token: "rif", src: "/images/projects/crypto-alert-system/migration-rif.png", slot: "br" },
];

/**
 * Option 3 — shared CSS 3D angle on every card (no pre-warped PNGs).
 * Preview: ?hero=3
 */
export const CryptoAlertHeroIso = () => (
  <div
    className="crypto-alert-hero crypto-alert-hero--iso is-ready"
    role="img"
    aria-label="Crypto alert cards at one shared 3D angle over a trading chart"
  >
    <div className="cah-iso-bg" aria-hidden="true">
      <img
        src="/images/projects/crypto-alert-system/soldiers-chart.png"
        alt=""
        draggable={false}
      />
    </div>
    <div className="cah-iso-wash" aria-hidden="true" />

    <div className="cah-iso-scene" aria-hidden="true">
      {ORBIT.map((card) => (
        <figure
          key={card.token}
          className={`cah-iso-card cah-iso-card--${card.slot}`}
        >
          <img src={card.src} alt="" draggable={false} />
        </figure>
      ))}
      <figure className="cah-iso-card cah-iso-card--center">
        <img src={CENTER.src} alt="" draggable={false} />
      </figure>
    </div>
  </div>
);
