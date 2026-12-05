import React from 'react';
import {
  Clapperboard,
  Code2,
  FlaskConical,
  GraduationCap,
  Palette,
  PenTool,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { CategoryInfo } from '../types/directory';

interface CategoryIconProps {
  name: CategoryInfo['iconName'];
  className?: string;
}

const ICON_MAP: Record<CategoryInfo['iconName'], React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  Code2,
  Palette,
  Zap,
  PenTool,
  Clapperboard,
  FlaskConical,
  TrendingUp,
};

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  name,
  className = 'h-4 w-4',
}) => {
  const Icon = ICON_MAP[name];
  return <Icon className={className} />;
};
