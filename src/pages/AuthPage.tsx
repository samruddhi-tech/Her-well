import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { BrandMark } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export function AuthPage() {
  const { navigate, signIn } = useApp();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const isSignup = mode === 'signup';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter an email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (isSignup && !consent) {
      setError('Please confirm that you understand HerWell is a non-medical companion.');
      return;
    }

    signIn(email, isSignup ? name : undefined, isSignup);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-surface text-on-surface">
      <div className="w-full max-w-md flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="inline-flex items-center gap-1.5 text-[12px] text-on-surface-variant hover:text-on-surface hw-transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to HerWell</span>
          </button>
          <BrandMark size="sm" />
        </div>

        <section className="bg-surface-container-lowest border border-outline-variant rounded-[28px] p-8 shadow-xs flex flex-col gap-6">
          {/* Auth Mode Tabs */}
          <div
            className="grid grid-cols-2 p-1 rounded-full bg-surface-container-low border border-outline-variant"
            role="tablist"
            aria-label="Authentication mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isSignup}
              onClick={() => {
                setMode('signin');
                setError('');
                setResetSent(false);
              }}
              className={`py-2 rounded-full text-[14px] font-semibold hw-transition cursor-pointer ${
                !isSignup
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isSignup}
              onClick={() => {
                setMode('signup');
                setError('');
                setResetSent(false);
              }}
              className={`py-2 rounded-full text-[14px] font-semibold hw-transition cursor-pointer ${
                isSignup
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Create account
            </button>
          </div>

          <header className="flex flex-col gap-1.5">
            <h1 className="font-headline font-semibold text-[24px] leading-[30px] text-on-surface">
              {isSignup ? 'Create your space' : 'Welcome back'}
            </h1>
            <p className="text-[12px] leading-[18px] text-on-surface-variant">
              {isSignup
                ? 'Start tracking your cycle, skincare routine, and daily wellness privately.'
                : 'Sign in to view your personal cycle, skincare, and daily wellness logs.'}
            </p>
          </header>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            {isSignup && (
              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-on-surface">Preferred name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Maya"
                  className="w-full rounded-[12px] border border-outline-variant bg-surface-container-lowest px-4 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-surface-variant"
                />
              </label>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] font-semibold text-on-surface">Email address</span>
              <div className="relative flex items-center">
                <Mail
                  className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  inputMode="email"
                  className="w-full rounded-[12px] border border-outline-variant bg-surface-container-lowest pl-10 pr-4 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-surface-variant"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold text-on-surface">Password</span>
                {!isSignup && (
                  <button
                    type="button"
                    onClick={() => setResetSent(true)}
                    className="text-[12px] text-primary hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative flex items-center">
                <Lock
                  className="w-4 h-4 absolute left-3.5 text-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full rounded-[12px] border border-outline-variant bg-surface-container-lowest pl-10 pr-12 py-3 text-[14px] text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-2 focus:ring-surface-variant"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3.5 text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </label>

            {isSignup && (
              <div className="bg-surface-container-low border border-outline-variant rounded-[12px] p-4">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-outline-variant"
                  />
                  <span className="text-[12px] leading-[18px] text-on-surface-variant">
                    I understand HerWell is a non-medical self-care companion and my optional health logs stay private to this profile.
                  </span>
                </label>
              </div>
            )}

            {error && (
              <p className="text-[12px] text-error bg-error-container/50 rounded-[12px] px-4 py-2.5">
                {error}
              </p>
            )}

            {resetSent && (
              <p className="text-[12px] text-tertiary bg-sage-tint rounded-[12px] px-4 py-2.5">
                Since this profile runs locally in your browser, you can sign in with any email and 8+ character password.
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container hw-transition text-[14px] font-semibold cursor-pointer"
            >
              {isSignup ? 'Create Account & Continue' : 'Sign In to HerWell'}
            </button>
          </form>

          <div className="border-t border-outline-variant pt-4 flex items-center justify-between gap-3">
            <span className="text-[12px] text-on-surface-variant">Want to explore first?</span>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="text-[12px] font-semibold text-primary hover:underline cursor-pointer"
            >
              Open Demo Preview
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
