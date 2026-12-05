import React from 'react';
import { GitCompareArrows, X } from 'lucide-react';
import { useDirectory } from '../context/DirectoryContext';
import { ToolAvatar } from './ToolAvatar';

export const CompareTray: React.FC = () => {
  const {
    compareIds,
    tools,
    toggleCompare,
    clearCompare,
    setCompareModalOpen,
  } = useDirectory();

  const selectedTools = tools.filter((t) => compareIds.includes(t.id));

  if (selectedTools.length === 0) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 w-[calc(100%-2rem)] max-w-2xl animate-slide-up">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-strong bg-surface/95 backdrop-blur-xl px-4 py-3 shadow-2xl">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary">
            <GitCompareArrows className="h-3.5 w-3.5 text-blue-accent" />
            Compare ({selectedTools.length}/3)
          </span>
          <div className="flex items-center gap-2">
            {selectedTools.map((tool) => (
              <span
                key={tool.id}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated pl-1.5 pr-2 py-1 text-xs font-medium text-text-primary"
              >
                <ToolAvatar
                  name={tool.name}
                  domain={tool.domain}
                  brandColor={tool.brandColor}
                  size="sm"
                />
                <span className="max-w-[90px] truncate">{tool.name}</span>
                <button
                  type="button"
                  onClick={() => toggleCompare(tool.id)}
                  aria-label={`Remove ${tool.name} from comparison`}
                  className="text-text-muted hover:text-text-primary"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={clearCompare}
            className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-text-muted hover:text-text-primary transition-colors"
          >
            Clear
          </button>
          <button
            type="button"
            disabled={selectedTools.length < 2}
            onClick={() => setCompareModalOpen(true)}
            className="btn-primary rounded-lg px-3.5 py-1.5 text-xs font-medium disabled:opacity-45 disabled:pointer-events-none"
          >
            {selectedTools.length < 2 ? 'Select 1 more' : 'Compare Side-by-Side'}
          </button>
        </div>
      </div>
    </div>
  );
};
