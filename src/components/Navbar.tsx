import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Bookmark, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useDirectory } from '../context/DirectoryContext';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/explore', label: 'Explore Tools', end: false },
  { to: '/categories', label: 'Categories', end: false },
  { to: '/about', label: 'About', end: false },
  { to: '/submit', label: 'Submit a Tool', end: false },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, openSearch, bookmarks } = useDirectory();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="focus:outline-none"
        >
          <BrandLogo />
        </Link>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'bg-surface-elevated text-text-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-elevated/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-border-subtle bg-surface px-2.5 sm:px-3 text-xs text-text-secondary hover:border-border-strong hover:text-text-primary transition-colors"
            aria-label="Search AI tools"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden sm:inline-flex items-center rounded border border-border-subtle bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
              ⌘K
            </kbd>
          </button>

          <Link
            to="/explore?saved=1"
            title="Saved bookmarks"
            aria-label={`Saved bookmarks (${bookmarks.length})`}
            className="relative inline-flex h-9 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-2.5 text-xs font-medium text-text-secondary hover:border-border-strong hover:text-text-primary transition-colors"
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${
                bookmarks.length > 0 ? 'fill-violet-accent text-violet-accent' : ''
              }`}
            />
            <span className="tabular-nums">{bookmarks.length}</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-secondary hover:border-border-strong hover:text-text-primary transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface text-text-secondary hover:text-text-primary"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border-subtle bg-canvas px-4 py-4 animate-fade-in">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-surface-elevated text-text-primary border border-border-subtle'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
