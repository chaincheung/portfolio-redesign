import React, { useMemo } from "react";

const SCREEN_W = 148;
const SCREEN_H = 60;
const ACTION_W = 160;
const ACTION_H = 60;
const GAP_X = 28;
const GAP_Y = 64;
const BRANCH_GAP_X = 52;
const PAD = 40;
const CANVAS_W = 1180;
const TRUNK_GAP = 44;

function wrapLabel(label, maxChars = 17) {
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
    return { w: ACTION_W, h: ACTION_H };
  }
  return { w: SCREEN_W, h: SCREEN_H };
}

function branchWidth(branch) {
  if (!branch.length) return 0;
  return branch.reduce(
    (sum, n, i) => sum + nodeSize(n.type).w + (i > 0 ? GAP_X : 0),
    0
  );
}

function layoutFlow(nodes = [], branches = [], branchFrom) {
  const positions = {};
  const rowH = Math.max(SCREEN_H, ACTION_H);
  let x = PAD;
  let y = PAD + 12;
  let maxY = y + rowH;
  let trunkX = null;

  nodes.forEach((node, index) => {
    const { w, h } = nodeSize(node.type);
    if (index > 0 && x + w > CANVAS_W - PAD) {
      x = PAD;
      y += rowH + GAP_Y;
    }
    positions[node.id] = {
      x,
      y: y + (rowH - h) / 2,
      w,
      h,
      type: node.type,
      label: node.label,
    };
    x += w + GAP_X;
    maxY = Math.max(maxY, y + rowH);
  });

  if (branches.length) {
    const fork = branchFrom ? positions[branchFrom] : null;
    const totalSideBySideW = branches.reduce(
      (sum, b, i) => sum + branchWidth(b) + (i > 0 ? BRANCH_GAP_X : 0),
      0
    );
    const longest = Math.max(...branches.map((b) => b.length), 0);
    const stackBranches =
      longest > 3 ||
      branches.length > 2 ||
      totalSideBySideW > CANVAS_W - PAD * 2;

    if (stackBranches && fork) {
      trunkX = Math.max(PAD + 24, fork.x + fork.w / 2);
      const startX = trunkX + TRUNK_GAP;
      let branchY = maxY + GAP_Y;

      branches.forEach((branch) => {
        let localX = startX;
        let rowY = branchY;
        branch.forEach((node) => {
          const { w, h } = nodeSize(node.type);
          if (localX + w > CANVAS_W - PAD) {
            localX = startX;
            rowY += rowH + GAP_Y * 0.7;
          }
          positions[node.id] = {
            x: localX,
            y: rowY + (rowH - h) / 2,
            w,
            h,
            type: node.type,
            label: node.label,
          };
          localX += w + GAP_X;
          maxY = Math.max(maxY, rowY + rowH);
        });
        branchY = maxY + GAP_Y * 0.8;
      });
    } else {
      const forkCx = fork ? fork.x + fork.w / 2 : CANVAS_W / 2;
      const desiredStart = forkCx - totalSideBySideW / 2;
      const startX = Math.max(
        PAD,
        Math.min(desiredStart, CANVAS_W - PAD - totalSideBySideW)
      );
      const branchY = maxY + GAP_Y;
      let bx = startX;

      branches.forEach((branch) => {
        let localX = bx;
        branch.forEach((node) => {
          const { w, h } = nodeSize(node.type);
          positions[node.id] = {
            x: localX,
            y: branchY + (rowH - h) / 2,
            w,
            h,
            type: node.type,
            label: node.label,
          };
          localX += w + GAP_X;
          maxY = Math.max(maxY, branchY + rowH);
        });
        bx = localX - GAP_X + BRANCH_GAP_X;
      });
    }
  }

  return {
    positions,
    trunkX,
    width: CANVAS_W,
    height: maxY + PAD + 8,
  };
}

function centerOf(pos) {
  return { cx: pos.x + pos.w / 2, cy: pos.y + pos.h / 2 };
}

function roundedOrthPath(points, radius = 10) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];
    const v1x = curr.x - prev.x;
    const v1y = curr.y - prev.y;
    const v2x = next.x - curr.x;
    const v2y = next.y - curr.y;
    const len1 = Math.hypot(v1x, v1y) || 1;
    const len2 = Math.hypot(v2x, v2y) || 1;
    const r = Math.min(radius, len1 / 2, len2 / 2);
    const p1x = curr.x - (v1x / len1) * r;
    const p1y = curr.y - (v1y / len1) * r;
    const p2x = curr.x + (v2x / len2) * r;
    const p2y = curr.y + (v2y / len2) * r;
    d += ` L ${p1x} ${p1y} Q ${curr.x} ${curr.y} ${p2x} ${p2y}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

function FlowShape({ pos }) {
  const isAction = pos.type === "action";
  const lines = wrapLabel(pos.label, isAction ? 16 : 15);
  const { cx, cy } = centerOf(pos);
  const lineH = 14.5;
  const textStart = cy - ((lines.length - 1) * lineH) / 2 + 1;

  return (
    <g>
      {isAction ? (
        <>
          <rect
            x={pos.x}
            y={pos.y}
            width={pos.w}
            height={pos.h}
            rx={pos.h / 2}
            fill="#231423"
            stroke="rgba(255, 77, 61, 0.62)"
            strokeWidth="1.35"
          />
          {/* Coral diamond pin on top center */}
          <polygon
            points={`${cx},${pos.y - 5} ${cx + 5},${pos.y} ${cx},${pos.y + 5} ${cx - 5},${pos.y}`}
            fill="#FF4D3D"
          />
        </>
      ) : (
        <>
          <rect
            x={pos.x}
            y={pos.y}
            width={pos.w}
            height={pos.h}
            rx="12"
            fill="#151D35"
            stroke="rgba(247, 243, 232, 0.24)"
            strokeWidth="1.25"
          />
          {/* Subtle top surface accent bar */}
          <rect
            x={pos.x + 14}
            y={pos.y + 1}
            width="28"
            height="2.5"
            rx="1.25"
            fill="#2DD4BF"
            opacity="0.85"
          />
        </>
      )}

      {lines.map((line, idx) => (
        <text
          key={idx}
          x={cx}
          y={textStart + idx * lineH}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={isAction ? "#F7F3E8" : "#F7F3E8"}
          fontSize="11.5"
          fontWeight={isAction ? "500" : "600"}
          fontFamily="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif"
          letterSpacing="-0.01em"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function FlowEdge({ from, to, markerId, elbow = false, trunkX = null }) {
  const fromC = centerOf(from);
  const toC = centerOf(to);
  const strokeColor = elbow
    ? "rgba(255, 77, 61, 0.55)"
    : "rgba(247, 243, 232, 0.36)";

  if (elbow && trunkX != null && to.y > from.y + from.h) {
    const startX = fromC.cx;
    const startY = from.y + from.h;
    const endX = to.x - 4;
    const endY = toC.cy;
    const d = roundedOrthPath([
      { x: startX, y: startY },
      { x: startX, y: endY },
      { x: endX, y: endY },
    ]);
    return (
      <path
        d={d}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        markerEnd={`url(#${markerId})`}
      />
    );
  }

  if (elbow && to.y > from.y + from.h) {
    const startX = fromC.cx;
    const startY = from.y + from.h;
    const endX = toC.cx;
    const endY = to.y - 7;
    const midY = startY + (endY - startY) * 0.52;
    const d = roundedOrthPath([
      { x: startX, y: startY },
      { x: startX, y: midY },
      { x: endX, y: midY },
      { x: endX, y: endY },
    ]);
    return (
      <path
        d={d}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        markerEnd={`url(#${markerId})`}
      />
    );
  }

  const startX = from.x + from.w;
  const startY = fromC.cy;
  const endX = to.x - 4;
  const endY = toC.cy;
  return (
    <line
      x1={startX}
      y1={startY}
      x2={endX}
      y2={endY}
      stroke={strokeColor}
      strokeWidth="1.5"
      markerEnd={`url(#${markerId})`}
    />
  );
}

export function SproutUserFlowMap({ flow, mapId = "flow" }) {
  const markerId = `sprout-flow-arrow-${mapId}`;
  const branchMarkerId = `sprout-flow-branch-${mapId}`;
  const patternId = `sprout-flow-dots-${mapId}`;

  const { positions, width, height, edges, trunkX } = useMemo(() => {
    const layout = layoutFlow(
      flow.nodes || [],
      flow.branches || [],
      flow.branchFrom
    );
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
    <div
      className="sprout-flow-map"
      role="img"
      aria-label={`${flow.name} user flow diagram`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        style={{ height: "auto", display: "block" }}
        className="sprout-flow-svg"
      >
        <defs>
          <pattern
            id={patternId}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="rgba(247, 243, 232, 0.09)" />
          </pattern>
          <marker
            id={markerId}
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3.5"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="rgba(247, 243, 232, 0.65)" />
          </marker>
          <marker
            id={branchMarkerId}
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3.5"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="#FF4D3D" />
          </marker>
        </defs>

        <rect x="0" y="0" width={width} height={height} fill="#080C17" />
        <rect x="0" y="0" width={width} height={height} fill={`url(#${patternId})`} />

        {edges.map((edge, idx) => {
          const from = positions[edge.from];
          const to = positions[edge.to];
          if (!from || !to) return null;
          return (
            <FlowEdge
              key={`${edge.from}-${edge.to}-${idx}`}
              from={from}
              to={to}
              markerId={edge.elbow ? branchMarkerId : markerId}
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
