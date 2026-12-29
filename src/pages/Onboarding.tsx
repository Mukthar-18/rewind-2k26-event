import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
} from 'lucide-react';
import { Language, StudentProfile } from '../types';
import { AmbientBackground, CursorGlow, MagneticButton, SpotlightCard } from '../components/ui/Motion';

interface OnboardingProps {
  initialProfile: StudentProfile;
  onComplete: (profile: StudentProfile) => void;
}

const EDUCATION_LEVELS = [
  'High School Student',
  'Undergraduate (CS / Engineering)',
  'Undergraduate (Other Major)',
  'Graduate / Postgraduate',
  'Self-Taught Learner',
];

const EXPERIENCE_LEVELS = [
  { label: 'Complete Beginner', desc: 'Writing my first variables, loops, and functions.' },
  { label: 'Beginner — Learning syntax & logic', desc: 'Comfortable reading short snippets; building problem-solving habits.' },
  { label: 'Intermediate', desc: 'Know core syntax and ready for data structures and algorithms.' },
  { label: 'Confident Student', desc: 'Preparing for exams, interviews, or larger software projects.' },
];

const LANGUAGES: { name: Language; note: string }[] = [
  { name: 'Python', note: 'Readable syntax, great for fundamentals and data.' },
  { name: 'JavaScript', note: 'Web interactivity and functional array patterns.' },
  { name: 'Java', note: 'Object-oriented design and strongly typed coursework.' },
  { name: 'C++', note: 'Algorithms, memory control, and competitive coding.' },
];

const DAILY_GOALS = [20, 30, 45, 60];

export const Onboarding: React.FC<OnboardingProps> = ({ initialProfile, onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(initialProfile.name);
  const [educationLevel, setEducationLevel] = useState(initialProfile.educationLevel);
  const [experience, setExperience] = useState(initialProfile.experience);
  const [languages, setLanguages] = useState<Language[]>(
    initialProfile.languages.length ? initialProfile.languages : ['Python']
  );
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(initialProfile.dailyGoalMinutes || 45);
  const [error, setError] = useState('');

  const toggleLanguage = (lang: Language) => {
    setError('');
    setLanguages((prev) =>
      prev.includes(lang) ? prev.filter((item) => item !== lang) : [...prev, lang]
    );
  };

  const handleNext = () => {
    setError('');
    if (step === 1 && name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters) to personalize your workspace.');
      return;
    }
    if (step === 3 && languages.length === 0) {
      setError('Select at least one programming language to tailor lessons and examples.');
      return;
    }
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    onComplete({
      ...initialProfile,
      name: name.trim(),
      educationLevel,
      experience,
      languages,
      dailyGoalMinutes,
      onboardingCompleted: true,
    });
  };

  const handleSkipDemo = () => {
    onComplete({
      ...initialProfile,
      name: name.trim() || 'Maya Chen',
      educationLevel: educationLevel || 'Undergraduate (CS / Engineering)',
      experience: experience || 'Beginner — Learning syntax & logic',
      languages: languages.length ? languages : ['Python', 'JavaScript'],
      dailyGoalMinutes: 45,
      onboardingCompleted: true,
    });
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-slate-900 dark:text-slate-100">
      <AmbientBackground />
      <CursorGlow />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8 lg:px-10">
        {/* Clean single-row top bar */}
        <header className="animate-reveal-up flex items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 text-white shadow-lg shadow-blue-600/25">
              <Code2 className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight">CodeExplain</span>
          </div>
          <button
            type="button"
            onClick={handleSkipDemo}
            className="rounded-xl border border-slate-200/80 bg-white/70 px-4 py-2 text-sm font-medium text-slate-600 backdrop-blur-md transition-all hover:border-blue-300 hover:bg-white hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-white whitespace-nowrap"
          >
            Preview Dashboard
          </button>
        </header>

        {/* Two-column balanced hero onboarding layout */}
        <main className="my-auto grid grid-cols-1 items-stretch gap-10 py-10 lg:grid-cols-12">
          {/* Left editorial hero introduction */}
          <section className="animate-reveal-up flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-blue-600 dark:text-sky-400">
                Step {step} of 3 · Personalized Setup
              </p>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                Understand code{' '}
                <span className="gradient-text">clearly,</span> line by line.
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Tailor CodeExplain to your academic stage and preferred languages so lessons, visual traces, and practice challenges feel crafted for you.
              </p>

              {/* Step overview list */}
              <ol className="mt-9 space-y-4">
                {[
                  { num: 1, title: 'Your profile', sub: 'Name & education level' },
                  { num: 2, title: 'Experience level', sub: 'Current comfort with code' },
                  { num: 3, title: 'Languages & pace', sub: 'Preferred tracks & daily goal' },
                ].map((item) => {
                  const active = step === item.num;
                  const done = step > item.num;
                  return (
                    <li key={item.num} className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-all duration-300 ${
                          done
                            ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                            : active
                            ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/30 scale-105'
                            : 'border border-slate-300/80 bg-white/60 text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400'
                        }`}
                      >
                        {done ? <Check className="h-4 w-4" /> : item.num}
                      </span>
                      <div>
                        <p className={`text-sm font-semibold transition-colors ${active ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.sub}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {/* Floating subtle visual code preview */}
              <div className="animate-float-slow mt-9 hidden overflow-hidden rounded-2xl border border-slate-800/80 bg-[#090F1E]/95 p-4 text-xs shadow-2xl lg:block">
                <div className="mb-2.5 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-mono">binary_search.py</span>
                  <span>Line 4 highlighted</span>
                </div>
                <pre className="font-mono leading-6 text-slate-300">
                  <div><span className="text-slate-500 mr-3">2</span>left, right = 0, len(nums) - 1</div>
                  <div><span className="text-slate-500 mr-3">3</span><span className="text-sky-300">while</span> left &lt;= right:</div>
                  <div className="-mx-4 bg-gradient-to-r from-blue-500/25 via-indigo-500/15 to-transparent px-4 text-white">
                    <span className="text-blue-300 mr-3">4</span>mid = (left + right) // 2
                  </div>
                </pre>
              </div>
            </div>

            <div className="mt-8 hidden border-t border-slate-200/70 pt-5 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400 lg:block">
              Interactive UI prototype · Saved locally in your browser.
            </div>
          </section>

          {/* Right glassmorphic interactive setup card */}
          <SpotlightCard
            className="animate-reveal-up flex flex-col justify-between p-6 shadow-xl sm:p-9 lg:col-span-7"
            style={{ animationDelay: '90ms' }}
          >
            <div>
              {/* Animated progress bar */}
              <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-500 transition-all duration-500"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>

              {step === 1 && (
                <div key="step-1" className="animate-page-enter space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                      Tell us about yourself
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                      This customizes your dashboard greeting and study recommendations.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="student-name" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                      Your full name
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="e.g., Amina Rahman"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 text-sm text-slate-900 shadow-xs placeholder:text-slate-400 transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 focus:outline-none dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-100"
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                      Education level
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {EDUCATION_LEVELS.map((level) => {
                        const selected = educationLevel === level;
                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setEducationLevel(level)}
                            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all duration-200 ${
                              selected
                                ? 'border-blue-500 bg-gradient-to-r from-blue-500/10 to-indigo-500/5 font-semibold text-blue-900 shadow-sm dark:border-blue-400 dark:from-blue-500/20 dark:text-blue-100'
                                : 'border-slate-200/80 bg-white/60 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-700/70 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:bg-slate-800/80'
                            }`}
                          >
                            <span>{level}</span>
                            {selected && <Check className="h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div key="step-2" className="animate-page-enter space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                      What is your programming experience?
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                      We will adjust explanation depth and starting lessons accordingly.
                    </p>
                  </div>
                  <div className="space-y-3">
                    {EXPERIENCE_LEVELS.map((item) => {
                      const selected = experience === item.label;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setExperience(item.label)}
                          className={`flex w-full items-start justify-between gap-4 rounded-xl border p-4 text-left transition-all duration-200 ${
                            selected
                              ? 'border-blue-500 bg-gradient-to-r from-blue-500/10 to-indigo-500/5 shadow-sm dark:border-blue-400 dark:from-blue-500/20'
                              : 'border-slate-200/80 bg-white/60 hover:border-slate-300 hover:bg-white dark:border-slate-700/70 dark:bg-slate-900/50 dark:hover:bg-slate-800/80'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                              {item.desc}
                            </p>
                          </div>
                          <span
                            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                              selected
                                ? 'border-blue-600 bg-blue-600 text-white'
                                : 'border-slate-300 dark:border-slate-600'
                            }`}
                          >
                            {selected && <Check className="h-3 w-3" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div key="step-3" className="animate-page-enter space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                      Choose your languages & daily goal
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                      Pick one or more languages you want to practice first.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {LANGUAGES.map((lang) => {
                      const selected = languages.includes(lang.name);
                      return (
                        <button
                          key={lang.name}
                          type="button"
                          onClick={() => toggleLanguage(lang.name)}
                          className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${
                            selected
                              ? 'border-blue-500 bg-gradient-to-br from-blue-500/10 to-sky-500/5 shadow-sm dark:border-blue-400 dark:from-blue-500/20'
                              : 'border-slate-200/80 bg-white/60 hover:border-slate-300 hover:bg-white dark:border-slate-700/70 dark:bg-slate-900/50 dark:hover:bg-slate-800/80'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">
                              {lang.name}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                              {lang.note}
                            </p>
                          </div>
                          {selected && <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                      Daily study target
                    </span>
                    <div className="mt-2.5 inline-flex flex-wrap gap-2">
                      {DAILY_GOALS.map((mins) => {
                        const selected = dailyGoalMinutes === mins;
                        return (
                          <button
                            key={mins}
                            type="button"
                            onClick={() => setDailyGoalMinutes(mins)}
                            className={`rounded-xl border px-4 py-2 text-sm font-medium tabular-nums transition-all whitespace-nowrap ${
                              selected
                                ? 'btn-premium border-transparent'
                                : 'border-slate-200 bg-white/70 text-slate-700 hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                            }`}
                          >
                            {mins} min / day
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="animate-modal-in mt-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50/90 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <div className="mt-9 flex items-center justify-between border-t border-slate-200/70 pt-5 dark:border-slate-800/80">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setStep(step - 1);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm font-medium text-slate-700 transition-all hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              ) : (
                <span className="text-xs text-slate-400">You can change these anytime in Profile</span>
              )}

              <MagneticButton
                type="button"
                onClick={handleNext}
                className="btn-premium inline-flex items-center gap-1.5 rounded-xl px-6 py-2.5 text-sm font-semibold"
              >
                {step < 3 ? 'Continue' : 'Enter Dashboard'}
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </SpotlightCard>
        </main>
      </div>
    </div>
  );
};
