import { CategoryInfo } from '../types/directory';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'education',
    name: 'Education & Learning',
    shortName: 'Education',
    description:
      'Interactive AI tutors, study companions, language coaches, and smart flashcard engines.',
    iconName: 'GraduationCap',
    accentColor: '#648BFF',
  },
  {
    id: 'coding',
    name: 'Coding & Development',
    shortName: 'Coding',
    description:
      'AI-native IDEs, code completion agents, UI generators, and automated PR reviewers.',
    iconName: 'Code2',
    accentColor: '#8B7CFF',
  },
  {
    id: 'design',
    name: 'Graphic Design & Creativity',
    shortName: 'Design',
    description:
      'Generative layout tools, brand asset studios, vector helpers, and web design canvases.',
    iconName: 'Palette',
    accentColor: '#A87CFF',
  },
  {
    id: 'productivity',
    name: 'Productivity & Automation',
    shortName: 'Productivity',
    description:
      'Workspace copilots, workflow orchestrators, meeting note-takers, and smart assistants.',
    iconName: 'Zap',
    accentColor: '#5BA4FF',
  },
  {
    id: 'writing',
    name: 'Writing & Content Creation',
    shortName: 'Writing',
    description:
      'Long-form writing partners, grammar editors, tone polishers, and editorial studios.',
    iconName: 'PenTool',
    accentColor: '#7C8CFF',
  },
  {
    id: 'video-image',
    name: 'Video & Image Generation',
    shortName: 'Video & Image',
    description:
      'Text-to-video synthesis, photorealistic image models, voice cloning, and avatar studios.',
    iconName: 'Clapperboard',
    accentColor: '#9B7BFF',
  },
  {
    id: 'research',
    name: 'Research & Data Analysis',
    shortName: 'Research',
    description:
      'Citation-backed answer engines, academic paper synthesis, and natural-language analytics.',
    iconName: 'FlaskConical',
    accentColor: '#4FA8FF',
  },
  {
    id: 'marketing',
    name: 'Marketing & Business',
    shortName: 'Marketing',
    description:
      'Growth intelligence, SEO content pipelines, sales outreach copilots, and deck builders.',
    iconName: 'TrendingUp',
    accentColor: '#7A9BFF',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category])
) as Record<CategoryInfo['id'], CategoryInfo>;
