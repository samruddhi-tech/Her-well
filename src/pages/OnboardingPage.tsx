import React, { useState } from 'react';
import { ArrowRight, Check, Flower2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  SKIN_CONCERN_OPTIONS,
  SKIN_TYPE_OPTIONS,
  WELLNESS_GOAL_OPTIONS,
} from '../data/seedData';
import type { SkinType } from '../types';

export function OnboardingPage() {
  const { state, updateProfile, navigate } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [skinType, setSkinType] = useState<SkinType>(state.profile.skinType);
  const [skinConcerns, setSkinConcerns] = useState<string[]>(
    state.profile.skinConcerns.length > 0 ? state.profile.skinConcerns : ['Acne'],
  );
  const [enableMenstrual, setEnableMenstrual] = useState(state.profile.enableMenstrualTracker);
  const [cycleLength, setCycleLength] = useState<number>(state.profile.typicalCycleLength || 28);
  const [ageRange, setAgeRange] = useState<string>(state.profile.ageRange);
  const [goals, setGoals] = useState<string[]>(
    state.profile.wellnessGoals.length > 0
      ? state.profile.wellnessGoals
      : ['Consistent skincare', '2L daily hydration'],
  );
  const [remindSkincare, setRemindSkincare] = useState(state.profile.reminders.skincare);
  const [remindCycle, setRemindCycle] = useState(state.profile.reminders.cycleEstimate);

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
    } else {
      setter([...list, value]);
    }
  };

  const handleFinish = () => {
    updateProfile({
      skinType,
      skinConcerns,
      enableMenstrualTracker: enableMenstrual,
      typicalCycleLength: Math.min(60, Math.max(15, Number(cycleLength) || 28)),
      ageRange,
      wellnessGoals: goals,
      reminders: {
        skincare: remindSkincare,
        cycleEstimate: remindCycle,
      },
      onboardingCompleted: true,
    });
    navigate('dashboard');
  };

  const progressWidth = step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full';

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-surface text-on-surface">
      <div className="w-full max-w-2xl flex flex-col gap-6">
        {/* Progress & Skip Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
              <Flower2 className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-mono text-[14px] font-medium text-on-surface-variant tabular-nums">
              Step {step} of 3
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-surface-variant text-on-surface hover:bg-surface-container-high hw-transition text-[14px] font-semibold cursor-pointer"
          >
            Skip for now
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
          <div className={`h-full ${progressWidth} bg-primary rounded-full transition-all duration-300`} />
        </div>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-[28px] p-8 shadow-xs flex flex-col gap-6">
          {step === 1 && (
            <div className="flex flex-col gap-6">
              <header className="flex flex-col gap-1.5">
                <h1 className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface">
                  Tell us about your skin
                </h1>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Used only to organize your morning and evening skincare routine and educational ingredient notes. You can change this anytime.
                </p>
              </header>

              <div className="flex flex-col gap-2">
                <span className="text-[14px] font-semibold text-on-surface">Skin type</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {SKIN_TYPE_OPTIONS.map((type) => {
                    const selected = skinType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSkinType(type)}
                        className={`px-4 py-3 rounded-[12px] border text-[14px] text-left hw-transition cursor-pointer ${
                          selected
                            ? 'border-primary bg-surface-variant text-on-surface font-semibold'
                            : 'border-outline-variant bg-surface-container-lowest hover:bg-surface-variant/60 text-on-surface'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[14px] font-semibold text-on-surface">
                  Primary skin concerns (optional)
                </span>
                <div className="flex flex-wrap gap-2">
                  {SKIN_CONCERN_OPTIONS.map((concern) => {
                    const active = skinConcerns.includes(concern);
                    return (
                      <button
                        key={concern}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleItem(skinConcerns, concern, setSkinConcerns)}
                        className={`px-4 py-2 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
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
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-6">
              <header className="flex flex-col gap-1.5">
                <h1 className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface">
                  Menstrual tracking preferences (optional)
                </h1>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  We ask only to enable your cycle calendar and rough cycle-window estimates. You can turn this off anytime.
                </p>
              </header>

              <label className="flex items-center justify-between gap-4 p-4 rounded-[12px] bg-surface-container-low border border-outline-variant cursor-pointer">
                <div className="flex flex-col">
                  <span className="text-[14px] font-semibold text-on-surface">
                    Enable Menstrual Health Tracker
                  </span>
                  <span className="text-[12px] text-on-surface-variant">
                    Future dates are shown as estimates only.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={enableMenstrual}
                  onChange={(e) => setEnableMenstrual(e.target.checked)}
                  className="w-5 h-5 rounded border-outline-variant shrink-0"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[14px] font-semibold text-on-surface">
                    Typical cycle length (days)
                  </span>
                  <input
                    type="number"
                    min={15}
                    max={60}
                    value={cycleLength}
                    onChange={(e) => setCycleLength(Number(e.target.value))}
                    placeholder="e.g., 28"
                    className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-3 text-[14px] text-on-surface tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-surface-variant"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[14px] font-semibold text-on-surface">
                    Age range (optional)
                  </span>
                  <select
                    value={ageRange}
                    onChange={(e) => setAgeRange(e.target.value)}
                    className="rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-3 text-[14px] text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-surface-variant"
                  >
                    <option value="">Prefer not to say</option>
                    <option value="18-24">18–24</option>
                    <option value="25-34">25–34</option>
                    <option value="35-44">35–44</option>
                    <option value="45+">45+</option>
                  </select>
                </label>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-6">
              <header className="flex flex-col gap-1.5">
                <h1 className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface">
                  Set your wellness goals
                </h1>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Choose what you want to focus on first. Your dashboard adapts to your selections.
                </p>
              </header>

              <div className="flex flex-wrap gap-2">
                {WELLNESS_GOAL_OPTIONS.map((goal) => {
                  const active = goals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleItem(goals, goal, setGoals)}
                      className={`px-4 py-2 rounded-full text-[12px] font-semibold hw-transition cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-variant'
                      }`}
                    >
                      {goal}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 bg-surface-container-low border border-outline-variant rounded-[12px] p-4">
                <span className="text-[14px] font-semibold text-on-surface">Gentle reminders</span>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remindSkincare}
                    onChange={(e) => setRemindSkincare(e.target.checked)}
                    className="w-4 h-4 rounded border-outline-variant"
                  />
                  <span className="text-[12px] text-on-surface-variant">
                    Morning &amp; evening skincare routine check-in
                  </span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remindCycle}
                    onChange={(e) => setRemindCycle(e.target.checked)}
                    className="w-4 h-4 rounded border-outline-variant"
                  />
                  <span className="text-[12px] text-on-surface-variant">
                    Estimated cycle window reminder
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Wizard Footer Controls */}
          <footer className="flex items-center justify-between pt-4 border-t border-outline-variant">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
                className="px-6 py-2.5 rounded-full bg-surface-variant text-on-surface hover:bg-surface-container-high hw-transition text-[14px] font-semibold cursor-pointer"
              >
                Back
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev === 1 ? 2 : 3))}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold cursor-pointer"
              >
                <span>Save &amp; Continue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold cursor-pointer"
              >
                <span>Complete Setup</span>
                <Check className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </footer>
        </section>
      </div>
    </main>
  );
}
