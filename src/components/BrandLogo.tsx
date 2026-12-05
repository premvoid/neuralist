import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', showTagline = false }) => {
  const iconDim = size === 'sm' ? 'h-7 w-7' : 'h-8 w-8';

  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      <span
        className={`${iconDim} relative flex items-center justify-center rounded-lg border border-border-strong bg-surface-elevated shadow-sm overflow-hidden`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 opacity-25 group-hover:opacity-45 transition-opacity bg-gradient-to-br from-violet-accent to-blue-accent"
        />
        <svg
          viewBox="0 0 24 24"
          className="relative h-4 w-4"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="neuralist-mark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A79BFF" />
              <stop offset="100%" stopColor="#648BFF" />
            </linearGradient>
          </defs>
          <path
            d="M5 18V6l7 7 7-7v12"
            stroke="url(#neuralist-mark)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="18" r="1.5" fill="#8B7CFF" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-text-primary">
          Neura<span className="gradient-text">List</span>
        </span>
        {showTagline && (
          <span className="text-[10px] font-medium tracking-wide text-text-muted mt-0.5">
            AI Tools Directory
          </span>
        )}
      </span>
    </span>
  );
};
