import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Compass,
  GitCompareArrows,
  Layers,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { useDirectory } from '../context/DirectoryContext';
import { CategoryIcon } from '../components/CategoryIcon';
import { PricingBadge } from '../components/PricingBadge';
import { ToolAvatar } from '../components/ToolAvatar';
import { ToolCard } from '../components/ToolCard';

const BENEFITS = [
  {
    icon: Compass,
    title: 'Discover the best AI tools',
    description:
      'Skip endless hype threads. Browse a vetted, signal-first directory of practical AI software across every creative and technical workflow.',
  },
  {
    icon: Clock,
    title: 'Save time with smart recommendations',
    description:
      'Filter instantly by use case, pricing tier, and search keywords—or surface similar alternatives on every tool page.',
  },
  {
    icon: GitCompareArrows,
    title: 'Compare pricing and features',
    description:
      'Evaluate Free, Freemium, and Paid plans alongside core capabilities side-by-side before committing your team.',
  },
  {
    icon: Users,
    title: 'Find tools for every skill level',
    description:
      'Whether you are a student exploring your first study copilot or a principal engineer adopting agentic IDEs, find tools built for you.',
  },
];

export const HomePage: React.FC = () => {
  const { tools } = useDirectory();
  const [heroQuery, setHeroQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const navigate = useNavigate();

  const featuredTools = useMemo(
    () => tools.filter((tool) => tool.featured).slice(0, 8),
    [tools]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const tool of tools) {
      counts[tool.categoryId] = (counts[tool.categoryId] ?? 0) + 1;
    }
    return counts;
  }, [tools]);

  const liveSuggestions = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return tools
      .filter((t) => {
        const cat = CATEGORY_MAP[t.categoryId].name.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.shortDescription.toLowerCase().includes(q) ||
          cat.includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
        );
      })
      .slice(0, 5);
  }, [heroQuery, tools]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore');
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border-subtle">
        {/* Subtle futuristic abstract background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-ambient" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-architectural-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-accent/50 to-transparent"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-20 sm:pt-24 sm:pb-24 text-center">
          {/* Tagline Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-text-secondary shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-violet-accent" />
            <span>One Directory. Endless AI Possibilities.</span>
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary leading-[1.08]">
            Find the Right AI Tool{' '}
            <span className="gradient-text">for Everything.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-text-secondary">
            Explore hundreds of AI-powered tools designed to simplify your workflow,
            boost creativity, and unlock new possibilities.
          </p>

          {/* Hero Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="relative mx-auto mt-9 max-w-2xl"
          >
            <div className="relative flex items-center rounded-2xl border border-border-strong bg-surface/90 backdrop-blur-xl p-1.5 shadow-glow focus-within:border-violet-accent/70 transition-colors">
              <Search className="ml-3.5 h-5 w-5 text-text-muted shrink-0" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
                placeholder="Search AI tools, categories, or use cases..."
                aria-label="Search AI tools, categories, or use cases"
                className="w-full bg-transparent px-3.5 py-3 text-sm sm:text-[15px] text-text-primary placeholder:text-text-muted focus:outline-none"
              />
              <button
                type="submit"
                className="btn-primary shrink-0 rounded-xl px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-medium"
              >
                Search
              </button>
            </div>

            {/* Instant Search Dropdown */}
            {searchFocused && liveSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl text-left">
                <ul className="divide-y divide-border-subtle">
                  {liveSuggestions.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        to={`/tools/${tool.slug}`}
                        className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-surface-hover transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ToolAvatar
                            name={tool.name}
                            domain={tool.domain}
                            brandColor={tool.brandColor}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-text-primary truncate">
                              {tool.name}
                            </p>
                            <p className="text-xs text-text-muted truncate">
                              {tool.tagline}
                            </p>
                          </div>
                        </div>
                        <PricingBadge pricing={tool.pricing} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </form>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/explore"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium"
            >
              Explore Tools
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface/80 backdrop-blur-md px-6 py-3 text-sm font-medium text-text-primary hover:bg-surface-hover transition-colors"
            >
              <Layers className="h-4 w-4 text-violet-accent" />
              Browse Categories
            </Link>
          </div>

          {/* Statistics Row */}
          <div className="mx-auto mt-14 grid max-w-xl grid-cols-3 divide-x divide-border-subtle rounded-2xl border border-border-subtle bg-surface/65 backdrop-blur-md py-4 px-2">
            <div className="px-3">
              <div className="text-xl sm:text-2xl font-semibold tabular-nums text-text-primary">
                {tools.length}+
              </div>
              <div className="mt-0.5 text-xs text-text-muted">Curated Tools</div>
            </div>
            <div className="px-3">
              <div className="text-xl sm:text-2xl font-semibold tabular-nums text-text-primary">
                {CATEGORIES.length}
              </div>
              <div className="mt-0.5 text-xs text-text-muted">Core Categories</div>
            </div>
            <div className="px-3">
              <div className="text-xl sm:text-2xl font-semibold tabular-nums text-text-primary">
                {featuredTools.length}
              </div>
              <div className="mt-0.5 text-xs text-text-muted">Featured Picks</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured AI Tools Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-accent">
              Editor&apos;s Selection
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              Featured AI Tools
            </h2>
            <p className="mt-2 text-sm sm:text-base text-text-secondary">
              Standout platforms trusted daily by developers, designers, researchers, and teams.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-accent hover:text-blue-accent transition-colors shrink-0"
          >
            View all {tools.length} tools
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Browse Categories Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-accent">
              Organized by Use Case
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              Browse Categories
            </h2>
            <p className="mt-2 text-sm sm:text-base text-text-secondary">
              Jump directly into the discipline you want to supercharge.
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-accent hover:text-blue-accent transition-colors shrink-0"
          >
            Explore categories
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const count = categoryCounts[category.id] ?? 0;
            return (
              <Link
                key={category.id}
                to={`/explore?category=${category.id}`}
                className="card-surface group relative flex flex-col justify-between rounded-2xl p-5 hover:-translate-y-1 hover:shadow-glow overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-violet-accent group-hover:border-violet-accent/40 transition-colors">
                      <CategoryIcon name={category.iconName} className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-text-secondary">
                      {count} {count === 1 ? 'tool' : 'tools'}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-text-primary group-hover:text-violet-accent transition-colors">
                    {category.shortName}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-text-secondary">
                    {category.description}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-text-muted group-hover:text-text-primary transition-colors">
                  Browse {category.shortName}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Why Use NeuraList? Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-accent">
            Built for Clarity
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
            Why Use NeuraList?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-text-secondary">
            Designed like a modern developer product—fast, structured, and focused on real utility.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="card-surface rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-accent/25 bg-violet-soft text-violet-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold text-text-primary">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Launch CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24">
        <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-surface p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-accent/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-blue-accent/15 blur-3xl"
          />
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
                Built or discovered an extraordinary AI tool?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-text-secondary">
                Add it directly to NeuraList so students, builders, and teams can discover and compare it right away.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/submit"
                className="btn-primary rounded-xl px-5 py-3 text-sm font-medium"
              >
                Submit a Tool
              </Link>
              <Link
                to="/explore"
                className="rounded-xl border border-border-strong bg-surface-elevated px-5 py-3 text-sm font-medium text-text-primary hover:bg-surface-hover transition-colors"
              >
                Explore Directory
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
