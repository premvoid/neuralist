import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronRight,
  GitCompareArrows,
  Globe,
  Layers,
  Sparkles,
  Target,
  ThumbsUp,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { useDirectory } from '../context/DirectoryContext';
import { CategoryIcon } from '../components/CategoryIcon';
import { PricingBadge } from '../components/PricingBadge';
import { ToolAvatar } from '../components/ToolAvatar';
import { ToolCard } from '../components/ToolCard';

export const ToolDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const {
    tools,
    getToolBySlug,
    isBookmarked,
    toggleBookmark,
    isComparing,
    toggleCompare,
  } = useDirectory();

  const tool = slug ? getToolBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const similarTools = useMemo(() => {
    if (!tool) return [];
    const directMatches = tool.similarSlugs
      .map((s) => tools.find((candidate) => candidate.slug === s))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));

    if (directMatches.length >= 3) return directMatches.slice(0, 3);

    const existingIds = new Set([tool.id, ...directMatches.map((m) => m.id)]);
    const categoryFallback = tools.filter(
      (candidate) =>
        candidate.categoryId === tool.categoryId && !existingIds.has(candidate.id)
    );
    return [...directMatches, ...categoryFallback].slice(0, 3);
  }, [tool, tools]);

  if (!tool) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center animate-fade-in">
        <div className="rounded-2xl border border-border-subtle bg-surface p-12">
          <h1 className="text-2xl font-semibold text-text-primary">Tool not found</h1>
          <p className="mt-2 text-sm text-text-secondary">
            The AI tool you&apos;re looking for could not be found in the directory.
          </p>
          <Link
            to="/explore"
            className="btn-primary mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Explore Tools
          </Link>
        </div>
      </div>
    );
  }

  const category = CATEGORY_MAP[tool.categoryId];
  const bookmarked = isBookmarked(tool.id);
  const comparing = isComparing(tool.id);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-20 animate-fade-in">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-text-muted"
      >
        <Link to="/explore" className="hover:text-text-primary transition-colors">
          Explore Tools
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          to={`/explore?category=${category.id}`}
          className="hover:text-text-primary transition-colors"
        >
          {category.name}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-text-primary font-medium">{tool.name}</span>
      </nav>

      {/* Tool Hero Header */}
      <div className="mt-6 rounded-3xl border border-border-strong bg-surface p-6 sm:p-8 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-accent/10 blur-3xl"
        />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <ToolAvatar
              name={tool.name}
              domain={tool.domain}
              brandColor={tool.brandColor}
              size="lg"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
                  {tool.name}
                </h1>
                <PricingBadge pricing={tool.pricing} />
                {tool.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-violet-accent/30 bg-violet-soft px-2.5 py-0.5 text-[11px] font-medium text-violet-accent">
                    <Sparkles className="h-3 w-3" />
                    Featured
                  </span>
                )}
              </div>
              <p className="mt-2 text-base text-text-secondary max-w-2xl">
                {tool.tagline}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-text-muted">
                <Link
                  to={`/explore?category=${category.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-text-secondary hover:text-text-primary transition-colors"
                >
                  <CategoryIcon name={category.iconName} className="h-3.5 w-3.5 text-violet-accent" />
                  {category.name}
                </Link>
                <span>·</span>
                <span>{tool.pricingDetails}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleCompare(tool.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                comparing
                  ? 'border-blue-accent/60 bg-blue-soft text-blue-accent'
                  : 'border-border-subtle bg-surface-elevated text-text-primary hover:border-border-strong'
              }`}
            >
              <GitCompareArrows className="h-4 w-4" />
              {comparing ? 'Comparing' : 'Compare'}
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(tool.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                bookmarked
                  ? 'border-violet-accent/60 bg-violet-soft text-violet-accent'
                  : 'border-border-subtle bg-surface-elevated text-text-primary hover:border-border-strong'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
              {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <a
              href={tool.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium"
            >
              Visit Official Website
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Detailed Sections */}
        <div className="lg:col-span-8 space-y-6">
          {/* Overview */}
          <section className="card-surface rounded-2xl p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-text-primary">Overview</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
              {tool.detailedDescription}
            </p>
          </section>

          {/* Key Features */}
          <section className="card-surface rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-violet-accent" />
              <h2 className="text-lg font-semibold text-text-primary">Key Features</h2>
            </div>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tool.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface-elevated/60 p-3.5 text-sm text-text-secondary"
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-violet-accent shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Best Use Cases & Advantages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="card-surface rounded-2xl p-6">
              <div className="flex items-center gap-2.5">
                <Target className="h-5 w-5 text-blue-accent" />
                <h2 className="text-lg font-semibold text-text-primary">Best Use Cases</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {tool.useCases.map((useCase) => (
                  <li key={useCase} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-accent shrink-0" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="card-surface rounded-2xl p-6">
              <div className="flex items-center gap-2.5">
                <ThumbsUp className="h-5 w-5 text-emerald-400" />
                <h2 className="text-lg font-semibold text-text-primary">Key Advantages</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {tool.advantages.map((advantage) => (
                  <li key={advantage} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{advantage}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Right: Metadata Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="card-surface rounded-2xl p-6 space-y-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
              Tool Snapshot
            </h2>

            <dl className="space-y-4 text-sm">
              <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
                <dt className="flex items-center gap-2 text-text-muted">
                  <Globe className="h-4 w-4" />
                  Website
                </dt>
                <dd>
                  <a
                    href={tool.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-violet-accent hover:underline inline-flex items-center gap-1"
                  >
                    {tool.domain}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
                <dt className="flex items-center gap-2 text-text-muted">
                  <Layers className="h-4 w-4" />
                  Category
                </dt>
                <dd className="font-medium text-text-primary">{category.shortName}</dd>
              </div>

              <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-3">
                <dt className="text-text-muted shrink-0">Pricing</dt>
                <dd className="text-right">
                  <PricingBadge pricing={tool.pricing} />
                  <span className="mt-1 block text-xs text-text-secondary">
                    {tool.pricingDetails}
                  </span>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
                <dt className="text-text-muted">Skill Level</dt>
                <dd className="font-medium text-text-primary">{tool.skillLevel}</dd>
              </div>

              <div className="flex items-center justify-between gap-2">
                <dt className="flex items-center gap-2 text-text-muted">
                  <Calendar className="h-4 w-4" />
                  Listed
                </dt>
                <dd className="font-mono text-xs text-text-secondary">{tool.addedAt}</dd>
              </div>
            </dl>

            {/* Tags */}
            {tool.tags.length > 0 && (
              <div className="border-t border-border-subtle pt-4">
                <span className="text-xs font-medium text-text-muted block mb-2.5">
                  Related Topics
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {tool.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/explore?q=${encodeURIComponent(tag)}`}
                      className="rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-xs text-text-secondary hover:border-border-strong hover:text-text-primary transition-colors"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Similar AI Tools */}
      {similarTools.length > 0 && (
        <section className="mt-16 pt-12 border-t border-border-subtle">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-text-primary">
                Similar AI Tools
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                Alternatives and complementary tools worth comparing alongside {tool.name}.
              </p>
            </div>
            <Link
              to={`/explore?category=${tool.categoryId}`}
              className="text-xs font-medium text-violet-accent hover:underline shrink-0"
            >
              More in {category.shortName} →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {similarTools.map((similar) => (
              <ToolCard key={similar.id} tool={similar} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
