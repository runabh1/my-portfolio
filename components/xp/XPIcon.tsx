import React from 'react';
import { AppId } from '../../xpTypes';

interface XPIconProps {
  id: AppId;
  className?: string;
}

export const XPIcon: React.FC<XPIconProps> = ({ id, className = 'w-9 h-9' }) => {
  switch (id) {
    case 'about':
      // Classic XP My Computer / User Profile icon
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="6" y="7" width="36" height="26" rx="2.5" fill="#d6e4f7" stroke="#245edc" strokeWidth="2.5" />
          <rect x="10" y="11" width="28" height="18" fill="#1e62d0" />
          <circle cx="24" cy="18" r="4" fill="#ffd966" />
          <path d="M16 27 C16 22, 32 22, 32 27" fill="#ffd966" />
          <rect x="18" y="33" width="12" height="4" fill="#8eaadc" />
          <rect x="12" y="37" width="24" height="4" rx="1" fill="#b4c6e7" stroke="#4a6fa5" strokeWidth="1.2" />
        </svg>
      );
    case 'projects':
      // Classic Internet Explorer 'e' icon
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="#1b75d0" />
          <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(-25 24 24)" fill="none" stroke="#ffd23f" strokeWidth="3.2" />
          <text
            x="24"
            y="32"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="26"
            fontWeight="bold"
            fontFamily="Tahoma, Arial, sans-serif"
          >
            e
          </text>
        </svg>
      );
    case 'resume':
      // Classic XP Document / PDF icon
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M10 6 H30 L38 14 V42 H10 Z" fill="#ffffff" stroke="#5b7bb2" strokeWidth="2" />
          <path d="M30 6 V14 H38" fill="#d6e4f7" stroke="#5b7bb2" strokeWidth="1.5" />
          <rect x="14" y="18" width="20" height="6" rx="1" fill="#d9381e" />
          <text x="24" y="23" textAnchor="middle" fill="#fff" fontSize="5.5" fontWeight="bold">PDF</text>
          <line x1="14" y1="29" x2="34" y2="29" stroke="#8eaadc" strokeWidth="2" />
          <line x1="14" y1="34" x2="30" y2="34" stroke="#8eaadc" strokeWidth="2" />
        </svg>
      );
    case 'contact':
      // Classic Outlook Express Envelope icon
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="6" y="12" width="36" height="24" rx="2" fill="#fff8dc" stroke="#245edc" strokeWidth="2.2" />
          <path d="M6 13 L24 26 L42 13" fill="none" stroke="#245edc" strokeWidth="2.2" />
          <circle cx="36" cy="32" r="7" fill="#3c9a3c" stroke="#fff" strokeWidth="1.5" />
          <path d="M33 32 L35.5 34.5 L39.5 29.5" fill="none" stroke="#fff" strokeWidth="1.8" />
        </svg>
      );
    case 'cmd':
      // Classic XP Command Prompt icon
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="6" y="9" width="36" height="30" rx="2" fill="#1a1a1a" stroke="#7f9db9" strokeWidth="2" />
          <rect x="6" y="9" width="36" height="6" fill="#0054e3" />
          <text x="11" y="28" fill="#e5e5e5" fontSize="12" fontWeight="bold" fontFamily="monospace">
            C:\&gt;_
          </text>
        </svg>
      );
    case 'notepad':
      // Classic XP Notepad icon
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <rect x="10" y="7" width="28" height="34" rx="2" fill="#ffffff" stroke="#3c7fb1" strokeWidth="2" />
          <rect x="10" y="7" width="28" height="7" fill="#4993e6" />
          <line x1="15" y1="20" x2="33" y2="20" stroke="#7aa1e6" strokeWidth="2" />
          <line x1="15" y1="26" x2="33" y2="26" stroke="#7aa1e6" strokeWidth="2" />
          <line x1="15" y1="32" x2="27" y2="32" stroke="#7aa1e6" strokeWidth="2" />
        </svg>
      );
    case 'paint':
      // Classic XP Paint palette icon
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <ellipse cx="24" cy="25" rx="17" ry="14" fill="#f5e6c4" stroke="#8b6f47" strokeWidth="2" />
          <circle cx="17" cy="20" r="3" fill="#e84c22" />
          <circle cx="25" cy="17" r="3" fill="#2b71e8" />
          <circle cx="33" cy="21" r="3" fill="#3c9a3c" />
          <circle cx="19" cy="29" r="3" fill="#f5b800" />
          <circle cx="31" cy="30" r="3.5" fill="#7aa1e6" />
        </svg>
      );
    case 'minesweeper':
      // Classic XP Minesweeper bomb icon
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="25" r="11" fill="#222" />
          <line x1="24" y1="10" x2="24" y2="40" stroke="#222" strokeWidth="3" />
          <line x1="9" y1="25" x2="39" y2="25" stroke="#222" strokeWidth="3" />
          <line x1="14" y1="15" x2="34" y2="35" stroke="#222" strokeWidth="2.5" />
          <line x1="34" y1="15" x2="14" y2="35" stroke="#222" strokeWidth="2.5" />
          <circle cx="20" cy="21" r="2.5" fill="#fff" />
        </svg>
      );
  }
};
