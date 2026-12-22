import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export function DailyWellnessPage() {
  const {
    state,
    navigate,
    todayWellness,
    adjustTodayWater,
    updateTodayWellness,
    toggleHabit,
    addHabit,
    deleteHabit,
  } = useApp();

  const [sleepDraft, setSleepDraft] = useState(todayWellness.sleepHours);
  const [activityDraft, setActivityDraft] = useState(todayWellness.activityMinutes);
  const [stressDraft, setStressDraft] = useState(todayWellness.stressLevel);
  const [notesDraft, setNotesDraft] = useState(todayWellness.notes);
  const [newHabitText, setNewHabitText] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const waterPct = Math.min(
    100,
    Math.round((todayWellness.waterMl / todayWellness.waterGoalMl) * 100),
  );

  const handleSave = () => {
    updateTodayWellness({
      sleepHours: sleepDraft,
      activityMinutes: Math.max(0, Number(activityDraft) || 0),
      stressLevel: stressDraft,
      notes: notesDraft,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleAddHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitText.trim()) return;
    addHabit(newHabitText.trim());
    setNewHabitText('');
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
              Daily Wellness Tracker
            </h1>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Log hydration, sleep, movement, stress, and daily self-care habits.
            </p>
          </div>
        </div>
        <span className="font-mono text-[14px] font-medium text-on-surface-variant tabular-nums">
          Dec 20, 2026
        </span>
      </header>

      <div className="relative rounded-[24px] overflow-hidden border border-outline-variant h-[180px] shadow-xs">
        <img
          src="/src/assets/images/wellness_botanical_mood_1797758418095.jpg"
          alt="Herbal tea and wellness journal"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent flex flex-col justify-end p-6">
          <span className="text-white/80 text-[12px] font-semibold tracking-wide">
            MINDFUL DAILY RHYTHM
          </span>
          <span className="text-white font-headline text-[18px] font-semibold">
            Nourish your body and mind with calm reflection
          </span>
        </div>
      </div>

      {/* Hydration, Sleep, Activity Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* Water Intake */}
        <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold text-tertiary">Water Intake</span>
            <span className="font-mono text-[14px] font-medium text-tertiary tabular-nums">
              {waterPct}%
            </span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface tabular-nums">
              {todayWellness.waterMl.toLocaleString()} ml
            </span>
            <span className="text-[12px] text-on-surface-variant tabular-nums">
              / {todayWellness.waterGoalMl.toLocaleString()} ml
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden">
            <div
              className="h-full bg-tertiary rounded-full transition-all duration-300"
              style={{ width: `${waterPct}%` }}
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => adjustTodayWater(-250)}
              className="px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface text-[12px] font-semibold hw-transition cursor-pointer"
            >
              - 250 ml
            </button>
            <button
              type="button"
              onClick={() => adjustTodayWater(250)}
              className="px-4 py-2 rounded-full bg-sage-tint hover:opacity-90 text-tertiary text-[12px] font-semibold hw-transition cursor-pointer"
            >
              + 250 ml
            </button>
          </div>
        </article>

        {/* Sleep Duration */}
        <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col justify-between gap-4">
          <span className="text-[14px] font-semibold text-secondary">Sleep Duration</span>
          <label className="flex flex-col gap-3">
            <span className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface tabular-nums">
              {sleepDraft} hrs
            </span>
            <input
              type="range"
              min={3}
              max={12}
              step={0.5}
              value={sleepDraft}
              onChange={(e) => {
                const v = Number(e.target.value);
                setSleepDraft(v);
                updateTodayWellness({ sleepHours: v });
              }}
              className="w-full cursor-pointer"
            />
          </label>
          <span className="text-[12px] text-on-surface-variant tabular-nums">
            Goal: {todayWellness.sleepGoalHours.toFixed(1)} hours
          </span>
        </article>

        {/* Movement & Stress */}
        <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col justify-between gap-4">
          <span className="text-[14px] font-semibold text-primary">Movement &amp; Stress</span>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-on-surface">Physical activity (minutes)</span>
            <input
              type="number"
              min={0}
              max={300}
              value={activityDraft}
              onChange={(e) => {
                const v = Math.max(0, Number(e.target.value));
                setActivityDraft(v);
                updateTodayWellness({ activityMinutes: v });
              }}
              className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-2 font-mono text-[14px] text-on-surface tabular-nums"
            />
          </label>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-on-surface-variant">Stress level (1–5)</span>
              <span className="font-mono text-[14px] font-medium text-primary tabular-nums">
                {stressDraft} / 5
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    setStressDraft(lvl);
                    updateTodayWellness({ stressLevel: lvl });
                  }}
                  className={`py-1.5 rounded-full font-mono text-[12px] font-semibold hw-transition cursor-pointer ${
                    stressDraft === lvl
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-variant'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* Daily Habit Checklist & Notes */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <article className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
          <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
            Daily Habit Checklist
          </h2>
          <div className="flex flex-col gap-2">
            {state.habits.map((habit) => (
              <div
                key={habit.id}
                className="flex items-center justify-between gap-2 p-4 rounded-[12px] bg-surface-container-low"
              >
                <label className="flex items-center gap-3 flex-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={habit.completed}
                    onChange={() => toggleHabit(habit.id)}
                    className="rounded border-outline-variant w-5 h-5 shrink-0"
                  />
                  <span
                    className={`text-[14px] ${
                      habit.completed ? 'line-through text-on-surface-variant' : 'text-on-surface'
                    }`}
                  >
                    {habit.label}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={() => deleteHabit(habit.id)}
                  aria-label={`Remove habit ${habit.label}`}
                  className="text-on-surface-variant hover:text-error p-1 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddHabit} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={newHabitText}
              onChange={(e) => setNewHabitText(e.target.value)}
              placeholder="Add a custom daily habit..."
              className="flex-1 rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-surface-variant text-on-surface hover:bg-surface-container-high text-[13px] font-semibold hw-transition shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add</span>
            </button>
          </form>
        </article>

        <article className="lg:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
              Personal Notes
            </h2>
            <textarea
              rows={5}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              placeholder="Anything affecting your energy, sleep, or mood today..."
              className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant"
            />
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleSave}
              className="w-full px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold cursor-pointer"
            >
              Save Today's Wellness Log
            </button>
            {savedNotice && (
              <p className="text-[12px] text-tertiary bg-sage-tint rounded-[12px] px-3 py-2">
                Daily wellness log updated.
              </p>
            )}
          </div>
        </article>
      </section>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col sm:flex-row items-center gap-6">
        <img
          src="/src/assets/images/model_4_daily_hydration_1797758890586.jpg"
          alt="Model 4 daily hydration glass with mint and citrus"
          className="w-full sm:w-48 h-36 object-cover rounded-[16px] border border-outline-variant"
          referrerPolicy="no-referrer"
        />
        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-semibold text-tertiary uppercase tracking-wider">Model 4 · Daily Hydration &amp; Refresh</span>
          <h3 className="text-[18px] font-semibold text-on-surface">Mindful hydration pacing</h3>
          <p className="text-[13px] text-on-surface-variant">
            Consistent water intake throughout the day supports steady energy, cognitive clarity, and glowing skin vitality.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
