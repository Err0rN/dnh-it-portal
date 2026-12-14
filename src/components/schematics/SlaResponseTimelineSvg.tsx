import React from 'react';
import { SchematicFrame, LABEL_STYLE } from './SchematicFrame';

export const SlaResponseTimelineSvg: React.FC = () => {
  const ticks = [
    { x: 100, time: 'T+0', label: 'INCIDENT REPORTED', red: false },
    { x: 310, time: 'T+15 MIN', label: 'ACKNOWLEDGED', red: false },
    { x: 540, time: 'T+2 HR', label: 'ENGINEER ON SITE', red: true },
    { x: 800, time: 'T+4 HR', label: 'TEMPORARY FIX', red: false },
    { x: 1080, time: 'T+24 HR', label: 'PERMANENT RESOLUTION', red: false },
  ];

  return (
    <SchematicFrame
      viewBox="0 0 1200 300"
      w={1200}
      h={300}
      caption="FIG. 06 — SLA RESPONSE TIMELINE (1200×300)"
    >
      {/* Shaded SLA window */}
      <rect x="100" y="150" width="440" height="55" fill="#C1272D" fillOpacity="0.06" />
      <text x="320" y="182" textAnchor="middle" fill="#C1272D" style={LABEL_STYLE}>
        SLA COMMITMENT WINDOW
      </text>

      {/* Main axis */}
      <line x1="80" y1="150" x2="1120" y2="150" stroke="#111111" strokeWidth="1" />

      {ticks.map((t) => (
        <g key={t.time}>
          <line
            x1={t.x}
            y1="125"
            x2={t.x}
            y2="165"
            stroke={t.red ? '#C1272D' : '#111111'}
            strokeWidth={t.red ? '2' : '1'}
          />
          <text
            x={t.x}
            y="108"
            textAnchor="middle"
            fill={t.red ? '#C1272D' : '#111111'}
            style={LABEL_STYLE}
          >
            {t.time}
          </text>
          <text
            x={t.x}
            y="88"
            textAnchor="middle"
            fill={t.red ? '#C1272D' : '#5A554F'}
            style={{ ...LABEL_STYLE, fontSize: '9px' }}
          >
            {t.label}
          </text>
        </g>
      ))}

      {/* Annotations */}
      <line x1="100" y1="165" x2="100" y2="240" stroke="#111111" strokeWidth="1" />
      <circle cx="100" cy="165" r="2" fill="#111111" />
      <text x="100" y="258" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>PHONE / WHATSAPP / EMAIL</text>

      <line x1="310" y1="165" x2="310" y2="240" stroke="#111111" strokeWidth="1" />
      <circle cx="310" cy="165" r="2" fill="#111111" />
      <text x="310" y="258" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>REMOTE DIAGNOSIS</text>

      <line x1="540" y1="165" x2="540" y2="240" stroke="#C1272D" strokeWidth="1" />
      <circle cx="540" cy="165" r="2" fill="#C1272D" />
      <text x="540" y="258" textAnchor="middle" fill="#C1272D" style={LABEL_STYLE}>ON-SITE ENGINEER</text>
    </SchematicFrame>
  );
};
