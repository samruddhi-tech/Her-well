import React, { useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  Droplets,
  Flower2,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  NotebookPen,
  Settings,
  Smile,
  Sun,
  TrendingUp,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AppRoute } from '../types';

interface NavItem {
  id: AppRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'menstrual', label: 'Menstrual Tracker', icon: CalendarDays },
  { id: 'skincare', label: 'Skincare Assistant', icon: Smile },
  { id: 'hormonal', label: 'Hormonal Journal', icon: NotebookPen },
  { id: 'wellness', label: 'Daily Wellness', icon: Droplets },
  { id: 'insights', label: 'Insights & Reports', icon: TrendingUp },
  { id: 'resources', label: 'Resources', icon: BookOpen },
  { id: 'settings', label: 'Settings & Privacy', icon: Settings },
];

export function BrandMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const iconBox = size === 'sm' ? 'w-7 h-7' : 'w-9 h-9';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';
  const textClass = size === 'sm' ? 'text-[16px] leading-6' : 'text-[20px] leading-7';
  return (
    <span className="inline-flex items-center gap-2 shrink-0">
      <span
        className={`${iconBox} rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0`}
      >
        <Flower2 className={iconSize} aria-hidden="true" />
      </span>
      <span className={`font-headline font-semibold ${textClass} text-on-surface whitespace-nowrap`}>
        HerWell
      </span>
    </span>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { route, navigate, state, toggleTheme, signOut } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id: AppRoute) => {
    navigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:sticky lg:top-0 lg:h-screen bg-surface-container-low border-r border-outline-variant p-6 justify-between shrink-0">
        <div className="flex flex-col gap-6 overflow-y-auto">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleNav('landing')}
              className="flex items-center px-2 text-left rounded-lg focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
            >
              <BrandMark />
            </button>
            <button
              type="button"
              onClick={() => handleNav('landing')}
              title="Return to Home page"
              className="px-2.5 py-1 rounded-full bg-surface-variant text-[11px] font-semibold text-on-surface hover:bg-surface-container-high hw-transition cursor-pointer"
            >
              Home
            </button>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-full text-left hw-transition whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-primary text-on-primary text-[14px] font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface text-[14px] font-normal'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <div className="flex items-center justify-between gap-2 px-1">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 text-[12px] font-medium text-on-surface-variant hover:text-on-surface hw-transition cursor-pointer"
              aria-label="Toggle color theme"
            >
              {state.profile.theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4" aria-hidden="true" />
                  <span>Light mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" aria-hidden="true" />
                  <span>Dark mode</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-on-surface-variant hover:text-secondary hw-transition cursor-pointer"
              aria-label="Sign out"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Exit</span>
            </button>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-4 flex flex-col gap-1">
            <span className="text-[12px] font-semibold text-primary">Non-medical companion</span>
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              Consult a qualified healthcare professional for medical advice or diagnosis.
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-6 py-3.5 bg-surface-container-low border-b border-outline-variant">
        <button
          type="button"
          onClick={() => handleNav('dashboard')}
          className="cursor-pointer"
        >
          <BrandMark size="sm" />
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface cursor-pointer"
          >
            {state.profile.theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-surface-container-low h-full p-6 flex flex-col justify-between border-r border-outline-variant overflow-y-auto">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <BrandMark />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-on-surface cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = route === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-full text-left hw-transition cursor-pointer ${
                        isActive
                          ? 'bg-primary text-on-primary text-[14px] font-semibold'
                          : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface text-[14px]'
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-3 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  signOut();
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-outline-variant bg-surface-container-lowest text-[14px] font-semibold text-on-surface cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Sign Out to Home</span>
              </button>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-4 flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-primary">Non-medical companion</span>
                <p className="text-[12px] leading-[18px] text-on-surface-variant">
                  Consult a qualified healthcare professional for medical advice or diagnosis.
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8 max-w-6xl w-full mx-auto flex flex-col gap-6">
        {children}
      </main>
    </div>
  );
}
