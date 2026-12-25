import React from 'react';

interface XPFlagProps {
  className?: string;
}

export const XPFlag: React.FC<XPFlagProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    {/* Top-left Red/Orange */}
    <path
      d="M6 12 C16 6, 24 8, 30 12 L27 30 C21 26, 13 25, 3 30 Z"
      fill="#F25022"
    />
    {/* Top-right Green */}
    <path
      d="M34 13 C42 17, 50 18, 59 13 L56 31 C47 36, 39 35, 31 31 Z"
      fill="#7FBA00"
    />
    {/* Bottom-left Blue */}
    <path
      d="M3 34 C13 29, 21 30, 27 34 L24 52 C18 48, 10 47, 0 52 Z"
      fill="#00A4EF"
    />
    {/* Bottom-right Yellow */}
    <path
      d="M31 35 C39 39, 47 40, 56 35 L53 53 C44 58, 36 57, 28 53 Z"
      fill="#FFB900"
    />
  </svg>
);
