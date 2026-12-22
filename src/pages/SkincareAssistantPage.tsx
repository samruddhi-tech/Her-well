import React, { useMemo, useState } from 'react';
import { ArrowLeft, Moon, Plus, Search, Sun, Trash2 } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { formatShortDate, useApp } from '../context/AppContext';
import {
  INGREDIENT_GLOSSARY,
  SKIN_CONDITION_OPTIONS,
  TODAY_ISO,
} from '../data/seedData';

export function SkincareAssistantPage() {
  const {
    state,
    navigate,
    skincareConsistencyPct,
    toggleSkincareStep,
    addSkincareStep,
    deleteSkincareStep,
    addSkinJournalEntry,
    deleteSkinJournalEntry,
  } = useApp();

  const [tab, setTab] = useState<'routine' | 'journal' | 'ingredients'>('routine');

  // Routine step form
  const [newStepName, setNewStepName] = useState('');
  const [newStepCategory, setNewStepCategory] = useState('Serum');
  const [newStepPeriod, setNewStepPeriod] = useState<'AM' | 'PM'>('AM');
  const [showAddStep, setShowAddStep] = useState(false);

  // Skin journal form
  const [condition, setCondition] = useState(SKIN_CONDITION_OPTIONS[0]);
  const [journalNotes, setJournalNotes] = useState('');
  const [journalSaved, setJournalSaved] = useState(false);

  // Ingredient search
  const [searchQuery, setSearchQuery] = useState('');
  const [ingredientCategory, setIngredientCategory] = useState('All');

  const amSteps = state.skincareSteps.filter((s) => s.period === 'AM');
  const pmSteps = state.skincareSteps.filter((s) => s.period === 'PM');
  const amDone = amSteps.filter((s) => s.completed).length;
  const pmDone = pmSteps.filter((s) => s.completed).length;

  const filteredIngredients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INGREDIENT_GLOSSARY.filter((item) => {
      const matchesCat = ingredientCategory === 'All' || item.category === ingredientCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, ingredientCategory]);

  const handleAddStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStepName.trim()) return;
    addSkincareStep({
      name: newStepName.trim(),
      category: newStepCategory,
      period: newStepPeriod,
    });
    setNewStepName('');
    setShowAddStep(false);
  };

  const handleSaveJournal = () => {
    if (!journalNotes.trim()) return;
    addSkinJournalEntry({
      date: TODAY_ISO,
      condition,
      notes: journalNotes.trim(),
    });
    setJournalNotes('');
    setJournalSaved(true);
    setTimeout(() => setJournalSaved(false), 3000);
  };

  const focusSummary =
    state.profile.skinConcerns.length > 0
      ? state.profile.skinConcerns.join(' & ')
      : 'General care';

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
              Skincare Assistant
            </h1>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Profile: {state.profile.skinType} skin · Focus: {focusSummary} · Weekly consistency:{' '}
              <span className="font-mono tabular-nums">{skincareConsistencyPct}%</span>
            </p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div
          className="inline-flex p-1 rounded-full bg-surface-container-low border border-outline-variant w-fit shrink-0"
          role="tablist"
          aria-label="Skincare views"
        >
          {(['routine', 'journal', 'ingredients'] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-full text-[12px] font-semibold hw-transition whitespace-nowrap cursor-pointer ${
                tab === t
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {t === 'routine'
                ? 'AM/PM Routine'
                : t === 'journal'
                  ? 'Skin Journal'
                  : 'Ingredients'}
            </button>
          ))}
        </div>
      </header>

      <div className="relative rounded-[24px] overflow-hidden border border-outline-variant h-[180px] shadow-xs">
        <img
          src="/src/assets/images/skincare_routine_hero_1797758418397.jpg"
          alt="Organic skincare products on stone tray"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent flex flex-col justify-end p-6">
          <span className="text-white/80 text-[12px] font-semibold tracking-wide">
            SKINCARE ASSISTANT &amp; ROUTINE MANAGER
          </span>
          <span className="text-white font-headline text-[18px] font-semibold">
            Nurture your skin barrier with calm daily consistency
          </span>
        </div>
      </div>

      {/* Tab 1: AM & PM Routine Builder */}
      {tab === 'routine' && (
        <div className="flex flex-col gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col md:flex-row items-center gap-6">
            <img
              src="/src/assets/images/model_1_skincare_routine_1797758890738.jpg"
              alt="Model 1 skincare routine showcase"
              className="w-full md:w-48 h-36 object-cover rounded-[16px] border border-outline-variant"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold text-primary uppercase tracking-wider">Model 1 · Skincare Routine Focus</span>
              <h3 className="text-[18px] font-semibold text-on-surface">Consistency over complexity</h3>
              <p className="text-[13px] text-on-surface-variant">
                Following a calm AM and PM routine helps protect your skin barrier and track how active ingredients work with your natural cycle.
              </p>
            </div>
          </div>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Morning Routine */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
              <header className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-blush-tint text-secondary flex items-center justify-center shrink-0">
                    <Sun className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
                    Morning Routine
                  </h2>
                </div>
                <span className="font-mono text-[14px] font-medium text-secondary tabular-nums">
                  {amDone} / {amSteps.length} done
                </span>
              </header>

              <div className="flex flex-col gap-2">
                {amSteps.map((step) => (
                  <div
                    key={step.id}
                    className="flex items-center justify-between gap-2 p-4 rounded-[12px] bg-surface-container-low"
                  >
                    <label className="flex items-center gap-3 flex-1 cursor-pointer">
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
                          {step.category}
                          {step.optional ? ' (optional)' : ''}
                        </span>
                      </div>
                    </label>
                    <button
                      type="button"
                      onClick={() => deleteSkincareStep(step.id)}
                      aria-label={`Remove ${step.name}`}
                      className="text-on-surface-variant hover:text-error hw-transition p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </article>

            {/* Night Routine */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
              <header className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-lavender-tint text-primary flex items-center justify-center shrink-0">
                    <Moon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
                    Night Routine
                  </h2>
                </div>
                <span className="font-mono text-[14px] font-medium text-primary tabular-nums">
                  {pmDone} / {pmSteps.length} done
                </span>
              </header>

              <div className="flex flex-col gap-2">
                {pmSteps.map((step) => (
                  <div
                    key={step.id}
                    className="flex items-center justify-between gap-2 p-4 rounded-[12px] bg-surface-container-low"
                  >
                    <label className="flex items-center gap-3 flex-1 cursor-pointer">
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
                          {step.category}
                          {step.optional ? ' (optional)' : ''}
                        </span>
                      </div>
                    </label>
                    <button
                      type="button"
                      onClick={() => deleteSkincareStep(step.id)}
                      aria-label={`Remove ${step.name}`}
                      className="text-on-surface-variant hover:text-error hw-transition p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </article>
          </section>

          {/* Add Custom Routine Step */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6">
            {!showAddStep ? (
              <button
                type="button"
                onClick={() => setShowAddStep(true)}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-primary hover:underline cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add custom routine step</span>
              </button>
            ) : (
              <form
                onSubmit={handleAddStep}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
              >
                <label className="sm:col-span-5 flex flex-col gap-1">
                  <span className="text-[12px] font-semibold text-on-surface">Product or step name</span>
                  <input
                    type="text"
                    required
                    value={newStepName}
                    onChange={(e) => setNewStepName(e.target.value)}
                    placeholder="e.g., Azelaic Acid 10%"
                    className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-3.5 py-2 text-[14px] text-on-surface"
                  />
                </label>
                <label className="sm:col-span-3 flex flex-col gap-1">
                  <span className="text-[12px] font-semibold text-on-surface">Category</span>
                  <select
                    value={newStepCategory}
                    onChange={(e) => setNewStepCategory(e.target.value)}
                    className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-3 py-2 text-[14px] text-on-surface"
                  >
                    <option>Cleanser</option>
                    <option>Toner</option>
                    <option>Serum</option>
                    <option>Treatment</option>
                    <option>Moisturizer</option>
                    <option>Sunscreen</option>
                  </select>
                </label>
                <label className="sm:col-span-2 flex flex-col gap-1">
                  <span className="text-[12px] font-semibold text-on-surface">Time</span>
                  <select
                    value={newStepPeriod}
                    onChange={(e) => setNewStepPeriod(e.target.value as 'AM' | 'PM')}
                    className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-3 py-2 text-[14px] text-on-surface"
                  >
                    <option value="AM">Morning</option>
                    <option value="PM">Night</option>
                  </select>
                </label>
                <div className="sm:col-span-2 flex items-center gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 rounded-full bg-primary text-on-primary text-[13px] font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddStep(false)}
                    className="px-3 py-2 rounded-full bg-surface-container-low text-on-surface-variant text-[13px] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Skin Journal */}
      {tab === 'journal' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <article className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
            <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
              New Skin Journal Entry
            </h2>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-on-surface">Skin condition today</span>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] text-on-surface"
              >
                {SKIN_CONDITION_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-on-surface">Notes</span>
              <textarea
                rows={4}
                value={journalNotes}
                onChange={(e) => setJournalNotes(e.target.value)}
                placeholder="How did your skin feel after today's routine?"
                className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] text-on-surface placeholder:text-on-surface-variant"
              />
            </label>
            <button
              type="button"
              onClick={handleSaveJournal}
              className="px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold cursor-pointer"
            >
              Save Journal Entry
            </button>
            {journalSaved && (
              <p className="text-[12px] text-tertiary bg-sage-tint rounded-[12px] px-3 py-2">
                Skin journal entry saved.
              </p>
            )}
          </article>

          <article className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
            <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
              Recent Skin Progress
            </h2>
            {state.skinJournal.length === 0 ? (
              <p className="text-[14px] text-on-surface-variant bg-surface-container-low rounded-[12px] p-4">
                No skin notes yet. Record how your skin responds to routines over time.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {state.skinJournal.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-4 rounded-[12px] bg-surface-container-low flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-semibold text-on-surface">
                        {entry.condition}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
                          {formatShortDate(entry.date)}
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteSkinJournalEntry(entry.id)}
                          aria-label="Delete skin journal entry"
                          className="text-on-surface-variant hover:text-error cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <p className="text-[12px] leading-[18px] text-on-surface-variant">
                      {entry.notes}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </article>
        </section>
      )}

      {/* Tab 3: Ingredient Education */}
      {tab === 'ingredients' && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ingredients (e.g., Niacinamide, Ceramides)"
                className="w-full rounded-full border border-outline-variant bg-surface-container-lowest pl-10 pr-4 py-2 text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Barrier', 'Hydration', 'Exfoliant', 'Sun Protection', 'Soothing'].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setIngredientCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
                      ingredientCategory === cat
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {cat}
                  </button>
                ),
              )}
            </div>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredIngredients.map((item) => (
              <article
                key={item.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-2"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
                    {item.name}
                  </h2>
                  <span className="text-[12px] text-on-surface-variant shrink-0">
                    {item.category}
                  </span>
                </div>
                <p className="text-[12px] leading-[18px] text-on-surface-variant">
                  <strong className="text-on-surface font-semibold">General purpose:</strong>{' '}
                  {item.purpose}
                </p>
                <p className="text-[12px] leading-[18px] text-secondary">
                  <strong className="font-semibold">Consideration:</strong> {item.consideration}
                </p>
                <p className="text-[12px] leading-[18px] text-on-surface-variant pt-1 border-t border-outline-variant/60 mt-1">
                  Pairs well with: {item.bestPairedWith}
                </p>
              </article>
            ))}
          </section>
        </div>
      )}
    </AppShell>
  );
}
