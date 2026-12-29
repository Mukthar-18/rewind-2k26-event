import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Lock } from 'lucide-react';
import { Achievement } from '../types';

interface AchievementsProps {
  achievements: Achievement[];
}

export const Achievements: React.FC<AchievementsProps> = ({ achievements }) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'upcoming'>('all');

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const filtered = useMemo(() => {
    if (filter === 'unlocked') return achievements.filter((a) => a.unlocked);
    if (filter === 'upcoming') return achievements.filter((a) => !a.unlocked);
    return achievements;
  }, [achievements, filter]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            <span className="gradient-text">Achievements</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Milestones earned by building steady habits across lessons, traces, practice, and notes.
          </p>
        </div>
        <p className="text-sm font-medium text-slate-600 tabular-nums dark:text-slate-300">
          {unlockedCount} of {achievements.length} unlocked
        </p>
      </header>

      <div className="glass-card flex w-fit items-center gap-1 rounded-2xl p-1.5">
        {(['all', 'unlocked', 'upcoming'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-xl px-4 py-1.5 text-sm font-medium capitalize transition-all duration-200 ${
              filter === tab
                ? 'btn-premium shadow-sm'
                : 'text-slate-600 hover:bg-slate-900/5 dark:text-slate-400 dark:hover:bg-white/5'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, idx) => {
          const pct = Math.min(100, Math.round((item.progress / item.target) * 100));
          return (
            <section
              key={item.id}
              style={{ animationDelay: `${idx * 45}ms` }}
              className={`animate-reveal-up glass-card glass-card-interactive spotlight-card flex flex-col justify-between rounded-2xl p-6 ${
                item.unlocked ? '' : 'opacity-85'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 ${
                      item.unlocked
                        ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/25'
                        : 'bg-slate-200/70 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                    }`}
                  >
                    {item.unlocked ? <Award className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{item.category}</span>
                </div>
                <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  {item.unlocked ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Earned {item.unlockedDate}
                    </span>
                  ) : (
                    <span className="tabular-nums">
                      {item.progress} / {item.target} {item.unit}
                    </span>
                  )}
                  <span className="tabular-nums font-medium">{pct}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.unlocked
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                        : 'bg-gradient-to-r from-blue-600 to-sky-400'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
