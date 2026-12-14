import React from 'react';
import { SchematicFrame, LABEL_STYLE } from './SchematicFrame';

export const SecurityLayersSvg: React.FC = () => (
  <SchematicFrame
    viewBox="0 0 900 900"
    w={900}
    h={900}
    caption="FIG. 08 — DEFENSE-IN-DEPTH SECURITY LAYERS (900×900)"
  >
    {/* 4 concentric rectangles */}
    <rect x="90" y="90" width="720" height="720" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <rect x="180" y="180" width="540" height="540" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <rect x="270" y="270" width="360" height="360" fill="#F4F1EA" stroke="#111111" strokeWidth="1" />
    <rect x="350" y="350" width="200" height="200" fill="#F4F1EA" stroke="#111111" strokeWidth="2" />

    {/* Layer labels */}
    <text x="450" y="120" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>PHYSICAL SECURITY</text>
    <text x="450" y="210" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>NETWORK SECURITY</text>
    <text x="450" y="300" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>ENDPOINT SECURITY</text>
    <text x="450" y="380" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>DATA SECURITY</text>

    {/* Core */}
    <circle cx="450" cy="455" r="8" fill="#111111" />
    <text x="450" y="485" textAnchor="middle" fill="#111111" style={LABEL_STYLE}>CRITICAL ASSETS</text>

    {/* 4 red arrows (1 per side) */}
    <line x1="450" y1="45" x2="450" y2="345" stroke="#C1272D" strokeWidth="2" markerEnd="url(#arrow-red)" />
    <line x1="450" y1="855" x2="450" y2="555" stroke="#C1272D" strokeWidth="2" markerEnd="url(#arrow-red)" />
    <line x1="45" y1="450" x2="345" y2="450" stroke="#C1272D" strokeWidth="2" markerEnd="url(#arrow-red)" />
    <line x1="855" y1="450" x2="555" y2="450" stroke="#C1272D" strokeWidth="2" markerEnd="url(#arrow-red)" />
  </SchematicFrame>
);
