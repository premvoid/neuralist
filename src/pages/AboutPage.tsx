import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Compass, Layers, Mail, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useDirectory } from '../context/DirectoryContext';

export const AboutPage: React.FC = () => {
  const { tools } = useDirectory();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-20 animate-fade-in">
      {/* Header */}
      <div className="max-w-3xl border-b border-border-subtle pb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-3 py-1 text-xs font-medium text-violet-accent">
          <Sparkles className="h-3.5 w-3.5" />
          About NeuraList
        </div>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-text-primary">
          One Directory. Endless AI Possibilities.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-text-secondary">
          NeuraList was created to cut through the noise of fast-moving AI launches.
          Instead of bookmarking scattered social threads, students, developers,
          designers, and operators get one clean, structured hub to discover, evaluate,
          and compare AI software by real-world use case.
        </p>
      </div>

      {/* Pillars */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="card-surface rounded-2xl p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-accent/25 bg-violet-soft text-violet-accent">
            <Compass className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-text-primary">Signal Over Hype</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            Every listing highlights concrete features, best-fit use cases, skill level,
            and transparent pricing tiers so you can decide in seconds.
          </p>
        </div>

        <div className="card-surface rounded-2xl p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-accent/25 bg-blue-soft text-blue-accent">
            <Layers className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-text-primary">
            {tools.length}+ Tools · {CATEGORIES.length} Domains
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            Spanning Education, Coding, Design, Productivity, Writing, Video &amp; Image,
            Research, and Marketing with side-by-side comparison.
          </p>
        </div>

        <div className="card-surface rounded-2xl p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-text-primary">Private &amp; Fast</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            Your saved bookmarks and custom submissions persist right in your browser
            with instant client-side filtering and keyboard-first search.
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-accent">
            Get in Touch
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary">
            Contact NeuraList
          </h2>
          <p className="text-sm leading-relaxed text-text-secondary">
            Have feedback on a tool listing, want to update pricing info, or interested in
            collaborating? Send a message or submit a tool directly to the directory.
          </p>

          <div className="pt-2 space-y-3 text-sm">
            <a
              href="mailto:hello@neuralist.ai"
              className="inline-flex items-center gap-2.5 text-text-primary hover:text-violet-accent transition-colors"
            >
              <Mail className="h-4 w-4 text-violet-accent" />
              hello@neuralist.ai
            </a>
            <div>
              <Link
                to="/submit"
                className="text-xs font-medium text-violet-accent hover:underline"
              >
                Looking to list an AI product? Use the Submit a Tool form →
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="card-surface rounded-2xl p-8 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-text-primary">
                Message received
              </h3>
              <p className="mt-1.5 text-sm text-text-secondary">
                Thanks for reaching out to NeuraList. We appreciate your note and will
                review it shortly.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-5 rounded-xl border border-border-strong bg-surface-elevated px-4 py-2 text-xs font-medium text-text-primary hover:bg-surface-hover"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleContactSubmit}
              className="card-surface rounded-2xl p-6 sm:p-8 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-text-secondary mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-text-secondary mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-medium text-text-secondary mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary focus:border-violet-accent/60 focus:outline-none"
                >
                  <option className="bg-surface text-text-primary">General Inquiry</option>
                  <option className="bg-surface text-text-primary">Update Tool Info</option>
                  <option className="bg-surface text-text-primary">Partnership</option>
                  <option className="bg-surface text-text-primary">Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-medium text-text-secondary mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-violet-accent/60 focus:outline-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
