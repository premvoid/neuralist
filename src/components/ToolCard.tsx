import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark, GitCompareArrows, Sparkles } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { useDirectory } from '../context/DirectoryContext';
import { AITool } from '../types/directory';
import { CategoryIcon } from './CategoryIcon';
import { PricingBadge } from './PricingBadge';
import { ToolAvatar } from './ToolAvatar';

interface ToolCardProps {
  tool: AITool;
  view?: 'grid' | 'list';
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool, view = 'grid' }) => {
  const { isBookmarked, toggleBookmark, isComparing, toggleCompare } = useDirectory();
  const bookmarked = isBookmarked(tool.id);
  const comparing = isComparing(tool.id);
  const category = CATEGORY_MAP[tool.categoryId];

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark(tool.id);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCompare(tool.id);
  };

  if (view === 'list') {
    return (
      <div className="card-surface group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-4 sm:p-5 hover:-translate-y-0.5 hover:shadow-card">
        <Link
          to={`/tools/${tool.slug}`}
          className="flex items-start sm:items-center gap-4 min-w-0 flex-1 focus:outline-none"
        >
          <ToolAvatar
            name={tool.name}
            domain={tool.domain}
            brandColor={tool.brandColor}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[15px] font-semibold text-text-primary group-hover:text-violet-accent transition-colors truncate">
                {tool.name}
              </h3>
              {tool.isUserSubmitted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-soft px-2 py-0.5 text-[10px] font-medium text-violet-accent">
                  <Sparkles className="h-2.5 w-2.5" /> New
                </span>
              )}
              <PricingBadge pricing={tool.pricing} />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-0.5 text-[11px] text-text-secondary">
                <CategoryIcon name={category.iconName} className="h-3 w-3 text-text-muted" />
                {category.shortName}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-text-secondary line-clamp-1">
              {tool.shortDescription}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          <button
            type="button"
            onClick={handleCompare}
            title={comparing ? 'Remove from comparison' : 'Compare tool'}
            aria-label={comparing ? `Remove ${tool.name} from comparison` : `Compare ${tool.name}`}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
              comparing
                ? 'border-blue-accent/50 bg-blue-soft text-blue-accent'
                : 'border-border-subtle bg-surface-elevated text-text-muted hover:text-text-primary hover:border-border-strong'
            }`}
          >
            <GitCompareArrows className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleBookmark}
            title={bookmarked ? 'Remove bookmark' : 'Bookmark tool'}
            aria-label={bookmarked ? `Remove ${tool.name} bookmark` : `Bookmark ${tool.name}`}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
              bookmarked
                ? 'border-violet-accent/50 bg-violet-soft text-violet-accent'
                : 'border-border-subtle bg-surface-elevated text-text-muted hover:text-text-primary hover:border-border-strong'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
          </button>
          <a
            href={tool.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated px-3 text-xs font-medium text-text-primary hover:border-violet-accent/40 hover:bg-surface-hover transition-colors"
          >
            Visit Website
            <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="card-surface group relative flex flex-col rounded-2xl p-5 hover:-translate-y-1 hover:shadow-glow overflow-hidden">
      {/* Subtle top edge highlight on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-accent/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
      />

      {/* Top row: Avatar + Bookmark / Compare */}
      <div className="flex items-start justify-between gap-3">
        <Link to={`/tools/${tool.slug}`} className="flex items-center gap-3.5 min-w-0">
          <ToolAvatar
            name={tool.name}
            domain={tool.domain}
            brandColor={tool.brandColor}
            size="md"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="text-[15px] font-semibold text-text-primary group-hover:text-violet-accent transition-colors truncate">
                {tool.name}
              </h3>
              {tool.isUserSubmitted && (
                <span className="inline-flex items-center rounded-full bg-violet-soft px-1.5 py-0.5 text-[10px] font-medium text-violet-accent">
                  New
                </span>
              )}
            </div>
            <p className="text-xs text-text-muted truncate">{tool.domain}</p>
          </div>
        </Link>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleCompare}
            title={comparing ? 'Remove from comparison' : 'Add to compare'}
            aria-label={comparing ? `Remove ${tool.name} from comparison` : `Compare ${tool.name}`}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
              comparing
                ? 'border-blue-accent/50 bg-blue-soft text-blue-accent'
                : 'border-border-subtle bg-surface-elevated/70 text-text-muted hover:text-text-primary hover:border-border-strong'
            }`}
          >
            <GitCompareArrows className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleBookmark}
            title={bookmarked ? 'Remove bookmark' : 'Save tool'}
            aria-label={bookmarked ? `Remove ${tool.name} bookmark` : `Bookmark ${tool.name}`}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
              bookmarked
                ? 'border-violet-accent/50 bg-violet-soft text-violet-accent'
                : 'border-border-subtle bg-surface-elevated/70 text-text-muted hover:text-text-primary hover:border-border-strong'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Description */}
      <Link to={`/tools/${tool.slug}`} className="mt-4 flex-1 block">
        <p className="text-[13.5px] leading-relaxed text-text-secondary line-clamp-2">
          {tool.shortDescription}
        </p>
      </Link>

      {/* Meta badges */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Link
          to={`/explore?category=${tool.categoryId}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-text-secondary hover:border-border-strong hover:text-text-primary transition-colors"
        >
          <CategoryIcon name={category.iconName} className="h-3 w-3 text-violet-accent" />
          {category.shortName}
        </Link>
        <PricingBadge pricing={tool.pricing} />
      </div>

      {/* Footer actions */}
      <div className="mt-4 pt-3.5 border-t border-border-subtle flex items-center justify-between gap-2">
        <Link
          to={`/tools/${tool.slug}`}
          className="text-xs font-medium text-text-muted hover:text-text-primary transition-colors"
        >
          View details →
        </Link>
        <a
          href={tool.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1.5 text-xs font-medium text-text-primary hover:border-violet-accent/50 hover:bg-surface-hover transition-colors"
        >
          Visit Website
          <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" />
        </a>
      </div>
    </div>
  );
};
