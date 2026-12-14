import React from 'react';
import { SchematicFrame, LABEL_STYLE } from './SchematicFrame';

export const CctvCoverageMapSvg: React.FC = () => {
  const cams = [
    { x: 110, y: 120, active: true },
    { x: 260, y: 120, active: true },
    { x: 110, y: 310, active: true },
    { x: 260, y: 310, active: true },
    { x: 420, y: 140, active: true },
    { x: 560, y: 140, active: true },
    { x: 700, y: 140, active: true },
    { x: 420, y: 380, active: true },
    { x: 560, y: 380, active: true },
    { x: 700, y: 380, active: true },
    { x: 850, y: 180, active: true },
    { x: 1020, y: 180, active: false },
    { x: 160, y: 660, active: true },
    { x: 960, y: 660, active: false },
  ];

  return (
    <SchematicFrame
      viewBox="0 0 1200 800"
      w={1200}
      h={800}
      caption="FIG. 03 — PLANT CCTV COVERAGE MAP (1200×800)"
    >
      {/* Plant floor outline */}
      <rect x="60" y="70" width="1080" height="660" fill="none" stroke="#111111" strokeWidth="1" />
      <line x1="340" y1="70" x2="340" y2="540" stroke="#111111" strokeWidth="1" />
      <line x1="780" y1="70" x2="780" y2="540" stroke="#111111" strokeWidth="1" />
      <line x1="60" y1="540" x2="1140" y2="540" stroke="#111111" strokeWidth="1" />

      <text x="200" y="230" textAnchor="middle" fill="#5A554F" style={LABEL_STYLE}>GATE / ENTRY (CAM 01–04)</text>
      <text x="560" y="270" textAnchor="middle" fill="#5A554F" style={LABEL_STYLE}>PRODUCTION FLOOR (CAM 05–10)</text>
      <text x="960" y="270" textAnchor="middle" fill="#5A554F" style={LABEL_STYLE}>WAREHOUSE (CAM 11–12)</text>
      <text x="600" y="640" textAnchor="middle" fill="#5A554F" style={LABEL_STYLE}>PERIMETER (CAM 13–14)</text>

      {/* Coverage cones + camera triangles */}
      {cams.map((c, i) => (
        <g key={i}>
          <polygon
            points={`${c.x},${c.y} ${c.x - 45},${c.y + 85} ${c.x + 45},${c.y + 85}`}
            fill="#111111"
            fillOpacity="0.06"
          />
          <polygon
            points={`${c.x},${c.y - 8} ${c.x - 8},${c.y + 8} ${c.x + 8},${c.y + 8}`}
            fill={c.active ? '#C1272D' : '#5A554F'}
          />
        </g>
      ))}

      {/* Blind spot */}
      <circle cx="1020" cy="440" r="14" fill="none" stroke="#C1272D" strokeWidth="2" />
      <text x="1020" y="445" textAnchor="middle" fill="#C1272D" style={{ ...LABEL_STYLE, fontSize: '14px' }}>!</text>
      <line x1="1020" y1="454" x2="960" y2="505" stroke="#111111" strokeWidth="1" />
      <circle cx="1020" cy="454" r="2" fill="#111111" />
      <text x="952" y="510" textAnchor="end" fill="#C1272D" style={LABEL_STYLE}>BLIND SPOT — PROPOSED</text>
    </SchematicFrame>
  );
};
