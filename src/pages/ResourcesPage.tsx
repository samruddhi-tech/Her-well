import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { RESOURCE_GUIDES } from '../data/seedData';

const CATEGORIES = [
  'All',
  'Cycle Literacy',
  'Skin Health',
  'Hormonal Awareness',
  'Daily Habits',
  'Care Prep',
] as const;

export function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(RESOURCE_GUIDES[0].id);

  const filtered = RESOURCE_GUIDES.filter(
    (g) => selectedCategory === 'All' || g.category === selectedCategory,
  );

  return (
    <AppShell>
      <header className="flex flex-col gap-1">
        <h1 className="font-headline font-semibold text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] text-on-surface">
          Educational Resources
        </h1>
        <p className="text-[14px] leading-[22px] text-on-surface-variant">
          Calm, transparent reading guides on cycle tracking, skin barrier care, hormonal awareness, and preparing for check-ups.
        </p>
      </header>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
              selectedCategory === cat
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-low border border-outline-variant text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Guides List */}
      <section className="flex flex-col gap-4">
        {filtered.map((guide) => {
          const isOpen = expandedId === guide.id;
          return (
            <article
              key={guide.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-[20px] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : guide.id)}
                className="w-full p-6 flex items-start justify-between gap-4 text-left hover:bg-surface-container-low/60 hw-transition cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-[12px] text-on-surface-variant">
                    <span>{guide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
                    {guide.title}
                  </h2>
                  <p className="text-[14px] text-on-surface-variant">{guide.summary}</p>
                </div>
                <span className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface shrink-0 mt-1">
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-outline-variant/60 flex flex-col gap-2.5 bg-surface-container-low/40">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Key takeaways</span>
                  </span>
                  <ul className="list-disc pl-5 flex flex-col gap-1.5 text-[14px] leading-[22px] text-on-surface-variant">
                    {guide.keyPoints.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </section>
    </AppShell>
  );
}
