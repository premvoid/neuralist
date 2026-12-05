import React from 'react';
import { PricingTier } from '../types/directory';

interface PricingBadgeProps {
  pricing: PricingTier;
}

const STYLE_MAP: Record<PricingTier, string> = {
  Free: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400 dark:text-emerald-300',
  Freemium: 'border-blue-accent/30 bg-blue-accent/10 text-blue-600 dark:text-blue-300',
  Paid: 'border-violet-accent/30 bg-violet-accent/10 text-violet-600 dark:text-violet-300',
};

export const PricingBadge: React.FC<PricingBadgeProps> = ({ pricing }) => {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${STYLE_MAP[pricing]}`}
    >
      {pricing}
    </span>
  );
};
