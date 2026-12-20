/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthPage } from './pages/AuthPage';
import { DailyWellnessPage } from './pages/DailyWellnessPage';
import { DashboardPage } from './pages/DashboardPage';
import { HormonalJournalPage } from './pages/HormonalJournalPage';
import { InsightsReportsPage } from './pages/InsightsReportsPage';
import { LandingPage } from './pages/LandingPage';
import { MenstrualTrackerPage } from './pages/MenstrualTrackerPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { SettingsPrivacyPage } from './pages/SettingsPrivacyPage';
import { SkincareAssistantPage } from './pages/SkincareAssistantPage';

function AppRouter() {
  const { route } = useApp();

  switch (route) {
    case 'landing':
      return <LandingPage />;
    case 'auth':
      return <AuthPage />;
    case 'onboarding':
      return <OnboardingPage />;
    case 'dashboard':
      return <DashboardPage />;
    case 'menstrual':
      return <MenstrualTrackerPage />;
    case 'skincare':
      return <SkincareAssistantPage />;
    case 'hormonal':
      return <HormonalJournalPage />;
    case 'wellness':
      return <DailyWellnessPage />;
    case 'insights':
      return <InsightsReportsPage />;
    case 'resources':
      return <ResourcesPage />;
    case 'settings':
      return <SettingsPrivacyPage />;
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
