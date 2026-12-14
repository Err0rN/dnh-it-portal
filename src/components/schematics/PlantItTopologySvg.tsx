import React from 'react';
import { SchematicFrame, LABEL_STYLE } from './SchematicFrame';

export const PlantItTopologySvg: React.FC = () => (
  <SchematicFrame
    viewBox="0 0 1200 600"
    w={1200}
    h={600}
    caption="FIG. 01 — PLANT IT TOPOLOGY (1200×600)"
  >
    {/* Connections */}
    <line x1="180" y1="290" x2="290" y2="290" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-red)" />
    <line x1="410" y1="290" x2="520" y2="290" stroke="#111111" strokeWidth="2" markerEnd="url(#arrow-red)" />
    <line x1="680" y1="270" x2="790" y2="210" stroke="#111111" strokeWidth="1" markerEnd="url(#arrow-red)" />
    <line x1="680" y1="310" x2="790" y2="370" stroke="#111111" strokeWidth="1" />
    <line x1="600" y1="250" x2="600" y2="140" stroke="#111111" strokeWidth="1" strokeDasharray="5 4" />

    {/* Animated live data packets along primary path */}
    <circle r="4" fill="#FF5A1F">
      <animateMotion dur="2.4s" repeatCount="indefinite" path="M 180 290 L 520 290" />
    </circle>
    <circle r="3.5" fill="#C1272D">
      <animateMotion dur="2.2s" begin="0.8s" repeatCount="indefinite" path="M 680 270 L 790 210" />
    </circle>
    <circle r="3" fill="#FF5A1F">
      <animateMotion dur="2.8s" begin="0.4s" repeatCount="indefinite" path="M 600 250 L 600 140" />
    </circle>

    {/* Nodes */}
    <rect x="60" y="260" width="120" height="60" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <text x="120" y="294" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>QUARRY SITE</text>

    <rect x="290" y="260" width="120" height="60" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <text x="350" y="294" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>CRUSHER UNIT</text>

    <rect x="520" y="250" width="160" height="80" fill="#F4F1EA" stroke="#111111" strokeWidth="2" />
    <text x="600" y="294" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>SERVER ROOM</text>

    <rect x="790" y="180" width="140" height="60" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <text x="860" y="214" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>CONTROL ROOM</text>

    <rect x="790" y="340" width="170" height="60" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <text x="875" y="374" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>DISPATCH / WEIGHBRIDGE</text>

    <rect x="500" y="70" width="200" height="70" fill="#F4F1EA" stroke="#111111" strokeWidth="1" strokeDasharray="5 4" />
    <text x="600" y="109" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>REMOTE MONITORING</text>

    {/* Leader lines + terminal dots */}
    <line x1="235" y1="290" x2="235" y2="410" stroke="#111111" strokeWidth="1" />
    <circle cx="235" cy="290" r="2" fill="#111111" />
    <text x="235" y="428" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>1. FIBRE BACKBONE</text>

    <line x1="600" y1="330" x2="600" y2="450" stroke="#111111" strokeWidth="1" />
    <circle cx="600" cy="330" r="2" fill="#111111" />
    <text x="600" y="468" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>2. REDUNDANT SWITCH</text>

    <line x1="930" y1="210" x2="1030" y2="210" stroke="#111111" strokeWidth="1" />
    <circle cx="930" cy="210" r="2" fill="#111111" />
    <text x="1038" y="214" fill="#111111" style={LABEL_STYLE}>3. SCADA INTERFACE</text>

    <line x1="600" y1="195" x2="730" y2="155" stroke="#111111" strokeWidth="1" />
    <circle cx="600" cy="195" r="2" fill="#111111" />
    <text x="738" y="159" fill="#111111" style={LABEL_STYLE}>4. VPN TUNNEL</text>
  </SchematicFrame>
);
