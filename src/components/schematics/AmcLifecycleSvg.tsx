import React from 'react';
import { SchematicFrame, LABEL_STYLE } from './SchematicFrame';

export const AmcLifecycleSvg: React.FC = () => {
  const steps = [
    { x: 60, title: 'AUDIT', sub: 'SITE SURVEY + INVENTORY', week: 'WEEK 1' },
    { x: 295, title: 'PROPOSAL', sub: 'SCOPE + SLA + PRICING', week: 'WEEK 2' },
    { x: 530, title: 'ONBOARDING', sub: 'CONFIG + DOCS', week: 'WEEK 3–4' },
    { x: 765, title: 'ONGOING SUPPORT', sub: 'PREVENTIVE + BREAKDOWN', week: 'ONGOING' },
  ];

  return (
    <SchematicFrame
      viewBox="0 0 1000 400"
      w={1000}
      h={400}
      caption="FIG. 04 — AMC LIFECYCLE & QUARTERLY REVIEW (1000×400)"
    >
      {steps.map((s, i) => (
        <g key={s.title}>
          <rect x={s.x} y="120" width="175" height="90" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
          <text x={s.x + 87} y="158" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>{s.title}</text>
          <text x={s.x + 87} y="180" textAnchor="middle" fill="#5A554F" style={{ ...LABEL_STYLE, fontSize: '9px' }}>{s.sub}</text>
          <text x={s.x + 87} y="236" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>{s.week}</text>
          {i < 3 && (
            <line x1={s.x + 175} y1="165" x2={s.x + 235} y2="165" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-ink)" />
          )}
        </g>
      ))}

      {/* Return loop */}
      <path
        d="M 852 255 L 852 320 L 147 320 L 147 255"
        fill="none"
        stroke="#C1272D"
        strokeWidth="2"
        strokeDasharray="6 4"
        markerEnd="url(#arrow-red)"
      />
      <text x="500" y="344" textAnchor="middle" fill="#C1272D" style={LABEL_STYLE}>
        QUARTERLY REVIEW
      </text>
    </SchematicFrame>
  );
};
