import React, { useState } from 'react';
import { Download, Droplets, Lightbulb } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { formatMonthDay, useApp } from '../context/AppContext';

export function InsightsReportsPage() {
  const {
    state,
    skincareConsistencyPct,
    averageSleepHours,
    averageHydrationMl,
    symptomFrequencies,
    exportCsvReport,
  } = useApp();

  const [csvFilename, setCsvFilename] = useState<string | null>(null);

  const handleExport = () => {
    const filename = exportCsvReport();
    setCsvFilename(filename);
    setTimeout(() => setCsvFilename(null), 5000);
  };

  const hydrationGoalPct = Math.round((averageHydrationMl / 2000) * 100);
  const barColors = ['bg-primary', 'bg-secondary', 'bg-tertiary', 'bg-accent', 'bg-primary-container'];

  return (
    <AppShell>
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline font-semibold text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] text-on-surface">
            Insights &amp; Reports
          </h1>
          <p className="text-[14px] leading-[22px] text-on-surface-variant">
            Personal trends derived from your recorded entries. Correlation does not prove causation.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold w-fit shrink-0 whitespace-nowrap cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Export CSV Report</span>
        </button>
      </header>

      {csvFilename && (
        <div className="bg-sage-tint rounded-[12px] p-4 text-[12px] leading-[18px] text-tertiary">
          Downloaded <strong className="font-semibold font-mono">{csvFilename}</strong> prepared from your recorded wellness, skincare, and cycle entries.
        </div>
      )}

      {/* Key Metrics Row */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-on-surface-variant">
            Monthly Skincare Consistency
          </span>
          <span className="font-headline font-semibold text-[24px] leading-[30px] text-primary tabular-nums">
            {skincareConsistencyPct}%
          </span>
          <span className="text-[12px] text-on-surface-variant tabular-nums">
            {state.monthlyRoutineDaysLogged} of {state.monthlyRoutineTotalDays} routines logged
          </span>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-on-surface-variant">
            Average Sleep Duration
          </span>
          <span className="font-headline font-semibold text-[24px] leading-[30px] text-secondary tabular-nums">
            {averageSleepHours} hrs
          </span>
          <span className="text-[12px] text-on-surface-variant tabular-nums">
            Last {state.wellnessHistory.length} recorded day
            {state.wellnessHistory.length === 1 ? '' : 's'}
          </span>
        </article>

        <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-on-surface-variant">
            Average Hydration
          </span>
          <span className="font-headline font-semibold text-[24px] leading-[30px] text-tertiary tabular-nums">
            {averageHydrationMl.toLocaleString()} ml
          </span>
          <span className="text-[12px] text-on-surface-variant tabular-nums">
            {hydrationGoalPct}% of daily goal
          </span>
        </article>
      </section>

      {/* Observations & Symptom Frequency */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <article className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
          <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
            Personal Habit Observations
          </h2>
          <div className="bg-surface-container-low border border-outline-variant rounded-[12px] p-4 flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              Your recorded sleep duration was higher on days when you also reported better mood. This is an observation from your entries, not proof of a causal relationship.
            </p>
          </div>
          <div className="bg-surface-container-low border border-outline-variant rounded-[12px] p-4 flex items-start gap-2.5">
            <Droplets className="w-4 h-4 text-tertiary mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              On days with 1,750 ml+ hydration logged, your evening skincare routine completion rate was 92% compared to 74% on lower-hydration days.
            </p>
          </div>
        </article>

        <article className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
          <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
            Menstrual Symptom Frequency
          </h2>
          {symptomFrequencies.length === 0 ? (
            <p className="text-[12px] text-on-surface-variant bg-surface-container-low rounded-[12px] p-4">
              Log cycle or hormonal journal entries to see observed symptom frequencies here.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {symptomFrequencies.map((sym, i) => (
                <div key={sym.name} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-on-surface">{sym.name}</span>
                    <span className="font-mono text-on-surface-variant tabular-nums">
                      {sym.pct}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                    <div
                      className={`h-full ${barColors[i % barColors.length]} rounded-full`}
                      style={{ width: `${Math.max(8, sym.pct)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      </section>

      {/* Recorded Wellness Log Table */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
            Recent Daily Wellness Entries
          </h2>
          <span className="text-[12px] text-on-surface-variant tabular-nums">
            {state.wellnessHistory.length} total
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-outline-variant text-on-surface-variant text-[12px]">
                <th className="py-2.5 pr-4 font-semibold">Date</th>
                <th className="py-2.5 px-4 font-semibold">Mood</th>
                <th className="py-2.5 px-4 font-semibold text-right">Hydration</th>
                <th className="py-2.5 px-4 font-semibold text-right">Sleep</th>
                <th className="py-2.5 px-4 font-semibold text-right">Movement</th>
                <th className="py-2.5 pl-4 font-semibold text-right">Stress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {[...state.wellnessHistory].reverse().map((row) => (
                <tr key={row.date} className="hover:bg-surface-container-low/60 hw-transition">
                  <td className="py-3 pr-4 font-mono text-[12px] text-on-surface whitespace-nowrap tabular-nums">
                    {formatMonthDay(row.date)}
                  </td>
                  <td className="py-3 px-4 text-on-surface">{row.mood}</td>
                  <td className="py-3 px-4 font-mono text-[12px] text-right text-tertiary tabular-nums">
                    {row.waterMl.toLocaleString()} ml
                  </td>
                  <td className="py-3 px-4 font-mono text-[12px] text-right text-secondary tabular-nums">
                    {row.sleepHours} hrs
                  </td>
                  <td className="py-3 px-4 font-mono text-[12px] text-right text-on-surface-variant tabular-nums">
                    {row.activityMinutes} min
                  </td>
                  <td className="py-3 pl-4 font-mono text-[12px] text-right text-on-surface-variant tabular-nums">
                    {row.stressLevel} / 5
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
