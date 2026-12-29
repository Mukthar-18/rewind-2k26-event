import React, { useState } from 'react';
import { LESSONS, PRACTICE_CHALLENGES, WEEKLY_ACTIVITY } from '../data/curriculum';

interface LearningProgressProps {
  completedLessons: string[];
  solvedChallenges: string[];
  quizScores: Record<string, number>;
  dailyGoalMinutes: number;
}

const LANGUAGE_TRACKS = [
  { name: 'Python', total: 3, done: 2 },
  { name: 'JavaScript', total: 2, done: 1 },
  { name: 'C++', total: 2, done: 1 },
  { name: 'Java', total: 2, done: 0 },
];

export const LearningProgress: React.FC<LearningProgressProps> = ({
  completedLessons,
  solvedChallenges,
  quizScores,
  dailyGoalMinutes,
}) => {
  const [range, setRange] = useState<'week' | 'month'>('week');
  const multiplier = range === 'month' ? 3.8 : 1;
  const chartData = WEEKLY_ACTIVITY.map((d) => ({
    ...d,
    minutes: Math.round(d.minutes * multiplier),
  }));
  const maxMin = Math.max(...chartData.map((d) => d.minutes));
  const totalMinutes = chartData.reduce((acc, d) => acc + d.minutes, 0);
  const quizValues = Object.values(quizScores);
  const avgQuiz = quizValues.length
    ? Math.round(quizValues.reduce((a, b) => a + b, 0) / quizValues.length)
    : 0;

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Learning <span className="gradient-text">Progress</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Track consistency, curriculum completion, and accuracy across languages.
          </p>
        </div>

        <div className="glass-card flex w-fit items-center gap-1 rounded-2xl p-1.5">
          <button
            type="button"
            onClick={() => setRange('week')}
            className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
              range === 'week'
                ? 'btn-premium shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            This week
          </button>
          <button
            type="button"
            onClick={() => setRange('month')}
            className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
              range === 'month'
                ? 'btn-premium shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Last 30 days
          </button>
        </div>
      </header>

      {/* Summary metrics */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Study time', value: `${totalMinutes} min`, sub: range === 'week' ? 'Past 7 days' : 'Estimated 30 days' },
          { label: 'Lessons finished', value: `${completedLessons.length}/${LESSONS.length}`, sub: `${Math.round((completedLessons.length / LESSONS.length) * 100)}% complete` },
          { label: 'Challenges solved', value: `${solvedChallenges.length}/${PRACTICE_CHALLENGES.length}`, sub: 'Guided practice' },
          { label: 'Average quiz score', value: quizValues.length ? `${avgQuiz}%` : '—', sub: `${quizValues.length} quizzes taken` },
        ].map((stat) => (
          <div key={stat.label} className="glass-card glass-card-interactive spotlight-card rounded-2xl p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums dark:text-white">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{stat.sub}</p>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Bar chart */}
        <section className="glass-card rounded-2xl p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Active study minutes
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Target pace: {dailyGoalMinutes} min/day
              </p>
            </div>
          </div>

          <div className="mt-8 flex h-52 items-end justify-between gap-3 border-b border-slate-200/70 pb-3 dark:border-slate-800/80">
            {chartData.map((d) => {
              const pct = Math.round((d.minutes / maxMin) * 100);
              return (
                <div key={d.day} className="group flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-medium text-slate-500 tabular-nums transition-colors group-hover:text-blue-600 dark:text-slate-400 dark:group-hover:text-sky-300">
                    {d.minutes}
                  </span>
                  <div className="flex h-36 w-full items-end rounded-xl bg-slate-200/60 p-1 dark:bg-slate-800/70">
                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-blue-600 via-indigo-500 to-sky-400 shadow-sm shadow-blue-500/25 transition-all duration-500 group-hover:brightness-110"
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Language Mastery Bars */}
        <section className="glass-card rounded-2xl p-6 lg:col-span-5">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Language tracks
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Completed lessons and examples per language
          </p>
          <div className="mt-6 space-y-5">
            {LANGUAGE_TRACKS.map((track) => {
              const pct = Math.round((track.done / track.total) * 100);
              return (
                <div key={track.name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {track.name}
                    </span>
                    <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {track.done}/{track.total} · {pct}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Topic completion table */}
      <section className="glass-card overflow-hidden rounded-2xl">
        <div className="border-b border-slate-100 px-6 py-4 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Curriculum breakdown
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="px-6 py-3">Lesson</th>
                <th className="px-6 py-3">Language</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3 text-right">Duration</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {LESSONS.map((lesson) => {
                const done = completedLessons.includes(lesson.id);
                return (
                  <tr key={lesson.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-6 py-3 font-medium text-slate-900 dark:text-slate-100">
                      {lesson.title}
                    </td>
                    <td className="px-6 py-3 text-slate-600 dark:text-slate-300">{lesson.language}</td>
                    <td className="px-6 py-3 text-slate-500 dark:text-slate-400">{lesson.category}</td>
                    <td className="px-6 py-3 text-right text-slate-500 tabular-nums dark:text-slate-400">
                      {lesson.durationMin} min
                    </td>
                    <td className="px-6 py-3 text-right">
                      <span
                        className={`text-xs font-medium ${
                          done ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                        }`}
                      >
                        {done ? 'Completed' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
