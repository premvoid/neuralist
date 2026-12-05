import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, PlusCircle, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useDirectory } from '../context/DirectoryContext';
import { AITool, CategoryId, PricingTier, SkillLevel } from '../types/directory';

interface FormState {
  name: string;
  websiteUrl: string;
  categoryId: CategoryId;
  pricing: PricingTier;
  pricingDetails: string;
  skillLevel: SkillLevel;
  tagline: string;
  shortDescription: string;
  detailedDescription: string;
  featuresText: string;
  useCasesText: string;
  advantagesText: string;
  tagsText: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  websiteUrl: '',
  categoryId: 'productivity',
  pricing: 'Freemium',
  pricingDetails: '',
  skillLevel: 'All Levels',
  tagline: '',
  shortDescription: '',
  detailedDescription: '',
  featuresText: '',
  useCasesText: '',
  advantagesText: '',
  tagsText: '',
};

function parseListInput(raw: string, fallback: string[]): string[] {
  const items = raw
    .split(/\n|,/)
    .map((s) => s.trim())
    .filter(Boolean);
  return items.length > 0 ? items : fallback;
}

export const SubmitToolPage: React.FC = () => {
  const { addCustomTool } = useDirectory();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [createdTool, setCreatedTool] = useState<AITool | null>(null);

  const handleChange = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.websiteUrl.trim() || !form.shortDescription.trim()) {
      setError('Please complete the tool name, official website URL, and short description.');
      return;
    }

    const created = addCustomTool({
      name: form.name,
      websiteUrl: form.websiteUrl,
      categoryId: form.categoryId,
      pricing: form.pricing,
      pricingDetails: form.pricingDetails || form.pricing,
      skillLevel: form.skillLevel,
      tagline: form.tagline || form.shortDescription,
      shortDescription: form.shortDescription,
      detailedDescription: form.detailedDescription || form.shortDescription,
      features: parseListInput(form.featuresText, [
        'Streamlined AI-powered workflow',
        'Intuitive modern web interface',
      ]),
      useCases: parseListInput(form.useCasesText, [
        'Accelerating daily creative and analytical tasks',
      ]),
      advantages: parseListInput(form.advantagesText, [
        'Fast setup with practical real-world output',
      ]),
      tags: parseListInput(form.tagsText, [form.categoryId, 'ai-tool']).map((t) =>
        t.toLowerCase().replace(/^#/, '')
      ),
    });

    setCreatedTool(created);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 animate-fade-in">
      <div className="border-b border-border-subtle pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-violet-accent">
          <Sparkles className="h-3.5 w-3.5" />
          Community Directory
        </div>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary">
          Submit an AI Tool
        </h1>
        <p className="mt-2 text-sm sm:text-base text-text-secondary">
          Add a new AI product to your NeuraList directory. Submitted tools are saved
          locally and immediately searchable, filterable, and comparable across the platform.
        </p>
      </div>

      {createdTool ? (
        <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-surface p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-text-primary">
            {createdTool.name} has been added to NeuraList
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">
            Your submission is live in the directory. You can inspect its dedicated tool
            details page or browse it inside Explore Tools.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={`/tools/${createdTool.slug}`}
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium"
            >
              View {createdTool.name} Page
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/explore"
              className="rounded-xl border border-border-strong bg-surface-elevated px-5 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-hover transition-colors"
            >
              Browse Explore Tools
            </Link>
            <button
              type="button"
              onClick={() => setCreatedTool(null)}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-text-muted hover:text-text-primary"
            >
              Submit another
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 card-surface rounded-2xl p-6 sm:p-8 space-y-6">
          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="tool-name" className="block text-xs font-medium text-text-secondary mb-1.5">
                Tool Name <span className="text-violet-accent">*</span>
              </label>
              <input
                id="tool-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="e.g., Linear Insights"
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="tool-url" className="block text-xs font-medium text-text-secondary mb-1.5">
                Official Website URL <span className="text-violet-accent">*</span>
              </label>
              <input
                id="tool-url"
                type="url"
                required
                value={form.websiteUrl}
                onChange={(e) => handleChange('websiteUrl', e.target.value)}
                placeholder="https://example.com"
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="tool-category" className="block text-xs font-medium text-text-secondary mb-1.5">
                Category
              </label>
              <select
                id="tool-category"
                value={form.categoryId}
                onChange={(e) => handleChange('categoryId', e.target.value as CategoryId)}
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary focus:border-violet-accent/60 focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id} className="bg-surface text-text-primary">
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="tool-pricing" className="block text-xs font-medium text-text-secondary mb-1.5">
                  Pricing Model
                </label>
                <select
                  id="tool-pricing"
                  value={form.pricing}
                  onChange={(e) => handleChange('pricing', e.target.value as PricingTier)}
                  className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary focus:border-violet-accent/60 focus:outline-none"
                >
                  <option value="Free" className="bg-surface text-text-primary">Free</option>
                  <option value="Freemium" className="bg-surface text-text-primary">Freemium</option>
                  <option value="Paid" className="bg-surface text-text-primary">Paid</option>
                </select>
              </div>

              <div>
                <label htmlFor="tool-skill" className="block text-xs font-medium text-text-secondary mb-1.5">
                  Skill Level
                </label>
                <select
                  id="tool-skill"
                  value={form.skillLevel}
                  onChange={(e) => handleChange('skillLevel', e.target.value as SkillLevel)}
                  className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary focus:border-violet-accent/60 focus:outline-none"
                >
                  <option value="All Levels" className="bg-surface text-text-primary">All Levels</option>
                  <option value="Beginner" className="bg-surface text-text-primary">Beginner</option>
                  <option value="Intermediate" className="bg-surface text-text-primary">Intermediate</option>
                  <option value="Developer" className="bg-surface text-text-primary">Developer</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="tool-tagline" className="block text-xs font-medium text-text-secondary mb-1.5">
                One-line Tagline
              </label>
              <input
                id="tool-tagline"
                type="text"
                value={form.tagline}
                onChange={(e) => handleChange('tagline', e.target.value)}
                placeholder="Short memorable pitch for the tool"
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="tool-pricing-details" className="block text-xs font-medium text-text-secondary mb-1.5">
                Pricing Details
              </label>
              <input
                id="tool-pricing-details"
                type="text"
                value={form.pricingDetails}
                onChange={(e) => handleChange('pricingDetails', e.target.value)}
                placeholder="e.g., Free tier · Pro $15/mo"
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="tool-short-desc" className="block text-xs font-medium text-text-secondary mb-1.5">
              Short Card Description <span className="text-violet-accent">*</span>
            </label>
            <textarea
              id="tool-short-desc"
              rows={2}
              required
              value={form.shortDescription}
              onChange={(e) => handleChange('shortDescription', e.target.value)}
              placeholder="Concise 1–2 sentence overview displayed on directory cards..."
              className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="tool-detailed-desc" className="block text-xs font-medium text-text-secondary mb-1.5">
              Detailed Overview
            </label>
            <textarea
              id="tool-detailed-desc"
              rows={3}
              value={form.detailedDescription}
              onChange={(e) => handleChange('detailedDescription', e.target.value)}
              placeholder="Explain how the tool works, who it is built for, and what sets it apart..."
              className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="tool-features" className="block text-xs font-medium text-text-secondary mb-1.5">
                Key Features (comma or newline separated)
              </label>
              <textarea
                id="tool-features"
                rows={3}
                value={form.featuresText}
                onChange={(e) => handleChange('featuresText', e.target.value)}
                placeholder="Real-time collaboration, API access, Custom templates"
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="tool-usecases" className="block text-xs font-medium text-text-secondary mb-1.5">
                Best Use Cases (comma or newline separated)
              </label>
              <textarea
                id="tool-usecases"
                rows={3}
                value={form.useCasesText}
                onChange={(e) => handleChange('useCasesText', e.target.value)}
                placeholder="Rapid prototyping, Team knowledge retrieval"
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="tool-advantages" className="block text-xs font-medium text-text-secondary mb-1.5">
                Key Advantages (comma or newline separated)
              </label>
              <input
                id="tool-advantages"
                type="text"
                value={form.advantagesText}
                onChange={(e) => handleChange('advantagesText', e.target.value)}
                placeholder="Clean UX, Generous free tier"
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="tool-tags" className="block text-xs font-medium text-text-secondary mb-1.5">
                Tags (comma separated)
              </label>
              <input
                id="tool-tags"
                type="text"
                value={form.tagsText}
                onChange={(e) => handleChange('tagsText', e.target.value)}
                placeholder="automation, workspace, productivity"
                className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setForm(INITIAL_FORM)}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-text-muted hover:text-text-primary"
            >
              Reset Form
            </button>
            <button
              type="submit"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-medium"
            >
              <PlusCircle className="h-4 w-4" />
              Publish to Directory
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
