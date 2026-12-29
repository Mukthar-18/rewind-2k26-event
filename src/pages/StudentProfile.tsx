import React, { useState } from 'react';
import { Check, RotateCcw, Save } from 'lucide-react';
import { Language, StudentProfile } from '../types';
import { ConfirmDialog } from '../components/ui/Primitives';

interface StudentProfileProps {
  profile: StudentProfile;
  darkMode: boolean;
  onToggleDark: () => void;
  onSaveProfile: (updated: StudentProfile) => void;
  onReopenOnboarding: () => void;
  onResetAllData: () => void;
}

const LANGUAGES: Language[] = ['Python', 'JavaScript', 'Java', 'C++'];
const EDUCATION_LEVELS = [
  'High School Student',
  'Undergraduate (CS / Engineering)',
  'Undergraduate (Other Major)',
  'Graduate / Postgraduate',
  'Self-Taught Learner',
];

export const StudentProfilePage: React.FC<StudentProfileProps> = ({
  profile,
  darkMode,
  onToggleDark,
  onSaveProfile,
  onReopenOnboarding,
  onResetAllData,
}) => {
  const [name, setName] = useState(profile.name);
  const [educationLevel, setEducationLevel] = useState(profile.educationLevel);
  const [experience, setExperience] = useState(profile.experience);
  const [languages, setLanguages] = useState<Language[]>(profile.languages);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(profile.dailyGoalMinutes);
  const [confirmReset, setConfirmReset] = useState(false);

  const toggleLanguage = (lang: Language) => {
    setLanguages((prev) =>
      prev.includes(lang)
        ? prev.length > 1
          ? prev.filter((item) => item !== lang)
          : prev
        : [...prev, lang]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      name: name.trim() || 'Student',
      educationLevel,
      experience,
      languages,
      dailyGoalMinutes,
    });
  };

  const initials = (name || 'S')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Student <span className="gradient-text">Profile</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Update your learning preferences, preferred languages, and appearance settings.
          </p>
        </div>
        <button
          type="button"
          onClick={onReopenOnboarding}
          className="glass-card inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:border-blue-400/50 dark:text-slate-200 whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4" />
          Re-run Onboarding
        </button>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Identity & Academic Info */}
        <section className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-4 border-b border-slate-200/70 pb-5 dark:border-slate-800/80">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 font-display text-xl font-bold text-white shadow-lg shadow-blue-600/25">
              {initials}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {name || 'Student'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {educationLevel} · Joined {profile.joinedDate}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="profile-name" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Full name
              </label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="profile-edu" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Education level
              </label>
              <select
                id="profile-edu"
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {EDUCATION_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="profile-exp" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Programming experience
              </label>
              <input
                id="profile-exp"
                type="text"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="mt-5">
            <span className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Preferred programming languages
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => {
                const selected = languages.includes(lang);
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleLanguage(lang)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                      selected
                        ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="profile-goal" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Daily study target: <span className="tabular-nums font-semibold">{dailyGoalMinutes} min</span>
            </label>
            <input
              id="profile-goal"
              type="range"
              min={15}
              max={90}
              step={15}
              value={dailyGoalMinutes}
              onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
              className="mt-2 w-full max-w-xs accent-blue-600"
            />
          </div>

          <div className="mt-6 flex justify-end border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
            <button
              type="submit"
              className="btn-premium inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-medium"
            >
              <Save className="h-4 w-4" />
              Save Preferences
            </button>
          </div>
        </section>

        {/* Display & Reset */}
        <section className="glass-card space-y-4 rounded-2xl p-6">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Workspace settings
          </h2>

          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Dark appearance</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Switch between light editorial mode and deep slate dark mode.
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleDark}
              className={`rounded-lg border px-3.5 py-1.5 text-sm font-medium ${
                darkMode
                  ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-200'
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              {darkMode ? 'Dark On' : 'Light On'}
            </button>
          </div>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Reset local preview data
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Restores default lessons, notes, bookmarks, and re-opens the onboarding setup screen.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300 whitespace-nowrap"
            >
              Reset Everything
            </button>
          </div>
        </section>
      </form>

      <ConfirmDialog
        open={confirmReset}
        title="Reset all local progress?"
        description="This clears your custom notes, bookmarks, quiz scores, and profile preferences saved in this browser and returns you to onboarding."
        confirmLabel="Reset All Data"
        destructive
        onConfirm={() => {
          setConfirmReset(false);
          onResetAllData();
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
};
