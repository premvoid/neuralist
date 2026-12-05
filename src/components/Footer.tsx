import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border-subtle bg-surface/40 mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo showTagline />
            </Link>
            <p className="text-sm leading-relaxed text-text-secondary max-w-xs">
              One Directory. Endless AI Possibilities. Discover, compare, and adopt the
              most impactful AI tools across every discipline.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs text-text-secondary">
              <Sparkles className="h-3.5 w-3.5 text-violet-accent" />
              Curated for builders, students &amp; creators
            </div>
          </div>

          {/* Navigation links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
              <li>
                <Link to="/" className="hover:text-text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-text-primary transition-colors">
                  Explore Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-text-primary transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/explore?saved=1" className="hover:text-text-primary transition-colors">
                  Saved Bookmarks
                </Link>
              </li>
              <li>
                <Link to="/submit" className="hover:text-text-primary transition-colors">
                  Submit a Tool
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-text-primary transition-colors">
                  About &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Categories
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-text-secondary">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/explore?category=${category.id}`}
                    className="hover:text-text-primary transition-colors"
                  >
                    {category.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Connect
            </h3>
            <div className="space-y-2.5 text-sm text-text-secondary">
              <a
                href="mailto:hello@neuralist.ai"
                className="flex items-center gap-2 hover:text-text-primary transition-colors"
              >
                <Mail className="h-4 w-4 text-violet-accent shrink-0" />
                <span>hello@neuralist.ai</span>
              </a>
              <p className="text-xs leading-relaxed text-text-muted">
                Have a tool recommendation or partnership inquiry? Reach out anytime via our{' '}
                <Link to="/about" className="text-violet-accent hover:underline">
                  contact form
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border-subtle pt-8 text-xs text-text-muted">
          <p>&copy; {new Date().getFullYear()} NeuraList. All rights reserved.</p>
          <p>Built with precision for modern AI discovery.</p>
        </div>
      </div>
    </footer>
  );
};
