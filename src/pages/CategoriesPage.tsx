import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useDirectory } from '../context/DirectoryContext';
import { CategoryIcon } from '../components/CategoryIcon';
import { ToolAvatar } from '../components/ToolAvatar';

export const CategoriesPage: React.FC = () => {
  const { tools } = useDirectory();

  const groupedTools = useMemo(() => {
    const map: Record<string, typeof tools> = {};
    for (const cat of CATEGORIES) {
      map[cat.id] = tools
        .filter((t) => t.categoryId === cat.id)
        .sort((a, b) => b.popularity - a.popularity);
    }
    return map;
  }, [tools]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16 animate-fade-in">
      <div className="max-w-2xl border-b border-border-subtle pb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-accent">
          Directory Taxonomy
        </span>
        <h1 className="mt-1.5 text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary">
          AI Categories
        </h1>
        <p className="mt-2 text-sm sm:text-base text-text-secondary">
          Explore {tools.length} curated tools organized across {CATEGORIES.length} core
          workflows and specializations.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {CATEGORIES.map((category) => {
          const catTools = groupedTools[category.id] ?? [];
          return (
            <div
              key={category.id}
              className="card-surface rounded-2xl p-6 flex flex-col justify-between hover:shadow-glow"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated text-violet-accent">
                      <CategoryIcon name={category.iconName} className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-text-primary">
                        {category.name}
                      </h2>
                      <span className="text-xs text-text-muted tabular-nums">
                        {catTools.length} {catTools.length === 1 ? 'tool' : 'tools'} listed
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`/explore?category=${category.id}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs font-medium text-text-primary hover:border-violet-accent/50 transition-colors shrink-0"
                  >
                    View all
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                  {category.description}
                </p>

                {/* Preview top tools in this category */}
                <div className="mt-5 space-y-2">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-text-muted">
                    Top tools in {category.shortName}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {catTools.slice(0, 3).map((tool) => (
                      <Link
                        key={tool.id}
                        to={`/tools/${tool.slug}`}
                        className="flex items-center gap-2.5 rounded-xl border border-border-subtle bg-surface-elevated/70 p-2.5 hover:border-border-strong hover:bg-surface-hover transition-colors"
                      >
                        <ToolAvatar
                          name={tool.name}
                          domain={tool.domain}
                          brandColor={tool.brandColor}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-text-primary truncate">
                            {tool.name}
                          </div>
                          <div className="text-[11px] text-text-muted truncate">
                            {tool.pricing}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
