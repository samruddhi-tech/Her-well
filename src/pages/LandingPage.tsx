import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Droplets,
  Leaf,
  NotebookPen,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import { BrandMark } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import type { AppRoute } from '../types';

export function LandingPage() {
  const { navigate, previewDemoDashboard, state, cycleMetrics, todayWellness } = useApp();

  const amSteps = state.skincareSteps.filter((s) => s.period === 'AM');
  const amDone = amSteps.filter((s) => s.completed).length;
  const hydrationPct = Math.min(100, Math.round((todayWellness.waterMl / todayWellness.waterGoalMl) * 100));

  const modules: Array<{
    id: AppRoute;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    tintBg: string;
    iconColor: string;
  }> = [
    {
      id: 'menstrual',
      title: 'Menstrual Tracker',
      description:
        'Record start/end dates, flow, mood, and symptoms. Future cycle dates are clearly labeled as estimates.',
      icon: CalendarDays,
      tintBg: 'bg-lavender-tint',
      iconColor: 'text-primary',
    },
    {
      id: 'skincare',
      title: 'Skincare Assistant',
      description:
        'Build AM/PM routines, track daily consistency, keep a skin journal, and learn about common ingredients.',
      icon: Smile,
      tintBg: 'bg-blush-tint',
      iconColor: 'text-secondary',
    },
    {
      id: 'hormonal',
      title: 'Hormonal Journal',
      description:
        'Optional PCOS and hormonal awareness notes with educational guides—never automated medical diagnoses.',
      icon: NotebookPen,
      tintBg: 'bg-surface-variant',
      iconColor: 'text-primary',
    },
    {
      id: 'wellness',
      title: 'Daily Wellness',
      description:
        'Track hydration, sleep duration, movement, stress, and personal habits with weekly progress charts.',
      icon: Leaf,
      tintBg: 'bg-sage-tint',
      iconColor: 'text-tertiary',
    },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Site Navigation */}
      <header className="w-full border-b border-outline-variant bg-surface sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="cursor-pointer shrink-0"
          >
            <BrandMark />
          </button>

          <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="text-[14px] text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4 hw-transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('privacy')}
              className="text-[14px] text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4 hw-transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              Privacy &amp; Ethics
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('science')}
              className="text-[14px] text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4 hw-transition whitespace-nowrap shrink-0 cursor-pointer"
            >
              Data Science
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('auth')}
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-surface-variant text-on-surface hover:bg-surface-container-high hw-transition text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => navigate('auth')}
              className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 px-4 py-1.5 rounded-full bg-surface-variant text-on-surface">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span className="text-[12px] font-semibold tracking-[0.2px]">
                Private, non-medical self-care companion
              </span>
            </div>

            <h1 className="font-headline font-semibold text-[32px] leading-[38px] md:text-[48px] md:leading-[56px] tracking-[-0.5px] text-on-surface text-balance">
              Understand your cycle, skin, and daily rhythm in one calm space.
            </h1>

            <p className="text-[16px] leading-[24px] text-on-surface-variant max-w-prose">
              HerWell brings menstrual tracking, skincare routine management, hormonal awareness journaling, and daily wellness habits together—built with transparent data science and strict privacy controls.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => navigate('auth')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold whitespace-nowrap cursor-pointer"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={previewDemoDashboard}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-variant hw-transition text-[14px] font-semibold whitespace-nowrap cursor-pointer"
              >
                Preview Dashboard
              </button>
            </div>
          </div>

          {/* Hero Preview Summary Card with Beauty Image */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative rounded-[28px] overflow-hidden border border-outline-variant shadow-sm group">
              <img
                src="/src/assets/images/hero_wellness_sanctuary_1797758419278.jpg"
                alt="Serene modern skincare and wellness sanctuary"
                className="w-full h-[260px] object-cover group-hover:scale-105 hw-transition"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-white/80 text-[12px] font-semibold tracking-wide">
                  HERWELL SANCTUARY
                </span>
                <span className="text-white font-headline text-[18px] font-semibold">
                  Calm daily ritual &amp; skin care
                </span>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-sage-tint text-tertiary flex items-center justify-center">
                  <Droplets className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-[14px] font-semibold text-on-surface">Daily Balance Active</span>
                  <span className="text-[12px] text-on-surface-variant">Cycle · Skincare · Wellness</span>
                </div>
              </div>
              <span className="font-mono text-[12px] font-medium text-primary">Day 14</span>
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section id="features" className="max-w-6xl mx-auto px-6 py-12 border-t border-outline-variant">
          <div className="flex flex-col gap-2 mb-8 max-w-2xl">
            <h2 className="font-headline font-semibold text-[26px] leading-[32px] md:text-[34px] md:leading-[42px] text-on-surface">
              Four integrated wellness modules
            </h2>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Log what matters to you—skip what you do not need. Every tracker feeds into your private personal insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => navigate(mod.id)}
                  className="h-full bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-3 text-left hover:border-primary/60 hw-transition cursor-pointer"
                >
                  <span className={`w-10 h-10 rounded-full ${mod.tintBg} ${mod.iconColor} flex items-center justify-center shrink-0`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[20px] leading-[28px] font-semibold text-on-surface">
                    {mod.title}
                  </h3>
                  <p className="text-[12px] leading-[18px] text-on-surface-variant">
                    {mod.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Privacy & Data Science Trust Strip */}
        <section id="privacy" className="max-w-6xl mx-auto px-6 pb-12">
          <div
            id="science"
            className="bg-surface-container-low border border-outline-variant rounded-[28px] p-8 grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="flex flex-col gap-2">
              <h3 className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface">
                Your data stays yours
              </h3>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Your logs are saved privately on this device with full control to export as CSV or JSON, restore demo data, or clear everything at any time from Settings &amp; Privacy.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface">
                Explainable, honest insights
              </h3>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Insights appear only when enough personal history exists and highlight observed patterns without claiming causation or offering medical advice.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline-variant bg-surface-container-low">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[12px] text-on-surface-variant text-center sm:text-left">
            HerWell — Women's Health, Skincare &amp; Wellness Companion. Educational use only; not medical advice.
          </span>
          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('resources')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Resources</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('auth')}
              className="text-[14px] font-semibold text-primary hover:underline cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
