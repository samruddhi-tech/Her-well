export type AppRoute =
  | 'landing'
  | 'auth'
  | 'onboarding'
  | 'dashboard'
  | 'menstrual'
  | 'skincare'
  | 'hormonal'
  | 'wellness'
  | 'insights'
  | 'resources'
  | 'settings';

export type SkinType =
  | 'Oily'
  | 'Dry'
  | 'Combination'
  | 'Normal'
  | 'Sensitive'
  | 'Unsure';

export type FlowLevel = 'Light' | 'Moderate' | 'Heavy' | 'Spotting';

export interface UserProfile {
  name: string;
  email: string;
  isAuthenticated: boolean;
  isDemoData: boolean;
  onboardingCompleted: boolean;
  skinType: SkinType;
  skinConcerns: string[];
  enableMenstrualTracker: boolean;
  typicalCycleLength: number;
  ageRange: string;
  wellnessGoals: string[];
  reminders: {
    skincare: boolean;
    cycleEstimate: boolean;
  };
  theme: 'light' | 'dark';
}

export interface CycleEntry {
  id: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  flow?: FlowLevel;
  symptoms: string[];
  moods: string[];
  notes?: string;
}

export interface SkincareStep {
  id: string;
  name: string;
  category: string;
  period: 'AM' | 'PM';
  completed: boolean;
  optional?: boolean;
}

export interface SkinJournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  condition: string;
  notes: string;
}

export interface HormonalJournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  irregularityNoted: boolean;
  symptoms: string[];
  notes: string;
}

export interface HabitItem {
  id: string;
  label: string;
  completed: boolean;
}

export interface DailyWellnessLog {
  date: string; // YYYY-MM-DD
  waterMl: number;
  waterGoalMl: number;
  sleepHours: number;
  sleepGoalHours: number;
  activityMinutes: number;
  stressLevel: number; // 1–5
  mood: string;
  notes: string;
}

export interface IngredientInfo {
  id: string;
  name: string;
  subtitle: string;
  category: 'Barrier' | 'Hydration' | 'Exfoliant' | 'Sun Protection' | 'Soothing';
  purpose: string;
  consideration: string;
  bestPairedWith: string;
}

export interface ResourceGuide {
  id: string;
  category: 'Cycle Literacy' | 'Skin Health' | 'Hormonal Awareness' | 'Daily Habits' | 'Care Prep';
  title: string;
  summary: string;
  readTime: string;
  keyPoints: string[];
}

export interface AppState {
  profile: UserProfile;
  cycles: CycleEntry[];
  skincareSteps: SkincareStep[];
  skinJournal: SkinJournalEntry[];
  hormonalJournal: HormonalJournalEntry[];
  wellnessHistory: DailyWellnessLog[];
  habits: HabitItem[];
  monthlyRoutineDaysLogged: number;
  monthlyRoutineTotalDays: number;
}
