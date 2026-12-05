import React, { useState } from 'react';

interface ToolAvatarProps {
  name: string;
  domain: string;
  brandColor: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ToolAvatar: React.FC<ToolAvatarProps> = ({
  name,
  domain,
  brandColor,
  size = 'md',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');

  const sizeClasses = {
    sm: 'h-9 w-9 rounded-lg text-xs',
    md: 'h-11 w-11 rounded-xl text-sm',
    lg: 'h-16 w-16 rounded-2xl text-xl',
  }[size];

  const imgSize = {
    sm: 'h-5 w-5',
    md: 'h-6 w-6',
    lg: 'h-9 w-9',
  }[size];

  return (
    <div
      className={`${sizeClasses} relative flex shrink-0 items-center justify-center border border-border-subtle bg-surface-elevated font-semibold tracking-tight overflow-hidden`}
      style={{
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.06)`,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15"
        style={{ backgroundColor: brandColor }}
      />
      {!imgFailed && domain ? (
        <img
          src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`}
          alt={`${name} icon`}
          className={`${imgSize} relative rounded-md object-contain`}
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="relative font-semibold text-text-primary">{initials}</span>
      )}
    </div>
  );
};
