import React from 'react';
import { SchematicFrame, LABEL_STYLE } from './SchematicFrame';

export const NetworkArchitectureSvg: React.FC = () => (
  <SchematicFrame
    viewBox="0 0 1000 700"
    w={1000}
    h={700}
    caption="FIG. 02 — THREE-TIER NETWORK ARCHITECTURE (1000×700)"
  >
    {/* Core */}
    <rect x="380" y="70" width="240" height="70" fill="#F4F1EA" stroke="#111111" strokeWidth="2" />
    <text x="500" y="109" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>CORE SWITCH</text>

    {/* Core -> Distribution */}
    {[200, 500, 800].map((x) => (
      <line key={x} x1="500" y1="140" x2={x} y2="260" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-red)" />
    ))}

    {/* Distribution */}
    {[
      { x: 120, label: 'DIST — FLOOR 1' },
      { x: 420, label: 'DIST — FLOOR 2' },
      { x: 720, label: 'DIST — FLOOR 3' },
    ].map((d) => (
      <g key={d.label}>
        <rect x={d.x} y="260" width="160" height="60" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
        <text x={d.x + 80} y="294" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>{d.label}</text>
      </g>
    ))}

    {/* Redundant path */}
    <line x1="280" y1="290" x2="420" y2="290" stroke="#C1272D" strokeWidth="2" strokeDasharray="5 4" />
    <line x1="580" y1="290" x2="720" y2="290" stroke="#C1272D" strokeWidth="2" strokeDasharray="5 4" />
    <text x="350" y="278" textAnchor="middle" fill="#C1272D" style={LABEL_STYLE}>REDUNDANT PATH</text>

    {/* Distribution -> Access */}
    {[200, 500, 800].map((dx, i) => {
      const a1 = 90 + i * 310;
      const a2 = 220 + i * 310;
      return (
        <g key={dx}>
          <line x1={dx} y1="320" x2={a1 + 50} y2="470" stroke="#111111" strokeWidth="1" />
          <line x1={dx} y1="320" x2={a2 + 50} y2="470" stroke="#111111" strokeWidth="1" />
          <rect x={a1} y="470" width="100" height="50" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
          <text x={a1 + 50} y="499" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>POE-0{i * 2 + 1}</text>
          <rect x={a2} y="470" width="100" height="50" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
          <text x={a2 + 50} y="499" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>POE-0{i * 2 + 2}</text>
        </g>
      );
    })}

    {/* Leaders */}
    <line x1="620" y1="105" x2="730" y2="105" stroke="#111111" strokeWidth="1" />
    <circle cx="620" cy="105" r="2" fill="#111111" />
    <text x="738" y="109" fill="#111111" style={LABEL_STYLE}>CORE SWITCH — 10G UPLINK</text>

    <line x1="140" y1="520" x2="140" y2="590" stroke="#111111" strokeWidth="1" />
    <circle cx="140" cy="520" r="2" fill="#111111" />
    <text x="140" y="610" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>ACCESS — 48-PORT POE</text>
  </SchematicFrame>
);
