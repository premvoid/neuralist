import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { useDirectory } from '../context/DirectoryContext';
import { CategoryId, PricingTier, SortOption } from '../types/directory';
import { CategoryIcon } from '../components/CategoryIcon';
import { ToolCard } from '../components/ToolCard';

const PRICING_OPTIONS: Array<'All' | PricingTier> = ['All', 'Free', 'Freemium', 'Paid'];

export const ExplorePage: React.FC = () => {
  const { tools, bookmarks } = useDirectory();
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const query = searchParams.get('q') ?? '';
  const selectedCategory = (searchParams.get('category') as CategoryId | 'all' | null) ?? 'all';
  const selectedPricing = (searchParams.get('pricing') as PricingTier | 'All' | null) ?? 'All';
  const sortBy = (searchParams.get('sort') as SortOption | null) ?? 'popular';
  const savedOnly = searchParams.get('saved') === '1';

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === 'All') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matched = tools.filter((tool) => {
      if (savedOnly && !bookmarks.includes(tool.id)) return false;

      if (selectedCategory !== 'all' && tool.categoryId !== selectedCategory) {
        return false;
      }

      if (selectedPricing !== 'All' && tool.pricing !== selectedPricing) {
        return false;
      }

      if (q) {
        const category = CATEGORY_MAP[tool.categoryId];
        const haystack = [
          tool.name,
          tool.tagline,
          tool.shortDescription,
          tool.detailedDescription,
          category.name,
          category.shortName,
          ...tool.tags,
          ...tool.useCases,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'az') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'recent') {
        return b.addedAt.localeCompare(a.addedAt);
      }
      return b.popularity - a.popularity;
    });
  }, [tools, query, selectedCategory, selectedPricing, sortBy, savedOnly, bookmarks]);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    selectedCategory !== 'all' ||
    selectedPricing !== 'All' ||
    savedOnly;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-subtle pb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-accent">
            AI Directory
          </span>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary">
            Explore AI Tools
          </h1>
          <p className="mt-2 text-sm sm:text-base text-text-secondary">
            Search, filter, compare, and bookmark from {tools.length} curated AI tools.
          </p>
        </div>

        {/* View Toggle & Sort */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs">
            <SlidersHorizontal className="h-3.5 w-3.5 text-text-muted" />
            <label htmlFor="sort-select" className="text-text-muted">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="bg-transparent font-medium text-text-primary focus:outline-none cursor-pointer"
            >
              <option value="popular" className="bg-surface text-text-primary">
                Popular
              </option>
              <option value="az" className="bg-surface text-text-primary">
                A–Z
              </option>
              <option value="recent" className="bg-surface text-text-primary">
                Recently Added
              </option>
            </select>
          </div>

          <div
            className="inline-flex rounded-xl border border-border-subtle bg-surface p-1"
            role="group"
            aria-label="View layout"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-surface-elevated text-text-primary shadow-sm'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-surface-elevated text-text-primary shadow-sm'
                  : 'text-text-muted hover:text-text-primary'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="mt-6 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => updateParam('q', e.target.value || null)}
              placeholder="Search by tool name, description, category, or use case..."
              aria-label="Filter AI tools"
              className="w-full rounded-xl border border-border-subtle bg-surface pl-10 pr-9 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParam('q', null)}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Pricing Filter + Saved Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-border-subtle bg-surface p-1">
              {PRICING_OPTIONS.map((tier) => {
                const active = selectedPricing === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => updateParam('pricing', tier)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-surface-elevated text-text-primary border border-border-subtle'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {tier}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => updateParam('saved', savedOnly ? null : '1')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                savedOnly
                  ? 'border-violet-accent/60 bg-violet-soft text-violet-accent'
                  : 'border-border-subtle bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${savedOnly ? 'fill-current' : ''}`} />
              Saved ({bookmarks.length})
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => updateParam('category', 'all')}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'border-violet-accent/50 bg-violet-soft text-violet-accent'
                : 'border-border-subtle bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => updateParam('category', category.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-violet-accent/50 bg-violet-soft text-violet-accent'
                    : 'border-border-subtle bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary'
                }`}
              >
                <CategoryIcon name={category.iconName} className="h-3.5 w-3.5" />
                {category.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Meta Bar */}
      <div className="mt-6 flex items-center justify-between text-xs text-text-muted">
        <span>
          Showing <strong className="text-text-primary font-medium">{filteredTools.length}</strong>{' '}
          {filteredTools.length === 1 ? 'tool' : 'tools'}
          {selectedCategory !== 'all' && CATEGORY_MAP[selectedCategory]
            ? ` in ${CATEGORY_MAP[selectedCategory].name}`
            : ''}
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 font-medium text-violet-accent hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Reset filters
          </button>
        )}
      </div>

      {/* Results Grid / List */}
      {filteredTools.length > 0 ? (
        <div
          className={
            viewMode === 'grid'
              ? 'mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
              : 'mt-5 flex flex-col gap-3'
          }
        >
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} view={viewMode} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-border-subtle bg-surface p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-border-subtle bg-surface-elevated text-text-muted">
            <Search className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-text-primary">
            {savedOnly ? 'No bookmarked tools match these filters' : 'No matching AI tools found'}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">
            {savedOnly
              ? 'Bookmark tools by clicking the bookmark icon on any card to save them locally for quick access.'
              : 'Try broadening your search keywords or clearing your category and pricing filters.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-primary mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Show All Tools
          </button>
        </div>
      )}
    </div>
  );
};
