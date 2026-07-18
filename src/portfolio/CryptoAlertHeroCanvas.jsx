import React, { useEffect, useRef } from "react";

const STACK = [
  { token: "world", src: "/images/projects/crypto-alert-system/migration-world.png" },
  { token: "Sagawa", src: "/images/projects/crypto-alert-system/sagawa-dump.png" },
  { token: "RIF", src: "/images/projects/crypto-alert-system/migration-rif.png" },
  { token: "SOLdiers", src: "/images/projects/crypto-alert-system/soldiers-seed.png" },
  { token: "BULLCOIN", src: "/images/projects/crypto-alert-system/migration-bullcoin.png" },
  { token: "TOLY", src: "/images/projects/crypto-alert-system/toly-seed.png" },
  { token: "Robinhood", src: "/images/projects/crypto-alert-system/discovery-autoadd.png" },
  { token: "BARRON", src: "/images/projects/crypto-alert-system/dump-barron.png" },
  { token: "TJR", src: "/images/projects/crypto-alert-system/tjr-stale-seed.png" },
];

const GREEN = "#52b788";
const RED = "#c96b74";

/**
 * Regime-driven candles: runs of pumps/dumps with occasional spikes
 * so the series reads with clear peaks and valleys.
 */
function makeCandle(prevClose, regime) {
  const bias =
    regime === "pump" ? 0.62 :
    regime === "dump" ? 0.38 :
    0.5;
  const intensity =
    regime === "spike" ? 0.14 :
    regime === "pump" || regime === "dump" ? 0.085 :
    0.045;
  const drift = (Math.random() - (1 - bias)) * intensity;
  const open = prevClose;
  let close = Math.min(0.92, Math.max(0.08, open + drift));
  // Occasional long wick / rejection
  const wickBoom = Math.random() > 0.78 ? 0.04 + Math.random() * 0.07 : 0.012 + Math.random() * 0.035;
  const upper = Math.random() * wickBoom;
  const lower = Math.random() * wickBoom;
  const high = Math.min(0.96, Math.max(open, close) + upper);
  const low = Math.max(0.04, Math.min(open, close) - lower);
  return { open, high, low, close, bull: close >= open };
}

function nextRegime(regime, i) {
  // Scripted swings so the chart always has visible structure
  const phase = i % 28;
  if (phase < 6) return "pump";
  if (phase < 9) return "spike";
  if (phase < 16) return "dump";
  if (phase < 19) return "spike";
  if (phase < 24) return "pump";
  return "chop";
}

/**
 * Option 2 — live candlestick canvas + alert toast overlays.
 * Preview via ?hero=2 (option 1 remains the default).
 */
export const CryptoAlertHeroCanvas = () => {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    let raf = 0;
    let running = true;
    let lastCandleAt = performance.now();

    const CANDLE_COUNT = 42;
    const candles = [];
    let price = 0.28;
    let candleIndex = 0;
    let regime = "pump";

    for (let i = 0; i < CANDLE_COUNT; i += 1) {
      regime = nextRegime(regime, candleIndex);
      const c = makeCandle(price, regime);
      candles.push(c);
      price = c.close;
      candleIndex += 1;
    }

    // Forming candle (live tip)
    let forming = makeCandle(price, regime);

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawCandle = (c, x, bodyW, yAt) => {
      const color = c.bull ? GREEN : RED;
      const yHigh = yAt(c.high);
      const yLow = yAt(c.low);
      const yOpen = yAt(c.open);
      const yClose = yAt(c.close);
      const bodyTop = Math.min(yOpen, yClose);
      const bodyH = Math.max(2, Math.abs(yClose - yOpen));

      // Wick
      ctx.beginPath();
      ctx.moveTo(x, yHigh);
      ctx.lineTo(x, yLow);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.1;
      ctx.globalAlpha = 0.55;
      ctx.stroke();

      // Body
      ctx.fillStyle = color;
      ctx.globalAlpha = c.bull ? 0.45 : 0.4;
      ctx.fillRect(x - bodyW / 2, bodyTop, bodyW, bodyH);
      ctx.globalAlpha = 1;
    };

    const draw = (now) => {
      if (!running) return;
      const rect = wrap.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      if (!reduceMotion) {
        // Volatile forming tip — follow regime
        const tickScale = regime === "spike" ? 0.028 : regime === "chop" ? 0.012 : 0.02;
        const tickBias = regime === "pump" ? 0.35 : regime === "dump" ? 0.65 : 0.5;
        const tick = (Math.random() - tickBias) * tickScale;
        forming.close = Math.min(0.94, Math.max(0.06, forming.close + tick));
        forming.high = Math.max(forming.high, forming.open, forming.close);
        forming.low = Math.min(forming.low, forming.open, forming.close);
        // Stretch wicks a bit while forming
        if (Math.random() > 0.92) {
          forming.high = Math.min(0.96, forming.high + Math.random() * 0.025);
        }
        if (Math.random() > 0.92) {
          forming.low = Math.max(0.04, forming.low - Math.random() * 0.025);
        }
        forming.bull = forming.close >= forming.open;

        if (now - lastCandleAt > 640) {
          lastCandleAt = now;
          candles.push({ ...forming });
          if (candles.length > CANDLE_COUNT) candles.shift();
          price = forming.close;
          regime = nextRegime(regime, candleIndex);
          candleIndex += 1;
          forming = makeCandle(price, regime);
        }
      }

      ctx.clearRect(0, 0, w, h);

      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#122433");
      bg.addColorStop(0.55, "#0b1219");
      bg.addColorStop(1, "#070b10");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(148, 176, 196, 0.07)";
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const padX = w * 0.04;
      // Leave the right side clear so alert cards own the composition
      const chartW = w * 0.52;
      const padY = h * 0.14;
      const chartH = h - padY * 2;
      const series = [...candles, forming];
      const slot = chartW / series.length;
      const bodyW = Math.max(3, Math.min(12, slot * 0.58));

      // Autoscale Y to visible highs/lows so peaks & valleys fill the frame
      let lo = Infinity;
      let hi = -Infinity;
      series.forEach((c) => {
        lo = Math.min(lo, c.low);
        hi = Math.max(hi, c.high);
      });
      const span = Math.max(0.12, hi - lo);
      const pad = span * 0.12;
      const yMin = lo - pad;
      const yMax = hi + pad;
      const yAt = (p) => padY + ((yMax - p) / (yMax - yMin)) * chartH;

      // Mid guide
      ctx.strokeStyle = "rgba(148, 176, 196, 0.08)";
      ctx.beginPath();
      ctx.moveTo(padX, yAt((yMin + yMax) / 2));
      ctx.lineTo(padX + chartW, yAt((yMin + yMax) / 2));
      ctx.stroke();

      series.forEach((c, i) => {
        const x = padX + slot * (i + 0.5);
        const age = i / Math.max(series.length - 1, 1);
        ctx.save();
        ctx.globalAlpha = 0.35 + age * 0.4;
        drawCandle(c, x, bodyW, yAt);
        ctx.restore();
      });

      // Markers on local extremes
      const markerIdx = [
        Math.floor(candles.length * 0.22),
        Math.floor(candles.length * 0.45),
        Math.floor(candles.length * 0.68),
        Math.floor(candles.length * 0.88),
      ];
      markerIdx.forEach((i) => {
        if (!candles[i]) return;
        const x = padX + slot * (i + 0.5);
        const peak = candles[i].bull ? candles[i].high : candles[i].low;
        const y = yAt(peak) + (candles[i].bull ? -10 : 10);
        ctx.beginPath();
        if (candles[i].bull) {
          ctx.moveTo(x, y);
          ctx.lineTo(x - 4, y + 7);
          ctx.lineTo(x + 4, y + 7);
        } else {
          ctx.moveTo(x, y);
          ctx.lineTo(x - 4, y - 7);
          ctx.lineTo(x + 4, y - 7);
        }
        ctx.closePath();
        ctx.fillStyle = candles[i].bull ? "rgba(45, 212, 191, 0.45)" : "rgba(240, 113, 120, 0.45)";
        ctx.fill();
      });

      // Soft handoff into the card stage
      const fade = ctx.createLinearGradient(w * 0.42, 0, w * 0.72, 0);
      fade.addColorStop(0, "rgba(11, 18, 25, 0)");
      fade.addColorStop(0.55, "rgba(11, 18, 25, 0.55)");
      fade.addColorStop(1, "rgba(11, 18, 25, 0.88)");
      ctx.fillStyle = fade;
      ctx.fillRect(w * 0.4, 0, w * 0.6, h);

      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  // Duplicate stack for a seamless upward loop
  const loop = [...STACK, ...STACK];

  return (
    <div
      className="crypto-alert-hero crypto-alert-hero--canvas is-ready"
      ref={wrapRef}
      role="img"
      aria-label="Live candlestick chart with a tall stack of crypto alerts sliding upward"
    >
      <canvas ref={canvasRef} className="crypto-alert-hero-canvas" aria-hidden="true" />
      <div className="crypto-alert-hero-stack-mask" aria-hidden="true">
        <div className="crypto-alert-hero-stack">
          {loop.map((card, index) => (
            <figure key={`${card.token}-${index}`} className="crypto-alert-hero-stack-card">
              <img src={card.src} alt="" draggable={false} loading={index < 4 ? "eager" : "lazy"} />
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
};
