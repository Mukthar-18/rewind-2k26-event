import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import {
  AmbientBackground,
  CursorGlow,
  MagneticButton,
  SpotlightCard,
} from '../components/ui/Motion';

interface LoginPageProps {
  darkMode: boolean;
  onToggleDark: () => void;
  defaultEmail?: string;
  onAuthenticated: (payload: { name?: string; email: string; isNewUser: boolean }) => void;
}

const DEMO_SNIPPET = [
  { num: 1, tokens: 'def explain_step(code, line):', note: 'Start line inspection' },
  { num: 2, tokens: '    context = parse_ast(code)', note: 'Build clean syntax tree' },
  { num: 3, tokens: '    return describe(context, line)', note: 'Generate plain explanation' },
  { num: 4, tokens: 'print(explain_step(snippet, 3))', note: 'Ready in Code Workspace' },
];

export const LoginPage: React.FC<LoginPageProps> = ({
  darkMode,
  onToggleDark,
  defaultEmail = '',
  onAuthenticated,
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [resetSent, setResetSent] = useState(false);

  // Cycling highlighted line in the animated hero code window
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveLineIdx((prev) => (prev + 1) % DEMO_SNIPPET.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const triggerError = (msg: string) => {
    setError(msg);
    setShakeKey((k) => k + 1);
  };

  const passwordStrength = (() => {
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score; // 0..4
  })();

  const strengthLabel =
    password.length === 0
      ? ''
      : passwordStrength <= 1
      ? 'Weak'
      : passwordStrength === 2
      ? 'Fair'
      : passwordStrength === 3
      ? 'Good'
      : 'Strong';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'forgot') {
      if (!email.trim() || !email.includes('@')) {
        triggerError('Please enter a valid email address so we can send a reset link preview.');
        return;
      }
      setStatus('loading');
      window.setTimeout(() => {
        setStatus('idle');
        setResetSent(true);
      }, 650);
      return;
    }

    if (mode === 'signup' && fullName.trim().length < 2) {
      triggerError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      triggerError('Please enter a valid email address (for example, name@university.edu).');
      return;
    }
    if (password.length < 6) {
      triggerError('Password must be at least 6 characters.');
      return;
    }

    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
      window.setTimeout(() => {
        onAuthenticated({
          name: mode === 'signup' ? fullName.trim() : undefined,
          email: email.trim(),
          isNewUser: mode === 'signup',
        });
      }, 720);
    }, 820);
  };

  const handleGuestAccess = () => {
    setError('');
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
      window.setTimeout(() => {
        onAuthenticated({
          name: 'Maya Chen',
          email: 'maya.chen@codeexplain.edu',
          isNewUser: false,
        });
      }, 520);
    }, 450);
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-slate-900 dark:text-slate-100">
      <AmbientBackground />
      <CursorGlow />

      {/* Decorative rotating orbital rings (GPU transform only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-[-14vw] top-[12vh] z-0 hidden h-[520px] w-[520px] rounded-full border border-blue-500/15 animate-orbit-slow lg:block dark:border-sky-400/12"
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-blue-500/50 blur-[1px]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-[-18vh] right-[-10vw] z-0 hidden h-[580px] w-[580px] rounded-full border border-indigo-500/12 animate-orbit-reverse lg:block dark:border-indigo-400/12"
      >
        <span className="absolute top-1/4 -left-1.5 h-2.5 w-2.5 rounded-full bg-sky-400/55 blur-[1px]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-7 lg:px-10">
        {/* Top bar */}
        <header className="animate-reveal-up flex items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 text-white shadow-lg shadow-blue-600/25">
              <Code2 className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight">CodeExplain</span>
          </div>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="glass-card rounded-xl p-2.5 text-slate-600 transition-all hover:border-blue-400/50 hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-300"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </header>

        {/* Main 2-column Auth Stage */}
        <main className="my-auto grid grid-cols-1 items-center gap-12 py-8 lg:grid-cols-12">
          {/* Left Hero Visual Composition */}
          <section className="animate-reveal-up hidden space-y-8 lg:col-span-6 lg:block">
            <div className="space-y-4">
              <p className="text-sm font-medium text-blue-600 dark:text-sky-400">
                Interactive Programming Studio
              </p>
              <h1 className="font-display text-5xl font-bold leading-[1.06] tracking-tight text-slate-900 dark:text-white">
                Master every line with{' '}
                <span className="gradient-text">visual clarity.</span>
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Sign in to resume your lessons, step through live execution diagrams, and keep your notes and revision flashcards synced locally.
              </p>
            </div>

            {/* Animated Interactive Code Window */}
            <div className="animate-float-slow relative">
              <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090F1E]/95 p-5 shadow-2xl shadow-blue-950/30 backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between border-b border-slate-800/80 pb-3 text-[11px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                    <span className="ml-2 font-mono text-slate-300">explain_demo.py</span>
                  </div>
                  <span className="tabular-nums text-sky-300">
                    Line {activeLineIdx + 1} of {DEMO_SNIPPET.length}
                  </span>
                </div>

                <div className="space-y-1 font-mono text-[13px] leading-7">
                  {DEMO_SNIPPET.map((row, idx) => {
                    const active = idx === activeLineIdx;
                    return (
                      <div
                        key={row.num}
                        onClick={() => setActiveLineIdx(idx)}
                        className={`-mx-5 flex cursor-pointer items-center px-5 transition-all duration-300 ${
                          active
                            ? 'bg-gradient-to-r from-blue-500/28 via-indigo-500/15 to-transparent text-white'
                            : 'text-slate-400 hover:bg-white/[0.03]'
                        }`}
                      >
                        <span
                          className={`mr-4 w-5 select-none text-right tabular-nums transition-colors ${
                            active ? 'font-semibold text-sky-300' : 'text-slate-600'
                          }`}
                        >
                          {row.num}
                        </span>
                        <span className="whitespace-pre">
                          {row.tokens}
                          {active && (
                            <span className="animate-caret ml-1 inline-block h-3.5 w-[2px] bg-sky-300 align-middle" />
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-950/70 px-3.5 py-2.5 text-xs">
                  <span className="text-slate-400">Explanation</span>
                  <span
                    key={activeLineIdx}
                    className="animate-page-enter font-medium text-sky-200"
                  >
                    {DEMO_SNIPPET[activeLineIdx].note}
                  </span>
                </div>
              </div>
            </div>

            {/* Quiet highlights strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              <span>Line-by-Line Reader</span>
              <span aria-hidden="true">·</span>
              <span>Visual Execution</span>
              <span aria-hidden="true">·</span>
              <span>Guided Practice &amp; Quizzes</span>
            </div>
          </section>

          {/* Right Animated Glassmorphic Login Card */}
          <section className="mx-auto w-full max-w-md lg:col-span-6 lg:ml-auto lg:mr-0">
            <SpotlightCard
              key={shakeKey}
              className={`animate-reveal-up p-7 shadow-2xl sm:p-9 ${
                shakeKey > 0 && error ? 'animate-shake' : ''
              }`}
            >
              {status === 'success' ? (
                <div className="animate-modal-in flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30">
                    <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 13l4 4L19 7" className="animate-draw-check" />
                    </svg>
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {mode === 'signup' ? 'Account created' : 'Welcome back'}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                    Launching your CodeExplain workspace...
                  </p>
                </div>
              ) : (
                <>
                  {/* Animated Mode Switcher */}
                  {mode !== 'forgot' ? (
                    <div className="relative mb-7 grid grid-cols-2 rounded-2xl border border-slate-200/70 bg-slate-200/50 p-1 dark:border-slate-800 dark:bg-slate-900/70">
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-xl bg-white shadow-sm transition-transform duration-300 dark:bg-slate-800 ${
                          mode === 'signup' ? 'translate-x-full' : 'translate-x-0'
                        }`}
                        style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setMode('login');
                          setError('');
                          setResetSent(false);
                        }}
                        className={`relative z-10 py-2 text-sm font-semibold transition-colors ${
                          mode === 'login'
                            ? 'text-slate-900 dark:text-white'
                            : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                        }`}
                      >
                        Sign In
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('signup');
                          setError('');
                          setResetSent(false);
                        }}
                        className={`relative z-10 py-2 text-sm font-semibold transition-colors ${
                          mode === 'signup'
                            ? 'text-slate-900 dark:text-white'
                            : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                        }`}
                      >
                        Create Account
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setError('');
                        setResetSent(false);
                      }}
                      className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back to Sign In
                    </button>
                  )}

                  <div key={mode} className="animate-page-enter">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {mode === 'login'
                        ? 'Sign in to CodeExplain'
                        : mode === 'signup'
                        ? 'Start learning smarter'
                        : 'Reset your password'}
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                      {mode === 'login'
                        ? 'Enter your email and password to continue your progress.'
                        : mode === 'signup'
                        ? 'Create a local student profile to save lessons and notes.'
                        : 'Enter your email and we will preview a reset confirmation.'}
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                      {/* Full Name (animated slide in on signup) */}
                      {mode === 'signup' && (
                        <div className="animate-reveal-up">
                          <label htmlFor="auth-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                            Full name
                          </label>
                          <div className="group relative mt-1.5">
                            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600 dark:group-focus-within:text-sky-400" />
                            <input
                              id="auth-name"
                              type="text"
                              autoComplete="name"
                              value={fullName}
                              onChange={(e) => {
                                setFullName(e.target.value);
                                if (error) setError('');
                              }}
                              placeholder="Amina Rahman"
                              className="w-full rounded-xl border border-slate-200 bg-white/85 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15 focus:outline-none dark:border-slate-700 dark:bg-slate-950/75 dark:text-white dark:focus:border-sky-400"
                            />
                          </div>
                        </div>
                      )}

                      {/* Email */}
                      <div>
                        <label htmlFor="auth-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                          Email address
                        </label>
                        <div className="group relative mt-1.5">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600 dark:group-focus-within:text-sky-400" />
                          <input
                            id="auth-email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (error) setError('');
                              if (resetSent) setResetSent(false);
                            }}
                            placeholder="you@university.edu"
                            className="w-full rounded-xl border border-slate-200 bg-white/85 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15 focus:outline-none dark:border-slate-700 dark:bg-slate-950/75 dark:text-white dark:focus:border-sky-400"
                          />
                        </div>
                      </div>

                      {/* Password */}
                      {mode !== 'forgot' && (
                        <div>
                          <div className="flex items-center justify-between">
                            <label htmlFor="auth-password" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Password
                            </label>
                            {mode === 'login' && (
                              <button
                                type="button"
                                onClick={() => {
                                  setMode('forgot');
                                  setError('');
                                }}
                                className="text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-sky-400"
                              >
                                Forgot password?
                              </button>
                            )}
                          </div>
                          <div className="group relative mt-1.5">
                            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600 dark:group-focus-within:text-sky-400" />
                            <input
                              id="auth-password"
                              type={showPassword ? 'text' : 'password'}
                              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                              value={password}
                              onChange={(e) => {
                                setPassword(e.target.value);
                                if (error) setError('');
                              }}
                              placeholder="••••••••"
                              className="w-full rounded-xl border border-slate-200 bg-white/85 py-3 pl-10 pr-11 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15 focus:outline-none dark:border-slate-700 dark:bg-slate-950/75 dark:text-white dark:focus:border-sky-400"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword((s) => !s)}
                              aria-label={showPassword ? 'Hide password' : 'Show password'}
                              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition-colors hover:text-slate-700 dark:hover:text-slate-200"
                            >
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>

                          {/* Password Strength Meter (Signup) */}
                          {mode === 'signup' && password.length > 0 && (
                            <div className="mt-2 space-y-1">
                              <div className="flex gap-1">
                                {[1, 2, 3, 4].map((level) => (
                                  <div
                                    key={level}
                                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                                      passwordStrength >= level
                                        ? level <= 1
                                          ? 'bg-red-500'
                                          : level === 2
                                          ? 'bg-amber-500'
                                          : level === 3
                                          ? 'bg-blue-500'
                                          : 'bg-emerald-500'
                                        : 'bg-slate-200 dark:bg-slate-800'
                                    }`}
                                  />
                                ))}
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                Strength: <span className="font-semibold">{strengthLabel}</span>
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Remember me */}
                      {mode === 'login' && (
                        <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                          <span
                            onClick={(e) => {
                              e.preventDefault();
                              setRemember((r) => !r);
                            }}
                            className={`flex h-4 w-4 items-center justify-center rounded border transition-all ${
                              remember
                                ? 'border-blue-600 bg-blue-600 text-white'
                                : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                            }`}
                          >
                            {remember && <Check className="h-3 w-3" />}
                          </span>
                          <span>Keep me signed in on this browser</span>
                        </label>
                      )}

                      {error && (
                        <div
                          role="alert"
                          className="animate-modal-in flex items-start gap-2 rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      {resetSent && (
                        <div className="animate-modal-in flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3.5 py-2.5 text-xs text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
                          <Check className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>Preview link prepared for {email}. Return to Sign In anytime.</span>
                        </div>
                      )}

                      <MagneticButton
                        type="submit"
                        disabled={status === 'loading'}
                        className="btn-premium mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-70"
                      >
                        {status === 'loading' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            {mode === 'forgot' ? 'Sending...' : 'Signing in...'}
                          </>
                        ) : (
                          <>
                            {mode === 'login'
                              ? 'Sign In'
                              : mode === 'signup'
                              ? 'Create Account'
                              : 'Send Reset Preview'}
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </MagneticButton>
                    </form>

                    {mode !== 'forgot' && (
                      <>
                        <div className="my-5 flex items-center gap-3 text-[11px] text-slate-400">
                          <span className="h-px flex-1 bg-slate-200/80 dark:bg-slate-800" />
                          <span>or preview instantly</span>
                          <span className="h-px flex-1 bg-slate-200/80 dark:bg-slate-800" />
                        </div>

                        <button
                          type="button"
                          onClick={handleGuestAccess}
                          disabled={status === 'loading'}
                          className="w-full rounded-xl border border-slate-200/90 bg-white/75 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md disabled:opacity-60 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          Continue as Guest Demo
                        </button>
                      </>
                    )}
                  </div>
                </>
              )}
            </SpotlightCard>

            <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
              UI preview only · No external account or password is sent anywhere.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
};
