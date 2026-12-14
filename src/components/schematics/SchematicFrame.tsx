import React from 'react';

export const SchematicFrame: React.FC<{
  viewBox: string;
  w: number;
  h: number;
  caption: string;
  children: React.ReactNode;
}> = ({ viewBox, w, h, caption, children }) => (
  <figure className="border border-[#111111] bg-[#F4F1EA] p-4">
    <figcaption className="font-mono-label text-[#5A554F] mb-3">
      {caption}
    </figcaption>
    <svg
      viewBox={viewBox}
      className="w-full h-auto block"
      role="img"
      aria-label={caption}
    >
      <defs>
        <marker
          id="arrow-red"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#C1272D" />
        </marker>
        <marker
          id="arrow-ink"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#111111" />
        </marker>
      </defs>

      {/* 12px L-shaped corner crop marks */}
      <g stroke="#111111" strokeWidth="1" fill="none">
        <path d="M 2 14 L 2 2 L 14 2" />
        <path d={`M ${w - 14} 2 L ${w - 2} 2 L ${w - 2} 14`} />
        <path d={`M 2 ${h - 14} L 2 ${h - 2} L 14 ${h - 2}`} />
        <path d={`M ${w - 14} ${h - 2} L ${w - 2} ${h - 2} L ${w - 2} ${h - 14}`} />
      </g>

      {children}
    </svg>
  </figure>
);

export const LABEL_STYLE: React.CSSProperties = {
  fontFamily: '"IBM Plex Mono", monospace',
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
};
