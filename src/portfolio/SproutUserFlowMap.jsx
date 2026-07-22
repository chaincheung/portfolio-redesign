import React, { useMemo } from "react";

const RECT_W = 118;
const RECT_H = 48;
const DIAMOND = 72;
const GAP_X = 28;
const GAP_Y = 64;
const PAD = 24;
const CANVAS_W = 1080;
const TRUNK_GAP = 40;

function wrapLabel(label, maxChars = 14) {
  const words = String(label).split(/\s+/);
  const lines = [];
  let current = "";

  words.forEach((word) => {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  });
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function nodeSize(type) {
  if (type === "action") {
    return { w: DIAMOND, h: DIAMOND };
  }
  return { w: RECT_W, h: RECT_H };
}

function layoutFlow(nodes = [], branches = [], branchFrom) {
  const positions = {};
  let x = PAD;
  let y = PAD + 16;
  let rowH = 0;
  let maxX = PAD;
  let maxY = PAD;
  let trunkX = null;

  nodes.forEach((node, index) => {
    const { w, h } = nodeSize(node.type);
    if (index > 0 && x + w > CANVAS_W - PAD) {
      x = PAD;
      y += rowH + GAP_Y;
      rowH = 0;
    }
    positions[node.id] = { x, y, w, h, type: node.type, label: node.label };
    x += w + GAP_X;
    rowH = Math.max(rowH, h);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y + h);
  });

  if (branches.length) {
    const fork = branchFrom ? positions[branchFrom] : null;
    const longest = Math.max(...branches.map((b) => b.length), 0);
    const stackBranches = longest > 3 || branches.length > 2;

    if (stackBranches && fork) {
      // Vertical trunk sits left of branch roots so lines never cross diamonds.
      trunkX = Math.max(PAD + 8, fork.x + fork.w / 2 - TRUNK_GAP);
      const startX = trunkX + TRUNK_GAP;
      let branchY = maxY + GAP_Y;

      branches.forEach((branch) => {
        let localX = startX;
        let rowY = branchY;
        branch.forEach((node) => {
          const { w, h } = nodeSize(node.type);
          if (localX + w > CANVAS_W - PAD) {
            localX = startX;
            rowY += DIAMOND + GAP_Y * 0.55;
          }
          positions[node.id] = {
            x: localX,
            y: rowY + (DIAMOND - h) / 2,
            w,
            h,
            type: node.type,
            label: node.label,
          };
          localX += w + GAP_X;
          maxX = Math.max(maxX, localX);
          maxY = Math.max(maxY, rowY + DIAMOND);
        });
        branchY = maxY + GAP_Y;
      });
    } else {
      const startX = fork ? Math.max(PAD, fork.x - 10) : PAD;
      const branchY = maxY + GAP_Y;
      let bx = startX;
      branches.forEach((branch) => {
        let localX = bx;
        branch.forEach((node) => {
          const { w, h } = nodeSize(node.type);
          positions[node.id] = {
            x: localX,
            y: branchY + (DIAMOND - h) / 2,
            w,
            h,
            type: node.type,
            label: node.label,
          };
          localX += w + GAP_X;
          maxX = Math.max(maxX, localX);
          maxY = Math.max(maxY, branchY + DIAMOND);
        });
        bx = localX + GAP_X;
      });
    }
  }

  return {
    positions,
    trunkX,
    width: Math.max(maxX + PAD, 720),
    height: maxY + PAD,
  };
}

function centerOf(pos) {
  return { cx: pos.x + pos.w / 2, cy: pos.y + pos.h / 2 };
}

function edgePoint(pos, toward, prefer) {
  const { cx, cy } = centerOf(pos);
  const dx = toward.cx - cx;
  const dy = toward.cy - cy;

  if (prefer === "bottom") return { x: cx, y: pos.y + pos.h };
  if (prefer === "top") return { x: cx, y: pos.y };
  if (prefer === "right") return { x: pos.x + pos.w, y: cy };
  if (prefer === "left") return { x: pos.x, y: cy };

  if (pos.type === "action") {
    const half = pos.w / 2;
    const dist = Math.abs(dx) + Math.abs(dy) || 1;
    return {
      x: cx + (dx / dist) * half,
      y: cy + (dy / dist) * half,
    };
  }

  if (Math.abs(dx) * pos.h > Math.abs(dy) * pos.w) {
    return {
      x: dx > 0 ? pos.x + pos.w : pos.x,
      y: cy,
    };
  }
  return {
    x: cx,
    y: dy > 0 ? pos.y + pos.h : pos.y,
  };
}

function FlowShape({ pos }) {
  const lines = wrapLabel(pos.label, pos.type === "action" ? 11 : 13);
  const { cx, cy } = centerOf(pos);
  const lineH = 11;
  const textStart = cy - ((lines.length - 1) * lineH) / 2;

  return (
    <g>
      {pos.type === "action" ? (
        <polygon
          points={`${cx},${pos.y} ${pos.x + pos.w},${cy} ${cx},${pos.y + pos.h} ${pos.x},${cy}`}
          fill="#fff"
          stroke="#fff"
          strokeWidth="1"
        />
      ) : (
        <rect
          x={pos.x}
          y={pos.y}
          width={pos.w}
          height={pos.h}
          fill="#fff"
          stroke="#fff"
          strokeWidth="1"
        />
      )}
      {lines.map((line, idx) => (
        <text
          key={idx}
          x={cx}
          y={textStart + idx * lineH}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#000"
          fontSize="10"
          fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function FlowEdge({ from, to, markerId, elbow = false, trunkX = null }) {
  const fromCenter = centerOf(from);
  const toCenter = centerOf(to);

  if (elbow && trunkX != null && to.y > from.y + from.h) {
    const a = edgePoint(from, toCenter, "bottom");
    const b = edgePoint(to, fromCenter, "left");
    const dropY = a.y + 18;
    const d = [
      `M ${a.x} ${a.y}`,
      `L ${a.x} ${dropY}`,
      `L ${trunkX} ${dropY}`,
      `L ${trunkX} ${b.y}`,
      `L ${b.x} ${b.y}`,
    ].join(" ");
    return (
      <path
        d={d}
        fill="none"
        stroke="#fff"
        strokeWidth="1.25"
        markerEnd={`url(#${markerId})`}
      />
    );
  }

  if (elbow && to.y > from.y + from.h) {
    const a = edgePoint(from, toCenter, "bottom");
    const b = edgePoint(to, fromCenter, "top");
    const midY = a.y + (b.y - a.y) / 2;
    const d = `M ${a.x} ${a.y} L ${a.x} ${midY} L ${b.x} ${midY} L ${b.x} ${b.y}`;
    return (
      <path
        d={d}
        fill="none"
        stroke="#fff"
        strokeWidth="1.25"
        markerEnd={`url(#${markerId})`}
      />
    );
  }

  const a = edgePoint(from, toCenter);
  const b = edgePoint(to, fromCenter);
  return (
    <line
      x1={a.x}
      y1={a.y}
      x2={b.x}
      y2={b.y}
      stroke="#fff"
      strokeWidth="1.25"
      markerEnd={`url(#${markerId})`}
    />
  );
}

export function SproutUserFlowMap({ flow, mapId = "flow" }) {
  const markerId = `sprout-flow-arrow-${mapId}`;
  const { positions, width, height, edges, trunkX } = useMemo(() => {
    const layout = layoutFlow(flow.nodes || [], flow.branches || [], flow.branchFrom);
    const edgeList = [];

    const mainIds = (flow.nodes || []).map((n) => n.id);
    for (let i = 0; i < mainIds.length - 1; i += 1) {
      edgeList.push({ from: mainIds[i], to: mainIds[i + 1], elbow: false });
    }

    (flow.branches || []).forEach((branch) => {
      if (!branch.length) return;
      if (flow.branchFrom) {
        edgeList.push({ from: flow.branchFrom, to: branch[0].id, elbow: true });
      }
      for (let i = 0; i < branch.length - 1; i += 1) {
        edgeList.push({ from: branch[i].id, to: branch[i + 1].id, elbow: false });
      }
    });

    return { ...layout, edges: edgeList };
  }, [flow]);

  return (
    <div className="sprout-flow-map" role="img" aria-label={`${flow.name} user flow diagram`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height="auto"
        className="sprout-flow-svg"
      >
        <defs>
          <marker
            id={markerId}
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#fff" />
          </marker>
        </defs>
        <rect x="0" y="0" width={width} height={height} fill="#000" />
        {edges.map((edge, idx) => {
          const from = positions[edge.from];
          const to = positions[edge.to];
          if (!from || !to) return null;
          return (
            <FlowEdge
              key={`${edge.from}-${edge.to}-${idx}`}
              from={from}
              to={to}
              markerId={markerId}
              elbow={edge.elbow}
              trunkX={edge.elbow ? trunkX : null}
            />
          );
        })}
        {Object.entries(positions).map(([id, pos]) => (
          <FlowShape key={id} pos={pos} />
        ))}
      </svg>
    </div>
  );
}
