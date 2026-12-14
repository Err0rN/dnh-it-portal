import React from 'react';
import { SchematicFrame, LABEL_STYLE } from './SchematicFrame';

export const SoftwareIntegrationFlowSvg: React.FC = () => (
  <SchematicFrame
    viewBox="0 0 1100 500"
    w={1100}
    h={500}
    caption="FIG. 05 — SOFTWARE INTEGRATION FLOW (1100×500)"
  >
    {/* Left column */}
    <rect x="70" y="120" width="200" height="70" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <text x="170" y="159" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>ERP / SAP</text>

    <rect x="70" y="290" width="200" height="70" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <text x="170" y="329" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>ACCOUNTING / TALLY</text>

    {/* Center middleware */}
    <rect x="420" y="150" width="260" height="190" fill="#F4F1EA" stroke="#111111" strokeWidth="2" />
    <text x="550" y="240" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>CUSTOM INTEGRATION</text>
    <text x="550" y="260" textAnchor="middle" fill="#5A554F" style={LABEL_STYLE}>MIDDLEWARE / API</text>

    {/* Right column */}
    <rect x="830" y="80" width="200" height="65" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <text x="930" y="116" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>PLANT FLOOR / SCADA</text>

    <rect x="830" y="215" width="200" height="65" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <text x="930" y="251" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>WEIGHBRIDGE</text>

    <rect x="830" y="350" width="200" height="65" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <text x="930" y="386" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>KPI DASHBOARD</text>

    {/* Connections */}
    <line x1="270" y1="155" x2="420" y2="210" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-red)" />
    <line x1="270" y1="325" x2="420" y2="280" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-red)" />

    <line x1="680" y1="210" x2="830" y2="112" stroke="#C1272D" strokeWidth="2" strokeDasharray="3 4" markerEnd="url(#arrow-red)" markerStart="url(#arrow-red)" />
    <line x1="680" y1="247" x2="830" y2="247" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-red)" />
    <line x1="680" y1="285" x2="830" y2="382" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-red)" />

    {/* Labels */}
    <text x="170" y="420" textAnchor="middle" fill="#5A554F" style={LABEL_STYLE}>1. BATCH SYNC</text>
    <text x="550" y="420" textAnchor="middle" fill="#5A554F" style={LABEL_STYLE}>2. REAL-TIME API</text>
    <text x="930" y="455" textAnchor="middle" fill="#5A554F" style={LABEL_STYLE}>3. EVENT STREAM</text>
    <text x="755" y="135" textAnchor="middle" fill="#C1272D" style={LABEL_STYLE}>TWO-WAY SYNC</text>
  </SchematicFrame>
);
