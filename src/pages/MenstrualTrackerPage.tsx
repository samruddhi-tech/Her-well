import React, { useMemo, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Clock, Trash2 } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { formatMonthDay, useApp } from '../context/AppContext';
import { MOOD_OPTIONS, SYMPTOM_OPTIONS, TODAY_ISO } from '../data/seedData';
import type { FlowLevel } from '../types';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const FLOW_OPTIONS: FlowLevel[] = ['Light', 'Moderate', 'Heavy', 'Spotting'];

function toIsoDate(year: number, monthZeroIdx: number, day: number): string {
  return `${year}-${String(monthZeroIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function MenstrualTrackerPage() {
  const { state, navigate, cycleMetrics, addCycleEntry, deleteCycleEntry, updateProfile } = useApp();

  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11); // December (0-indexed)

  const [startDate, setStartDate] = useState('2026-12-01');
  const [endDate, setEndDate] = useState('2026-12-05');
  const [flow, setFlow] = useState<FlowLevel>('Moderate');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Cramps', 'Fatigue']);
  const [selectedMoods, setSelectedMoods] = useState<string[]>(['Low energy']);
  const [savedNotice, setSavedNotice] = useState('');
  const [formError, setFormError] = useState('');

  const toggleInList = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const monthLabel = useMemo(
    () =>
      new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
    [viewYear, viewMonth],
  );

  const calendarCells = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    const cells: Array<{ iso: string; day: number; inMonth: boolean }> = [];

    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const d = prevMonthDays - i;
      const prevYear = viewMonth === 0 ? viewYear - 1 : viewYear;
      const prevMonth = viewMonth === 0 ? 11 : viewMonth - 1;
      cells.push({ iso: toIsoDate(prevYear, prevMonth, d), day: d, inMonth: false });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ iso: toIsoDate(viewYear, viewMonth, d), day: d, inMonth: true });
    }

    const remainder = cells.length % 7;
    if (remainder !== 0) {
      const needed = 7 - remainder;
      const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;
      const nextMonth = viewMonth === 11 ? 0 : viewMonth + 1;
      for (let d = 1; d <= needed; d++) {
        cells.push({ iso: toIsoDate(nextYear, nextMonth, d), day: d, inMonth: false });
      }
    }
    return cells;
  }, [viewYear, viewMonth]);

  const isRecordedDate = (iso: string) =>
    state.cycles.some((c) => iso >= c.startDate && iso <= c.endDate);

  const isEstimatedDate = (iso: string) => {
    if (!cycleMetrics.hasEnoughHistory || !cycleMetrics.nextWindowStart || !cycleMetrics.nextWindowEnd) {
      return false;
    }
    return iso >= cycleMetrics.nextWindowStart && iso <= cycleMetrics.nextWindowEnd;
  };

  const handleSave = () => {
    setFormError('');
    setSavedNotice('');
    if (!startDate || !endDate) {
      setFormError('Please select both a start date and end date.');
      return;
    }
    if (endDate < startDate) {
      setFormError('End date cannot be earlier than start date.');
      return;
    }
    addCycleEntry({
      startDate,
      endDate,
      flow,
      symptoms: selectedSymptoms,
      moods: selectedMoods,
    });
    setSavedNotice('Entry saved to your private cycle log.');
  };

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const getCycleInterval = (idx: number): number | null => {
    const current = state.cycles[idx];
    const older = state.cycles[idx + 1];
    if (!older) return null;
    const diff = Math.round(
      (new Date(`${current.startDate}T00:00:00`).getTime() -
        new Date(`${older.startDate}T00:00:00`).getTime()) /
        (1000 * 60 * 60 * 24),
    );
    return diff > 0 ? diff : null;
  };

  return (
    <AppShell>
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('landing')}
            aria-label="Return to Home"
            title="Return to Home"
            className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-variant hw-transition shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex flex-col gap-1">
            <h1 className="font-headline font-semibold text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] text-on-surface">
              Menstrual Health Tracker
            </h1>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Log cycle dates, symptoms, and mood. Future cycle dates are estimates only—not fertility or ovulation predictions.
            </p>
          </div>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 px-4 py-1.5 rounded-full bg-lavender-tint text-primary text-[12px] font-semibold shrink-0 tabular-nums">
          <Clock className="w-4 h-4" aria-hidden="true" />
          <span>Avg Cycle: {cycleMetrics.averageLength} days</span>
        </span>
      </header>

      <div className="relative rounded-[24px] overflow-hidden border border-outline-variant h-[180px] shadow-xs">
        <img
          src="/src/assets/images/model_2_menstrual_wellness_1797758890363.jpg"
          alt="Menstrual wellness relaxation background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent flex flex-col justify-end p-6">
          <span className="text-white/80 text-[12px] font-semibold tracking-wide">
            MENSTRUAL HEALTH &amp; CYCLE TRACKER
          </span>
          <span className="text-white font-headline text-[18px] font-semibold">
            Track your cycle, symptoms, and comfortable pacing with care
          </span>
        </div>
      </div>

      {/* Calendar + Log Period Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Monthly Calendar */}
        <article className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
                className="w-8 h-8 rounded-full bg-surface-container-low hover:bg-surface-variant flex items-center justify-center text-on-surface hw-transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface min-w-[160px] text-center">
                {monthLabel}
              </h2>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
                className="w-8 h-8 rounded-full bg-surface-container-low hover:bg-surface-variant flex items-center justify-center text-on-surface hw-transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex items-center gap-4 text-[12px] text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-primary" />
                <span>Recorded</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-lavender-tint border border-primary" />
                <span>Estimate</span>
              </span>
            </div>
          </header>

          <div className="grid grid-cols-7 gap-1 text-center text-[12px] font-semibold text-on-surface-variant py-1">
            {WEEKDAYS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center font-mono text-[14px] font-medium tabular-nums">
            {calendarCells.map((cell) => {
              const recorded = isRecordedDate(cell.iso);
              const estimated = !recorded && isEstimatedDate(cell.iso);
              const isToday = cell.iso === TODAY_ISO;

              let cellClass = 'py-2 rounded-full hw-transition cursor-pointer ';
              if (recorded) {
                cellClass += 'bg-primary text-on-primary';
              } else if (estimated) {
                cellClass += 'bg-lavender-tint text-primary';
              } else if (isToday) {
                cellClass += 'border-2 border-secondary text-on-surface font-semibold';
              } else if (!cell.inMonth) {
                cellClass += 'text-on-surface-variant/50 hover:bg-surface-container-low';
              } else {
                cellClass += 'text-on-surface hover:bg-surface-container-low';
              }

              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => {
                    setStartDate(cell.iso);
                    setEndDate(cell.iso);
                  }}
                  className={cellClass}
                  title={`Select ${cell.iso}`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          <p className="text-[12px] leading-[18px] text-on-surface-variant bg-surface-container-low rounded-[12px] p-4">
            {cycleMetrics.hasEnoughHistory && cycleMetrics.nextWindowStart && cycleMetrics.nextWindowEnd
              ? `Estimated upcoming window (${formatMonthDay(cycleMetrics.nextWindowStart)}–${formatMonthDay(cycleMetrics.nextWindowEnd)}) is shown because 3+ past cycles are recorded. Estimates may shift naturally.`
              : 'Record at least 3 cycles to display estimated upcoming windows on the calendar.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-[16px] bg-surface-container-low border border-outline-variant">
            <img
              src="/src/assets/images/model_2_menstrual_wellness_1797758890363.jpg"
              alt="Model 2 menstrual wellness relaxation"
              className="w-full sm:w-36 h-28 object-cover rounded-[12px]"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">Model 2 · Cycle Comfort &amp; Care</span>
              <h4 className="text-[15px] font-semibold text-on-surface">Gentle cycle pacing</h4>
              <p className="text-[12px] text-on-surface-variant">
                Prioritize restorative warmth, herbal hydration, and calm rest during your cycle window.
              </p>
            </div>
          </div>
        </article>

        {/* Log Cycle & Symptoms */}
        <article className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
          <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
            Log Period &amp; Symptoms
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-on-surface">Start date</span>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-3 py-2 font-mono text-[12px] text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-on-surface">End date</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-3 py-2 font-mono text-[12px] text-on-surface"
              />
            </label>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-on-surface">Flow intensity</span>
            <div className="flex flex-wrap gap-1.5">
              {FLOW_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFlow(opt)}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
                    flow === opt
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-variant'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-on-surface">Symptoms today</span>
            <div className="flex flex-wrap gap-1.5">
              {SYMPTOM_OPTIONS.map((symptom) => {
                const active = selectedSymptoms.includes(symptom);
                return (
                  <button
                    key={symptom}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleInList(selectedSymptoms, symptom, setSelectedSymptoms)}
                    className={`px-4 py-1.5 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-variant'
                    }`}
                  >
                    {symptom}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-on-surface">Mood &amp; energy</span>
            <div className="flex flex-wrap gap-1.5">
              {MOOD_OPTIONS.map((mood) => {
                const active = selectedMoods.includes(mood);
                return (
                  <button
                    key={mood}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleInList(selectedMoods, mood, setSelectedMoods)}
                    className={`px-4 py-1.5 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
                      active
                        ? 'bg-secondary text-on-secondary'
                        : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-variant'
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold cursor-pointer"
          >
            Save Cycle Entry
          </button>

          {formError && (
            <p className="text-[12px] text-error bg-error-container/50 rounded-[12px] px-3 py-2">
              {formError}
            </p>
          )}
          {savedNotice && (
            <p className="text-[12px] text-tertiary bg-sage-tint rounded-[12px] px-3 py-2">
              {savedNotice}
            </p>
          )}
        </article>
      </section>

      {/* Cycle History & Reminders */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <article className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
              Recent Cycle History
            </h2>
            <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
              Variation: ±{cycleMetrics.variationDays} days
            </span>
          </div>

          {state.cycles.length === 0 ? (
            <p className="text-[14px] text-on-surface-variant bg-surface-container-low rounded-[12px] p-4">
              No cycles recorded yet. Use the form above to log your first entry.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {state.cycles.slice(0, 6).map((cycle, idx) => {
                const duration =
                  Math.round(
                    (new Date(`${cycle.endDate}T00:00:00`).getTime() -
                      new Date(`${cycle.startDate}T00:00:00`).getTime()) /
                      (1000 * 60 * 60 * 24),
                  ) + 1;
                const interval = getCycleInterval(idx) ?? (idx === 0 ? cycleMetrics.averageLength : null);

                return (
                  <div
                    key={cycle.id}
                    className="p-4 rounded-[12px] bg-surface-container-low flex flex-col gap-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[14px] font-medium text-on-surface tabular-nums">
                        {formatMonthDay(cycle.startDate)} – {formatMonthDay(cycle.endDate)}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteCycleEntry(cycle.id)}
                        aria-label={`Delete cycle starting ${cycle.startDate}`}
                        className="text-on-surface-variant hover:text-error hw-transition cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-[12px] text-on-surface-variant tabular-nums">
                      {duration} days{interval ? ` · ${interval}-day cycle` : ''}
                    </span>
                    {cycle.symptoms.length > 0 && (
                      <span className="text-[12px] text-primary">
                        {cycle.symptoms.join(', ')}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </article>

        <article className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
              Reminders
            </h2>
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              Receive a gentle notice 2 days before your estimated cycle window.
            </p>
          </div>
          <label className="flex items-center justify-between gap-3 p-4 rounded-[12px] bg-surface-container-low cursor-pointer">
            <span className="text-[14px] font-semibold text-on-surface">
              Period estimate alert
            </span>
            <input
              type="checkbox"
              checked={state.profile.reminders.cycleEstimate}
              onChange={(e) =>
                updateProfile({
                  reminders: {
                    ...state.profile.reminders,
                    cycleEstimate: e.target.checked,
                  },
                })
              }
              className="rounded border-outline-variant w-5 h-5 shrink-0"
            />
          </label>
        </article>
      </section>
    </AppShell>
  );
}
