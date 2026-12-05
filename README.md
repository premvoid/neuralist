# NeuraList — Discover the World of AI Tools

**One Directory. Endless AI Possibilities.**

NeuraList is a modern, startup-grade AI tools directory built with **React**, **TypeScript**, **Tailwind CSS**, **React Router**, and **Lucide React**.

## Features

- **Dark & Light Themes**: Deep charcoal (`#0B0D12`) primary theme with `#141720` card surfaces and soft violet (`#8B7CFF`) / electric blue (`#648BFF`) accents, plus a full accessible light theme toggle.
- **43 Curated AI Tools Across 8 Categories**: Education, Coding, Design, Productivity, Writing, Video & Image, Research, and Marketing.
- **Global Command Search (`⌘K` / `Ctrl+K`)**: Instant search modal with keyboard navigation and category quick-jump.
- **Explore Directory**: Real-time search, category filtering, pricing filters (`Free`, `Freemium`, `Paid`), sorting (`Popular`, `A–Z`, `Recently Added`), Grid/List view toggle, and `Saved` bookmarks filter.
- **Side-by-Side Comparison**: Select up to 3 AI tools to compare pricing, skill level, key features, and advantages in a dedicated modal.
- **Tool Details Pages**: Dedicated `/tools/:slug` views with overview, features, use cases, advantages, metadata snapshot, and similar AI tools.
- **Persistent Bookmarks & Submissions**: Bookmarks and user-submitted AI tools persist across sessions via `localStorage`.

## Local Development

```bash
cd neuralist
npm install
npm run dev
```

## Production Build & Typecheck

```bash
npm run typecheck
npm run build
```
