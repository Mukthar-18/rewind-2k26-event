import React from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  ListChecks,
  NotebookPen,
  Play,
  RotateCcw,
} from 'lucide-react';
import { LESSONS, WEEKLY_ACTIVITY } from '../data/curriculum';
import { DailyGoal, PageId, StudentProfile } from '../types';
import {
  AnimatedCounter,
  MagneticButton,
  Reveal,
  SpotlightCard,
} from '../components/ui/Motion';

interface DashboardProps {
  profile: StudentProfile;
  goals: DailyGoal[];
  onToggleGoal: (id: string) => void;
  completedLessons: string[];
  bookmarksCount: number;
  notesCount: number;
  dueRevisionCount: number;
  onNavigate: (page: PageId, context?: { lessonId?: string; exampleId?: string }) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  profile,
  goals,
  onToggleGoal,
  completedLessons,
  bookmarksCount,
  notesCount,
  dueRevisionCount,
  onNavigate,
}) => {
  const firstName = (profile.name || 'Student').split(' ')[0];
  const completedGoalsCount = goals.filter((g) => g.completed).length;
  const maxMinutes = Math.max(...WEEKLY_ACTIVITY.map((d) => d.minutes));
  const continueLesson = LESSONS.find((l) => !completedLessons.includes(l.id)) || LESSONS[0];
  const recentLessons = LESSONS.slice(0, 3);
  const progressPct = Math.round((completedLessons.length / LESSONS.length) * 100);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <SpotlightCard className="overflow-hidden p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-blue-600 dark:text-sky-400">
              {profile.educationLevel} · Daily goal {profile.dailyGoalMinutes} min
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[2.75rem]">
              Welcome back, <span className="gradient-text">{firstName}</span>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Continue your next concept lesson, step visually through code execution, or sharpen recall with today&apos;s flashcards.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <MagneticButton
                type="button"
                onClick={() => onNavigate('learn', { lessonId: continueLesson.id })}
                className="btn-premium inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
              >
                Continue Learning
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <button
                type="button"
                onClick={() => onNavigate('explain', { exampleId: continueLesson.exampleId })}
                className="rounded-xl border border-slate-200/90 bg-white/75 px-4 py-2.5 text-sm font-medium text-slate-700 backdrop-blur-md transition-all hover:border-blue-300 hover:bg-white hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Explain Example
              </button>
            </div>
          </div>

          {/* Right visual preview card */}
          <div className="lg:col-span-5">
            <div className="animate-float-slow overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090F1E] p-5 text-slate-100 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 text-[11px] text-slate-400">
                <span className="font-mono">Up next · {continueLesson.language}</span>
                <span className="tabular-nums">{continueLesson.durationMin} min</span>
              </div>
              <p className="mt-3 font-display text-base font-semibold text-white">
                {continueLesson.title}
              </p>
              <pre className="mt-3 rounded-xl bg-slate-950/70 p-3 font-mono text-xs leading-6 text-slate-300">
                <div><span className="text-sky-300">for</span> idx, score <span className="text-sky-300">in</span> enumerate(scores):</div>
                <div className="text-blue-300">    total += score</div>
                <div className="text-slate-400">print(total / len(scores))</div>
              </pre>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <span>Curriculum progress</span>
                <span className="font-semibold text-sky-300 tabular-nums">{progressPct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-400 to-sky-400 transition-all duration-700"
                  style={{ width: `${Math.max(10, progressPct)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Learning Overview Metrics */}
      <Reveal>
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <SpotlightCard interactive className="p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Lessons completed</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
              <AnimatedCounter value={completedLessons.length} />
              <span className="text-lg font-medium text-slate-400">/{LESSONS.length}</span>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{progressPct}% of curriculum</p>
          </SpotlightCard>

          <SpotlightCard interactive className="p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Daily goals met</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
              <AnimatedCounter value={completedGoalsCount} />
              <span className="text-lg font-medium text-slate-400">/{goals.length}</span>
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {Math.round((completedGoalsCount / goals.length) * 100)}% done today
            </p>
          </SpotlightCard>

          <SpotlightCard interactive className="p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Study streak</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
              <AnimatedCounter value={5} suffix=" days" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">304 min this week</p>
          </SpotlightCard>

          <SpotlightCard interactive className="p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Saved library</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
              <AnimatedCounter value={notesCount + bookmarksCount} />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {notesCount} notes · {bookmarksCount} bookmarks
            </p>
          </SpotlightCard>
        </section>
      </Reveal>

      {/* Main 2-column grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Recently Visited Topics */}
          <Reveal delay={60}>
            <SpotlightCard className="overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-200/70 px-6 py-4 dark:border-slate-800/80">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  Recently visited topics
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('learn')}
                  className="text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-sky-400"
                >
                  View all lessons
                </button>
              </div>
              <ul className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
                {recentLessons.map((lesson) => {
                  const done = completedLessons.includes(lesson.id);
                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        onClick={() => onNavigate('learn', { lessonId: lesson.id })}
                        className="group flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-blue-600/[0.04] dark:hover:bg-white/[0.03]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-sky-300">
                            {lesson.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {lesson.category} · {lesson.language} · {lesson.durationMin} min
                          </p>
                        </div>
                        <span
                          className={`shrink-0 text-xs font-semibold ${
                            done ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                          }`}
                        >
                          {done ? 'Completed' : 'In progress'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </SpotlightCard>
          </Reveal>

          {/* Weekly Study Activity Chart */}
          <Reveal delay={120}>
            <SpotlightCard className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                    Weekly study time
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Minutes spent reading, tracing, and practicing
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('progress')}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-sky-400"
                >
                  Full report
                </button>
              </div>
              <div className="mt-7 flex h-40 items-end justify-between gap-3">
                {WEEKLY_ACTIVITY.map((entry) => {
                  const heightPct = Math.round((entry.minutes / maxMinutes) * 100);
                  const metGoal = entry.minutes >= profile.dailyGoalMinutes;
                  return (
                    <div key={entry.day} className="group flex flex-1 flex-col items-center gap-2">
                      <span className="text-[11px] font-medium text-slate-400 tabular-nums transition-colors group-hover:text-blue-600 dark:group-hover:text-sky-300">
                        {entry.minutes}m
                      </span>
                      <div className="flex h-28 w-full items-end rounded-xl bg-slate-200/60 p-1 dark:bg-slate-800/70">
                        <div
                          className={`w-full rounded-lg transition-all duration-500 group-hover:brightness-110 ${
                            metGoal
                              ? 'bg-gradient-to-t from-blue-600 via-indigo-500 to-sky-400 shadow-sm shadow-blue-500/30'
                              : 'bg-blue-400/50 dark:bg-blue-700/60'
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {entry.day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Right column */}
        <div className="space-y-6 lg:col-span-5">
          {/* Interactive Daily Goals */}
          <Reveal delay={80}>
            <SpotlightCard className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  Daily goals
                </h2>
                <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
                  {completedGoalsCount} of {goals.length} completed
                </span>
              </div>
              <ul className="mt-4 divide-y divide-slate-200/60 dark:divide-slate-800/70">
                {goals.map((goal) => (
                  <li key={goal.id} className="py-3 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() => onToggleGoal(goal.id)}
                      className="group flex w-full items-center gap-3 text-left"
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200 ${
                          goal.completed
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm shadow-emerald-600/30 scale-105'
                            : 'border-slate-300 bg-white/80 group-hover:border-blue-500 dark:border-slate-600 dark:bg-slate-800'
                        }`}
                      >
                        {goal.completed && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span
                        className={`flex-1 text-sm transition-colors ${
                          goal.completed
                            ? 'text-slate-400 line-through dark:text-slate-500'
                            : 'text-slate-800 group-hover:text-slate-950 dark:text-slate-200 dark:group-hover:text-white'
                        }`}
                      >
                        {goal.label}
                      </span>
                      <span className="text-xs text-slate-400 tabular-nums">{goal.target}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          {/* Quick-access features */}
          <Reveal delay={140}>
            <SpotlightCard className="p-6">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Quick access
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  { id: 'workspace' as PageId, label: 'Code Workspace', sub: 'Edit, run, and inspect output', icon: Code2 },
                  { id: 'explain' as PageId, label: 'Line-by-Line Explanation', sub: 'Click any line for clear reasoning', icon: ListChecks },
                  { id: 'visualizer' as PageId, label: 'Visual Code Execution', sub: 'Step through variables & call stack', icon: Play },
                  { id: 'revision' as PageId, label: 'Revision Center', sub: `${dueRevisionCount} flashcards ready to review`, icon: RotateCcw },
                  { id: 'notes' as PageId, label: 'My Notes', sub: `${notesCount} saved study notes`, icon: NotebookPen },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onNavigate(item.id)}
                      className="group flex items-center gap-3.5 rounded-xl border border-slate-200/70 bg-white/50 p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-white hover:shadow-md dark:border-slate-800/80 dark:bg-slate-900/40 dark:hover:border-blue-500/40 dark:hover:bg-slate-800/70"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/12 to-indigo-500/12 text-blue-600 transition-transform duration-200 group-hover:scale-105 dark:from-blue-500/20 dark:to-sky-500/15 dark:text-sky-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {item.label}
                        </p>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {item.sub}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-blue-600 dark:group-hover:text-sky-300" />
                    </button>
                  );
                })}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </div>
  );
};
