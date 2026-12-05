export type CategoryId =
  | 'education'
  | 'coding'
  | 'design'
  | 'productivity'
  | 'writing'
  | 'video-image'
  | 'research'
  | 'marketing';

export type PricingTier = 'Free' | 'Freemium' | 'Paid';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Developer' | 'All Levels';

export type SortOption = 'popular' | 'az' | 'recent';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  iconName:
    | 'GraduationCap'
    | 'Code2'
    | 'Palette'
    | 'Zap'
    | 'PenTool'
    | 'Clapperboard'
    | 'FlaskConical'
    | 'TrendingUp';
  accentColor: string;
}

export interface AITool {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  detailedDescription: string;
  categoryId: CategoryId;
  pricing: PricingTier;
  pricingDetails: string;
  websiteUrl: string;
  domain: string;
  brandColor: string;
  featured: boolean;
  popularity: number;
  addedAt: string;
  skillLevel: SkillLevel;
  features: string[];
  useCases: string[];
  advantages: string[];
  tags: string[];
  similarSlugs: string[];
  isUserSubmitted?: boolean;
}
