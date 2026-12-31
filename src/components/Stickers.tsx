import React from 'react';

export const CherryIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 34,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M21 40 C21 24, 33 17, 36 9"
      stroke="#3D6B3F"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M44 42 C43 26, 38 18, 36 9"
      stroke="#3D6B3F"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M36 9 C42 4, 51 6, 52 13 C46 15, 40 13, 36 9 Z"
      fill="#65A85C"
      stroke="#2D4F2E"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="43" r="11.5" fill="#9E1130" stroke="#5C0B1F" strokeWidth="2.5" />
    <circle cx="43" cy="45" r="11.5" fill="#C41E46" stroke="#5C0B1F" strokeWidth="2.5" />
    <circle cx="16" cy="39" r="3" fill="#FFC2D4" opacity="0.9" />
    <circle cx="39" cy="41" r="3" fill="#FFC2D4" opacity="0.9" />
  </svg>
);

export const IcedLatteSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 110 130"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g transform="rotate(6 55 65)">
      <path d="M58 10 L51 58" stroke="#FF4F86" strokeWidth="8" strokeLinecap="round" />
      <path d="M58 10 L51 58" stroke="#5C0B1F" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="52" cy="48" rx="30" ry="12" fill="#FFFDF9" stroke="#5C0B1F" strokeWidth="3.5" />
      <path
        d="M24 49 L32 108 C33 114 38 118 44 118 L60 118 C66 118 71 114 72 108 L80 49 Z"
        fill="#FFFFFF"
        stroke="#5C0B1F"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M27.5 64 L33.5 107 C34.2 111 37.5 114 42 114 L62 114 C66.5 114 69.8 111 70.5 107 L76.5 64 Z" fill="#C68B66" />
      <path d="M28 64 C38 72, 47 58, 56 67 C64 74, 71 61, 76.5 64 L75.5 76 C68 82, 58 75, 48 83 C39 89, 32 82, 29 79 Z" fill="#F9EFE6" opacity="0.92" />
      <rect x="37" y="69" width="13" height="12" rx="3" transform="rotate(-12 37 69)" fill="#FFFDF9" fillOpacity="0.65" stroke="#5C0B1F" strokeWidth="1.5" />
      <rect x="55" y="74" width="12" height="11" rx="3" transform="rotate(14 55 74)" fill="#FFFDF9" fillOpacity="0.65" stroke="#5C0B1F" strokeWidth="1.5" />
      <path d="M40 94 C40 90, 46 88, 52 95 C58 88, 64 90, 64 94 C64 100, 52 106, 52 106 C52 106, 40 100, 40 94 Z" fill="#FF5C8D" stroke="#5C0B1F" strokeWidth="2" />
    </g>
  </svg>
);

export const PinkMicSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 100 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g transform="rotate(-10 50 60)">
      <rect x="31" y="16" width="38" height="52" rx="19" fill="#FF7AA5" stroke="#5C0B1F" strokeWidth="3.5" />
      <line x1="34" y1="30" x2="66" y2="30" stroke="#5C0B1F" strokeWidth="2.4" />
      <line x1="33" y1="40" x2="67" y2="40" stroke="#5C0B1F" strokeWidth="2.4" />
      <line x1="34" y1="50" x2="66" y2="50" stroke="#5C0B1F" strokeWidth="2.4" />
      <path d="M21 48 C21 70, 34 80, 50 80 C66 80, 79 70, 79 48" stroke="#5C0B1F" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M50 80 L50 101" stroke="#5C0B1F" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="32" y="99" width="36" height="10" rx="5" fill="#FFDF73" stroke="#5C0B1F" strokeWidth="3" />
      <circle cx="42" cy="24" r="3" fill="#FFF" opacity="0.8" />
    </g>
  </svg>
);

export const SparkleSticker: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#FFDF73',
}) => (
  <svg
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M30 4 C32 20, 40 28, 56 30 C40 32, 32 40, 30 56 C28 40, 20 32, 4 30 C20 28, 28 20, 30 4 Z"
      fill={color}
      stroke="#5C0B1F"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);
