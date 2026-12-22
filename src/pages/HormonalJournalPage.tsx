import React, { useState } from 'react';
import { ArrowLeft, ShieldAlert, Trash2 } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { formatShortDate, useApp } from '../context/AppContext';
import { HORMONAL_SYMPTOM_OPTIONS, TODAY_ISO } from '../data/seedData';

export function HormonalJournalPage() {
  const { state, navigate, addHormonalEntry, deleteHormonalEntry } = useApp();

  const [date, setDate] = useState(TODAY_ISO);
  const [irregularityNoted, setIrregularityNoted] = useState(false);
  const [symptoms, setSymptoms] = useState<string[]>(['Fatigue']);
  const [notes, setNotes] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleSymptom = (value: string) => {
    setSymptoms((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  };

  const handleSave = () => {
    addHormonalEntry({
      date,
      irregularityNoted,
      symptoms,
      notes: notes.trim() || 'Observation logged without additional notes.',
    });
    setNotes('');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <AppShell>
      {/* Header */}
      <header className="flex items-center gap-3">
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
            Hormonal Health &amp; PCOS Awareness Journal
          </h1>
          <p className="text-[14px] leading-[22px] text-on-surface-variant">
            Optional personal log for tracking cycle irregularities, energy, and observations over time.
          </p>
        </div>
      </header>

      <div className="relative rounded-[24px] overflow-hidden border border-outline-variant h-[180px] shadow-xs">
        <img
          src="/src/assets/images/model_3_hormonal_balance_1797758890490.jpg"
          alt="Hormonal balance botanical mindfulness background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent flex flex-col justify-end p-6">
          <span className="text-white/80 text-[12px] font-semibold tracking-wide">
            HORMONAL HEALTH &amp; PCOS AWARENESS
          </span>
          <span className="text-white font-headline text-[18px] font-semibold">
            Mindful observation and personal symptom timelines
          </span>
        </div>
      </div>

      {/* Non-Diagnostic Safety Banner */}
      <div className="bg-lavender-tint border border-outline-variant rounded-[20px] p-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-[12px] leading-[18px] text-on-surface">
          <strong className="font-semibold">Important:</strong> HerWell does not diagnose PCOS, predict hormonal disorders, or label any user with a medical condition. Please consult a qualified healthcare professional for diagnosis or medical concerns.
        </p>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Log Observation Form */}
        <article className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
          <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
            Record Observation
          </h2>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-on-surface">Date</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-2.5 font-mono text-[12px] text-on-surface"
            />
          </label>

          <label className="flex items-center justify-between gap-3 p-4 rounded-[12px] bg-surface-container-low cursor-pointer">
            <span className="text-[14px] text-on-surface">Menstrual irregularity noted</span>
            <input
              type="checkbox"
              checked={irregularityNoted}
              onChange={(e) => setIrregularityNoted(e.target.checked)}
              className="rounded border-outline-variant w-5 h-5 shrink-0"
            />
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-on-surface">
              Self-reported symptoms
            </span>
            <div className="flex flex-wrap gap-1.5">
              {HORMONAL_SYMPTOM_OPTIONS.map((item) => {
                const active = symptoms.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSymptom(item)}
                    className={`px-4 py-1.5 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-variant'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold text-on-surface">
              Personal notes (optional)
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Notes to remember for your next check-up..."
              className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] text-on-surface placeholder:text-on-surface-variant"
            />
          </label>

          <button
            type="button"
            onClick={handleSave}
            className="w-full px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold cursor-pointer"
          >
            Save Journal Entry
          </button>

          {savedNotice && (
            <p className="text-[12px] text-tertiary bg-sage-tint rounded-[12px] px-3 py-2">
              Observation saved privately.
            </p>
          )}
        </article>

        {/* History & Educational Resources */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
            <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
              Recent Journal History
            </h2>

            {state.hormonalJournal.length === 0 ? (
              <p className="text-[14px] text-on-surface-variant bg-surface-container-low rounded-[12px] p-4">
                No hormonal journal observations saved yet.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {state.hormonalJournal.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-4 rounded-[12px] bg-surface-container-low flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[14px] font-semibold text-on-surface">
                          {entry.symptoms.length > 0
                            ? entry.symptoms.join(', ')
                            : 'General note'}
                        </span>
                        {entry.irregularityNoted && (
                          <span className="text-[12px] text-secondary">
                            · Irregularity noted
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-[12px] text-on-surface-variant tabular-nums">
                          {formatShortDate(entry.date)}
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteHormonalEntry(entry.id)}
                          aria-label="Delete journal entry"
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

          <article className="bg-surface-container-low border border-outline-variant rounded-[20px] p-6 flex flex-col gap-2">
            <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
              PCOS &amp; Hormonal Health Basics
            </h2>
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              Polycystic Ovary Syndrome (PCOS) is a common endocrine condition evaluated by healthcare providers using clinical history, bloodwork, and ultrasound—never by an app alone. Keeping a symptom timeline helps you have clearer conversations with your doctor.
            </p>
          </article>

          <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-[16px] bg-surface-container-lowest border border-outline-variant">
            <img
              src="/src/assets/images/model_3_hormonal_balance_1797758890490.jpg"
              alt="Model 3 hormonal balance botanical setup"
              className="w-full sm:w-36 h-28 object-cover rounded-[12px]"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">Model 3 · Hormonal Harmony &amp; Reflection</span>
              <h4 className="text-[15px] font-semibold text-on-surface">Mindful botanical awareness</h4>
              <p className="text-[12px] text-on-surface-variant">
                Organizing personal observations and symptom patterns helps you communicate clearly with healthcare professionals.
              </p>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
