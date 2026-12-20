import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createBlankState, INITIAL_DEMO_STATE, TODAY_ISO } from '../data/seedData';
import type {
  AppRoute,
  AppState,
  CycleEntry,
  DailyWellnessLog,
  FlowLevel,
  HormonalJournalEntry,
  SkincareStep,
  SkinJournalEntry,
  UserProfile,
} from '../types';

const STORAGE_KEY = 'herwell_state_v1';

interface CycleMetrics {
  averageLength: number;
  variationDays: number;
  cycleDay: number | null;
  daysUntilNext: number | null;
  nextWindowStart: string | null;
  nextWindowEnd: string | null;
  hasEnoughHistory: boolean;
}

interface AppContextValue {
  state: AppState;
  route: AppRoute;
  navigate: (nextRoute: AppRoute) => void;
  todayWellness: DailyWellnessLog;
  cycleMetrics: CycleMetrics;
  skincareConsistencyPct: number;
  averageSleepHours: number;
  averageHydrationMl: number;
  symptomFrequencies: Array<{ name: string; pct: number; count: number }>;
  // Auth & Profile
  signIn: (email: string, name?: string, isNewAccount?: boolean) => void;
  previewDemoDashboard: () => void;
  signOut: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  toggleTheme: () => void;
  // Cycles
  addCycleEntry: (entry: Omit<CycleEntry, 'id'>) => void;
  deleteCycleEntry: (id: string) => void;
  // Skincare
  toggleSkincareStep: (id: string) => void;
  addSkincareStep: (step: Omit<SkincareStep, 'id' | 'completed'>) => void;
  deleteSkincareStep: (id: string) => void;
  addSkinJournalEntry: (entry: Omit<SkinJournalEntry, 'id'>) => void;
  deleteSkinJournalEntry: (id: string) => void;
  // Hormonal Journal
  addHormonalEntry: (entry: Omit<HormonalJournalEntry, 'id'>) => void;
  deleteHormonalEntry: (id: string) => void;
  // Daily Wellness
  adjustTodayWater: (deltaMl: number) => void;
  updateTodayWellness: (patch: Partial<DailyWellnessLog>) => void;
  toggleHabit: (id: string) => void;
  addHabit: (label: string) => void;
  deleteHabit: (id: string) => void;
  // Export & Reset
  exportCsvReport: () => string;
  exportJsonBackup: () => string;
  restoreDemoData: () => void;
  clearAllRecords: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_DEMO_STATE;
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed?.profile || !Array.isArray(parsed.cycles)) {
      return INITIAL_DEMO_STATE;
    }
    return parsed;
  } catch {
    return INITIAL_DEMO_STATE;
  }
}

function diffDays(dateA: string, dateB: string): number {
  const a = new Date(`${dateA}T00:00:00`);
  const b = new Date(`${dateB}T00:00:00`);
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}

function addDays(dateIso: string, days: number): string {
  const d = new Date(`${dateIso}T00:00:00`);
  d.setDate(d.getDate() + days);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatShortDate(dateIso: string): string {
  const d = new Date(`${dateIso}T00:00:00`);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatMonthDay(dateIso: string): string {
  const d = new Date(`${dateIso}T00:00:00`);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadInitialState());
  const [route, setRoute] = useState<AppRoute>('landing');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.profile.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.profile.theme]);

  const navigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const todayWellness = useMemo<DailyWellnessLog>(() => {
    const existing = state.wellnessHistory.find((entry) => entry.date === TODAY_ISO);
    if (existing) return existing;
    return {
      date: TODAY_ISO,
      waterMl: 0,
      waterGoalMl: 2000,
      sleepHours: 7.5,
      sleepGoalHours: 8,
      activityMinutes: 0,
      stressLevel: 2,
      mood: 'Calm',
      notes: '',
    };
  }, [state.wellnessHistory]);

  const cycleMetrics = useMemo<CycleMetrics>(() => {
    const sorted = [...state.cycles].sort((a, b) => b.startDate.localeCompare(a.startDate));
    if (sorted.length === 0) {
      return {
        averageLength: state.profile.typicalCycleLength || 28,
        variationDays: 0,
        cycleDay: null,
        daysUntilNext: null,
        nextWindowStart: null,
        nextWindowEnd: null,
        hasEnoughHistory: false,
      };
    }

    const intervals: number[] = [];
    for (let i = 0; i < sorted.length - 1; i++) {
      const length = diffDays(sorted[i + 1].startDate, sorted[i].startDate);
      if (length >= 15 && length <= 60) {
        intervals.push(length);
      }
    }

    const averageLength =
      intervals.length > 0
        ? Math.round(intervals.reduce((acc, n) => acc + n, 0) / intervals.length)
        : state.profile.typicalCycleLength || 28;

    const variationDays =
      intervals.length > 1
        ? Math.max(
            ...intervals.map((n) => Math.abs(n - averageLength)),
          )
        : sorted.length >= 3
          ? 2
          : 0;

    const latest = sorted[0];
    const cycleDay = Math.max(1, diffDays(latest.startDate, TODAY_ISO) + 1);
    const hasEnoughHistory = sorted.length >= 3;
    const rawDaysRemaining = averageLength - cycleDay;
    const daysUntilNext = Math.max(0, rawDaysRemaining);
    const nextWindowStart = addDays(latest.startDate, averageLength - (sorted.length >= 3 ? 3 : 0));
    const nextWindowEnd = addDays(nextWindowStart, 4);

    return {
      averageLength,
      variationDays,
      cycleDay,
      daysUntilNext,
      nextWindowStart,
      nextWindowEnd,
      hasEnoughHistory,
    };
  }, [state.cycles, state.profile.typicalCycleLength]);

  const skincareConsistencyPct = useMemo(() => {
    if (state.monthlyRoutineTotalDays <= 0) return 0;
    return Math.min(100, Math.round((state.monthlyRoutineDaysLogged / state.monthlyRoutineTotalDays) * 100));
  }, [state.monthlyRoutineDaysLogged, state.monthlyRoutineTotalDays]);

  const averageSleepHours = useMemo(() => {
    if (state.wellnessHistory.length === 0) return 0;
    const total = state.wellnessHistory.reduce((acc, d) => acc + d.sleepHours, 0);
    return Math.round((total / state.wellnessHistory.length) * 10) / 10;
  }, [state.wellnessHistory]);

  const averageHydrationMl = useMemo(() => {
    if (state.wellnessHistory.length === 0) return 0;
    const total = state.wellnessHistory.reduce((acc, d) => acc + d.waterMl, 0);
    return Math.round(total / state.wellnessHistory.length);
  }, [state.wellnessHistory]);

  const symptomFrequencies = useMemo(() => {
    const allLogs = [
      ...state.cycles.map((c) => c.symptoms),
      ...state.hormonalJournal.map((h) => h.symptoms),
    ];
    if (allLogs.length === 0) return [];
    const counts = new Map<string, number>();
    for (const list of allLogs) {
      for (const symptom of list) {
        counts.set(symptom, (counts.get(symptom) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / allLogs.length) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [state.cycles, state.hormonalJournal]);

  const signIn = (email: string, name?: string, isNewAccount = false) => {
    if (isNewAccount) {
      const derivedName = name?.trim() || email.split('@')[0] || 'Friend';
      const prettyName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
      setState((prev) => {
        const blank = createBlankState(prettyName, email);
        blank.profile.theme = prev.profile.theme;
        return blank;
      });
      navigate('onboarding');
      return;
    }

    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        email: email.trim() || prev.profile.email,
        name: name?.trim() || prev.profile.name,
        isAuthenticated: true,
      },
    }));
    navigate('dashboard');
  };

  const previewDemoDashboard = () => {
    setState((prev) => ({
      ...INITIAL_DEMO_STATE,
      profile: {
        ...INITIAL_DEMO_STATE.profile,
        theme: prev.profile.theme,
      },
    }));
    navigate('dashboard');
  };

  const signOut = () => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        isAuthenticated: false,
      },
    }));
    navigate('landing');
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...patch,
      },
    }));
  };

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        theme: prev.profile.theme === 'dark' ? 'light' : 'dark',
      },
    }));
  };

  const addCycleEntry = (entry: Omit<CycleEntry, 'id'>) => {
    const newEntry: CycleEntry = {
      ...entry,
      flow: entry.flow as FlowLevel | undefined,
      id: `cycle-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      cycles: [newEntry, ...prev.cycles].sort((a, b) => b.startDate.localeCompare(a.startDate)),
    }));
  };

  const deleteCycleEntry = (id: string) => {
    setState((prev) => ({
      ...prev,
      cycles: prev.cycles.filter((c) => c.id !== id),
    }));
  };

  const toggleSkincareStep = (id: string) => {
    setState((prev) => {
      const nextSteps = prev.skincareSteps.map((s) =>
        s.id === id ? { ...s, completed: !s.completed } : s,
      );
      const anyCompletedNow = nextSteps.some((s) => s.completed);
      const anyCompletedBefore = prev.skincareSteps.some((s) => s.completed);
      let nextLogged = prev.monthlyRoutineDaysLogged;
      if (!anyCompletedBefore && anyCompletedNow && nextLogged < prev.monthlyRoutineTotalDays) {
        nextLogged += 1;
      } else if (anyCompletedBefore && !anyCompletedNow && nextLogged > 0) {
        nextLogged -= 1;
      }
      return {
        ...prev,
        skincareSteps: nextSteps,
        monthlyRoutineDaysLogged: nextLogged,
      };
    });
  };

  const addSkincareStep = (step: Omit<SkincareStep, 'id' | 'completed'>) => {
    const newStep: SkincareStep = {
      ...step,
      id: `skin-${Date.now()}`,
      completed: false,
    };
    setState((prev) => ({
      ...prev,
      skincareSteps: [...prev.skincareSteps, newStep],
    }));
  };

  const deleteSkincareStep = (id: string) => {
    setState((prev) => ({
      ...prev,
      skincareSteps: prev.skincareSteps.filter((s) => s.id !== id),
    }));
  };

  const addSkinJournalEntry = (entry: Omit<SkinJournalEntry, 'id'>) => {
    setState((prev) => ({
      ...prev,
      skinJournal: [{ ...entry, id: `sj-${Date.now()}` }, ...prev.skinJournal],
    }));
  };

  const deleteSkinJournalEntry = (id: string) => {
    setState((prev) => ({
      ...prev,
      skinJournal: prev.skinJournal.filter((e) => e.id !== id),
    }));
  };

  const addHormonalEntry = (entry: Omit<HormonalJournalEntry, 'id'>) => {
    setState((prev) => ({
      ...prev,
      hormonalJournal: [{ ...entry, id: `hj-${Date.now()}` }, ...prev.hormonalJournal],
    }));
  };

  const deleteHormonalEntry = (id: string) => {
    setState((prev) => ({
      ...prev,
      hormonalJournal: prev.hormonalJournal.filter((e) => e.id !== id),
    }));
  };

  const updateTodayWellness = (patch: Partial<DailyWellnessLog>) => {
    setState((prev) => {
      const idx = prev.wellnessHistory.findIndex((item) => item.date === TODAY_ISO);
      if (idx === -1) {
        return {
          ...prev,
          wellnessHistory: [
            ...prev.wellnessHistory,
            {
              date: TODAY_ISO,
              waterMl: 0,
              waterGoalMl: 2000,
              sleepHours: 7.5,
              sleepGoalHours: 8,
              activityMinutes: 0,
              stressLevel: 2,
              mood: 'Calm',
              notes: '',
              ...patch,
            },
          ],
        };
      }
      const next = [...prev.wellnessHistory];
      next[idx] = { ...next[idx], ...patch };
      return { ...prev, wellnessHistory: next };
    });
  };

  const adjustTodayWater = (deltaMl: number) => {
    updateTodayWellness({
      waterMl: Math.max(0, Math.min(3500, todayWellness.waterMl + deltaMl)),
    });
  };

  const toggleHabit = (id: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h)),
    }));
  };

  const addHabit = (label: string) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      habits: [...prev.habits, { id: `h-${Date.now()}`, label: trimmed, completed: false }],
    }));
  };

  const deleteHabit = (id: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.filter((h) => h.id !== id),
    }));
  };

  const exportCsvReport = () => {
    const escapeCell = (val: string | number | boolean | undefined) => {
      const str = String(val ?? '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const rows: string[] = [
      ['Section', 'Date', 'Summary', 'Details', 'Value'].join(','),
      ...state.wellnessHistory.map((w) =>
        [
          'Daily Wellness',
          w.date,
          `${w.waterMl} ml water | ${w.sleepHours} hrs sleep`,
          `Activity: ${w.activityMinutes}m | Stress: ${w.stressLevel}/5 | Mood: ${w.mood} | ${w.notes}`,
          w.waterMl,
        ]
          .map(escapeCell)
          .join(','),
      ),
      ...state.cycles.map((c) =>
        [
          'Cycle Log',
          c.startDate,
          `${c.startDate} to ${c.endDate}`,
          `Symptoms: ${c.symptoms.join('; ')} | Moods: ${c.moods.join('; ')} | ${c.notes ?? ''}`,
          c.flow ?? '',
        ]
          .map(escapeCell)
          .join(','),
      ),
      ...state.skinJournal.map((s) =>
        ['Skin Journal', s.date, s.condition, s.notes, ''].map(escapeCell).join(','),
      ),
      ...state.hormonalJournal.map((h) =>
        [
          'Hormonal Journal',
          h.date,
          h.irregularityNoted ? 'Irregularity noted' : 'Regular note',
          `Symptoms: ${h.symptoms.join('; ')} | ${h.notes}`,
          '',
        ]
          .map(escapeCell)
          .join(','),
      ),
    ];

    const csv = rows.join('\n');
    const filename = `herwell-wellness-report-${TODAY_ISO}.csv`;
    triggerDownload(filename, csv, 'text/csv;charset=utf-8;');
    return filename;
  };

  const exportJsonBackup = () => {
    const filename = `herwell-backup-${TODAY_ISO}.json`;
    triggerDownload(filename, JSON.stringify(state, null, 2), 'application/json');
    return filename;
  };

  const restoreDemoData = () => {
    setState((prev) => ({
      ...INITIAL_DEMO_STATE,
      profile: {
        ...INITIAL_DEMO_STATE.profile,
        theme: prev.profile.theme,
      },
    }));
  };

  const clearAllRecords = () => {
    setState((prev) => ({
      ...createBlankState(prev.profile.name, prev.profile.email),
      profile: {
        ...prev.profile,
        isDemoData: false,
        onboardingCompleted: true,
      },
    }));
  };

  const value: AppContextValue = {
    state,
    route,
    navigate,
    todayWellness,
    cycleMetrics,
    skincareConsistencyPct,
    averageSleepHours,
    averageHydrationMl,
    symptomFrequencies,
    signIn,
    previewDemoDashboard,
    signOut,
    updateProfile,
    toggleTheme,
    addCycleEntry,
    deleteCycleEntry,
    toggleSkincareStep,
    addSkincareStep,
    deleteSkincareStep,
    addSkinJournalEntry,
    deleteSkinJournalEntry,
    addHormonalEntry,
    deleteHormonalEntry,
    adjustTodayWater,
    updateTodayWellness,
    toggleHabit,
    addHabit,
    deleteHabit,
    exportCsvReport,
    exportJsonBackup,
    restoreDemoData,
    clearAllRecords,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
