import React from 'react';
import { SchematicFrame, LABEL_STYLE } from './SchematicFrame';

export const StructuredCablingLayoutSvg: React.FC = () => {
  const units = [
    { y: 80, h: 70, label: 'U38–U42: PATCH PANEL — 48 PORT', primary: false },
    { y: 160, h: 70, label: 'U34–U37: CORE SWITCH', primary: true },
    { y: 240, h: 65, label: 'U30–U33: FIREWALL / ROUTER', primary: false },
    { y: 315, h: 65, label: 'U26–U29: UPS', primary: false },
    { y: 390, h: 70, label: 'U22–U25: SERVER 01', primary: false },
    { y: 470, h: 70, label: 'U18–U21: SERVER 02', primary: false },
    { y: 550, h: 70, label: 'U14–U17: NAS / BACKUP', primary: false },
    { y: 630, h: 190, label: 'U1–U13: BLANKING PANELS', primary: false },
  ];

  return (
    <SchematicFrame
      viewBox="0 0 800 900"
      w={800}
      h={900}
      caption="FIG. 07 — 42U RACK ELEVATION & CABLING (800×900)"
    >
      {/* Rack outer */}
      <rect x="160" y="65" width="340" height="770" fill="none" stroke="#111111" strokeWidth="1" />

      {units.map((u) => (
        <g key={u.label}>
          <rect
            x="175"
            y={u.y}
            width="310"
            height={u.h}
            fill="#F4F1EA"
            stroke="#111111"
            strokeWidth={u.primary ? '2' : '1'}
          />
          <text
            x="330"
            y={u.y + u.h / 2 + 4}
            textAnchor="middle"
            fill="#111111"
            style={LABEL_STYLE}
          >
            {u.label}
          </text>
        </g>
      ))}

      {/* Red cable runs */}
      <path d="M 485 115 L 545 115 L 545 780" fill="none" stroke="#C1272D" strokeWidth="2" markerEnd="url(#arrow-red)" />
      <text x="560" y="450" fill="#C1272D" style={LABEL_STYLE}>CAT6A TO FLOOR</text>

      {/* Leader lines */}
      <line x1="175" y1="115" x2="95" y2="115" stroke="#111111" strokeWidth="1" />
      <circle cx="175" cy="115" r="2" fill="#111111" />
      <text x="88" y="119" textAnchor="end" fill="#111111" style={LABEL_STYLE}>48-PORT</text>

      <line x1="175" y1="195" x2="95" y2="195" stroke="#111111" strokeWidth="1" />
      <circle cx="175" cy="195" r="2" fill="#111111" />
      <text x="88" y="199" textAnchor="end" fill="#111111" style={LABEL_STYLE}>REDUNDANT PSU</text>

      <line x1="175" y1="347" x2="95" y2="347" stroke="#111111" strokeWidth="1" />
      <circle cx="175" cy="347" r="2" fill="#111111" />
      <text x="88" y="351" textAnchor="end" fill="#111111" style={LABEL_STYLE}>30 MIN RUNTIME</text>
    </SchematicFrame>
  );
};
