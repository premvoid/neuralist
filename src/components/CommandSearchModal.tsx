import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { useDirectory } from '../context/DirectoryContext';
import { CategoryIcon } from './CategoryIcon';
import { PricingBadge } from './PricingBadge';
import { ToolAvatar } from './ToolAvatar';

export const CommandSearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch, tools } = useDirectory();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [...tools].sort((a, b) => b.popularity - a.popularity).slice(0, 7);
    }
    return tools
      .filter((tool) => {
        const categoryName = CATEGORY_MAP[tool.categoryId].name.toLowerCase();
        return (
          tool.name.toLowerCase().includes(q) ||
          tool.shortDescription.toLowerCase().includes(q) ||
          tool.tagline.toLowerCase().includes(q) ||
          categoryName.includes(q) ||
          tool.tags.some((tag) => tag.toLowerCase().includes(q))
        );
      })
      .slice(0, 8);
  }, [query, tools]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSelectTool = (slug: string) => {
    closeSearch();
    navigate(`/tools/${slug}`);
  };

  const handleSubmitAll = () => {
    closeSearch();
    navigate(query.trim() ? `/explore?q=${encodeURIComponent(query.trim())}` : '/explore');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeSearch();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[activeIndex]) {
        handleSelectTool(results[activeIndex].slug);
      } else {
        handleSubmitAll();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 backdrop-blur-sm px-4 pt-20 sm:pt-28 animate-fade-in"
      onClick={closeSearch}
      role="dialog"
      aria-modal="true"
      aria-label="Search AI tools"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3.5">
          <Search className="h-4 w-4 text-text-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI tools, categories, or use cases..."
            className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-md p-1 text-text-muted hover:text-text-primary"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={closeSearch}
            className="rounded-md border border-border-subtle px-1.5 py-0.5 font-mono text-[10px] text-text-muted hover:text-text-primary"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-2">
          <div className="px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-text-muted">
            {query.trim() ? `Matching tools (${results.length})` : 'Popular AI Tools'}
          </div>

          {results.length > 0 ? (
            <ul className="space-y-1">
              {results.map((tool, index) => {
                const cat = CATEGORY_MAP[tool.categoryId];
                const isActive = index === activeIndex;
                return (
                  <li key={tool.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectTool(tool.slug)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isActive ? 'bg-surface-hover' : 'hover:bg-surface-elevated'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <ToolAvatar
                          name={tool.name}
                          domain={tool.domain}
                          brandColor={tool.brandColor}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-text-primary truncate">
                              {tool.name}
                            </span>
                            <span className="text-[11px] text-text-muted hidden sm:inline">
                              · {cat.shortName}
                            </span>
                          </div>
                          <p className="text-xs text-text-secondary truncate">{tool.tagline}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <PricingBadge pricing={tool.pricing} />
                        <ArrowRight className="h-3.5 w-3.5 text-text-muted" />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-8 text-center">
              <p className="text-sm text-text-secondary">
                No direct matches for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={handleSubmitAll}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-violet-accent hover:underline"
              >
                Explore full directory <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {!query.trim() && (
            <div className="mt-3 border-t border-border-subtle pt-3 px-2">
              <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-text-muted">
                Quick Category Jump
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      closeSearch();
                      navigate(`/explore?category=${cat.id}`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-xs text-text-secondary hover:border-border-strong hover:text-text-primary transition-colors"
                  >
                    <CategoryIcon name={cat.iconName} className="h-3 w-3 text-violet-accent" />
                    {cat.shortName}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border-subtle bg-surface-elevated/60 px-4 py-2.5 text-[11px] text-text-muted">
          <span className="hidden sm:inline">Use ↑↓ to navigate, Enter to open</span>
          <button
            type="button"
            onClick={handleSubmitAll}
            className="ml-auto inline-flex items-center gap-1 font-medium text-violet-accent hover:underline"
          >
            View all results in Explore <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
