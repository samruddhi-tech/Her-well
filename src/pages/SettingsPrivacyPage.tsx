import React, { useState } from 'react';
import { Download, Moon, RotateCcw, Sun, Trash2 } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { SKIN_CONCERN_OPTIONS, SKIN_TYPE_OPTIONS } from '../data/seedData';
import type { SkinType } from '../types';

export function SettingsPrivacyPage() {
  const {
    state,
    updateProfile,
    toggleTheme,
    exportCsvReport,
    exportJsonBackup,
    restoreDemoData,
    clearAllRecords,
  } = useApp();

  const [nameDraft, setNameDraft] = useState(state.profile.name);
  const [cycleLengthDraft, setCycleLengthDraft] = useState(state.profile.typicalCycleLength);
  const [savedMsg, setSavedMsg] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const toggleConcern = (concern: string) => {
    const exists = state.profile.skinConcerns.includes(concern);
    updateProfile({
      skinConcerns: exists
        ? state.profile.skinConcerns.filter((c) => c !== concern)
        : [...state.profile.skinConcerns, concern],
    });
  };

  const handleSaveProfile = () => {
    updateProfile({
      name: nameDraft.trim() || 'Friend',
      typicalCycleLength: Math.min(60, Math.max(15, Number(cycleLengthDraft) || 28)),
    });
    setSavedMsg('Profile preferences updated.');
    setTimeout(() => setSavedMsg(''), 3000);
  };

  return (
    <AppShell>
      <header className="flex flex-col gap-1">
        <h1 className="font-headline font-semibold text-[28px] leading-[36px] md:text-[34px] md:leading-[42px] text-on-surface">
          Settings &amp; Privacy
        </h1>
        <p className="text-[14px] leading-[22px] text-on-surface-variant">
          Manage your profile preferences, theme appearance, reminders, and local data exports.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Profile & Skin Preferences */}
        <article className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-5">
          <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
            Profile &amp; Tracker Preferences
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-on-surface">Preferred name</span>
              <input
                type="text"
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-on-surface">
                Typical cycle length (days)
              </span>
              <input
                type="number"
                min={15}
                max={60}
                value={cycleLengthDraft}
                onChange={(e) => setCycleLengthDraft(Number(e.target.value))}
                className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-2.5 font-mono text-[14px] text-on-surface tabular-nums"
              />
            </label>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-on-surface">Skin type</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SKIN_TYPE_OPTIONS.map((type: SkinType) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => updateProfile({ skinType: type })}
                  className={`px-3.5 py-2 rounded-[12px] border text-[13px] hw-transition cursor-pointer ${
                    state.profile.skinType === type
                      ? 'border-primary bg-surface-variant text-on-surface font-semibold'
                      : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold text-on-surface">Skin concerns</span>
            <div className="flex flex-wrap gap-2">
              {SKIN_CONCERN_OPTIONS.map((concern) => {
                const active = state.profile.skinConcerns.includes(concern);
                return (
                  <button
                    key={concern}
                    type="button"
                    onClick={() => toggleConcern(concern)}
                    className={`px-4 py-1.5 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-variant'
                    }`}
                  >
                    {concern}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <label className="flex items-center justify-between p-4 rounded-[12px] bg-surface-container-low cursor-pointer">
              <span className="text-[14px] text-on-surface">Skincare routine reminders</span>
              <input
                type="checkbox"
                checked={state.profile.reminders.skincare}
                onChange={(e) =>
                  updateProfile({
                    reminders: { ...state.profile.reminders, skincare: e.target.checked },
                  })
                }
                className="w-5 h-5 rounded border-outline-variant"
              />
            </label>
            <label className="flex items-center justify-between p-4 rounded-[12px] bg-surface-container-low cursor-pointer">
              <span className="text-[14px] text-on-surface">Period estimate window alerts</span>
              <input
                type="checkbox"
                checked={state.profile.reminders.cycleEstimate}
                onChange={(e) =>
                  updateProfile({
                    reminders: { ...state.profile.reminders, cycleEstimate: e.target.checked },
                  })
                }
                className="w-5 h-5 rounded border-outline-variant"
              />
            </label>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSaveProfile}
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold cursor-pointer"
            >
              Save Changes
            </button>
            {savedMsg && <span className="text-[12px] text-tertiary">{savedMsg}</span>}
          </div>
        </article>

        {/* Appearance & Privacy Controls */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
            <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
              Appearance
            </h2>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-between p-4 rounded-[12px] bg-surface-container-low hover:bg-surface-container hw-transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {state.profile.theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-primary" aria-hidden="true" />
                ) : (
                  <Sun className="w-5 h-5 text-primary" aria-hidden="true" />
                )}
                <div className="flex flex-col text-left">
                  <span className="text-[14px] font-semibold text-on-surface">
                    {state.profile.theme === 'dark' ? 'Dark theme active' : 'Light theme active'}
                  </span>
                  <span className="text-[12px] text-on-surface-variant">
                    Click to switch appearance
                  </span>
                </div>
              </div>
              <span className="text-[12px] font-semibold text-primary">Switch</span>
            </button>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-[20px] p-6 flex flex-col gap-4">
            <h2 className="text-[20px] leading-[28px] font-semibold text-on-surface">
              Privacy &amp; Data Control
            </h2>
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              All records are stored privately in your browser on this device. Export a copy anytime or clear your logs below.
            </p>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={exportCsvReport}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-surface-variant text-on-surface hover:bg-surface-container-high hw-transition text-[14px] font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Export CSV Report</span>
              </button>
              <button
                type="button"
                onClick={exportJsonBackup}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low hw-transition text-[14px] font-semibold cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download JSON Backup</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  restoreDemoData();
                  setSavedMsg('Demo preview data restored.');
                  setTimeout(() => setSavedMsg(''), 3000);
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low hw-transition text-[14px] font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Restore Demo Preview Data</span>
              </button>
            </div>

            <div className="pt-3 border-t border-outline-variant">
              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-error hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear all local wellness logs</span>
                </button>
              ) : (
                <div className="bg-error-container/40 rounded-[12px] p-3 flex flex-col gap-2">
                  <span className="text-[12px] text-on-surface">
                    Clear all cycles, wellness logs, and journal entries?
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        clearAllRecords();
                        setConfirmClear(false);
                      }}
                      className="px-4 py-1.5 rounded-full bg-error text-on-error text-[12px] font-semibold cursor-pointer"
                    >
                      Confirm Clear
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="px-4 py-1.5 rounded-full bg-surface-container-lowest text-on-surface text-[12px] font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </article>
        </div>
      </section>
    </AppShell>
  );
}
