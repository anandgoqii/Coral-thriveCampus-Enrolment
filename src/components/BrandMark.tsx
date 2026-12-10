import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'h-9 w-9' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="10" fill="#0359AE" />
    <path
      d="M20 7.5C13.1 7.5 7.5 13.1 7.5 20C7.5 26.9 13.1 32.5 20 32.5C24.2 32.5 27.9 30.4 30.2 27.2L26.9 24.8C25.3 27 22.8 28.4 20 28.4C15.4 28.4 11.6 24.6 11.6 20C11.6 15.4 15.4 11.6 20 11.6C22.8 11.6 25.3 13 26.9 15.2L30.2 12.8C27.9 9.6 24.2 7.5 20 7.5Z"
      fill="#FFFFFF"
    />
    <circle cx="29.5" cy="20" r="3" fill="#FB001F" />
  </svg>
);

export const ThriveCampusMark: React.FC<BrandMarkProps> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="32" height="32" rx="8" fill="#2E9B70" />
    <path
      d="M9.5 17.5C9.5 13.4 12.9 10 17 10C20.2 10 22.5 11.8 22.5 14.5C22.5 17.9 19.3 20.5 15.2 20.5C13.8 20.5 12.5 20.1 11.5 19.5"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="21.5" cy="20.5" r="2.5" fill="#F5A623" />
  </svg>
);
