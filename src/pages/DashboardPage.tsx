import React, { useState } from 'react';
import {
  Droplets,
  FlaskConical,
  Lightbulb,
  Moon,
  Plus,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export function DashboardPage() {
  const {
    state,
    navigate,
    todayWellness,
    cycleMetrics,
    adjustTodayWater,
    toggleSkincareStep,
  } = useApp();

  const [chartMetric, setChartMetric] = useState<'sleep' | 'water'>('sleep');
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  const amSteps = state.skincareSteps.filter((s) => s.period === 'AM');
  const amDone = amSteps.filter((s) => s.completed).length;

  const waterPct = Math.min(
    100,
    Math.round((todayWellness.waterMl / todayWellness.waterGoalMl) * 100),
  );

  const stressLabel =
    todayWellness.stressLevel <= 2
      ? 'Low'
      : todayWellness.stressLevel === 3
        ? 'Moderate'
        : 'Elevated';

  const recent7 = state.wellnessHistory.slice(-7);
  const activeDay = recent7.find((d) => d.date === hoveredDay) ?? null;

  const dayLetters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <AppShell>
      {/* Welcome Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[14px] font-medium text-on-surface-variant tabular-nums">
            Sunday, Dec 20, 2026
          </span>
          <h1 className="font-headline font-semibold text-[26px] leading-[32px] md:text-[34px] md:leading-[42px] text-on-surface">
            Good morning, {state.profile.name}
          </h1>
        </div>
        {state.profile.isDemoData && (
          <div className="inline-flex w-fit items-center gap-1.5 px-4 py-1.5 rounded-full bg-surface-variant text-on-surface text-[12px] font-semibold">
            <FlaskConical className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span>Demo Preview Data</span>
          </div>
        )}
      </header>

      {/* Top Summary Metrics Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* Menstrual Summary Card */}
        <article className="h-full bg-lavender-tint border border-outline-variant rounded-[20px] p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-primary">Cycle Summary</span>
              <span className="font-mono text-[14px] font-medium text-primary tabular-nums">
                {cycleMetrics.cycleDay ? `Day ${cycleMetrics.cycleDay}` : 'No log'}
              </span>
            </div>
            <h2 className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface tabular-nums">
              {cycleMetrics.daysUntilNext !== null
                ? `Est. ${cycleMetrics.daysUntilNext} days until period`
                : 'Start tracking your cycle'}
            </h2>
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              {cycleMetrics.daysUntilNext !== null
                ? `Future dates are estimates based on your ${cycleMetrics.averageLength}-day average.`
                : 'Add your most recent cycle start date to view simple estimates.'}
            </p>
          </div>
          <footer>
            <button
              type="button"
              onClick={() => navigate('menstrual')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Log Symptoms</span>
            </button>
          </footer>
        </article>

        {/* Water Intake Card */}
        <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-tertiary">Daily Hydration</span>
              <span className="font-mono text-[14px] font-medium text-tertiary tabular-nums">
                {waterPct}%
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface tabular-nums">
                {todayWellness.waterMl.toLocaleString()} ml
              </span>
              <span className="text-[12px] text-on-surface-variant tabular-nums">
                / {todayWellness.waterGoalMl.toLocaleString()} ml goal
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden">
              <div
                className="h-full bg-tertiary rounded-full transition-all duration-300"
                style={{ width: `${waterPct}%` }}
              />
            </div>
          </div>
          <footer>
            <button
              type="button"
              onClick={() => adjustTodayWater(250)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sage-tint text-tertiary hover:opacity-90 hw-transition text-[14px] font-semibold cursor-pointer"
            >
              <Droplets className="w-4 h-4" aria-hidden="true" />
              <span>+ 250 ml</span>
            </button>
          </footer>
        </article>

        {/* Sleep & Mood Card */}
        <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-secondary">Sleep &amp; Mood</span>
              <Moon className="w-4 h-4 text-secondary" aria-hidden="true" />
            </div>
            <h2 className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface tabular-nums">
              {todayWellness.sleepHours} hrs sleep
            </h2>
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              Mood logged: {todayWellness.mood} · Stress level: {stressLabel} ({todayWellness.stressLevel}/5)
            </p>
          </div>
          <footer>
            <button
              type="button"
              onClick={() => navigate('wellness')}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blush-tint text-secondary text-[12px] font-semibold hover:opacity-90 hw-transition cursor-pointer"
            >
              {todayWellness.activityMinutes > 0
                ? `${todayWellness.activityMinutes} min movement logged`
                : 'Log movement'}
            </button>
          </footer>
        </article>
      </section>

      {/* Middle Row: Skincare Routine & Weekly Wellness Chart */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Today's Skincare Routine */}
        <article className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
          <header className="flex items-center justify-between">
            <div className="flex flex-col">
              <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
                Today's Skincare
              </h2>
              <span className="text-[12px] text-on-surface-variant">Morning Routine</span>
            </div>
            <span className="font-mono text-[14px] font-medium text-primary tabular-nums">
              {amDone} / {amSteps.length}
            </span>
          </header>

          <div className="flex flex-col gap-2">
            {amSteps.map((step, index) => (
              <label
                key={step.id}
                className="flex items-center justify-between p-4 rounded-[12px] bg-surface-container-low hover:bg-surface-container hw-transition cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={step.completed}
                    onChange={() => toggleSkincareStep(step.id)}
                    className="rounded border-outline-variant w-5 h-5 shrink-0"
                  />
                  <div className="flex flex-col">
                    <span
                      className={`text-[14px] font-semibold ${
                        step.completed ? 'line-through text-on-surface-variant' : 'text-on-surface'
                      }`}
                    >
                      {step.name}
                    </span>
                    <span className="text-[12px] text-on-surface-variant">
                      Step {index + 1} · {step.category}
                    </span>
                  </div>
                </div>
              </label>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate('skincare')}
            className="text-left text-[12px] font-semibold text-primary hover:underline w-fit mt-auto cursor-pointer"
          >
            Manage AM &amp; PM routine
          </button>
        </article>

        {/* Weekly Wellness Overview + Personal Insight */}
        <article className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col justify-between gap-6">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col">
              <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
                Weekly Sleep &amp; Hydration
              </h2>
              <span className="text-[12px] text-on-surface-variant">
                {activeDay
                  ? `${activeDay.date}: ${activeDay.sleepHours} hrs sleep · ${activeDay.waterMl.toLocaleString()} ml water`
                  : 'Last 7 days recorded entries'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="inline-flex p-1 rounded-full bg-surface-container-low border border-outline-variant">
                <button
                  type="button"
                  onClick={() => setChartMetric('sleep')}
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
                    chartMetric === 'sleep'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Sleep
                </button>
                <button
                  type="button"
                  onClick={() => setChartMetric('water')}
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
                    chartMetric === 'water'
                      ? 'bg-tertiary text-on-tertiary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Water
                </button>
              </div>
              <button
                type="button"
                onClick={() => navigate('insights')}
                className="text-[14px] font-semibold text-primary hover:underline whitespace-nowrap cursor-pointer"
              >
                View Reports
              </button>
            </div>
          </header>

          {/* Clean Bar Visualization */}
          <div className="grid grid-cols-7 gap-2 items-end h-40 pt-4">
            {recent7.map((entry, idx) => {
              const isToday = idx === recent7.length - 1;
              const ratio =
                chartMetric === 'sleep'
                  ? Math.min(1, entry.sleepHours / 10)
                  : Math.min(1, entry.waterMl / 2400);
              const heightPct = Math.max(12, Math.round(ratio * 100));
              const metGoal =
                chartMetric === 'sleep'
                  ? entry.sleepHours >= entry.sleepGoalHours - 0.5
                  : entry.waterMl >= entry.waterGoalMl * 0.9;

              const barColor = isToday
                ? 'bg-tertiary'
                : metGoal
                  ? chartMetric === 'sleep'
                    ? 'bg-primary'
                    : 'bg-tertiary/75'
                  : 'bg-surface-variant';

              const labelLetter = dayLetters[idx % 7];

              return (
                <button
                  key={entry.date}
                  type="button"
                  onMouseEnter={() => setHoveredDay(entry.date)}
                  onMouseLeave={() => setHoveredDay(null)}
                  onFocus={() => setHoveredDay(entry.date)}
                  onBlur={() => setHoveredDay(null)}
                  className="flex flex-col items-center gap-1.5 h-full justify-end group cursor-pointer focus-visible:outline-none"
                  aria-label={`${entry.date}: ${entry.sleepHours} hours sleep, ${entry.waterMl} ml water`}
                >
                  <span className="font-mono text-[11px] text-on-surface-variant opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 hw-transition tabular-nums">
                    {chartMetric === 'sleep' ? `${entry.sleepHours}h` : `${(entry.waterMl / 1000).toFixed(1)}L`}
                  </span>
                  <div
                    className={`w-full max-w-[36px] rounded-[6px] transition-all duration-300 ${barColor} ${
                      hoveredDay === entry.date ? 'opacity-85' : ''
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="font-mono text-[12px] text-on-surface-variant">
                    {labelLetter}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Personal Observation Callout */}
          <div className="bg-surface-container-low border border-outline-variant rounded-[12px] p-4 flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              <strong className="text-on-surface font-semibold">Personal observation:</strong> Your recorded sleep duration was higher on days when you also reported better mood. This is an observation from your entries, not proof of a causal relationship.
            </p>
          </div>
        </article>
      </section>
    </AppShell>
  );
}
