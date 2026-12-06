import React from 'react';

export const LogoMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Shield base */}
    <path
      d="M20 3L6 8.6V19.2C6 28.1 12.02 35.85 20 38C27.98 35.85 34 28.1 34 19.2V8.6L20 3Z"
      fill="#1B4F4D"
      stroke="#CFE3E0"
      strokeWidth="1.6"
    />
    {/* Wearable band arc */}
    <path
      d="M10.5 18.5C13.5 14.5 26.5 14.5 29.5 18.5"
      stroke="#F4A27A"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Heart + pulse line */}
    <path
      d="M20 29.5C20 29.5 12.5 24.8 12.5 19.5C12.5 17.2 14.3 15.5 16.5 15.5C18 15.5 19.3 16.3 20 17.4C20.7 16.3 22 15.5 23.5 15.5C25.7 15.5 27.5 17.2 27.5 19.5C27.5 24.8 20 29.5 20 29.5Z"
      fill="#E8743B"
    />
    <path
      d="M14.5 21.2H17.3L18.7 18.8L20.4 23.2L22 20.6H25.3"
      stroke="#FFFDF9"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
