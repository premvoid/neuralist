import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { useDirectory } from '../context/DirectoryContext';
import { PricingBadge } from './PricingBadge';
import { ToolAvatar } from './ToolAvatar';

export const CompareModal: React.FC = () => {
  const {
    isCompareModalOpen,
    setCompareModalOpen,
    compareIds,
    tools,
    toggleCompare,
  } = useDirectory();

  if (!isCompareModalOpen) return null;

  const selectedTools = tools.filter((t) => compareIds.includes(t.id));

  if (selectedTools.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in"
      onClick={() => setCompareModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Compare AI tools"
    >
      <div
        className="w-full max-w-5xl max-h-[88vh] overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-text-primary">Compare AI Tools</h2>
            <p className="text-xs text-text-secondary">
              Side-by-side breakdown of pricing, capabilities, and ideal use cases.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCompareModalOpen(false)}
            className="rounded-lg border border-border-subtle p-2 text-text-muted hover:text-text-primary hover:border-border-strong"
            aria-label="Close comparison"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-auto p-6">
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: `repeat(${selectedTools.length}, minmax(240px, 1fr))`,
            }}
          >
            {selectedTools.map((tool) => {
              const cat = CATEGORY_MAP[tool.categoryId];
              return (
                <div
                  key={tool.id}
                  className="flex flex-col rounded-xl border border-border-subtle bg-surface-elevated/60 p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <ToolAvatar
                        name={tool.name}
                        domain={tool.domain}
                        brandColor={tool.brandColor}
                        size="md"
                      />
                      <div>
                        <Link
                          to={`/tools/${tool.slug}`}
                          onClick={() => setCompareModalOpen(false)}
                          className="text-base font-semibold text-text-primary hover:text-violet-accent"
                        >
                          {tool.name}
                        </Link>
                        <p className="text-xs text-text-muted">{cat.shortName}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCompare(tool.id)}
                      className="text-xs text-text-muted hover:text-text-primary"
                      aria-label={`Remove ${tool.name}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-text-secondary">
                    {tool.tagline}
                  </p>

                  <div className="mt-4 space-y-3 border-t border-border-subtle pt-4 text-xs">
                    <div>
                      <span className="text-text-muted block mb-1">Pricing</span>
                      <div className="flex flex-wrap items-center gap-2">
                        <PricingBadge pricing={tool.pricing} />
                        <span className="text-text-secondary">{tool.pricingDetails}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-text-muted block mb-1">Skill Level</span>
                      <span className="font-medium text-text-primary">{tool.skillLevel}</span>
                    </div>

                    <div>
                      <span className="text-text-muted block mb-1.5">Key Features</span>
                      <ul className="space-y-1.5">
                        {tool.features.slice(0, 4).map((feat) => (
                          <li key={feat} className="flex items-start gap-1.5 text-text-secondary">
                            <Check className="h-3.5 w-3.5 text-violet-accent shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="text-text-muted block mb-1.5">Advantages</span>
                      <ul className="space-y-1">
                        {tool.advantages.slice(0, 2).map((adv) => (
                          <li key={adv} className="text-text-secondary">
                            • {adv}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border-subtle flex items-center justify-between gap-2">
                    <Link
                      to={`/tools/${tool.slug}`}
                      onClick={() => setCompareModalOpen(false)}
                      className="text-xs font-medium text-violet-accent hover:underline"
                    >
                      Full details
                    </Link>
                    <a
                      href={tool.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-medium text-text-primary hover:border-violet-accent/50"
                    >
                      Visit <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
