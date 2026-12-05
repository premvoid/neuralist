import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import initialTools from '../data/tools.json';
import { AITool, CategoryId, PricingTier, SkillLevel } from '../types/directory';

type ThemeMode = 'dark' | 'light';

export interface NewToolSubmission {
  name: string;
  tagline: string;
  shortDescription: string;
  detailedDescription: string;
  categoryId: CategoryId;
  pricing: PricingTier;
  pricingDetails: string;
  websiteUrl: string;
  skillLevel: SkillLevel;
  features: string[];
  useCases: string[];
  advantages: string[];
  tags: string[];
}

interface DirectoryContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  tools: AITool[];
  bookmarks: string[];
  toggleBookmark: (toolId: string) => void;
  isBookmarked: (toolId: string) => boolean;
  compareIds: string[];
  toggleCompare: (toolId: string) => void;
  clearCompare: () => void;
  isComparing: (toolId: string) => boolean;
  isCompareModalOpen: boolean;
  setCompareModalOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  addCustomTool: (submission: NewToolSubmission) => AITool;
  getToolBySlug: (slug: string) => AITool | undefined;
}

const THEME_STORAGE_KEY = 'neuralist_theme';
const BOOKMARKS_STORAGE_KEY = 'neuralist_bookmarks';
const CUSTOM_TOOLS_STORAGE_KEY = 'neuralist_custom_tools';

const DirectoryContext = createContext<DirectoryContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function extractDomain(url: string): string {
  try {
    const normalized = url.startsWith('http') ? url : `https://${url}`;
    return new URL(normalized).hostname.replace(/^www\./, '');
  } catch {
    return 'neuralist.ai';
  }
}

export const DirectoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = readStorage<ThemeMode | null>(THEME_STORAGE_KEY, null);
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    readStorage<string[]>(BOOKMARKS_STORAGE_KEY, [])
  );

  const [customTools, setCustomTools] = useState<AITool[]>(() =>
    readStorage<AITool[]>(CUSTOM_TOOLS_STORAGE_KEY, [])
  );

  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareModalOpen, setCompareModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(theme));
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_TOOLS_STORAGE_KEY, JSON.stringify(customTools));
    } catch {
      // Ignore storage quota errors
    }
  }, [customTools]);

  // Global Cmd+K / Ctrl+K shortcut for Command Search
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleBookmark = useCallback((toolId: string) => {
    setBookmarks((prev) =>
      prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId]
    );
  }, []);

  const isBookmarked = useCallback(
    (toolId: string) => bookmarks.includes(toolId),
    [bookmarks]
  );

  const toggleCompare = useCallback((toolId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(toolId)) {
        return prev.filter((id) => id !== toolId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), toolId];
      }
      return [...prev, toolId];
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
    setCompareModalOpen(false);
  }, []);

  const isComparing = useCallback(
    (toolId: string) => compareIds.includes(toolId),
    [compareIds]
  );

  const tools = useMemo<AITool[]>(() => {
    return [...customTools, ...(initialTools as AITool[])];
  }, [customTools]);

  const addCustomTool = useCallback(
    (submission: NewToolSubmission): AITool => {
      const baseSlug = slugify(submission.name) || 'custom-tool';
      const existingSlugs = new Set(tools.map((t) => t.slug));
      let uniqueSlug = baseSlug;
      let suffix = 2;
      while (existingSlugs.has(uniqueSlug)) {
        uniqueSlug = `${baseSlug}-${suffix++}`;
      }

      const sameCategorySlugs = tools
        .filter((t) => t.categoryId === submission.categoryId)
        .slice(0, 3)
        .map((t) => t.slug);

      const newTool: AITool = {
        id: `tool-custom-${Date.now()}`,
        slug: uniqueSlug,
        name: submission.name.trim(),
        tagline: submission.tagline.trim(),
        shortDescription: submission.shortDescription.trim(),
        detailedDescription: submission.detailedDescription.trim(),
        categoryId: submission.categoryId,
        pricing: submission.pricing,
        pricingDetails: submission.pricingDetails.trim() || submission.pricing,
        websiteUrl: submission.websiteUrl.startsWith('http')
          ? submission.websiteUrl.trim()
          : `https://${submission.websiteUrl.trim()}`,
        domain: extractDomain(submission.websiteUrl),
        brandColor: '#8B7CFF',
        featured: false,
        popularity: 85,
        addedAt: new Date().toISOString().split('T')[0],
        skillLevel: submission.skillLevel,
        features: submission.features,
        useCases: submission.useCases,
        advantages: submission.advantages,
        tags: submission.tags,
        similarSlugs: sameCategorySlugs,
        isUserSubmitted: true,
      };

      setCustomTools((prev) => [newTool, ...prev]);
      return newTool;
    },
    [tools]
  );

  const getToolBySlug = useCallback(
    (slug: string) => tools.find((tool) => tool.slug === slug),
    [tools]
  );

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const value = useMemo<DirectoryContextValue>(
    () => ({
      theme,
      toggleTheme,
      tools,
      bookmarks,
      toggleBookmark,
      isBookmarked,
      compareIds,
      toggleCompare,
      clearCompare,
      isComparing,
      isCompareModalOpen,
      setCompareModalOpen,
      isSearchOpen,
      openSearch,
      closeSearch,
      addCustomTool,
      getToolBySlug,
    }),
    [
      theme,
      toggleTheme,
      tools,
      bookmarks,
      toggleBookmark,
      isBookmarked,
      compareIds,
      toggleCompare,
      clearCompare,
      isComparing,
      isCompareModalOpen,
      isSearchOpen,
      openSearch,
      closeSearch,
      addCustomTool,
      getToolBySlug,
    ]
  );

  return <DirectoryContext.Provider value={value}>{children}</DirectoryContext.Provider>;
};

export function useDirectory(): DirectoryContextValue {
  const ctx = useContext(DirectoryContext);
  if (!ctx) {
    throw new Error('useDirectory must be used inside a DirectoryProvider');
  }
  return ctx;
}
